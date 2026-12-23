import React, { createContext, useEffect, useState } from 'react';
import { loadAllXmlConfigs } from '../api/xmlConfigApi';

export const XmlConfigContext = createContext({
  configs: null,
  loading: true,
  error: '',
});

export function XmlConfigProvider({ children }) {
  const [state, setState] = useState({
    configs: null,
    loading: true,
    error: '',
  });

  useEffect(() => {
    let active = true;
    loadAllXmlConfigs()
      .then((configs) => {
        if (active) setState({ configs, loading: false, error: '' });
      })
      .catch((err) => {
        if (active) {
          setState({ configs: null, loading: false, error: err.message });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <XmlConfigContext.Provider value={state}>
      {children}
    </XmlConfigContext.Provider>
  );
}
