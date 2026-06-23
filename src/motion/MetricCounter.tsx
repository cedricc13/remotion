import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  label: string;
  value: number;
  suffix?: string;
};

export const MetricCounter = ({theme, label, value, suffix = ''}: Props) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [12, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const shown = Math.round(value * progress);
  const scale = interpolate(progress, [0, 0.7, 1], [0.86, 1.08, 1]);

  return (
    <div
      style={{
        borderRadius: 8,
        backgroundColor: theme.surfaceColor,
        border: `3px solid ${theme.accentColor}`,
        padding: '28px 34px',
        minWidth: 310,
        transform: `scale(${scale})`,
        boxShadow: `0 24px 80px ${theme.accentColor}24`
      }}
    >
      <div style={{color: theme.mutedColor, fontSize: 24, fontWeight: 850, textTransform: 'uppercase'}}>
        {label}
      </div>
      <div style={{color: theme.accentColor, fontSize: 78, lineHeight: 1, fontWeight: 950}}>
        {shown}{suffix}
      </div>
    </div>
  );
};
