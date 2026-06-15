"use client";

// ============================================================
// DocForge — FlowchartView Component
// Interactive flowchart using @xyflow/react + dagre auto-layout
// ============================================================

import { useMemo, useCallback } from "react";
import {
  ReactFlow,
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { FlowNode, FlowEdge } from "@/lib/types";

interface FlowchartViewProps {
  data: {
    nodes: FlowNode[];
    edges: FlowEdge[];
  };
}

// Simple dagre layout function (no extra dependency needed for basic tree)
function layoutNodes(
  nodes: FlowNode[],
  edges: FlowEdge[]
): { nodes: Node[]; edges: Edge[] } {
  // Build adjacency list
  const children = new Map<string, string[]>();
  const parents = new Map<string, string[]>();
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  for (const e of edges) {
    if (!children.has(e.from)) children.set(e.from, []);
    children.get(e.from)!.push(e.to);
    if (!parents.has(e.to)) parents.set(e.to, []);
    parents.get(e.to)!.push(e.from);
  }

  // Find roots (nodes with no parents)
  const roots = nodes.filter((n) => !parents.has(n.id));
  const startIds = new Set(roots.map((n) => n.id));
  if (startIds.size === 0 && nodes.length > 0) startIds.add(nodes[0].id);

  // BFS to assign levels
  const levels = new Map<string, number>();
  const queue = [...startIds];
  for (const id of queue) {
    const level = levels.get(id) || 0;
    for (const child of children.get(id) || []) {
      if (!levels.has(child) || levels.get(child)! < level + 1) {
        levels.set(child, level + 1);
        queue.push(child);
      }
    }
  }

  // Also assign levels for disconnected nodes
  nodes.forEach((n) => {
    if (!levels.has(n.id)) levels.set(n.id, 0);
  });

  // Group by level
  const byLevel = new Map<number, string[]>();
  for (const [id, level] of levels) {
    if (!byLevel.has(level)) byLevel.set(level, []);
    byLevel.get(level)!.push(id);
  }

  const X_GAP = 220;
  const Y_GAP = 100;

  const layoutedNodes: Node[] = nodes.map((n) => {
    const level = levels.get(n.id) || 0;
    const sameLevel = byLevel.get(level) || [n.id];
    const idx = sameLevel.indexOf(n.id);
    return {
      id: n.id,
      data: { label: n.label },
      position: {
        x: level * X_GAP + 50,
        y: idx * Y_GAP - ((sameLevel.length - 1) * Y_GAP) / 2,
      },
      style: getNodeStyle(n.type),
      type: "default",
    };
  });

  const layoutedEdges: Edge[] = edges.map((e, i) => ({
    id: `e${i}`,
    source: e.from,
    target: e.to,
    label: e.label || "",
    animated: true,
    style: { stroke: "#94a3b8", strokeWidth: 2 },
    labelStyle: { fontSize: 11, fill: "#64748b" },
    labelBgStyle: { fill: "#fff", fillOpacity: 0.9 },
  }));

  return { nodes: layoutedNodes, edges: layoutedEdges };
}

function getNodeStyle(type: FlowNode["type"]): React.CSSProperties {
  const base: React.CSSProperties = {
    padding: "12px 20px",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    border: "2px solid",
    textAlign: "center",
    minWidth: 100,
  };
  switch (type) {
    case "start":
      return { ...base, background: "#dbeafe", borderColor: "#3b82f6", color: "#1e40af" };
    case "end":
      return { ...base, background: "#d1fae5", borderColor: "#10b981", color: "#065f46" };
    case "decision":
      return { ...base, background: "#fef3c7", borderColor: "#f59e0b", color: "#92400e", borderRadius: 4 };
    case "process":
    default:
      return { ...base, background: "#e2e8f0", borderColor: "#64748b", color: "#334155" };
  }
}

export default function FlowchartView({ data }: FlowchartViewProps) {
  const { nodes: rawNodes, edges: rawEdges } = data;

  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => layoutNodes(rawNodes, rawEdges),
    [rawNodes, rawEdges]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onResetLayout = useCallback(() => {
    const { nodes: ln, edges: le } = layoutNodes(rawNodes, rawEdges);
    setNodes(ln);
    setEdges(le);
  }, [rawNodes, rawEdges, setNodes, setEdges]);

  if (!rawNodes || rawNodes.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 text-slate-400 dark:text-slate-500">
        暂无流程图数据
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          🔀 流程图 — 可拖拽节点，滚轮缩放
        </span>
      </div>
      <div style={{ width: "100%", height: 500 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          attributionPosition="bottom-left"
        >
          <Background color="#e2e8f0" gap={20} />
          <Controls />
          <MiniMap
            nodeColor={(n) => {
              const t = rawNodes.find((rn) => rn.id === n.id)?.type;
              switch (t) {
                case "start": return "#3b82f6";
                case "end": return "#10b981";
                case "decision": return "#f59e0b";
                default: return "#94a3b8";
              }
            }}
            style={{ background: "#f8fafc" }}
          />
          <Panel position="top-right">
            <button
              onClick={onResetLayout}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm transition-colors"
            >
              🔄 重置布局
            </button>
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
}
