import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiService, { API_ENDPOINTS } from '../../api/apiService';
import { validateEntryEngine } from '../../core/ValidateEntryEngine';
import {
  fetchLandingConfigs,
  resolveClientConfig,
} from '../../utils/clientConfigLoader';
import PublicationItemsView from '../../features/publications/PublicationItemsView';

export default function Validate() {
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key') || '';

  const [resData, setResData] = useState(null);
  const [rawConfigs, setRawConfigs] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(
    function () {
      if (!key) {
        setError('Missing ?key= parameter in URL.');
        return undefined;
      }

      let active = true;
      setLoading(true);
      setError('');

      Promise.all([
        apiService.makeRequest(API_ENDPOINTS.URL_VALIDITY, { key: key }),
        fetchLandingConfigs(),
      ])
        .then(function (results) {
          if (!active) return;
          setResData(results[0]&&results[0].data || {});
          setRawConfigs(results[1] || {});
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
      if (!rawConfigs) return null;
      return resolveClientConfig(
        resData,
        rawConfigs.common,
        rawConfigs.clients,
        rawConfigs.sections
      );
    },
    [resData, rawConfigs]
  );

  const handleFaq = function () {
    if (window.iDownloadMethod && typeof window.iDownloadMethod.click === 'function') {
      window.iDownloadMethod.click('Help_FAQ_pdf', 'landing');
    }
  };

  const handleHelp = function () {
    if (window.iDownloadMethod && typeof window.iDownloadMethod.click === 'function') {
      window.iDownloadMethod.click('Help_Guide_pdf', 'landing');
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
      <div className="tw-mx-auto tw-mt-16 tw-max-w-md tw-rounded-lg tw-border tw-border-red-200 tw-bg-red-50 tw-p-6 tw-text-sm tw-text-red-900 tw-shadow-sm">
        <h2 className="tw-text-base tw-font-semibold">Unable to open link</h2>
        <p className="tw-mt-2">{error}</p>
        <Link to="/login" className="tw-mt-4 tw-inline-block tw-font-medium tw-text-primary tw-underline">
          Go to Login
        </Link>
      </div>
    );
  }

  if (!resData) return null;

  // Multiple-link entry point (Book/Chapter or Journal/Issue TOC)
  if (validateEntryEngine.hasToc(resData)) {
    return (
      <PublicationItemsView
        resData={resData}
        clientConfig={clientConfig}
        onFaqClick={handleFaq}
        onHelpClick={handleHelp}
      />
    );
  }

  // Single-document entry point fallback
  return (
    <PublicationItemsView
      resData={resData}
      clientConfig={clientConfig}
      onFaqClick={handleFaq}
      onHelpClick={handleHelp}
    />
  );
}
