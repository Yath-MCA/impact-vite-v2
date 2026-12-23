import React from 'react';
import StaticHeader from './StaticHeader';
import StaticFooter from './StaticFooter';
import DynamicHeader from './DynamicHeader';
import DynamicFooter from './DynamicFooter';

export default function DashboardShell({
  title,
  subtitle,
  headerActions,
  statusText,
  children,
}) {
  return (
    <div className="tw-flex tw-min-h-screen tw-flex-col tw-bg-slate-50">
      <StaticHeader />
      {title && (
        <DynamicHeader
          title={title}
          subtitle={subtitle}
          actions={headerActions}
        />
      )}
      <main className="tw-flex-1 tw-p-4">{children}</main>
      <DynamicFooter statusText={statusText} />
      <StaticFooter />
    </div>
  );
}
