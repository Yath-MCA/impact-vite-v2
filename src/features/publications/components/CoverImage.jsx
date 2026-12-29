import React, { useState } from 'react';
import { prefixAssetUrl } from '../../../utils/clientConfigLoader';
import { buildCoverUrl } from '../../../utils/coverUrl';

export default function CoverImage({ coverName, alt, resData, client }) {
  const [failed, setFailed] = useState(false);

  if (!coverName || failed) {
    return (
      <div className="tw-flex tw-h-44 tw-w-32 tw-items-center tw-justify-center tw-rounded tw-border tw-border-dashed tw-border-slate-300 tw-bg-slate-50 tw-px-2 tw-text-center tw-text-xs tw-font-medium tw-text-slate-400">
        {coverName || 'No Cover'}
      </div>
    );
  }

  const src = buildCoverUrl(resData, client) || prefixAssetUrl('assets/covers/' + coverName + '.jpg');

  return (
    <img
      src={src}
      alt={alt || coverName}
      className="tw-h-44 tw-w-32 tw-rounded tw-border tw-border-slate-200 tw-object-cover tw-shadow-sm"
      onError={function () {
        setFailed(true);
      }}
    />
  );
}
