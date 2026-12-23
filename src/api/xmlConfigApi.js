import { XmlConfigParser } from '../core/XmlConfigParser';

const parser = new XmlConfigParser();

function getAppBasePath() {
  if (typeof document === 'undefined') return '/';

  const script = Array.from(
    document.querySelectorAll('script[src]')
  ).find((element) => {
    const src = element.getAttribute('src') || '';
    return src.includes('/assets/');
  });

  if (!script) return '/';

  const scriptUrl = new URL(script.src, window.location.href);
  const assetsIndex = scriptUrl.pathname.indexOf('/assets/');

  if (assetsIndex === -1) return '/';

  const appPath = scriptUrl.pathname.slice(0, assetsIndex);
  return appPath ? `${appPath}/` : '/';
}

export async function fetchXmlConfig(filename) {
  const url = `${getAppBasePath()}config/${filename}`;

  const res = await fetch(url, { cache: 'no-cache' });

  if (!res.ok) {
    throw new Error(`Failed to load XML config: ${url}`);
  }

  const xmlText = await res.text();
  return parser.parse(xmlText);
}

export async function loadAllXmlConfigs() {
  const [workflow, permissions, editorMenus] = await Promise.all([
    fetchXmlConfig('workflow-rules.xml'),
    fetchXmlConfig('role-permissions.xml'),
    fetchXmlConfig('editor-menus.xml'),
  ]);

  return { workflow, permissions, editorMenus };
}
