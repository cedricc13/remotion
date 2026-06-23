import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  startLabel: string;
  endLabel: string;
  vehicleLabel: string;
  checkpoints: string[];
};

export const RouteAnimation = ({theme, startLabel, endLabel, vehicleLabel, checkpoints}: Props) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [16, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const path = 'M 110 430 C 300 120, 520 610, 730 330 S 1080 160, 1240 440';
  const length = 1450;
  const vehicleX = interpolate(progress, [0, 0.32, 0.68, 1], [110, 420, 830, 1240]);
  const vehicleY = interpolate(progress, [0, 0.32, 0.68, 1], [430, 325, 350, 440]);

  return (
    <div style={{position: 'relative', width: 1360, height: 620}}>
      <svg width={1360} height={620} style={{position: 'absolute', inset: 0}}>
        <path d={path} fill="none" stroke={`${theme.primaryColor}26`} strokeWidth={22} strokeLinecap="round" />
        <path
          d={path}
          fill="none"
          stroke={theme.primaryColor}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - progress)}
        />
      </svg>
      {[startLabel, ...checkpoints, endLabel].map((label, index) => {
        const positions = [
          [90, 450],
          [360, 240],
          [715, 370],
          [1035, 210],
          [1190, 460]
        ];
        const [left, top] = positions[index] ?? positions[positions.length - 1];
        const reveal = interpolate(frame, [index * 24, index * 24 + 22], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });

        return (
          <div
            key={label}
            style={{
              position: 'absolute',
              left,
              top,
              minWidth: 150,
              padding: '14px 18px',
              borderRadius: 8,
              backgroundColor: theme.surfaceColor,
              border: `2px solid ${theme.primaryColor}`,
              color: theme.textColor,
              fontSize: 24,
              fontWeight: 900,
              opacity: reveal
            }}
          >
            {label}
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: vehicleX - 52,
          top: vehicleY - 52,
          width: 104,
          height: 104,
          borderRadius: 30,
          backgroundColor: theme.accentColor,
          color: theme.backgroundColor,
          border: `5px solid ${theme.secondaryColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          fontWeight: 950,
          boxShadow: `0 22px 70px ${theme.accentColor}55`
        }}
      >
        {vehicleLabel}
      </div>
    </div>
  );
};
