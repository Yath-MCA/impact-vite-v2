import React from 'react';

export default function DynamicFooter({ statusText }) {
  return (
    <div className="tw-border-t tw-border-slate-200 tw-bg-slate-50 tw-px-5 tw-py-1.5 tw-text-xs tw-text-slate-500">
      {statusText || 'Ready'}
    </div>
  );
}
