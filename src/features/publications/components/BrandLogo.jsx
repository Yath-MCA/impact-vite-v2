import React from 'react';
import { prefixAssetUrl } from '../../../utils/clientConfigLoader';

export default function BrandLogo({ navbar }) {
  const nav = navbar || {};
  const src = prefixAssetUrl(nav.logo_src || 'assets/logo/company-logo.svg');
  const alt = nav.logo_alt || 'IMPACT Logo';
  const height = nav.logo_height || '36';
  const href = nav.href || '';

  const img = (
    <img
      src={src}
      alt={alt}
      style={{ height: height + 'px', width: 'auto', objectFit: 'contain' }}
      onError={function (e) {
        e.currentTarget.style.display = 'none';
      }}
    />
  );

  if (href && href !== '#') {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="tw-flex tw-items-center tw-gap-2">
        {img}
      </a>
    );
  }
  return <div className="tw-flex tw-items-center tw-gap-2">{img}</div>;
}
