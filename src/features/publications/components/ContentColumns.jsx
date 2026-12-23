import React from 'react';
import CoverSection from './CoverSection';
import InfoPanel from './InfoPanel';
import TocTable from './TocTable';

export default function ContentColumns({ heading, clientConfig, resData, rows, isBook }) {
  
  return (
    <section className="tw-grid tw-grid-cols-1 tw-items-start tw-gap-5 lg:tw-grid-cols-12">
      <div className="tw-min-w-0 lg:tw-col-span-5">
        <InfoPanel clientConfig={clientConfig} />
      </div>
      <div className="tw-min-w-0 tw-space-y-5 lg:tw-col-span-7">
        <CoverSection heading={heading} clientConfig={clientConfig} resData={resData} />
        <TocTable rows={rows} isBook={isBook} />
      </div>
    </section>
  );
}
