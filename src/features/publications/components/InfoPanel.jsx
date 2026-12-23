import React from 'react';

function renderDefaultList(section) {
  if (!section || !Array.isArray(section.blocks)) return null;
  return section.blocks.map(function (block, idx) {
    if (block.type !== 'list' || !Array.isArray(block.items)) return null;
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        key={idx}
        className={
          (block.ordered ? 'tw-list-decimal' : 'tw-list-disc') +
          ' tw-space-y-2 tw-pl-5 tw-text-sm tw-text-slate-700'
        }
      >
        {block.items.map(function (item, itemIdx) {
          if (item.html) {
            return (
              <li key={itemIdx} dangerouslySetInnerHTML={{ __html: item.html }} />
            );
          }
          return <li key={itemIdx}>{item.text}</li>;
        })}
      </ListTag>
    );
  });
}

export default function InfoPanel({ clientConfig }) {
  const cfg = clientConfig || {};
  const disclaimerText =
    cfg.disclaimerSection &&
    Array.isArray(cfg.disclaimerSection.paragraphs) &&
    cfg.disclaimerSection.paragraphs[0]
      ? cfg.disclaimerSection.paragraphs[0].first_para
      : '';

  return (
    <div className="tw-space-y-4">
      <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-p-5 tw-shadow-sm">
        <h3 className="tw-mb-3 tw-text-base tw-font-semibold tw-text-brand-navy">
          Instructions
        </h3>
        {cfg.instructionsBody ? (
          <div
            className="tw-prose tw-prose-sm tw-max-w-none tw-text-slate-700"
            dangerouslySetInnerHTML={{ __html: cfg.instructionsBody }}
          />
        ) : (
          renderDefaultList(cfg.instructionsSection)
        )}
      </div>
        {/* (cfg.disclaimerBody || disclaimerText) &&  */}
      {(
        <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-p-5 tw-shadow-sm">
          <h3 className="tw-mb-2 tw-text-base tw-font-semibold tw-text-brand-navy">
            Disclaimer
          </h3>
          {cfg.disclaimerBody ? (
            <div
              className="tw-text-sm tw-text-slate-700"
              dangerouslySetInnerHTML={{ __html: cfg.disclaimerBody }}
            />
          ) : (
            <p className="tw-text-sm tw-text-slate-700">The proofs provided are intended solely for checking purposes and should not be regarded as the final publication format, nor should they be utilized for any other reason. It is crucial that they are not posted on personal or institutional websites or printed and distributed. Until the final version has been published and citation details are obtainable, no excerpts or the entire book in its entirety should be included in any other publications.</p>
          )}
          {cfg.disclaimerSecondPara && (
            <div
              className="tw-mt-2 tw-text-sm tw-text-slate-700"
              dangerouslySetInnerHTML={{ __html: cfg.disclaimerSecondPara }}
            />
          )}
        </div>
      )}

      {cfg.thirdPartyHtml && (
        <div className="tw-rounded-lg tw-border tw-border-amber-200 tw-bg-amber-50 tw-p-5 tw-shadow-sm">
          <div
            className="tw-text-sm tw-text-slate-800"
            dangerouslySetInnerHTML={{ __html: cfg.thirdPartyHtml }}
          />
        </div>
      )}
    </div>
  );
}
