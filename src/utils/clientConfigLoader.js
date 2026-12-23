/**
 * Resolves merged client branding from public/config/{common,clients,sections}.json
 * using import.meta.env.BASE_URL (ES2019-safe).
 */
export function prefixAssetUrl(assetPath) {
  const raw = String(assetPath || '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  const base = import.meta.env.BASE_URL || '/';
  if (raw.indexOf(base) === 0) return raw;
  return base + raw.replace(/^\/+/, '');
}

export function resolveClientConfig(resData, commonJson, clientsJson, sectionsJson) {
  const common = commonJson || {};
  const clients = clientsJson || {};
  const sections = sectionsJson || {};

  const clientKey = String(
    (resData && (resData.client || (resData.impact && resData.impact.client))) || 'default'
  ).toLowerCase();

  const client = clients[clientKey] || clients.default || {};
  const navbarBase = common.navbar || {};
  const navbarClient = client.navbar || {};
  const navbar = Object.assign({}, navbarBase, navbarClient);

  const welcomeObj = common.welcome_heading || {};
  const welcomeHeading =
    client.welcome_heading ||
    welcomeObj.default ||
    welcomeObj.defualt ||
    'Welcome to IMPACT, an Online Proofing System';

  const instructionsKey = client.instructions_section || common.instructions_section;
  const disclaimerKey = client.disclaimer_section || common.disclaimer_section;
  const instructionsSection = instructionsKey ? sections[instructionsKey] : null;
  const disclaimerSection = disclaimerKey ? sections[disclaimerKey] : null;

  const extraSections = Array.isArray(client.extra_sections)
    ? client.extra_sections
    : Array.isArray(common.extra_sections)
    ? common.extra_sections
    : [];

  const thirdPartyHtml =
    extraSections.indexOf('third_party_plugins') !== -1 &&
    sections.third_party_plugins &&
    sections.third_party_plugins.html
      ? sections.third_party_plugins.html
      : client.extra_content || '';

  return {
    clientKey: clientKey,
    welcomeHeading: welcomeHeading,
    instructionsBody: client.instructions_body || '',
    instructionsSection: instructionsSection,
    disclaimerBody: client.disclaimer_body || '',
    disclaimerSecondPara: client.disclaimer_second_para || common.disclaimer_second_para || '',
    disclaimerSection: disclaimerSection,
    thirdPartyHtml: thirdPartyHtml,
    navbar: navbar,
    navbarTheme: navbar.theme || 'white',
  };
}

export function fetchLandingConfigs() {
  const base = import.meta.env.BASE_URL || '/';
  return Promise.all([
    fetch(base + 'config/common.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; }),
    fetch(base + 'config/clients.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; }),
    fetch(base + 'config/sections.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; }),
  ]).then(function (results) {
    return {
      common: results[0],
      clients: results[1],
      sections: results[2],
    };
  });
}
