import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiService, { API_ENDPOINTS } from '../../api/apiService';
import { validateEntryEngine } from '../../core/ValidateEntryEngine';
import { resolveClient } from '../../config/clients';
import PublicationItemsView from '../../features/publications/PublicationItemsView';
import { getValidationClient, normalizeValidationResponse } from '../../utils/validateResponse';
import { validatePageConfig } from './page.config';
import { isLocalHost } from '../../api/runtimeFlags.js';
import { downloadLandingFile } from '../../services/downloadService';
import { prefixAssetUrl } from '../../utils/clientConfigLoader';

const VALIDATED_RESPONSE_STORAGE_KEY = 'impact:validated-response';

function resolveFavicon(clientConfig) {
  const configured = clientConfig && clientConfig.favicon;
  if (!configured || typeof configured !== 'string') return validatePageConfig.favicon;
  if (/^https?:\/\//i.test(configured) || configured.indexOf('/') !== -1) {
    return prefixAssetUrl(configured);
  }
  return prefixAssetUrl('assets/logo/clients/' + configured.toUpperCase() + '_FAVICON.svg');
}

function updateValidatePageMeta(clientConfig) {
  if (typeof document === 'undefined') return;

  document.title = validatePageConfig.title;
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.setAttribute('rel', 'icon');
    document.head.appendChild(favicon);
  }
  favicon.setAttribute('href', resolveFavicon(clientConfig));
}

function readStoredValidationResponse() {
  if (typeof window === 'undefined') return null;

  try {
    const stored = window.sessionStorage.getItem(VALIDATED_RESPONSE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (_error) {
    return null;
  }
}

function isValidationDiagnosticDomain() {
  if (typeof window === 'undefined') return false;
  if (isLocalHost(window.location.href)) return true;
  return /(^|[-.])uat([-.]|$)/i.test(window.location.hostname);
}

function redactValidationKey(value) {
  const text = String(value || '');
  if (!text) return '';
  return text.length <= 4 ? '****' : `${'*'.repeat(Math.max(4, text.length - 4))}${text.slice(-4)}`;
}

function logValidationDiagnostic(label, details) {
  if (!isValidationDiagnosticDomain() || typeof console === 'undefined') return;
  console.groupCollapsed(`[validate] ${label}`);
  console.log(details);
  console.groupEnd();
}

export default function Validate() {
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key') || '';

  const [resData, setResData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(function () {
    updateValidatePageMeta();
  }, []);

  useEffect(
    function () {
      if (!key) {
        logValidationDiagnostic('no validation key; request skipped', {
          url: typeof window !== 'undefined' ? window.location.href : '',
        });
        const storedResponse = readStoredValidationResponse();
        if (storedResponse) {
          logValidationDiagnostic('cached response restored', storedResponse);
          setResData(storedResponse);
          return undefined;
        }

        setError('Missing ?key= parameter in URL.');
        return undefined;
      }

      let active = true;
      setLoading(true);
      setError('');

      const requestPayload = { key: key };
      logValidationDiagnostic('request', {
        url: apiService.buildUrl(API_ENDPOINTS.URL_VALIDITY),
        payload: { key: redactValidationKey(key) },
      });

      apiService
        .makeRequest(API_ENDPOINTS.URL_VALIDITY, requestPayload)
        .then(function (response) {
          if (!active) return;
          logValidationDiagnostic('response', response);
          // apiService.makeRequest returns axiosResponse.data already.
          // Reading response.data here would discard the backend payload's
          // top-level fields (r, data, client, etc.) and prevent rendering.
          const validatedResponse = normalizeValidationResponse(response);
          setResData(validatedResponse);

          try {
            window.sessionStorage.setItem(
              VALIDATED_RESPONSE_STORAGE_KEY,
              JSON.stringify(validatedResponse)
            );
          } catch (_error) {
            // Storage can be unavailable in private or restricted browser modes.
          }

          // Temporary compatibility mode: retain the complete legacy key in
          // the URL so a refresh revalidates the same shared link. Key removal
          // is deferred to a later security-hardening change.
        })
        .catch(function (err) {
          if (!active) return;
          logValidationDiagnostic('error', {
            message: err && err.message,
            status: err && err.response && err.response.status,
            response: err && err.response && err.response.data,
          });
          setError((err && err.message) || 'Link validation failed.');
        })
        .finally(function () {
          if (active) setLoading(false);
        });

      return function () {
        active = false;
      };
    },
    [key]
  );

  const clientConfig = useMemo(
    function () {
      if (!resData) return null;
      const results = resolveClient(getValidationClient(resData), resData.type);
      return results;
    },
    [resData]
  );

  useEffect(function () {
    if (clientConfig) updateValidatePageMeta(clientConfig);
  }, [clientConfig]);

  const handleFaq = function () {
    const pdfKey = (clientConfig && clientConfig.faqPdfKey) || 'Help_FAQ_pdf';
    downloadLandingFile(pdfKey, resData, { client: clientConfig && clientConfig.clientKey });
  };

  const handleHelp = function () {
    const pdfKey = (clientConfig && clientConfig.helpPdfKey) || 'Help_Guide_pdf';
    downloadLandingFile(pdfKey, resData, { client: clientConfig && clientConfig.clientKey });
  };

  if (loading) {
    return (
      <div className="tw-flex tw-min-h-screen tw-items-center tw-justify-center tw-bg-slate-50 tw-text-sm tw-text-slate-600">
        Validating link...
      </div>
    );
  }

  if (error) {
    return (
      <div className="tw-mx-auto mt-16 max-w-md rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-900 shadow-sm">
        <h2 className="tw-text-base tw-font-semibold">Unable to open link</h2>
        <p className="tw-mt-2">{error}</p>
        <Link to="/login" className="tw-mt-4 tw-inline-block tw-font-medium tw-text-primary tw-underline">
          Go to Login
        </Link>
      </div>
    );
  }

  if (!resData) return null;

  return (
    <PublicationItemsView
      resData={resData}
      clientConfig={clientConfig}
      onFaqClick={handleFaq}
      onHelpClick={handleHelp}
    />
  );
}
