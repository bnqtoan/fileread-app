import {
  parseCsv,
  getCellValue,
  getRow,
  getColumn,
  rowToObject,
  formatRowAsCsv,
} from '../csv-parser';

describe('csv-parser', () => {
  describe('parseCsv', () => {
    it('parses simple CSV with headers', () => {
      const csv = 'name,age,city\nJohn,30,NYC\nJane,25,LA';
      const result = parseCsv(csv);

      expect(result.headers).toEqual(['name', 'age', 'city']);
      expect(result.rows).toHaveLength(2);
      expect(result.rowCount).toBe(2);
      expect(result.columnCount).toBe(3);
    });

    it('parses CSV without headers', () => {
      const csv = 'John,30,NYC\nJane,25,LA';
      const result = parseCsv(csv, { hasHeader: false });

      expect(result.headers).toEqual(['Column 1', 'Column 2', 'Column 3']);
      expect(result.rows).toHaveLength(2);
    });

    it('handles quoted values', () => {
      const csv = 'name,description\nJohn,"Hello, World"';
      const result = parseCsv(csv);

      expect(result.rows[0][1]).toBe('Hello, World');
    });

    it('handles empty CSV', () => {
      const result = parseCsv('');

      expect(result.headers).toEqual([]);
      expect(result.rows).toEqual([]);
      expect(result.rowCount).toBe(0);
    });

    it('handles single row', () => {
      const csv = 'name,age\nJohn,30';
      const result = parseCsv(csv);

      expect(result.rowCount).toBe(1);
      expect(result.rows[0]).toEqual(['John', '30']);
    });

    it('skips empty lines', () => {
      const csv = 'name,age\n\nJohn,30\n\nJane,25\n';
      const result = parseCsv(csv);

      expect(result.rowCount).toBe(2);
    });

    it('handles custom delimiter', () => {
      const csv = 'name;age;city\nJohn;30;NYC';
      const result = parseCsv(csv, { delimiter: ';' });

      expect(result.headers).toEqual(['name', 'age', 'city']);
      expect(result.rows[0]).toEqual(['John', '30', 'NYC']);
    });
  });

  describe('getCellValue', () => {
    const csv = 'name,age\nJohn,30\nJane,25';
    const data = parseCsv(csv);

    it('gets valid cell value', () => {
      expect(getCellValue(data, 0, 0)).toBe('John');
      expect(getCellValue(data, 0, 1)).toBe('30');
      expect(getCellValue(data, 1, 0)).toBe('Jane');
    });

    it('returns undefined for invalid row', () => {
      expect(getCellValue(data, -1, 0)).toBeUndefined();
      expect(getCellValue(data, 100, 0)).toBeUndefined();
    });

    it('returns undefined for invalid column', () => {
      expect(getCellValue(data, 0, -1)).toBeUndefined();
      expect(getCellValue(data, 0, 100)).toBeUndefined();
    });
  });

  describe('getRow', () => {
    const csv = 'name,age\nJohn,30\nJane,25';
    const data = parseCsv(csv);

    it('gets valid row', () => {
      expect(getRow(data, 0)).toEqual(['John', '30']);
      expect(getRow(data, 1)).toEqual(['Jane', '25']);
    });

    it('returns undefined for invalid row', () => {
      expect(getRow(data, -1)).toBeUndefined();
      expect(getRow(data, 100)).toBeUndefined();
    });
  });

  describe('getColumn', () => {
    const csv = 'name,age\nJohn,30\nJane,25';
    const data = parseCsv(csv);

    it('gets valid column', () => {
      expect(getColumn(data, 0)).toEqual(['John', 'Jane']);
      expect(getColumn(data, 1)).toEqual(['30', '25']);
    });

    it('returns empty array for invalid column', () => {
      expect(getColumn(data, -1)).toEqual([]);
      expect(getColumn(data, 100)).toEqual([]);
    });
  });

  describe('rowToObject', () => {
    const csv = 'name,age,city\nJohn,30,NYC';
    const data = parseCsv(csv);

    it('converts row to object', () => {
      const obj = rowToObject(data, 0);
      expect(obj).toEqual({
        name: 'John',
        age: '30',
        city: 'NYC',
      });
    });

    it('returns undefined for invalid row', () => {
      expect(rowToObject(data, 100)).toBeUndefined();
    });
  });

  describe('formatRowAsCsv', () => {
    it('formats simple row', () => {
      const result = formatRowAsCsv(['name', 'age'], ['John', '30']);
      expect(result).toBe('name,age\nJohn,30');
    });

    it('escapes commas', () => {
      const result = formatRowAsCsv(['name'], ['Hello, World']);
      expect(result).toBe('name\n"Hello, World"');
    });

    it('escapes quotes', () => {
      const result = formatRowAsCsv(['name'], ['Say "Hello"']);
      expect(result).toBe('name\n"Say ""Hello"""');
    });

    it('escapes newlines', () => {
      const result = formatRowAsCsv(['name'], ['Line1\nLine2']);
      expect(result).toBe('name\n"Line1\nLine2"');
    });
  });
});
