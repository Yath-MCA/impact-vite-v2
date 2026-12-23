import React from 'react';
import CoverImage from './CoverImage';
import MetaDetails from './MetaDetails';

export default function CoverSection({ coverName, heading, facts }) {
  return (
    <section className="tw-flex tw-flex-col tw-gap-5 tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-p-5 tw-shadow-sm tw-sm:flex-row tw-sm:items-start">
      <div className="tw-shrink-0">
        <CoverImage coverName={coverName} alt={heading} />
      </div>
      <MetaDetails heading={heading} facts={facts} />
    </section>
  );
}
