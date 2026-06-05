'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { PROJECT_TREE } from '@/lib/mock/tree'
import type { TreeNode } from '@/types'

interface TreeViewProps {
  onFinish?: () => void
}

export function TreeView({ onFinish }: TreeViewProps) {
  const [selectedId, setSelectedId] = useState<string>('root')

  function findNode(node: TreeNode, id: string): TreeNode | null {
    if (node.id === id) return node
    for (const child of node.children ?? []) {
      const found = findNode(child, id)
      if (found) return found
    }
    return null
  }

  const selected = findNode(PROJECT_TREE, selectedId)

  const nav = (
    <div className="app-nav">
      <div className="nav-tab">📋 Tablero</div>
      <div className="nav-tab act">🌿 Árbol</div>
      <div className="nav-tab">📊 Progreso</div>
      <div className="nav-right">
        <div style={{ fontSize: 10, padding: '4px 10px', borderRadius: 6, background: 'var(--dark4)', border: '1px solid var(--w15)', color: '#4ADE80', fontWeight: 600 }}>
          {PROJECT_TREE.progress}% completado
        </div>
        <div className="av-sm" style={{ background: 'var(--dark5)', border: '1px solid var(--w15)', color: 'var(--w60)', fontSize: 9, fontWeight: 700 }}>MR</div>
      </div>
    </div>
  )

  return (
    <AppShell title="Reveal · Árbol de Proyecto — Fintech · Préstamos digitales" nav={nav}>
      <div className="app-body with-sidebar">
        <AppSidebar activeItem="proyectos" />
        <div className="tree-layout">
          <div className="tree-main">
            <div className="tree-hbar">
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--w80)' }}>Vista jerárquica</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <div className="tree-btn pri">🤖 IA generó 2 nodos</div>
                <div className="tree-btn">Expandir todo</div>
              </div>
            </div>
            <NodeComponent node={PROJECT_TREE} depth={0} selectedId={selectedId} onSelect={setSelectedId} />
          </div>

          {/* Panel de detalle */}
          <div className="tree-detail">
            {selected ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="td-icon">
                    {selected.level === 'root' ? '🎯' : selected.level === 'subproblem' ? '🔍' : selected.level === 'solution' ? '💡' : '📋'}
                  </div>
                  <div>
                    <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--w30)', marginBottom: 3 }}>
                      {selected.level === 'root' ? 'Proyecto' : selected.level === 'subproblem' ? 'Subproblema' : selected.level === 'solution' ? 'Solución' : 'Ticket'}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--w100)', lineHeight: 1.3 }}>{selected.label}</div>
                  </div>
                </div>
                {selected.meta && (
                  <div className="td-field">
                    <div className="td-fl">Detalle</div>
                    {selected.meta}
                  </div>
                )}
                <div className="td-field">
                  <div className="td-fl">Progreso</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                    <div style={{ flex: 1, height: 4, background: 'var(--dark6)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ width: `${selected.progress}%`, height: '100%', background: 'var(--grad)', borderRadius: 2 }} />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal)' }}>{selected.progress}%</span>
                  </div>
                </div>
                {selected.children && (
                  <div className="td-field">
                    <div className="td-fl">Subnodos</div>
                    {selected.children.length} elemento{selected.children.length !== 1 ? 's' : ''}
                  </div>
                )}
              </>
            ) : (
              <div style={{ fontSize: 11, color: 'var(--w30)', textAlign: 'center', marginTop: 20 }}>
                Seleccioná un nodo
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function NodeComponent({
  node, depth, selectedId, onSelect,
}: {
  node: TreeNode
  depth: number
  selectedId: string
  onSelect: (id: string) => void
}) {
  const [expanded, setExpanded] = useState(node.expanded ?? depth < 2)

  const levelClass = depth === 0 ? 'tnode-root'
    : depth === 1 ? 'tnode-l1'
    : depth === 2 ? 'tnode-l2'
    : `tnode-l3${node.level === 'ticket' ? ' ticket' : ''}`

  const fillColor = node.progress === 100 ? '#4ADE80'
    : node.progress > 50 ? 'var(--teal)'
    : 'var(--orange)'

  const isSelected = node.id === selectedId

  return (
    <div>
      <div
        className={levelClass}
        onClick={() => onSelect(node.id)}
        style={{
          cursor: 'pointer',
          outline: isSelected ? '1px solid rgba(45,212,191,.4)' : undefined,
          boxShadow: isSelected ? '0 0 0 1px rgba(45,212,191,.15)' : undefined,
        }}
      >
        {node.children && (
          <div className="tn-exp" onClick={e => { e.stopPropagation(); setExpanded(v => !v) }}>
            {expanded ? '−' : '+'}
          </div>
        )}
        <div className="tn-content">
          <div className="tn-label">{node.label}</div>
          {node.meta && <div className="tn-meta">{node.meta}</div>}
          <div className="tn-prog">
            <div className="tn-fill" style={{ width: `${node.progress}%`, background: fillColor }} />
          </div>
        </div>
        <div className="tn-right">
          <span className="tn-pct">{node.progress}%</span>
          <PriorityIndicator progress={node.progress} />
        </div>
      </div>

      {expanded && node.children && (
        <div className="branch">
          {node.children.map(child => (
            <NodeComponent
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function PriorityIndicator({ progress }: { progress: number }) {
  if (progress === 100) return <span className="tag tag-done" style={{ fontSize: 8 }}>✓</span>
  if (progress === 0) return <span className="tag tag-pend" style={{ fontSize: 8 }}>pendiente</span>
  return <span className="tag tag-prog" style={{ fontSize: 8 }}>activo</span>
}
