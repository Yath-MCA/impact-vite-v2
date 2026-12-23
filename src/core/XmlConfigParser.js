import { getAttrMap, parseXmlString } from '../utils/xmlHelpers';

export class XmlConfigParser {
  parse(xmlText) {
    const doc = parseXmlString(xmlText);
    return this.nodeToObject(doc.documentElement);
  }

  nodeToObject(node) {
    const obj = {
      tag: node.tagName,
      attrs: getAttrMap(node),
      children: [],
    };
    for (let i = 0; i < node.children.length; i += 1) {
      obj.children.push(this.nodeToObject(node.children[i]));
    }
    return obj;
  }
}
