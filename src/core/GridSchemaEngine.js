/**
 * Framework-agnostic ES6 engine for dynamic AG Grid colDefs.
 * Performs recursive dot-notation extraction & client-side sorting (MongoDB 3.6 safe).
 */
export class GridSchemaEngine {
  constructor({
    globalIgnore = [],
    globalDateIso = ['timeiso_c', 'timeiso_u'],
    globalDateCols = ['timeiso'],
    autoDetectIsoSuffix = true,
  } = {}) {
    this.globalIgnore = Array.from(new Set(globalIgnore));
    this.globalDateIso = Array.from(new Set(globalDateIso));
    this.globalDateCols = Array.from(new Set(globalDateCols));
    this.autoDetectIsoSuffix = autoDetectIsoSuffix;
  }

  static isPlainObject(val) {
    return (
      val !== null &&
      typeof val === 'object' &&
      !Array.isArray(val) &&
      !(val instanceof Date)
    );
  }

  static unwrapMongoValue(value) {
    if (value === null || value === undefined) return value;
    if (typeof value === 'object' && !Array.isArray(value)) {
      if ('$date' in value) return value.$date;
      if ('$numberLong' in value) return Number(value.$numberLong);
      if ('$oid' in value) return value.$oid;
    }
    return value;
  }

  static toHeaderName(field) {
    return field
      .replace(/\./g, ' › ')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  extractUniqueKeys(rows = []) {
    const keySet = new Set();
    const walk = (obj, prefix = '') => {
      if (!GridSchemaEngine.isPlainObject(obj)) return;
      for (const [k, v] of Object.entries(obj)) {
        const path = prefix ? `${prefix}.${k}` : k;
        if (GridSchemaEngine.isPlainObject(v)) {
          if ('$date' in v || '$numberLong' in v || '$oid' in v) {
            keySet.add(path);
          } else {
            walk(v, path);
          }
        } else {
          keySet.add(path);
        }
      }
    };
    rows.forEach((row) => walk(row));
    return Array.from(keySet).sort((a, b) => a.localeCompare(b));
  }

  isDateField(field) {
    const explicit =
      this.globalDateIso.includes(field) || this.globalDateCols.includes(field);
    if (!this.autoDetectIsoSuffix) return explicit;
    return (
      explicit ||
      field.endsWith('_iso') ||
      field.endsWith('iso_c') ||
      field.endsWith('iso_u')
    );
  }

  buildColDefs(rows = [], collectionIgnore = []) {
    const ignoreSet = new Set([...this.globalIgnore, ...collectionIgnore]);
    return this.extractUniqueKeys(rows)
      .filter((field) => !ignoreSet.has(field))
      .map((field) => {
        const isDate = this.isDateField(field);
        const colDef = {
          field,
          headerName: GridSchemaEngine.toHeaderName(field),
          sortable: true,
          resizable: true,
          minWidth: 150,
          filter: isDate ? 'agDateColumnFilter' : 'agTextColumnFilter',
          valueGetter: (params) => {
            const parts = field.split('.');
            let curr = params.data;
            for (const p of parts) {
              if (curr === null || curr === undefined) return undefined;
              curr = curr[p];
            }
            return GridSchemaEngine.unwrapMongoValue(curr);
          },
        };

        if (isDate) {
          colDef.filterParams = {
            browserDatePicker: true,
            comparator: (filterLocalDateAtMidnight, cellValue) => {
              if (!cellValue) return -1;
              const d = new Date(cellValue);
              if (Number.isNaN(d.getTime())) return -1;
              const norm = new Date(d.getFullYear(), d.getMonth(), d.getDate());
              if (norm < filterLocalDateAtMidnight) return -1;
              if (norm > filterLocalDateAtMidnight) return 1;
              return 0;
            },
          };
          colDef.valueFormatter = (p) => {
            if (!p.value) return '';
            const d = new Date(p.value);
            return Number.isNaN(d.getTime()) ? String(p.value) : d.toLocaleString();
          };
        } else {
          colDef.valueFormatter = (p) => {
            if (Array.isArray(p.value)) return p.value.join(', ');
            return p.value ?? '';
          };
        }
        return colDef;
      });
  }
}
