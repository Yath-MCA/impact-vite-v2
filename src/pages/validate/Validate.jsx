import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiService, { API_ENDPOINTS } from '../../api/apiService';
import { validateEntryEngine } from '../../core/ValidateEntryEngine';
import { resolveClient } from '../../config/clients';
import PublicationItemsView from '../../features/publications/PublicationItemsView';
import { getValidationClient } from '../../utils/validateResponse';
import { validatePageConfig } from './page.config';

const VALIDATED_RESPONSE_STORAGE_KEY = 'impact:validated-response';

function updateValidatePageMeta() {
  if (typeof document === 'undefined') return;

  document.title = validatePageConfig.title;
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.setAttribute('rel', 'icon');
    document.head.appendChild(favicon);
  }
  favicon.setAttribute('href', validatePageConfig.favicon);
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
        const storedResponse = readStoredValidationResponse();
        if (storedResponse) {
          setResData(storedResponse);
          return undefined;
        }

        setError('Missing ?key= parameter in URL.');
        return undefined;
      }

      let active = true;
      setLoading(true);
      setError('');

      apiService
        .makeRequest(API_ENDPOINTS.URL_VALIDITY, { key: key })
        .then(function (response) {
          if (!active) return;
          const validatedResponse = response.data || {};
          setResData(validatedResponse);

          try {
            window.sessionStorage.setItem(
              VALIDATED_RESPONSE_STORAGE_KEY,
              JSON.stringify(validatedResponse)
            );
          } catch (_error) {
            // Storage can be unavailable in private or restricted browser modes.
          }

          // Keep the bearer key out of browser history and the visible URL
          // after the backend has accepted it. The current request already
          // completed with the original key before this URL is changed.
          if (typeof window !== 'undefined') {
            window.history.replaceState(
              {},
              document.title,
              window.location.pathname
            );
          }
        })
        .catch(function (err) {
          if (!active) return;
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

  const handleFaq = function () {
    if (window.iDownloadMethod && typeof window.iDownloadMethod.click === 'function') {
      const pdfKey = (clientConfig && clientConfig.faqPdfKey) || 'Help_FAQ_pdf';
      window.iDownloadMethod.click(pdfKey, 'landing');
    }
  };

  const handleHelp = function () {
    if (window.iDownloadMethod && typeof window.iDownloadMethod.click === 'function') {
      const pdfKey = (clientConfig && clientConfig.helpPdfKey) || 'Help_Guide_pdf';
      window.iDownloadMethod.click(pdfKey, 'landing');
    }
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
