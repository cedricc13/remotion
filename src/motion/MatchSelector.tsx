import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  optionIcons: string[];
  selectedLabel: string;
};

export const MatchSelector = ({theme, optionIcons, selectedLabel}: Props) => {
  const frame = useCurrentFrame();
  const icons = optionIcons.length > 0 ? optionIcons : ['A', 'B', 'C'];

  return (
    <div style={{position: 'relative', width: 720, height: 470}}>
      {icons.slice(0, 5).map((icon, index) => {
        const positions = [
          [92, 76],
          [510, 66],
          [236, 275],
          [560, 300],
          [55, 318]
        ];
        const [left, top] = positions[index];
        const selected = index === 2;
        const reveal = interpolate(frame, [18 + index * 8, 42 + index * 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });
        const scale = selected
          ? interpolate(frame, [54, 82], [1, 1.28], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
          : 1;

        return (
          <div
            key={`${icon}-${index}`}
            style={{
              position: 'absolute',
              left,
              top,
              width: selected ? 126 : 104,
              height: selected ? 126 : 104,
              borderRadius: selected ? 38 : 32,
              backgroundColor: selected ? theme.accentColor : theme.surfaceColor,
              color: selected ? theme.backgroundColor : theme.textColor,
              border: `4px solid ${selected ? theme.secondaryColor : theme.primaryColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 950,
              opacity: reveal,
              transform: `scale(${scale})`,
              boxShadow: selected ? `0 26px 90px ${theme.accentColor}55` : `0 18px 54px ${theme.primaryColor}20`
            }}
          >
            {selected ? selectedLabel : icon}
          </div>
        );
      })}
    </div>
  );
};
