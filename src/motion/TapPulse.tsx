import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  label: string;
};

export const TapPulse = ({theme, label}: Props) => {
  const frame = useCurrentFrame();

  return (
    <div style={{position: 'relative', width: 420, height: 420}}>
      {[0, 14, 28].map((delay) => {
        const progress = interpolate((frame - delay + 90) % 90, [0, 90], [0, 1]);
        return (
          <div
            key={delay}
            style={{
              position: 'absolute',
              left: 110 - progress * 130,
              top: 110 - progress * 130,
              width: 200 + progress * 260,
              height: 200 + progress * 260,
              borderRadius: 999,
              border: `5px solid ${theme.accentColor}`,
              opacity: 0.48 * (1 - progress)
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 44,
          width: 276,
          height: 332,
          borderRadius: 42,
          backgroundColor: theme.textColor,
          color: theme.secondaryColor,
          border: `7px solid ${theme.secondaryColor}`,
          boxShadow: `0 34px 120px ${theme.primaryColor}44`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 42,
          fontWeight: 950,
          transform: `rotate(${Math.sin(frame / 18) * 2.5}deg)`
        }}
      >
        <div style={{transform: 'translateY(-54px)'}}>{label}</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 181,
          top: 198,
          width: 58,
          height: 58,
          borderRadius: 999,
          backgroundColor: theme.accentColor,
          boxShadow: `0 0 46px ${theme.accentColor}`
        }}
      />
    </div>
  );
};
