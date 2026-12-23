import React, { useMemo } from 'react';
import { validateEntryEngine } from '../../core/ValidateEntryEngine';
import AppHeader from './components/AppHeader';
import WelcomeBanner from './components/WelcomeBanner';
import CoverSection from './components/CoverSection';
import ContentColumns from './components/ContentColumns';
import AppFooter from './components/AppFooter';

/**
 * Combined Landing / TOC view rendered when urlvalidity returns a tocsection array.
 * Matches exact layout tree:
 *   AppHeader -> main (WelcomeBanner, CoverSection, ContentColumns) -> AppFooter
 * (Later rename freely to LandingPage.jsx if preferred.)
 */
export default function PublicationItemsView({
  resData,
  clientConfig,
  onFaqClick,
  onHelpClick,
}) {
  const isBook = useMemo(
    function () {
      return validateEntryEngine.isBook(resData);
    },
    [resData]
  );

  const heading = useMemo(
    function () {
      return validateEntryEngine.contentsHeading(resData);
    },
    [resData]
  );

  const coverName = useMemo(
    function () {
      return validateEntryEngine.renderCoverName(resData);
    },
    [resData]
  );

  const facts = useMemo(
    function () {
      return validateEntryEngine.renderFacts(resData, isBook);
    },
    [resData, isBook]
  );

  const rows = useMemo(
    function () {
      return validateEntryEngine.renderRows(resData, isBook);
    },
    [resData, isBook]
  );

  return (
    <div className="tw-flex tw-min-h-screen tw-flex-col tw-bg-slate-50">
      <AppHeader
        navbar={clientConfig && clientConfig.navbar}
        onFaqClick={onFaqClick}
        onHelpClick={onHelpClick}
      />

      <main className="tw-mx-auto tw-w-full tw-max-w-7xl tw-flex-1 tw-space-y-5 tw-overflow-y-auto tw-px-5 tw-py-5">
        <WelcomeBanner
          html={clientConfig && clientConfig.welcomeHeading}
          heading={heading}
        />

        <CoverSection coverName={coverName} heading={heading} facts={facts} />

        <ContentColumns
          clientConfig={clientConfig}
          rows={rows}
          isBook={isBook}
        />
      </main>

      <AppFooter />
    </div>
  );
}
