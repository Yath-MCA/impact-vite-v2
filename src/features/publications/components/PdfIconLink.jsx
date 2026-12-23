import React from 'react';

export default function PdfIconLink({ label, title, onClick, href, isDark }) {
  const cls =
    'tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded tw-border tw-px-2.5 tw-py-1 tw-text-xs tw-font-medium tw-transition ' +
    (isDark
      ? 'tw-border-white/30 tw-bg-white/10 tw-text-white tw-hover:bg-white/20'
      : 'tw-border-slate-300 tw-bg-white tw-text-slate-700 tw-hover:bg-slate-50');

  if (href) {
    return (
      <a
        href={href}
        title={title || label}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        <span aria-hidden="true">📄</span>
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button type="button" title={title || label} onClick={onClick} className={cls}>
      <span aria-hidden="true">📄</span>
      <span>{label}</span>
    </button>
  );
}
