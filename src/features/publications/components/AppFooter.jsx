import React from 'react';
import BrowserCompatList from './BrowserCompatList';

export default function AppFooter() {
  return (
    <footer className="tw-bg-brand-navy tw-px-5 tw-py-5 tw-text-white">
      <div className="tw-mx-auto tw-max-w-7xl">
        <BrowserCompatList />
      </div>
    </footer>
  );
}
