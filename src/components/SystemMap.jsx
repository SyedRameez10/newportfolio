import { useMemo } from 'react'

const NODES = [
  { id: 'react', label: 'React', x: 140, y: 150 },
  { id: 'node', label: 'Node', x: 340, y: 80 },
  { id: 'mongo', label: 'Mongo', x: 560, y: 140 },
  { id: 'express', label: 'Express', x: 400, y: 260 },
  { id: 'rn', label: 'RN', x: 170, y: 360 },
  { id: 'n8n', label: 'n8n', x: 630, y: 340 },
  { id: 'api', label: 'API', x: 380, y: 420 },
]

const EDGES = [
  ['react', 'node'],
  ['node', 'mongo'],
  ['react', 'express'],
  ['express', 'mongo'],
  ['rn', 'api'],
  ['api', 'n8n'],
  ['node', 'api'],
  ['express', 'rn'],
  ['mongo', 'n8n'],
]

export default function SystemMap({ pointer, compact = false }) {
  const nodeMap = useMemo(
    () => Object.fromEntries(NODES.map((n) => [n.id, n])),
    [],
  )

  const parallax = {
    x: ((pointer?.x ?? 0.5) * 20 - 10) * (compact ? 0.35 : 1),
    y: ((pointer?.y ?? 0.5) * 14 - 7) * (compact ? 0.35 : 1),
  }

  return (
    <div className="map-float relative h-full w-full" aria-hidden="true">
      <svg
        className="system-map"
        viewBox={compact ? '80 40 640 420' : '0 0 800 520'}
        preserveAspectRatio="xMidYMid meet"
        style={{
          transform: `translate(${parallax.x}px, ${parallax.y}px)`,
          transition: 'transform 0.45s ease-out',
        }}
      >
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#12b5a2" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#12b5a2" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="400" cy="260" rx="340" ry="210" fill="url(#mapGlow)" />

        <path
          d="M50 470 L100 410 L160 445 L240 360 L300 400 L360 320 L420 365 L490 290 L550 350 L630 270 L690 330 L750 310 L760 390 L760 500 L50 500 Z"
          fill="#07111f"
          opacity="0.05"
        />

        {EDGES.map(([a, b], i) => {
          const from = nodeMap[a]
          const to = nodeMap[b]
          return (
            <line
              key={`${a}-${b}`}
              className={i % 2 === 0 ? 'edge' : 'edge-solid'}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          )
        })}

        {NODES.map((node, i) => (
          <g key={node.id}>
            <circle
              className="node-pulse"
              cx={node.x}
              cy={node.y}
              r="11"
              style={{ animationDelay: `${i * 0.22}s` }}
            />
            <circle className="node-ring" cx={node.x} cy={node.y} r="20" />
            <circle className="node-core" cx={node.x} cy={node.y} r="5" />
            <text
              className="label"
              x={node.x}
              y={node.y + 38}
              textAnchor="middle"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
