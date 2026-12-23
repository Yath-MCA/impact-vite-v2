import React from 'react';

export default function DynamicHeader({ title, subtitle, actions }) {
  return (
    <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-2 tw-border-b tw-border-slate-200 tw-bg-slate-50 tw-px-5 tw-py-2.5">
      <div>
        <h2 className="tw-text-sm tw-font-semibold tw-text-slate-800">{title}</h2>
        {subtitle && <p className="tw-text-xs tw-text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="tw-flex tw-items-center tw-gap-2">{actions}</div>}
    </div>
  );
}
