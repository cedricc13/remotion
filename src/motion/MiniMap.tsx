import {useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  subjectIcon: string;
  inactiveIcons: string[];
};

export const MiniMap = ({theme, subjectIcon, inactiveIcons}: Props) => {
  const frame = useCurrentFrame();
  const icons = inactiveIcons.length > 0 ? inactiveIcons : ['1', '2', '3'];

  return (
    <div style={{position: 'relative', width: 900, height: 560}}>
      <svg width={900} height={560} style={{position: 'absolute', inset: 0}}>
        <path d="M 70 120 C 220 90, 280 240, 430 220 S 690 70, 820 170" fill="none" stroke={`${theme.primaryColor}22`} strokeWidth={18} strokeLinecap="round" />
        <path d="M 140 480 C 310 330, 430 420, 560 310 S 720 265, 820 385" fill="none" stroke={`${theme.primaryColor}18`} strokeWidth={16} strokeLinecap="round" />
        <path d="M 220 60 L 260 520" stroke={`${theme.primaryColor}16`} strokeWidth={12} strokeLinecap="round" />
        <path d="M 650 40 L 610 520" stroke={`${theme.primaryColor}16`} strokeWidth={12} strokeLinecap="round" />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 390,
          top: 238 + Math.sin(frame / 16) * 8,
          width: 134,
          height: 134,
          borderRadius: 42,
          backgroundColor: theme.primaryColor,
          color: theme.secondaryColor,
          border: `6px solid ${theme.accentColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 42,
          fontWeight: 950,
          boxShadow: `0 28px 100px ${theme.primaryColor}42`
        }}
      >
        {subjectIcon}
      </div>
      {icons.slice(0, 5).map((icon, index) => {
        const positions = [
          [110, 150],
          [690, 116],
          [720, 400],
          [250, 430],
          [540, 82]
        ];
        const [left, top] = positions[index];
        const drift = Math.sin((frame + index * 18) / 22) * 10;
        return (
          <div
            key={`${icon}-${index}`}
            style={{
              position: 'absolute',
              left,
              top: top + drift,
              width: 88,
              height: 88,
              borderRadius: 28,
              backgroundColor: theme.surfaceColor,
              color: theme.mutedColor,
              border: `3px solid ${theme.primaryColor}30`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 950,
              opacity: 0.55
            }}
          >
            {icon}
          </div>
        );
      })}
    </div>
  );
};
