import envConfig from '@env';

function runtimeBucketUrl() {
  if (typeof window !== 'undefined' && window.ENV && window.ENV.BUCKET_URL) {
    return window.ENV.BUCKET_URL;
  }
  return (envConfig && envConfig.BUCKET_URL) || '';
}

export function resolveCoverName(response) {
  const data = response || {};
  const titleInfo = data.titleinfo || {};
  return titleInfo.cover || data.supplematerialcover || data.journalid || '';
}

export function buildCoverUrl(response, client) {
  const data = response || {};
  const name = String(resolveCoverName(data) || '').trim();
  const clientName = String(client || data.client || data.impact && data.impact.client || '').trim();
  if (!name || !clientName) return '';
  const bucket = String(runtimeBucketUrl()).replace(/\/+$/, '/');
  const fileName = /\.(png|jpe?g|gif|webp)$/i.test(name) ? name : name + '.png';
  return bucket + '_SUPPORT_FILES/' + clientName.toUpperCase() + '/cover/' + fileName;
}
