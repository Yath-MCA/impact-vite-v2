export function parseXmlString(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  const parseError = doc.querySelector('parsererror');
  if (parseError) {
    throw new Error(`XML parse error: ${parseError.textContent}`);
  }
  return doc;
}

export function getAttrMap(el) {
  const map = {};
  if (!el?.attributes) return map;
  for (let i = 0; i < el.attributes.length; i += 1) {
    const attr = el.attributes[i];
    map[attr.name] = attr.value;
  }
  return map;
}
