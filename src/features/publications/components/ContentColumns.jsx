import React from 'react';
import CoverSection from './CoverSection';
import InfoPanel from './InfoPanel';
import TocTable from './TocTable';

export default function ContentColumns({ heading, clientConfig, resData, rows, isBook, onFaqClick, onHelpClick }) {
  
  return (
    <section className="tw-grid tw-grid-cols-1 tw-gap-5 lg:tw-grid-cols-12">
      <div className="tw-min-w-0 lg:tw-col-span-5">
        <InfoPanel clientConfig={clientConfig} resData={resData} onFaqClick={onFaqClick} onHelpClick={onHelpClick} />
      </div>
      <div className="tw-min-w-0 lg:tw-relative lg:tw-col-span-7">
        <div className="tw-flex tw-flex-col tw-gap-5 lg:tw-absolute lg:tw-inset-0">
          <div className="tw-shrink-0">
            <CoverSection heading={heading} clientConfig={clientConfig} resData={resData} />
          </div>
          <div className="lg:tw-min-h-0 lg:tw-flex-1">
            <TocTable rows={rows} isBook={isBook} />
          </div>
        </div>
      </div>
    </section>
  );
}
