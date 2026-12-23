import { BASE_URL } from '../config/gridConfig';
import { XmlConfigParser } from '../core/XmlConfigParser';

const parser = new XmlConfigParser();

export async function fetchXmlConfig(filename) {
  const url = `${BASE_URL}config/${filename}`;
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
