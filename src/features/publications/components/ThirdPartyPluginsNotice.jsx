import React from 'react';

export default function ThirdPartyPluginsNotice({ className = '' }) {
  return (
    <div
      className={
        'tw-rounded-lg tw-border tw-border-amber-200 tw-bg-amber-50 tw-p-5 tw-text-sm tw-text-slate-800 tw-shadow-sm ' +
        className
      }
    >
      <h4 className="tw-mb-2 tw-text-base tw-font-semibold tw-text-brand-navy">
        Third Party Plug-Ins:
      </h4>
      <p className="tw-mb-3 tw-leading-relaxed">
        Using any third-party plug-in to translate the content or make any
        changes in the editor is not recommended as it might affect the content
        quality and the underlying metadata, which will delay publication.
      </p>
      <span className="tw-block tw-text-xs tw-font-semibold tw-text-brand-navy">
        Chinese Version:
      </span>
      <p className="tw-mt-1 tw-leading-relaxed">
        请不要使用任何第三方插件翻译或者修改编辑器中的内容，因为这样可能会影响内容质量和底层元数据，从而导致发表延迟。
      </p>
    </div>
  );
}
