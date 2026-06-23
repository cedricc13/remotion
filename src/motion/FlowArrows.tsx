import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  labels: string[];
  width?: number;
};

export const FlowArrows = ({theme, labels, width = 1080}: Props) => {
  const frame = useCurrentFrame();

  return (
    <div style={{position: 'relative', width, height: 230}}>
      {labels.map((label, index) => {
        const y = 28 + index * 64;
        const packet = interpolate((frame + index * 18) % 96, [0, 96], [0, width - 120]);

        return (
          <div key={label}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: y,
                width,
                height: 3,
                backgroundColor: `${theme.primaryColor}44`
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: packet,
                top: y - 11,
                width: 72,
                height: 24,
                borderRadius: 12,
                backgroundColor: index % 2 === 0 ? theme.primaryColor : theme.accentColor,
                boxShadow: `0 0 34px ${theme.primaryColor}66`
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: y - 28,
                color: theme.mutedColor,
                fontSize: 24,
                fontWeight: 850
              }}
            >
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
