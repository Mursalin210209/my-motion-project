import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneBackground} from '../components/SceneBackground';

export const PART1_DURATION = 174;

const RUBY = '#DC2626';
const RUBY_DARK = '#991B1B';
const WHITE = '#FFFFFF';

const CUE1 = {start: 0, end: 84}; // 0.0s – 2.8s
const CUE2 = {start: 84, end: 174}; // 2.8s – 5.8s

export const Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Responsive scale based on 1080x1920 portrait
  const sx = width / 1080;
  const sy = height / 1920;
  const s = Math.min(sx, sy);

  const shellIn = spring({frame, fps, config: {damping: 18, mass: 0.8}});
  const shellScale = interpolate(shellIn, [0, 1], [0.9, 1]);
  const shellOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cue 1
  const cue1In = spring({
    frame: frame - CUE1.start,
    fps,
    config: {damping: 16, mass: 0.7},
  });
  const cue1Y = interpolate(cue1In, [0, 1], [36, 0]);
  const cue1Opacity = interpolate(
    frame,
    [CUE1.start, CUE1.start + 14],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const cue1Out = interpolate(
    frame,
    [CUE2.start - 6, CUE2.start + 6],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // Cue 2
  const cue2In = spring({
    frame: frame - CUE2.start,
    fps,
    config: {damping: 14, mass: 0.65},
  });
  const cue2Y = interpolate(cue2In, [0, 1], [40, 0]);
  const cue2Opacity = interpolate(
    frame,
    [CUE2.start, CUE2.start + 12],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const badgeIn = spring({
    frame: frame - CUE2.start - 4,
    fps,
    config: {damping: 10, mass: 0.5},
  });
  const badgeScale = interpolate(badgeIn, [0, 1], [0.3, 1]);

  const dotStagger = 3;
  const dotBase = CUE1.start + 10;

  const moonFloat = interpolate(
    frame,
    [CUE2.start, CUE2.end],
    [0, -8],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const moonIn = spring({
    frame: frame - CUE2.start - 8,
    fps,
    config: {damping: 12, mass: 0.6},
  });
  const moonScale = interpolate(moonIn, [0, 1], [0.4, 1]);

  // Portrait card
  const cardW = 960 * s;
  const cardH = 1240 * s;

  return (
    <SceneBackground accent={RUBY}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: cardW,
            height: cardH,
            borderRadius: 48 * s,
            background: '#F3F4F6',
            boxShadow: `${24 * s}px ${24 * s}px ${60 * s}px rgba(153,27,27,0.28), -${24 * s}px -${24 * s}px ${60 * s}px rgba(255,255,255,0.95)`,
            transform: `scale(${shellScale})`,
            opacity: shellOpacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Inner inset panel */}
          <div
            style={{
              position: 'absolute',
              inset: 28 * s,
              borderRadius: 36 * s,
              background: '#F3F4F6',
              boxShadow: `inset ${12 * s}px ${12 * s}px ${28 * s}px rgba(153,27,27,0.16), inset -${12 * s}px -${12 * s}px ${28 * s}px rgba(255,255,255,0.9)`,
            }}
          />

          {/* Ruby accent strip */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 14 * s,
              background: `linear-gradient(90deg, ${RUBY_DARK}, ${RUBY}, ${RUBY_DARK})`,
              opacity: 0.9,
            }}
          />

          {/* ===== CUE 1 ===== */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 56 * s,
              padding: `0 ${80 * s}px`,
              opacity: cue1Opacity * cue1Out,
              transform: `translateY(${cue1Y}px)`,
            }}
          >
            <div
              style={{
                fontSize: 72 * s,
                fontWeight: 800,
                color: RUBY_DARK,
                textAlign: 'center',
                lineHeight: 1.35,
                textShadow: `${2 * s}px ${2 * s}px 0 rgba(255,255,255,0.9)`,
                wordBreak: 'normal',
                overflowWrap: 'break-word',
              }}
            >
              সফলতা চাইলে ৬টি জিনিস ত্যাগ করুন।
            </div>

            {/* Six neumorphic dots — 3x2 grid for portrait */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, auto)',
                gap: 28 * s,
                justifyContent: 'center',
              }}
            >
              {Array.from({length: 6}).map((_, i) => {
                const d = spring({
                  frame: frame - dotBase - i * dotStagger,
                  fps,
                  config: {damping: 10, mass: 0.5},
                });
                const sc = interpolate(d, [0, 1], [0.2, 1]);
                return (
                  <div
                    key={i}
                    style={{
                      width: 78 * s,
                      height: 78 * s,
                      borderRadius: '50%',
                      background: '#F3F4F6',
                      boxShadow: `${7 * s}px ${7 * s}px ${16 * s}px rgba(153,27,27,0.28), -${7 * s}px -${7 * s}px ${16 * s}px rgba(255,255,255,0.95)`,
                      transform: `scale(${sc})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 32 * s,
                      fontWeight: 800,
                      color: RUBY,
                    }}
                  >
                    {['১', '২', '৩', '৪', '৫', '৬'][i]}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ===== CUE 2 ===== */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 48 * s,
              padding: `0 ${80 * s}px`,
              opacity: cue2Opacity,
              transform: `translateY(${cue2Y}px)`,
            }}
          >
            {/* Number badge on top, text below — stacked for portrait */}
            <div
              style={{
                width: 150 * s,
                height: 150 * s,
                borderRadius: '50%',
                background: `linear-gradient(145deg, ${RUBY}, ${RUBY_DARK})`,
                boxShadow: `${10 * s}px ${10 * s}px ${26 * s}px rgba(153,27,27,0.45), -${8 * s}px -${8 * s}px ${22 * s}px rgba(255,255,255,0.9)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 80 * s,
                fontWeight: 900,
                color: WHITE,
                transform: `scale(${badgeScale})`,
                flexShrink: 0,
              }}
            >
              ১
            </div>

            <div
              style={{
                fontSize: 88 * s,
                fontWeight: 900,
                color: RUBY_DARK,
                letterSpacing: '-0.02em',
                textShadow: `${3 * s}px ${3 * s}px 0 rgba(255,255,255,0.9)`,
                textAlign: 'center',
                lineHeight: 1.25,
                overflowWrap: 'break-word',
              }}
            >
              ঘুম ছাড়তে হবে!
            </div>

            {/* Moon icon */}
            <div
              style={{
                width: 170 * s,
                height: 170 * s,
                borderRadius: '50%',
                background: '#F3F4F6',
                boxShadow: `${14 * s}px ${14 * s}px ${32 * s}px rgba(153,27,27,0.3), -${14 * s}px -${14 * s}px ${32 * s}px rgba(255,255,255,0.95)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${moonScale}) translateY(${moonFloat}px)`,
              }}
            >
              <svg width={90 * s} height={90 * s} viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                  fill={RUBY}
                  stroke={RUBY_DARK}
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </SceneBackground>
  );
};
