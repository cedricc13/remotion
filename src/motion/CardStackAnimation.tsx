import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  cards: string[];
};

export const CardStackAnimation = ({theme, cards}: Props) => {
  const frame = useCurrentFrame();

  return (
    <div style={{position: 'relative', width: 520, height: 430}}>
      {cards.map((card, index) => {
        const reveal = interpolate(frame, [index * 12, index * 12 + 30], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });
        const float = Math.sin((frame + index * 16) / 24) * 6;

        return (
          <div
            key={card}
            style={{
              position: 'absolute',
              left: index * 42,
              top: 42 + index * 48 + float,
              width: 390,
              height: 150,
              borderRadius: 8,
              backgroundColor: theme.surfaceColor,
              border: `3px solid ${index === 0 ? theme.accentColor : theme.primaryColor}`,
              padding: 26,
              color: theme.textColor,
              fontSize: 31,
              lineHeight: 1.05,
              fontWeight: 900,
              opacity: reveal,
              transform: `translateY(${(1 - reveal) * 46}px) rotate(${-7 + index * 5}deg)`,
              boxShadow: `0 24px 70px ${theme.primaryColor}28`
            }}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
};
