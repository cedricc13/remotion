import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

export type NetworkNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind?: 'primary' | 'supply' | 'demand';
};

export type NetworkConnection = {
  from: string;
  to: string;
  label?: string;
};

type Props = {
  theme: Required<Theme>;
  nodes: NetworkNode[];
  connections: NetworkConnection[];
  width?: number;
  height?: number;
};

export const ConnectionNetwork = ({theme, nodes, connections, width = 1180, height = 650}: Props) => {
  const frame = useCurrentFrame();
  const byId = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div style={{position: 'relative', width, height}}>
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        {connections.map((connection, index) => {
          const from = byId.get(connection.from);
          const to = byId.get(connection.to);
          if (!from || !to) {
            return null;
          }
          const progress = interpolate(frame, [index * 12, index * 12 + 42], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          });
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const length = Math.sqrt(dx * dx + dy * dy);

          return (
            <g key={`${connection.from}-${connection.to}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={theme.primaryColor}
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray={length}
                strokeDashoffset={length * (1 - progress)}
                opacity={0.75}
              />
              {connection.label ? (
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2 - 14}
                  fill={theme.mutedColor}
                  fontSize={22}
                  fontWeight={800}
                  textAnchor="middle"
                  opacity={progress}
                >
                  {connection.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      {nodes.map((node, index) => {
        const reveal = interpolate(frame, [index * 8, index * 8 + 22], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });
        const isPrimary = node.kind === 'primary';

        return (
          <div
            key={node.id}
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              width: isPrimary ? 230 : 138,
              height: isPrimary ? 190 : 138,
              marginLeft: isPrimary ? -115 : -69,
              marginTop: isPrimary ? -95 : -69,
              borderRadius: isPrimary ? 42 : 28,
              backgroundColor: isPrimary ? theme.primaryColor : theme.surfaceColor,
              color: isPrimary ? theme.secondaryColor : theme.textColor,
              border: `3px solid ${isPrimary ? theme.accentColor : theme.primaryColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: 18,
              fontSize: isPrimary ? 30 : 24,
              lineHeight: 1.06,
              fontWeight: 900,
              opacity: reveal,
              transform: `scale(${0.72 + reveal * 0.28})`,
              boxShadow: `0 24px 80px ${theme.primaryColor}35`
            }}
          >
            {node.label}
          </div>
        );
      })}
    </div>
  );
};
