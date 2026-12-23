import React from 'react';
import BrandLogo from './BrandLogo';
import PdfIconLink from './PdfIconLink';

export default function AppHeader({ navbar, onFaqClick, onHelpClick }) {
  const theme = (navbar && navbar.theme) || 'white';
  const isDark = theme === 'dark-blue' || theme === 'crimson-red';

  const bgClass =
    theme === 'crimson-red'
      ? 'tw-bg-red-800 tw-text-white border-red-900'
      : theme === 'dark-blue'
      ? 'tw-bg-brand-navy tw-text-white border-blue-950'
      : 'tw-bg-white tw-text-slate-900 border-slate-200';

  return (
    <header className={'tw-sticky tw-top-0 tw-z-30 tw-border-b tw-px-5 tw-py-3 tw-shadow-sm ' + bgClass}>
      <div className="tw-mx-auto tw-flex tw-max-w-7xl tw-items-center tw-justify-between tw-gap-4">
        <BrandLogo navbar={navbar} />
        <div className="tw-flex tw-items-center tw-gap-2">
          <PdfIconLink
            label="FAQ"
            title="Frequently Asked Questions"
            onClick={onFaqClick}
            isDark={isDark}
          />
          <PdfIconLink
            label="Help"
            title="User Guide"
            onClick={onHelpClick}
            isDark={isDark}
          />
        </div>
      </div>
    </header>
  );
}
