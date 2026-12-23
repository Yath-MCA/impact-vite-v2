import React from 'react';

const MATRIX = [
  {
    os: 'Windows OS (8.1 and above)',
    browsers: ['Chrome 72+', 'Firefox 66+', 'Edge 80+', 'Opera 98+'],
  },
  {
    os: 'MAC OS (10.15 and above)',
    browsers: ['Chrome 72+', 'Firefox 66+', 'Safari 14.1+', 'Opera 98+'],
  },
  {
    os: 'Linux (Ubuntu 18.04 and above)',
    browsers: ['Chrome 72+', 'Firefox 66+', 'Opera 98+'],
  },
];

// Change these paths to your real logo files
const LOGOS = [
  { src: 'assets/images/company_logo.svg', alt: 'Company logo' },
  { src: 'assets/images/product_logo.svg', alt: 'Product logo' },
];

export default function BrowserCompatList({ brand, companyName }) {
  const year = new Date().getFullYear();

  return (
    <div>
      <div className="tw-grid tw-grid-cols-2 tw-gap-4 tw-text-xs sm:tw-grid-cols-4">
        {MATRIX.map(function (entry) {
          return (
            <div key={entry.os}>
              <p className="tw-mb-1.5 tw-font-semibold tw-text-white">{entry.os}</p>
              <ul className="tw-space-y-1 tw-text-slate-200">
                {entry.browsers.map(function (b) {
                  return <li key={b}>{b}</li>;
                })}
              </ul>
            </div>
          );
        })}

        <div className="tw-flex tw-flex-col tw-items-start tw-gap-3 sm:tw-items-end">{brand}</div>
      </div>

      <p className="tw-mt-4 tw-border-t tw-border-white/20 tw-pt-3 tw-text-center tw-text-xs tw-text-slate-300">
        © {year} {companyName ? companyName + '. ' : ''}All rights reserved.
      </p>
    </div>
  );
}