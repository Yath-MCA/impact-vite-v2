import React from 'react';

export default function MetaDetails({ heading, facts }) {
  const items = Array.isArray(facts) ? facts : [];

  return (
    <div className="tw-flex-1">
      {heading && (
        <h2 className="tw-mb-3 tw-text-lg tw-font-semibold tw-text-slate-900">{heading}</h2>
      )}
      <dl className="tw-grid tw-grid-cols-1 tw-gap-x-6 tw-gap-y-2.5 tw-sm:grid-cols-2">
        {items.map(function (fact) {
          return (
            <div key={fact[0]} className="tw-border-b tw-border-slate-100 tw-pb-1.5">
              <dt className="tw-text-xs tw-font-medium tw-uppercase tw-tracking-wide tw-text-slate-500">
                {fact[0]}
              </dt>
              <dd className="tw-text-sm tw-font-medium tw-text-slate-800">{fact[1]}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
