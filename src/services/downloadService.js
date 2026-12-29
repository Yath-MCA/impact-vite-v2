import apiService, { API_ENDPOINTS } from '../api/apiService';
import envConfig from '@env';

const ACTIONS = {
  Help_Guide_pdf: { file: 'IMPACT_Help_Guide.pdf', client: true },
  Help_FAQ_pdf: { file: 'IMPACT_FAQ.pdf', client: true },
  Equation_Help_pdf: { file: 'IMPACT_Equation_Help_Guide.pdf', client: false },
  Help_Guide_Cleanup_pdf: { file: 'IMPACT_Help_Guide_Cleanup.pdf', client: false },
  tips_tricks_pdf: { file: 'IMPACT_Tips_and_Tricks.pdf', client: true, clients: ['LWW'] },
};

const WORKFLOW_ACTIONS = new Set([
  'i_track_pdf', 'track_pdf', 'proof_pdf', 'book_proof', 'ce_track_pdf',
  'xml', 'Generate_XML', 're-gen-xml', 're-gen-xml-full', 'package',
]);

export const DOWNLOAD_ACTIONS = Object.freeze([
  ...Object.keys(ACTIONS), ...Array.from(WORKFLOW_ACTIONS),
]);

function joinUrl(base, path) { return String(base || '').replace(/\/+$/, '') + '/' + String(path || '').replace(/^\/+/, ''); }

export function getDownloadContext(response, options) {
  const data = response || {}; const opts = options || {}; const impact = data.impact || {};
  return Object.assign({}, data, opts, {
    client: opts.client || impact.client || data.client || '',
    docId: opts.docId || data.docid || data._id || '',
    projectName: opts.projectName || data.projectname || impact.projectname || '',
    role: opts.role || data.role || '',
  });
}

function buildSupportRequest(action, context) {
  const config = ACTIONS[action]; if (!config) return null;
  if (config.clients && config.clients.indexOf(String(context.client || '').toUpperCase()) === -1) return null;
  const client = config.client ? String(context.client || 'COMMON').toUpperCase() : 'COMMON';
  const folder = '_SUPPORT_FILES/' + client; const file = config.file;
  const bucket = typeof window !== 'undefined' && window.ENV && window.ENV.BUCKET_URL
    ? window.ENV.BUCKET_URL
    : envConfig.BUCKET_URL;
  const filePath = joinUrl(bucket, folder + '/' + file);
  const url = apiService.buildUrl(API_ENDPOINTS.FILE_DOWNLOAD) + '?appkey=xmleditor&file_sn=' + encodeURIComponent(file) + '&docid=' + encodeURIComponent(folder) + '&file_on=' + encodeURIComponent(file);
  return { action, file, filePath, url };
}

function buildWorkflowRequest(action, context) {
  const docId = context.docId; const project = context.projectName; if (!docId || !project) return null;
  let file = project + '.pdf'; let output = file;
  const generatedPdf = context.generatedPdf || context.I_rGEN_PDF || 'i_track_pdf';
  const generatedXml = context.generatedXml || context.I_rGEN_XML || 'xml';
  if (action === 'ce_track_pdf') { file = 'CE_' + file; output = file; }
  if (action === 'i_track_pdf' || action === 'track_pdf' || action === generatedPdf) {
    file = docId + '_updated_correction.pdf'; output = project + '_updated_correction.pdf';
  }
  if (action === 'xml' || action === 'Generate_XML' || action === 're-gen-xml' || action === 're-gen-xml-full' || action === generatedXml) {
    file = docId + '_updated.xml'; output = project + '.xml';
  }
  if (action === 'package') { file = docId + '_updated_correction.pdf'; output = project + '_updated_correction.pdf'; }
  if (action === 'book_proof') {
    file = context.bookFile || context.bookProofFile || file;
    output = file;
  }
  const url = apiService.buildUrl(API_ENDPOINTS.FILE_DOWNLOAD) + '?appkey=xmleditor&file_sn=' + encodeURIComponent(file) + '&docid=' + encodeURIComponent(docId) + '&file_on=' + encodeURIComponent(output);
  const bucket = typeof window !== 'undefined' && window.ENV && window.ENV.BUCKET_URL
    ? window.ENV.BUCKET_URL
    : envConfig.BUCKET_URL;
  return { action, file, filePath: joinUrl(bucket, docId + '/' + file), url };
}

export function buildDownloadRequest(action, response, options) {
  const context = getDownloadContext(response, options);
  if (action === 'package') {
    if (!context.docId) return null;
    const endpoint = API_ENDPOINTS.ZIP_DOWNLOAD + '?appkey=xmleditor&docid=' + encodeURIComponent(context.docId) + '&type=package';
    return { action, file: context.docId + '.zip', filePath: '', url: apiService.buildUrl(endpoint) };
  }
  return buildSupportRequest(action, context) || (WORKFLOW_ACTIONS.has(action) ? buildWorkflowRequest(action, context) : null);
}

export function openDownloadRequest(request) {
  if (!request || !request.url || typeof window === 'undefined') return false;
  return Boolean(window.open(request.url, '_blank', 'noopener'));
}

export function downloadFile(action, response, options) {
  const cached = getCachedDownloadRequest(action, response, options);
  const request = cached || buildDownloadRequest(action, response, options);
  if (!cached) cacheDownloadRequest(action, request, response, options);
  const opened = openDownloadRequest(request);
  if (opened) recordDownload(action, response, options);
  return opened;
}
export function downloadLandingFile(fileKey, response, options) { return downloadFile(fileKey, response, options); }

function cacheKey(action, context) {
  return 'impact:download:' + action + ':' + (context.docId || context.projectName || 'shared');
}

export function getCachedDownloadRequest(action, response, options) {
  if (typeof sessionStorage === 'undefined') return null;
  const context = getDownloadContext(response, options);
  try { const value = sessionStorage.getItem(cacheKey(action, context)); return value ? JSON.parse(value) : null; } catch (_error) { return null; }
}

export function cacheDownloadRequest(action, request, response, options) {
  if (!request || typeof sessionStorage === 'undefined') return request;
  const context = getDownloadContext(response, options);
  try { sessionStorage.setItem(cacheKey(action, context), JSON.stringify(request)); } catch (_error) { /* restricted storage */ }
  return request;
}

export async function recordDownload(action, response, options) {
  const context = getDownloadContext(response, options);
  try {
    return await apiService.makeRequest(API_ENDPOINTS.UPDATE_INSERT, {
      tbl: 'UserPreference', downloadstatus: true, pdftype: action,
      page: context.page || 'landing', recordtype: 'pdf_download', docid: context.docId,
    });
  } catch (_error) { return null; }
}

export function downloadZip(type, response, options) {
  const context = getDownloadContext(response, options); if (!context.docId) return false;
  const endpoint = API_ENDPOINTS.ZIP_DOWNLOAD + '?appkey=xmleditor&docid=' + encodeURIComponent(context.docId) + '&type=' + encodeURIComponent(type || 'package');
  return openDownloadRequest({ url: apiService.buildUrl(endpoint) });
}
