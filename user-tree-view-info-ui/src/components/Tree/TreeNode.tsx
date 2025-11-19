import React, { useState, useCallback } from "react";
import ChevronIcon from "./ChevronIcon";
import type { TreeNodeComponentProps } from "../../interface/types";

const TreeNode = ({ node, onSelect, selectedNodeId, level }: TreeNodeComponentProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((prev) => !prev);
  }, []);

  const handleSelect = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(node);
  }, [node, onSelect]);

  const hasChildren = node.children && node.children.length > 0;

  return (
    <li style={{ paddingLeft: level * 16 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          background: node.id === selectedNodeId ? "#e3f2fd" : "transparent",
          borderRadius: 4,
          padding: "2px 8px",
        }}
        onClick={handleSelect}
      >
        {hasChildren && (
          <span onClick={handleToggle} style={{ marginRight: 4 }}>
            <ChevronIcon expanded={expanded} />
          </span>
        )}
        {!hasChildren && <span style={{ width: 16, display: "inline-block" }} />}
        <span>{node.name}</span>
      </div>
      {hasChildren && expanded && (
        <ul style={{ listStyle: "none", margin: 0, paddingLeft: 8 }}>
          {node.children!.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              onSelect={onSelect}
              selectedNodeId={selectedNodeId}
              level={level + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default TreeNode;
