import { flattenTree, getValueAtPath, formatValue } from '../json-parser';

describe('json-parser', () => {
  describe('flattenTree', () => {
    it('flattens simple object', () => {
      const data = { name: 'John', age: 30 };
      const expanded = new Set(['root-0']);
      const nodes = flattenTree(data, expanded);

      expect(nodes).toHaveLength(3); // root + 2 children
      expect(nodes[0].key).toBe('root');
      expect(nodes[0].type).toBe('object');
    });

    it('respects expanded state', () => {
      const data = { nested: { deep: 'value' } };

      // Not expanded
      const collapsed = flattenTree(data, new Set());
      expect(collapsed).toHaveLength(1);

      // Expanded one level
      const expanded = flattenTree(data, new Set(['root-0']));
      expect(expanded).toHaveLength(2);

      // Expanded two levels
      const fullyExpanded = flattenTree(data, new Set(['root-0', 'root.nested-1']));
      expect(fullyExpanded).toHaveLength(3);
    });

    it('handles arrays', () => {
      const data = [1, 2, 3];
      const expanded = new Set(['root-0']);
      const nodes = flattenTree(data, expanded);

      expect(nodes).toHaveLength(4); // root + 3 items
      expect(nodes[0].type).toBe('array');
      expect(nodes[0].childCount).toBe(3);
    });

    it('handles mixed types', () => {
      const data = {
        string: 'hello',
        number: 42,
        boolean: true,
        null: null,
        array: [1, 2],
        object: { key: 'value' },
      };
      const expanded = new Set(['root-0']);
      const nodes = flattenTree(data, expanded);

      const types = nodes.slice(1).map(n => n.type);
      expect(types).toContain('string');
      expect(types).toContain('number');
      expect(types).toContain('boolean');
      expect(types).toContain('null');
      expect(types).toContain('array');
      expect(types).toContain('object');
    });

    it('generates correct paths', () => {
      const data = { user: { name: 'John' } };
      const expanded = new Set(['root-0', 'root.user-1']);
      const nodes = flattenTree(data, expanded);

      expect(nodes[0].path).toBe('root');
      expect(nodes[1].path).toBe('root.user');
      expect(nodes[2].path).toBe('root.user.name');
    });
  });

  describe('getValueAtPath', () => {
    const data = {
      user: {
        name: 'John',
        tags: ['admin', 'user'],
      },
    };

    it('gets nested value', () => {
      expect(getValueAtPath(data, 'root.user.name')).toBe('John');
    });

    it('gets array element', () => {
      expect(getValueAtPath(data, 'root.user.tags.[0]')).toBe('admin');
    });

    it('returns undefined for missing path', () => {
      expect(getValueAtPath(data, 'root.missing.path')).toBeUndefined();
    });
  });

  describe('formatValue', () => {
    it('formats string with quotes', () => {
      expect(formatValue('hello', 'string')).toBe('"hello"');
    });

    it('formats null', () => {
      expect(formatValue(null, 'null')).toBe('null');
    });

    it('formats boolean', () => {
      expect(formatValue(true, 'boolean')).toBe('true');
      expect(formatValue(false, 'boolean')).toBe('false');
    });

    it('formats number', () => {
      expect(formatValue(42, 'number')).toBe('42');
    });

    it('formats object placeholder', () => {
      expect(formatValue({}, 'object')).toBe('{...}');
    });

    it('formats array placeholder', () => {
      expect(formatValue([], 'array')).toBe('[...]');
    });
  });
});
