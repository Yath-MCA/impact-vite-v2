import React from 'react';

export default function TocTable({ rows, isBook }) {
  const list = Array.isArray(rows) ? rows : [];
  const colLabel = isBook ? 'Chapter' : 'DOI';
  const titleLabel = /* isBook ? 'Chapter title' : 'Article title' */ 'Title';

  return (
    <div className="tw-flex tw-max-h-96 tw-flex-col tw-overflow-hidden tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-shadow-sm lg:tw-h-full lg:tw-max-h-none">
      <div className="tw-shrink-0 tw-border-b tw-border-slate-200 tw-px-5 tw-py-3">
        <h3 className="tw-text-base tw-font-semibold tw-text-brand-navy">
          TOC Contents ({list.length})
        </h3>
      </div>
      <div className="tw-min-h-0 tw-flex-1 tw-overflow-auto">
        <table className="tw-w-full tw-table-auto tw-divide-y tw-divide-slate-200 tw-text-sm">
          <thead className="tw-sticky tw-top-0 tw-z-10 tw-bg-navy tw-text-left tw-text-xs tw-font-semibold tw-uppercase tw-tracking-wide tw-text-white">
            <tr className="tw-text-center">
              <th className="tw-px-4 tw-py-3">{colLabel}</th>
              <th className="tw-px-4 tw-py-3">{titleLabel}</th>
              <th className="tw-px-4 tw-py-3">Status</th>
            </tr>
          </thead>
          <tbody className="tw-divide-y tw-divide-slate-100">
            {list.map(function (row, idx) {
              const isReady = row.status === 'Ready To Proof';
              return (
                <tr key={idx} className="hover:tw-bg-slate-50">
                  <td className="tw-align-top tw-w-px tw-whitespace-nowrap tw-px-4 tw-py-3 tw-font-medium tw-text-slate-700">
                    {row.docnumber}
                  </td>
                  <td className="tw-align-top tw-min-w-0 tw-whitespace-normal tw-break-words tw-px-4 tw-py-3 tw-text-slate-800">
                    <div>{row.title}</div>
                    {row.details && row.details.length > 0 && (
                      <div className="tw-mt-1 tw-text-xs tw-text-slate-500">
                        {row.details.join(' | ')}
                      </div>
                    )}
                  </td>
                  <td className="tw-align-top tw-w-px tw-whitespace-nowrap tw-px-4 tw-py-3">
                    {row.link ? (
                      <a href={row.link} target="_blank" rel="noopener noreferrer" className="tw-no-underline">
                        <span
                          className={
                            'tw-inline-flex tw-rounded-full tw-px-2.5 tw-py-0.5 tw-text-xs tw-font-medium ' +
                            (isReady
                              ? 'tw-bg-emerald-50 tw-text-emerald-700'
                              : 'tw-bg-slate-100 tw-text-slate-600')
                          }
                        >
                          {row.status}
                        </span>
                      </a>
                    ) : (
                      <span
                        className={
                          'tw-inline-flex tw-rounded-full tw-px-2.5 tw-py-0.5 tw-text-xs tw-font-medium ' +
                          (isReady
                            ? 'tw-bg-emerald-50 tw-text-emerald-700'
                            : 'tw-bg-slate-100 tw-text-slate-600')
                        }
                      >
                        {row.status}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
            {list.length === 0 && (
              <tr>
                <td colSpan={3} className="tw-px-4 tw-py-6 tw-text-center tw-text-slate-500">
                  No chapters or articles found in TOC.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
