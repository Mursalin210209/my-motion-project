import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const PART2_DURATION = 216;

const MINT = '#A7F3D0';
const MINT_SOFT = 'rgba(167,243,208,0.18)';
const DARK_GREEN = '#064E3B';
const YELLOW = '#FACC15';
const WHITE = '#FFFFFF';

const CUE3 = {start: 0, end: 102}; // 5.8s – 9.2s
const CUE4 = {start: 102, end: 216}; // 9.2s – 13.0s

const GlassPanel: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style}) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.10)',
      backdropFilter: 'blur(18px) saturate(140%)',
      WebkitBackdropFilter: 'blur(18px) saturate(140%)',
      border: '1.5px solid rgba(255,255,255,0.35)',
      borderRadius: 36,
      boxShadow:
        '0 18px 50px rgba(6,78,59,0.35), inset 0 1px 0 rgba(255,255,255,0.5)',
      ...style,
    }}
  >
    {children}
  </div>
);

const GlassPill: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({children, style}) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.14)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      border: '1.5px solid rgba(255,255,255,0.4)',
      borderRadius: 999,
      boxShadow: '0 10px 28px rgba(6,78,59,0.28)',
      ...style,
    }}
  >
    {children}
  </div>
);

const Particles: React.FC<{frame: number}> = ({frame}) => (
  <>
    {Array.from({length: 14}).map((_, i) => {
      const seed = i * 137.5;
      const x = (seed * 3.1) % 100;
      const y = (seed * 7.3) % 100;
      const drift = Math.sin((frame + seed) / 24) * 14;
      const size = 8 + ((i * 5) % 16);
      const opacity = 0.12 + ((i * 13) % 7) / 30;
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            borderRadius: '50%',
            background: MINT,
            opacity,
            transform: `translate(${drift}px, ${drift * 0.6}px)`,
            filter: 'blur(1px)',
          }}
        />
      );
    })}
  </>
);

export const Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const sx = width / 1080;
  const sy = height / 1920;
  const s = Math.min(sx, sy);

  const bgPulse = interpolate(
    frame,
    [0, PART2_DURATION],
    [0.85, 1.05],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // Cue 3
  const cue3In = spring({
    frame: frame - CUE3.start,
    fps,
    config: {damping: 16, mass: 0.7},
  });
  const cue3Y = interpolate(cue3In, [0, 1], [48, 0]);
  const cue3Opacity = interpolate(
    frame,
    [CUE3.start, CUE3.start + 12],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const cue3Out = interpolate(
    frame,
    [CUE4.start - 8, CUE4.start + 6],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const badge3In = spring({
    frame: frame - CUE3.start - 3,
    fps,
    config: {damping: 9, mass: 0.5},
  });
  const badge3Scale = interpolate(badge3In, [0, 1], [0.2, 1]);

  const bubbleBase = CUE3.start + 14;

  // Cue 4
  const cue4In = spring({
    frame: frame - CUE4.start,
    fps,
    config: {damping: 15, mass: 0.65},
  });
  const cue4Y = interpolate(cue4In, [0, 1], [48, 0]);
  const cue4Opacity = interpolate(
    frame,
    [CUE4.start, CUE4.start + 12],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const badge4In = spring({
    frame: frame - CUE4.start - 3,
    fps,
    config: {damping: 9, mass: 0.5},
  });
  const badge4Scale = interpolate(badge4In, [0, 1], [0.2, 1]);

  const phoneIn = spring({
    frame: frame - CUE4.start - 8,
    fps,
    config: {damping: 12, mass: 0.6},
  });
  const phoneY = interpolate(phoneIn, [0, 1], [40, 0]);
  const phoneOpacity = interpolate(
    frame,
    [CUE4.start + 8, CUE4.start + 22],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const barProgress = interpolate(
    frame,
    [CUE4.start + 18, CUE4.start + 78],
    [1, 0.15],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const panelW = 960 * s;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 20%, #0a5c46 0%, #03332a 60%, #02201a 100%)`,
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 80% 70%, ${MINT_SOFT} 0%, transparent 55%)`,
          opacity: bgPulse,
        }}
      />
      <Particles frame={frame} />

      {/* ===== CUE 3 ===== */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          opacity: cue3Opacity * cue3Out,
          transform: `translateY(${cue3Y}px)`,
        }}
      >
        <GlassPanel
          style={{
            width: panelW,
            padding: `${56 * s}px ${60 * s}px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44 * s,
          }}
        >
          {/* Badge above, title below — stacked for portrait */}
          <div
            style={{
              width: 140 * s,
              height: 140 * s,
              borderRadius: '50%',
              background: `linear-gradient(145deg, ${MINT}, #6EE7B7)`,
              boxShadow: `${10 * s}px ${10 * s}px ${26 * s}px rgba(6,78,59,0.45), inset 0 2px 4px rgba(255,255,255,0.7)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 72 * s,
              fontWeight: 900,
              color: DARK_GREEN,
              transform: `scale(${badge3Scale})`,
              flexShrink: 0,
            }}
          >
            ২
          </div>

          <div
            style={{
              fontSize: 74 * s,
              fontWeight: 900,
              color: WHITE,
              letterSpacing: '-0.02em',
              textAlign: 'center',
              lineHeight: 1.3,
              overflowWrap: 'break-word',
              textShadow: `${4 * s}px ${4 * s}px 0 #000, -${2 * s}px -${2 * s}px 0 #000, ${2 * s}px -${2 * s}px 0 #000, -${2 * s}px ${2 * s}px 0 #000, 0 0 ${18 * s}px rgba(167,243,208,0.6)`,
            }}
          >
            বন্ধুদের{' '}
            <span style={{color: YELLOW}}>আড্ডা</span>{' '}
            ছাড়তে হবে!
          </div>

          {/* Chat bubbles — 2x2 grid for portrait */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, auto)',
              gap: 22 * s,
              justifyContent: 'center',
            }}
          >
            {[0, 1, 2, 3].map((i) => {
              const b = spring({
                frame: frame - bubbleBase - i * 5,
                fps,
                config: {damping: 11, mass: 0.55},
              });
              const sc = interpolate(b, [0, 1], [0.3, 1]);
              const o = interpolate(b, [0, 1], [0, 1]);
              const heights = [70 * s, 96 * s, 64 * s, 84 * s];
              const widths = [190 * s, 230 * s, 170 * s, 210 * s];
              return (
                <GlassPill
                  key={i}
                  style={{
                    width: widths[i],
                    height: heights[i],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${sc}) translateY(${(i % 2) * -6 * s}px)`,
                    opacity: o,
                  }}
                >
                  <div style={{display: 'flex', gap: 8 * s}}>
                    {[0, 1, 2].map((d) => (
                      <div
                        key={d}
                        style={{
                          width: 14 * s,
                          height: 14 * s,
                          borderRadius: '50%',
                          background: MINT,
                          opacity: 0.9,
                        }}
                      />
                    ))}
                  </div>
                </GlassPill>
              );
            })}
          </div>
        </GlassPanel>
      </AbsoluteFill>

      {/* ===== CUE 4 ===== */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          opacity: cue4Opacity,
          transform: `translateY(${cue4Y}px)`,
        }}
      >
        <GlassPanel
          style={{
            width: panelW,
            padding: `${56 * s}px ${60 * s}px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44 * s,
          }}
        >
          <div
            style={{
              width: 140 * s,
              height: 140 * s,
              borderRadius: '50%',
              background: `linear-gradient(145deg, ${MINT}, #6EE7B7)`,
              boxShadow: `${10 * s}px ${10 * s}px ${26 * s}px rgba(6,78,59,0.45), inset 0 2px 4px rgba(255,255,255,0.7)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 72 * s,
              fontWeight: 900,
              color: DARK_GREEN,
              transform: `scale(${badge4Scale})`,
              flexShrink: 0,
            }}
          >
            ৩
          </div>

          <div
            style={{
              fontSize: 74 * s,
              fontWeight: 900,
              color: WHITE,
              letterSpacing: '-0.02em',
              textAlign: 'center',
              lineHeight: 1.3,
              overflowWrap: 'break-word',
              textShadow: `${4 * s}px ${4 * s}px 0 #000, -${2 * s}px -${2 * s}px 0 #000, ${2 * s}px -${2 * s}px 0 #000, -${2 * s}px ${2 * s}px 0 #000, 0 0 ${18 * s}px rgba(167,243,208,0.6)`,
            }}
          >
            <span style={{color: YELLOW}}>মোবাইল</span> ব্যবহার কমাতে হবে!
          </div>

          {/* Phone + bars stacked vertically for portrait */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28 * s,
            }}
          >
            {/* Phone */}
            <div
              style={{
                transform: `translateY(${phoneY}px) scale(${phoneIn})`,
                opacity: phoneOpacity,
              }}
            >
              <GlassPill
                style={{
                  width: 130 * s,
                  height: 230 * s,
                  borderRadius: 28 * s,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14 * s,
                }}
              >
                <div
                  style={{
                    width: 14 * s,
                    height: 14 * s,
                    borderRadius: '50%',
                    background: MINT,
                    opacity: 0.8,
                  }}
                />
                <div
                  style={{
                    width: 78 * s,
                    height: 78 * s,
                    borderRadius: 18 * s,
                    background: `linear-gradient(145deg, ${MINT}, #6EE7B7)`,
                    boxShadow: `0 ${8 * s}px ${20 * s}px rgba(6,78,59,0.4)`,
                  }}
                />
                <div
                  style={{
                    width: 14 * s,
                    height: 14 * s,
                    borderRadius: '50%',
                    background: MINT,
                    opacity: 0.8,
                  }}
                />
              </GlassPill>
            </div>

            {/* Bars */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 16 * s,
                height: 170 * s,
              }}
            >
              {[0, 1, 2, 3, 4].map((i) => {
                const baseHeights = [150, 130, 110, 90, 70];
                const h = baseHeights[i] * barProgress * s;
                const o = interpolate(
                  frame,
                  [CUE4.start + 18 + i * 6, CUE4.start + 34 + i * 6],
                  [0, 1],
                  {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
                );
                return (
                  <div
                    key={i}
                    style={{
                      width: 34 * s,
                      height: h,
                      borderRadius: 12 * s,
                      background: `linear-gradient(180deg, ${MINT}, #34D399)`,
                      boxShadow: `0 ${6 * s}px ${16 * s}px rgba(6,78,59,0.35)`,
                      opacity: o,
                    }}
                  />
                );
              })}
            </div>

            {/* Down arrow */}
            <div
              style={{
                opacity: interpolate(
                  frame,
                  [CUE4.start + 40, CUE4.start + 56],
                  [0, 1],
                  {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
                ),
                transform: `translateY(${interpolate(
                  frame,
                  [CUE4.start + 40, CUE4.start + 56],
                  [-10 * s, 0],
                  {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
                )}px)`,
              }}
            >
              <svg width={70 * s} height={70 * s} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 4v14m0 0l-5-5m5 5l5-5"
                  stroke={YELLOW}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </GlassPanel>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
