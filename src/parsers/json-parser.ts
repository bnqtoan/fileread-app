import { TreeNode, NodeType, FlattenedNode } from '../types/tree-node';

function getType(value: unknown): NodeType {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  const type = typeof value;
  if (type === 'object') return 'object';
  if (type === 'string') return 'string';
  if (type === 'number') return 'number';
  if (type === 'boolean') return 'boolean';
  return 'string';
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export function parseJsonToTree(
  data: unknown,
  key: string = 'root',
  depth: number = 0,
  path: string = ''
): TreeNode {
  const type = getType(data);
  const currentPath = path ? `${path}.${key}` : key;

  const node: TreeNode = {
    id: generateId(),
    key,
    value: data,
    type,
    depth,
    path: currentPath,
    isExpanded: depth < 2, // Auto-expand first 2 levels
  };

  if (type === 'object' && data !== null) {
    const obj = data as Record<string, unknown>;
    node.childCount = Object.keys(obj).length;
  } else if (type === 'array') {
    node.childCount = (data as unknown[]).length;
  }

  return node;
}

export function flattenTree(
  data: unknown,
  expandedIds: Set<string>,
  key: string = 'root',
  depth: number = 0,
  path: string = '',
  parentId: string | null = null
): FlattenedNode[] {
  const type = getType(data);
  const currentPath = path ? `${path}.${key}` : key;
  const id = `${currentPath}-${depth}`;

  const hasChildren = type === 'object' || type === 'array';
  const isExpanded = expandedIds.has(id);

  const node: FlattenedNode = {
    id,
    key,
    value: hasChildren ? null : data,
    type,
    depth,
    path: currentPath,
    parentId,
    hasChildren,
    isExpanded,
    childCount: hasChildren
      ? type === 'array'
        ? (data as unknown[]).length
        : Object.keys(data as object).length
      : undefined,
  };

  const result: FlattenedNode[] = [node];

  if (hasChildren && isExpanded) {
    if (type === 'array') {
      (data as unknown[]).forEach((item, index) => {
        result.push(
          ...flattenTree(item, expandedIds, `[${index}]`, depth + 1, currentPath, id)
        );
      });
    } else if (type === 'object' && data !== null) {
      Object.entries(data as Record<string, unknown>).forEach(([k, v]) => {
        result.push(...flattenTree(v, expandedIds, k, depth + 1, currentPath, id));
      });
    }
  }

  return result;
}

export function getValueAtPath(data: unknown, path: string): unknown {
  const parts = path.split('.').slice(1); // Remove 'root'
  let current = data;

  for (const part of parts) {
    if (current === null || current === undefined) return undefined;

    // Handle array index notation [n]
    const arrayMatch = part.match(/^\[(\d+)\]$/);
    if (arrayMatch) {
      const index = parseInt(arrayMatch[1], 10);
      if (Array.isArray(current)) {
        current = current[index];
      } else {
        return undefined;
      }
    } else {
      current = (current as Record<string, unknown>)[part];
    }
  }

  return current;
}

export function formatValue(value: unknown, type: NodeType): string {
  switch (type) {
    case 'string':
      return `"${value}"`;
    case 'null':
      return 'null';
    case 'boolean':
      return value ? 'true' : 'false';
    case 'number':
      return String(value);
    case 'object':
      return '{...}';
    case 'array':
      return '[...]';
    default:
      return String(value);
  }
}
