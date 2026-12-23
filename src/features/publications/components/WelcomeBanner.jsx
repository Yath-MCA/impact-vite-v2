import React from 'react';

export default function WelcomeBanner({ html, heading }) {
  if (html) {
    return (
      <section className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-px-5 tw-py-4 tw-shadow-sm">
        <div
          className="tw-text-base tw-font-medium tw-text-slate-800 tw-md:text-lg"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </section>
    );
  }
  return (
    <section className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-px-5 tw-py-4 tw-shadow-sm">
      <h1 className="tw-text-base tw-font-semibold tw-text-slate-800 tw-md:text-lg">
        {heading || 'Welcome to IMPACT'}
      </h1>
    </section>
  );
}
