export type NodeType = 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null';

export interface TreeNode {
  id: string;
  key: string;
  value: unknown;
  type: NodeType;
  depth: number;
  path: string;
  childCount?: number;
  isExpanded?: boolean;
  isHighlighted?: boolean;
}

export interface FlattenedNode extends TreeNode {
  parentId: string | null;
  hasChildren: boolean;
}
