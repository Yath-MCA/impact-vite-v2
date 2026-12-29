import React, { useEffect, useRef } from 'react';

import ThirdPartyPluginsNotice from './ThirdPartyPluginsNotice';
import styles from '../../../pages/validate/Validate.module.scss';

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

export default function InfoPanel({ clientConfig, resData, onFaqClick, onHelpClick }) {
  const contentRef = useRef(null);
  const cfg = clientConfig || {};
  const sectionText =
    cfg.disclaimerSection &&
      Array.isArray(cfg.disclaimerSection.paragraphs) &&
      cfg.disclaimerSection.paragraphs[0]
      ? cfg.disclaimerSection.paragraphs[0].first_para
      : '';
  const disclaimerHtml = cfg.disclaimerBody || cfg.disclaimer;

  useEffect(function () {
    const root = contentRef.current;
    if (!root) return undefined;

    const faqLinks = root.querySelectorAll('.download-faq');
    const guideLinks = root.querySelectorAll('.download-user-guide');
    const listeners = [];

    faqLinks.forEach(function (element) {
      element.setAttribute('title', 'Click to download the FAQs');
      element.setAttribute('role', 'button');
      element.setAttribute('tabindex', '0');
      const handler = function (event) {
        event.preventDefault();
        if (onFaqClick) onFaqClick();
      };
      element.addEventListener('click', handler);
      listeners.push([element, 'click', handler]);
    });

    guideLinks.forEach(function (element) {
      element.setAttribute('title', 'Click to download the User Guide');
      element.setAttribute('role', 'button');
      element.setAttribute('tabindex', '0');
      const handler = function (event) {
        event.preventDefault();
        if (onHelpClick) onHelpClick();
      };
      element.addEventListener('click', handler);
      listeners.push([element, 'click', handler]);
    });

    const impact = (resData && resData.impact) || {};
    const responseEmail = resData && (resData.supportEmail || resData.supportemail || resData.email);
    const emailElements = root.querySelectorAll('[data-email]');
    emailElements.forEach(function (element) {
      const email = cfg.supportEmail || responseEmail || element.getAttribute('data-email') || '';
      if (!email) return;
      const projectName = (resData && (resData.projectname || resData.manuscriptno)) || impact.projectname || '';
      const href = 'mailto:' + email + '?subject=' + encodeURIComponent(projectName) + '&body=' + encodeURIComponent('Hi IMPACT,');
      let target = element;
      if (element.tagName.toLowerCase() !== 'a') {
        target = document.createElement('a');
        target.innerHTML = element.innerHTML;
        target.className = element.className;
        element.replaceWith(target);
      }
      target.setAttribute('href', href);
      target.setAttribute('data-email', email);
      target.textContent = email;
    });

    return function () {
      listeners.forEach(function (item) { item[0].removeEventListener(item[1], item[2]); });
    };
  }, [cfg.supportEmail, onFaqClick, onHelpClick, resData]);

  return (
    <div ref={contentRef} className={'tw-space-y-4 ' + styles.wrap}>
      <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-[#E4EEFB] tw-p-5 tw-shadow-sm">
        <h3 className="tw-mb-3 tw-text-lg tw-font-semibold tw-text-brand-navy">
          Instructions
        </h3>
        {renderInstructions(cfg)}
      </div>

      {(disclaimerHtml || sectionText) && (
        <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-[#E4EEFB] tw-p-5 tw-shadow-sm">
          <h3 className="tw-mb-2 tw-text-lg tw-font-semibold tw-text-brand-navy">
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

      <ThirdPartyPluginsNotice />
    </div>
  );
}
