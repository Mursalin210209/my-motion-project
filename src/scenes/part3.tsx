import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const PART3_DURATION = 255;

export const Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Cue 5: 00:00:13,000 – 00:00:17,000
  // Cue 6: 00:00:17,000 – 00:00:21,500
  // Scene-relative transition: frame 120

  const isHardship = frame < 120;

  const entrance = spring({
    frame: isHardship ? frame : frame - 120,
    fps,
    config: {
      damping: 14,
      stiffness: 95,
      mass: 0.9,
    },
  });

  const textScale = interpolate(entrance, [0, 1], [0.8, 1]);
  const textOpacity = interpolate(entrance, [0, 1], [0, 1]);

  const backgroundPulse = Math.sin(frame / 35) * 0.04;
  const lightPosition = interpolate(frame, [0, 255], [-20, 110]);

  const mountainProgress = spring({
    frame: isHardship ? frame : frame - 120,
    fps,
    config: {
      damping: 18,
      stiffness: 55,
      mass: 1.2,
    },
  });

  const mountainY = interpolate(mountainProgress, [0, 1], [180, 0]);

  const particles = [
    {x: 12, y: 30, size: 4},
    {x: 23, y: 70, size: 3},
    {x: 79, y: 25, size: 5},
    {x: 88, y: 65, size: 3},
    {x: 65, y: 15, size: 4},
    {x: 35, y: 18, size: 3},
    {x: 92, y: 42, size: 4},
    {x: 8, y: 55, size: 3},
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(145deg, #080D19 0%, #111B2E 48%, #1B1630 100%)',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Cinematic atmospheric lighting */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at ${lightPosition}% 35%, rgba(245,158,11,${0.12 + backgroundPulse}) 0%, transparent 42%), radial-gradient(ellipse at 85% 80%, rgba(99,102,241,0.13), transparent 45%)`,
        }}
      />

      {/* Background light beam */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 3,
          top: '37%',
          left: '10%',
          background:
            'linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)',
          transform: 'rotate(-18deg)',
          filter: 'blur(2px)',
        }}
      />

      {/* Floating cinematic particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: '#FBBF24',
            opacity: 0.5 + Math.sin(frame / 15 + i) * 0.25,
            boxShadow: '0 0 12px rgba(251,191,36,0.6)',
            transform: `translateY(${Math.sin(frame / 18 + i) * 12}px)`,
          }}
        />
      ))}

      {/* Cinematic mountain / challenge illustration */}
      <div
        style={{
          position: 'absolute',
          bottom: '18%',
          width: '100%',
          height: 330,
          opacity: 0.45,
          transform: `translateY(${mountainY}px)`,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 330"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mountainGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34445E" />
              <stop offset="100%" stopColor="#101827" />
            </linearGradient>
          </defs>
          <path
            d="M0 330 L0 230 L180 110 L320 225 L520 50 L720 230 L900 100 L1200 250 L1200 330 Z"
            fill="url(#mountainGradient)"
          />
          <path
            d="M320 225 L520 50 L720 230 L600 190 L520 115 L450 190 Z"
            fill="#64748B"
            opacity="0.2"
          />
          <path
            d="M720 230 L900 100 L1200 250 L1000 205 L900 145 Z"
            fill="#A78BFA"
            opacity="0.12"
          />
        </svg>
      </div>

      {/* Main cinematic information panel */}
      <div
        style={{
          position: 'absolute',
          width: 920,
          height: 390,
          borderRadius: 28,
          background:
            'linear-gradient(145deg, rgba(27,39,59,0.94), rgba(12,20,35,0.96))',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow:
            '0 30px 90px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
          opacity: 0.88,
        }}
      />

      {/* Decorative cinematic top line */}
      <div
        style={{
          position: 'absolute',
          top: '28%',
          width: 180,
          height: 3,
          borderRadius: 5,
          background:
            'linear-gradient(90deg, transparent, #F59E0B, transparent)',
          boxShadow: '0 0 18px rgba(245,158,11,0.5)',
        }}
      />

      {/* Hardship illustration */}
      {isHardship && (
        <div
          style={{
            position: 'absolute',
            top: '31%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${interpolate(entrance, [0, 1], [0.6, 1])})`,
            opacity: textOpacity,
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              border: '3px solid rgba(245,158,11,0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FBBF24',
              fontSize: 54,
              fontWeight: 900,
              boxShadow: '0 0 35px rgba(245,158,11,0.2)',
            }}
          >
            ৪
          </div>
        </div>
      )}

      {/* Persistence illustration */}
      {!isHardship && (
        <div
          style={{
            position: 'absolute',
            top: '29%',
            width: 190,
            height: 115,
            opacity: textOpacity,
            transform: `scale(${interpolate(entrance, [0, 1], [0.5, 1])})`,
          }}
        >
          <svg width="190" height="115" viewBox="0 0 190 115">
            <path
              d="M20 95 L70 30 L105 65 L145 12 L170 95"
              stroke="#FBBF24"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />
            <path
              d="M125 28 L145 12 L150 38"
              stroke="#FBBF24"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="145"
              cy="12"
              r="7"
              fill="#FBBF24"
              style={{
                filter: 'drop-shadow(0 0 8px rgba(251,191,36,0.8))',
              }}
            />
          </svg>
        </div>
      )}

      {/* Subtitle 5 */}
      {isHardship && (
        <div
          style={{
            position: 'absolute',
            top: '52%',
            width: '88%',
            textAlign: 'center',
            opacity: textOpacity,
            transform: `scale(${textScale})`,
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 59,
              fontWeight: 900,
              lineHeight: 1.55,
              textShadow: '0 5px 22px rgba(0,0,0,0.8)',
            }}
          >
            <span style={{color: '#FBBF24'}}>৪.</span>{' '}
            কষ্ট সহ্য করতে হবে!
          </div>

          <div
            style={{
              margin: '24px auto 0',
              width: 130,
              height: 4,
              background:
                'linear-gradient(90deg, #F59E0B, #F97316)',
              borderRadius: 5,
              boxShadow: '0 0 18px rgba(245,158,11,0.4)',
            }}
          />
        </div>
      )}

      {/* Subtitle 6 */}
      {!isHardship && (
        <div
          style={{
            position: 'absolute',
            top: '52%',
            width: '92%',
            textAlign: 'center',
            opacity: textOpacity,
            transform: `scale(${textScale})`,
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.6,
              textShadow: '0 5px 22px rgba(0,0,0,0.85)',
            }}
          >
            <span style={{color: '#FBBF24'}}>৫.</span>{' '}
            হাল না ছেড়ে
            <br />
            পরিশ্রম করতে হবে!
          </div>

          <div
            style={{
              margin: '22px auto 0',
              width: 160,
              height: 4,
              background:
                'linear-gradient(90deg, #F59E0B, #A78BFA)',
              borderRadius: 5,
              boxShadow: '0 0 20px rgba(167,139,250,0.35)',
            }}
          />
        </div>
      )}

      {/* Bottom cinematic progress indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          width: 260,
          height: 4,
          borderRadius: 5,
          background: 'rgba(255,255,255,0.12)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, 255], [0, 100])}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #F59E0B, #A78BFA)',
            boxShadow: '0 0 12px rgba(245,158,11,0.5)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
