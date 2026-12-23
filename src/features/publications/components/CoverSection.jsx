import React, { useMemo } from 'react';
import CoverImage from './CoverImage';
import MetaDetails from './MetaDetails';
import { validateEntryEngine } from '../../../core/ValidateEntryEngine';

export default function CoverSection({ heading, clientConfig, resData }) {
  const isBook = useMemo(
    function () {
      return validateEntryEngine.isBook(resData);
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

  return (
    <section className="tw-flex tw-flex-col tw-gap-5 tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-p-5 tw-shadow-sm tw-sm:flex-row tw-sm:items-start">
      <MetaDetails heading={heading} facts={facts} />
      <div className="tw-shrink-0">
        <CoverImage coverName={coverName} alt={heading} />
      </div>

    </section>
  );
}
