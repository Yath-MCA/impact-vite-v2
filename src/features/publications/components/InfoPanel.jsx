import React from 'react';

// Tailwind preflight strips list and link styles from raw HTML, so restore them here.
const RICH_HTML =
  '[&_ul]:tw-list-disc [&_ul]:tw-pl-5 [&_ol]:tw-list-decimal [&_ol]:tw-pl-5 ' +
  '[&_li]:tw-mt-1 [&_a]:tw-text-primary [&_a]:tw-underline';

function renderList(items, ordered, key) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const ListTag = ordered ? 'ol' : 'ul';
  return (
    <ListTag
      key={key}
      style={{ listStyleType: ordered ? 'decimal' : 'disc', paddingLeft: '1.25rem' }}
      className={
        (ordered ? 'tw-list-decimal' : 'tw-list-disc') +
        ' tw-space-y-2 tw-pl-5 tw-text-sm tw-leading-relaxed tw-text-black marker:tw-text-primary'
      }
    >
      {items.map(function (item, idx) {
        // An item can be a string (HTML allowed), { html } or { text }
        const html = typeof item === 'string' ? item : item && item.html;
        if (html) {
          return (
            <li
              key={idx}
              className={RICH_HTML}
              style={{ display: 'list-item' }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return <li key={idx}>{item && item.text}</li>;
      })}
    </ListTag>
  );
}

function renderInstructions(cfg) {
  if (Array.isArray(cfg.instructions)) {
    const results = renderList(cfg.instructions, cfg.instructionsOrdered, 'instructions');
    if (results) return results;
  }
  if (cfg.instructionsHtml) {
    return (
      <div
        className={'tw-text-sm tw-text-black ' + RICH_HTML}
        dangerouslySetInnerHTML={{ __html: cfg.instructionsHtml }}
      />
    );
  }
  if (cfg.instructionsBody) {
    return renderList(cfg.instructions, cfg.instructionsOrdered, 'instructions');
  }
  if (cfg.instructionsBody) {
    return (
      <div
        className={'tw-text-sm tw-text-black ' + RICH_HTML}
        dangerouslySetInnerHTML={{ __html: cfg.instructionsBody }}
      />
    );
  }
  const section = cfg.instructionsSection;
  if (!section || !Array.isArray(section.blocks)) return null;
  return section.blocks.map(function (block, idx) {
    if (block.type !== 'list') return null;
    return renderList(block.items, block.ordered, idx);
  });
}

export default function InfoPanel({ clientConfig }) {
  const cfg = clientConfig || {};
  const sectionText =
    cfg.disclaimerSection &&
      Array.isArray(cfg.disclaimerSection.paragraphs) &&
      cfg.disclaimerSection.paragraphs[0]
      ? cfg.disclaimerSection.paragraphs[0].first_para
      : '';
  const disclaimerHtml = cfg.disclaimerBody || cfg.disclaimer;

  return (
    <div className="tw-space-y-4 ">
      <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-[#E4EEFB] tw-p-5 tw-shadow-sm">
        <h3 className="tw-mb-3 tw-text-base tw-font-semibold tw-text-brand-navy">
          Instructions
        </h3>
        {renderInstructions(cfg)}
      </div>

      {(disclaimerHtml || sectionText) && (
        <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-[#E4EEFB] tw-p-5 tw-shadow-sm">
          <h3 className="tw-mb-2 tw-text-base tw-font-semibold tw-text-brand-navy">
            Disclaimer
          </h3>
          {disclaimerHtml ? (
            <div
              className={'tw-text-sm tw-text-black ' + RICH_HTML}
              dangerouslySetInnerHTML={{ __html: disclaimerHtml }}
            />
          ) : (
            <p className="tw-text-sm tw-text-black">{sectionText}</p>
          )}
          {cfg.disclaimerSecondPara && (
            <div
              className={'tw-mt-2 tw-text-sm tw-text-black ' + RICH_HTML}
              dangerouslySetInnerHTML={{ __html: cfg.disclaimerSecondPara }}
            />
          )}
        </div>
      )}

      {cfg.thirdPartyHtml && (
        <div className="tw-rounded-lg tw-border tw-border-amber-200 tw-bg-amber-50 tw-p-5 tw-shadow-sm">
          <div
            className={'tw-text-sm tw-text-slate-800 ' + RICH_HTML}
            dangerouslySetInnerHTML={{ __html: cfg.thirdPartyHtml }}
          />
        </div>
      )}
    </div>
  );
}