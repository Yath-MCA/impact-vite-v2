import defaultClient from './default';

import acsJournal from './journals/acs';
import brillJournal from './journals/brill';
import intellectJournal from './journals/intellect';
import lwwJournal from './journals/lww';
import medknowJournal from './journals/medknow';
import nihrJournal from './journals/nihr';
import oupJournal from './journals/oup';
import plosJournal from './journals/plos';
import tnfjournals from './journals/tnfjournals';

import lseBook from './books/lse';
import ohoBook from './books/oho';
import osoBook from './books/oso';
import oxmedoBook from './books/oxmedo';
import tnfBook from './books/tnf';

export const CLIENT_REGISTRY = {
  journals: {
    acs: acsJournal,
    brill: brillJournal,
    intellect: intellectJournal,
    lww: lwwJournal,
    medknow: medknowJournal,
    nihr: nihrJournal,
    oup: oupJournal,
    plos: plosJournal,
    tnfjournals: tnfjournals,
  },
  books: {
    lse: lseBook,
    oho: ohoBook,
    oso: osoBook,
    oxmedo: oxmedoBook,
    tnf: tnfBook,
  },
};

function normalizeType(pubType) {
  const val = String(pubType || '').toLowerCase();
  if (val === 'book' || val === 'books') return 'books';
  return 'journals';
}

export function resolveClient(clientKey, pubType) {
  const key = String(clientKey || 'default').toLowerCase();
  const type = normalizeType(pubType);
  const bucket = CLIENT_REGISTRY[type] || {};
  const matched =
    bucket[key] ||
    CLIENT_REGISTRY.journals[key] ||
    CLIENT_REGISTRY.books[key] ||
    {};

  return Object.assign({}, defaultClient, matched, {
    clientKey: key,
    pubType: type,
    theme: Object.assign({}, defaultClient.theme, matched.theme),
    logo: Object.assign({}, defaultClient.logo, matched.logo),
    footer: Object.assign({}, defaultClient.footer, matched.footer),
  });
}
