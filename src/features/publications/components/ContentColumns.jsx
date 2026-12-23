import React from 'react';
import InfoPanel from './InfoPanel';
import TocTable from './TocTable';

export default function ContentColumns({ clientConfig, rows, isBook }) {
  return (
    <section className="tw-grid tw-grid-cols-1 tw-gap-5 lg:tw-grid-cols-12 ">
      <div className="tw-min-w-0 lg:tw-col-span-5">
        <InfoPanel clientConfig={clientConfig} />
      </div>
      <div className="tw-min-w-0 lg:tw-col-span-7">
        <TocTable rows={rows} isBook={isBook} />
      </div>
    </section>
  );
}