import { useContext } from 'react';
import { XmlConfigContext } from '../context/XmlConfigContext';

export function useXmlConfig() {
  return useContext(XmlConfigContext);
}
