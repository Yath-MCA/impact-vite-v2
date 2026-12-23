import React from 'react';

export default function StaticFooter() {
  return (
    <footer className="tw-flex tw-items-center tw-justify-between tw-border-t tw-border-slate-200 tw-bg-white tw-px-5 tw-py-2 tw-text-xs tw-text-slate-500">
      <span>Enterprise CMS v3 · Zero-CDN ES2019 Starter</span>
      <span>Base: {import.meta.env.BASE_URL}</span>
    </footer>
  );
}
