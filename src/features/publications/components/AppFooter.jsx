import React from 'react';
import BrowserCompatList from './BrowserCompatList';
import BrandLogo from './BrandLogo';

export default function AppFooter({ navbar }) {
  const brand = <BrandLogo navbar={navbar} />
  return (
    <footer className="tw-bg-brand-navy tw-px-5 tw-py-5 tw-text-white">
      <div className="tw-mx-auto tw-max-w-7xl">

        <BrowserCompatList brand={brand} companyName={navbar?.companyName} />
      </div>
    </footer>
  );
}
