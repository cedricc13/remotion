import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  events: string[];
};

export const TimelineAnimator = ({theme, events}: Props) => {
  const frame = useCurrentFrame();

  return (
    <div style={{position: 'relative', width: 1120, height: 170}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 80, height: 5, backgroundColor: `${theme.primaryColor}33`}} />
      {events.map((event, index) => {
        const reveal = interpolate(frame, [index * 18, index * 18 + 24], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });

        return (
          <div key={event} style={{position: 'absolute', left: index * (1040 / Math.max(events.length - 1, 1)), top: 22, opacity: reveal}}>
            <div style={{width: 54, height: 54, borderRadius: 27, backgroundColor: theme.accentColor, border: `5px solid ${theme.secondaryColor}`}} />
            <div style={{marginTop: 18, width: 170, color: theme.textColor, fontSize: 24, lineHeight: 1.05, fontWeight: 850}}>
              {event}
            </div>
          </div>
        );
      })}
    </div>
  );
};
