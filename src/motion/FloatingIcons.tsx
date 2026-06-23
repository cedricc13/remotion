import type {Theme} from '../types';
import {useCurrentFrame} from 'remotion';

type Props = {
  theme: Required<Theme>;
  icons: string[];
};

export const FloatingIcons = ({theme, icons}: Props) => {
  const frame = useCurrentFrame();

  return (
    <div style={{position: 'relative', width: 560, height: 440}}>
      {icons.map((icon, index) => {
        const x = 60 + ((index * 151) % 420) + Math.sin((frame + index * 18) / 25) * 18;
        const y = 50 + ((index * 89) % 310) + Math.cos((frame + index * 22) / 28) * 15;

        return (
          <div
            key={`${icon}-${index}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 92,
              height: 92,
              borderRadius: 28,
              backgroundColor: index % 2 === 0 ? theme.primaryColor : theme.surfaceColor,
              color: index % 2 === 0 ? theme.secondaryColor : theme.textColor,
              border: `3px solid ${theme.primaryColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              fontWeight: 950,
              boxShadow: `0 20px 60px ${theme.primaryColor}33`
            }}
          >
            {icon}
          </div>
        );
      })}
    </div>
  );
};
