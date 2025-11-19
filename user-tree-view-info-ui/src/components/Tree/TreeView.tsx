import TreeNode from "./TreeNode";
import type { TreeViewProps } from "../../interface/types";

export const TreeView = ({ data, onSelect, selectedNodeId }: TreeViewProps) => (
  <ul style={{ listStyle: "none", paddingLeft: 0 }}>
    {data.map((node) => (
      <TreeNode key={node.id} node={node} onSelect={onSelect} selectedNodeId={selectedNodeId} level={0} />
    ))}
  </ul>
);
