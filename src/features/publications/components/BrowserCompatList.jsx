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

export default function BrowserCompatList() {
  return (
    <div className="tw-grid tw-grid-cols-3 tw-gap-4 tw-text-xs tw-sm:grid-cols-3">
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
    </div>
  );
}
