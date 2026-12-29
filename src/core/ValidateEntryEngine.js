const MONTHS = [
    '',
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

export class ValidateEntryEngine {
    constructor(baseUrl) {
        this.baseUrl = baseUrl || this.getAppBasePath();
    }

    getAppBasePath() {
        const configured = import.meta.env.VITE_BASE_PATH;
        if (configured) return configured.replace(/\/$/, '') + '/';
        if (typeof window !== 'undefined') {
            const contexts = ['/react-app', '/vite', '/impact_vite_new'];
            const pathname = window.location.pathname;
            const context = contexts.find(function (candidate) {
                return pathname === candidate || pathname.indexOf(candidate + '/') === 0;
            });
            if (context) return context + '/';
        }
        return '/';
    }

    hasToc(resData) {
        return Boolean(
            resData && Array.isArray(resData.tocsection) && resData.tocsection.length > 0
        );
    }

    isBook(resData) {
        const raw =
            resData && resData.type ?
            resData.type :
            resData && resData.impact && resData.impact.type ?
            resData.impact.type :
            '';
        const value = String(raw).toLowerCase();
        return value === 'book' || value === 'books';
    }

    publicationDate(resData) {
        const day = resData && resData.pubdateday ? String(resData.pubdateday) : '';
        const month = MONTHS[parseInt(resData && resData.pubdatemonth, 10)] || '';
        const year = resData && resData.pubdateyear ? String(resData.pubdateyear) : '';
        return [day, month, year].filter(Boolean).join(' ');
    }

    renderFacts(resData, book) {
        const impact = (resData && resData.impact) || {};
        if (book) {
            return [
                ['Book Title', impact.projecttitle || resData.issuetitle || impact.doctitle || ''],
                [
                    'Book Subtitle',
                    impact.shorttitle && impact.shorttitle !== impact.projecttitle ?
                    impact.shorttitle :
                    '',
                ],
                ['ISBN', impact.identifier || resData.journalid || ''],
            ].filter(function(fact) {
                return Boolean(fact[1]);
            });
        }
        return [
            ['Issue title', resData.issuetitle || impact.projecttitle || ''],
            ['Journal ID', resData.journalid || ''],
            ['Volume', resData.volume || ''],
            ['Issue', resData.issue || ''],
            ['Publication date', this.publicationDate(resData)],
            ['ISSN (ppub)', resData.issnppub || ''],
            ['ISSN (epub)', resData.issnepub || ''],
        ].filter(function(fact) {
            return Boolean(fact[1]);
        });
    }

    renderCoverName(resData) {
        const impact = (resData && resData.impact) || {};
        const raw = resData.supplematerialcover ||  resData.journalid || '';
        return String(raw).replace(/\.(png|jpg|jpeg)$/i, '');
    }

    contentsHeading(resData) {
        if (!resData) return '';
        return (
            resData.issuetitle ||
            (resData.impact && (resData.impact.projecttitle || resData.impact.doctitle)) ||
            resData.projecttitle ||
            ''
        );
    }

    sectionLabel(section) {
        const firstContent = section && section.toccontent && section.toccontent[0];
        const result1 = firstContent && typeof firstContent === 'object' ? firstContent.docnumber : '';
        const result2 = (section && (section.toctitle || section.subject || section.doctype)) || '';
        return result1 ? result1 : result2;
    }

    lookupById(map, id) {
        if (!map || typeof map !== 'object') return '';
        if (Object.prototype.hasOwnProperty.call(map, id) && map[id]) {
            return map[id];
        }
        const zipId = id + '.zip';
        if (Object.prototype.hasOwnProperty.call(map, zipId) && map[zipId]) {
            return map[zipId];
        }
        return '';
    }

    contentId(rawValue) {
        if (rawValue && typeof rawValue === 'object') {
            return String(
                rawValue.zipname ||
                rawValue.basename ||
                rawValue.id ||
                rawValue.docid ||
                rawValue.file ||
                rawValue.zip ||
                ''
            ).replace(/\.zip$/i, '');
        }
        return String(rawValue || '').replace(/\.zip$/i, '');
    }

    contentTitle(resData, id, rawValue) {
        if (rawValue && typeof rawValue === 'object') {
            const objectTitle =
                rawValue.doctitle ||
                rawValue.title ||
                rawValue.articletitle ||
                rawValue.chaptertitle;
            if (objectTitle) return String(objectTitle);
        }
        const maps = [
            resData.articletitles,
            resData.articletitle,
            resData.chaptertitles,
            resData.chaptertitle,
            resData.titles,
        ];
        for (let i = 0; i < maps.length; i += 1) {
            const mapped = this.lookupById(maps[i], id);
            if (mapped && typeof mapped !== 'object') {
                return String(mapped);
            }
        }
        return id;
    }

    contentDetails(rawValue) {
        if (!rawValue || typeof rawValue !== 'object') return [];

        const details = [];
        if (rawValue.doi) details.push(String(rawValue.doi));
        if (rawValue.docdoi) details.push(String(rawValue.docdoi));
        if (rawValue.doctype) details.push(String(rawValue.doctype));

        const firstPage = rawValue.fpage ? String(rawValue.fpage) : '';
        const lastPage = rawValue.lpage ? String(rawValue.lpage) : '';
        if (firstPage && lastPage) {
            details.push(firstPage + '\u2013' + lastPage);
        } else if (firstPage || lastPage) {
            details.push(firstPage || lastPage);
        }

        return details;
    }

    authorEntry(resData, id) {
        const links = this.lookupById(resData.allrolelinks, id);
        if (links && links.length) {
            for (let i = 0; i < links.length; i += 1) {
                if (links[i] && String(links[i].role || '').toLowerCase() === 'author') {
                    return links[i];
                }
            }
        }

        // Current Java responses embed role links on each toccontent item.
        // Retain allrolelinks above for legacy publication responses.
        const content = this.findContent(resData, id);
        const urls = content && Array.isArray(content.urls) ? content.urls : [];
        for (let i = 0; i < urls.length; i += 1) {
            if (urls[i] && String(urls[i].role || '').toLowerCase() === 'author') {
                return urls[i];
            }
        }
        return null;
    }

    findContent(resData, id) {
        const sections = resData && Array.isArray(resData.tocsection) ? resData.tocsection : [];
        for (let i = 0; i < sections.length; i += 1) {
            const content = sections[i] && sections[i].toccontent;
            if (!Array.isArray(content)) continue;
            for (let j = 0; j < content.length; j += 1) {
                if (this.contentId(content[j]) === id) return content[j];
            }
        }
        return null;
    }

    articleStatus(resData, id) {
        const mapped = this.lookupById(resData.articlestatus, id);
        if (mapped) return mapped;
        const author = this.authorEntry(resData, id);
        if (author && author.status) return author.status;
        return 'Ready To Proof';
    }

    canOpenStatus(status) {
        const value = String(status || '').toLowerCase();
        return value === 'ready to proof' || value === 'active';
    }

    displayStatus(status) {
        const value = String(status || '').toLowerCase();
        if (!value || value === 'active' || value === 'ready to proof') {
            return 'Ready To Proof';
        }
        if (value === 'submitted' || value === 'signoff' || value === 'deactive') {
            return 'Submitted';
        }
        return String(status);
    }

    proofHref(link) {
        const href = String(link || '').trim();
        if (!href) return '';
        if (/^https?:\/\//i.test(href)) {
            return href;
        }
        if (href.indexOf(this.baseUrl) === 0) {
            return href;
        }
        if (href.charAt(0) === '?') {
            return this.baseUrl + 'validate' + href;
        }
        return this.baseUrl + href.replace(/^\/+/, '');
    }

    authorLink(resData, id) {
        const author = this.authorEntry(resData, id);
        if (!author || !this.canOpenStatus(this.articleStatus(resData, id))) {
            return '';
        }
        return this.proofHref(author.link || '');
    }

    contentRows(resData) {
        const sections = resData.tocsection;
        if (!Array.isArray(sections) || !sections.length) return [];

        const rows = [];
        const self = this;
        sections.forEach(function(section) {
            const content = section.toccontent || {};
            Object.keys(content)
                .sort(function(a, b) {
                    return Number(a) - Number(b);
                })
                .forEach(function(key) {
                    const rawValue = content[key];
                    const id = self.contentId(rawValue);
                    if (!id) return;
                    rows.push({
                        subject: self.sectionLabel(section),
                        title: self.contentTitle(resData, id, rawValue),
                        details: self.contentDetails(rawValue),
                        status: self.displayStatus(self.articleStatus(resData, id)),
                        link: self.authorLink(resData, id),
                    });
                });
        });
        return rows;
    }

    renderRows(resData, book) {
        const rows = this.contentRows(resData);
        if (!book) return rows;
        return rows.map(function(row, index) {
            return {
                subject: 'Chapter ' + (index + 1),
                title: row.title,
                details: row.details,
                status: row.status,
                link: row.link,
            };
        });
    }
}

export const validateEntryEngine = new ValidateEntryEngine();
