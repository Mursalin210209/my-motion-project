import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const PART4_DURATION = 225; // 7.5 seconds * 30 FPS (00:00:21,500 -> 00:00:29,000)

const HOT_PINK = '#EC4899';
const SOFT_PINK = '#FBCFE8';
const INK = '#18181B';
const MUTED_LINE = '#E4E4E7';
const BG = '#FFFBFD';

const CUE_7_START = 0;
const CUE_7_END = 135; // 4.5s * 30
const CUE_8_START = 135;
const CUE_8_END = 225; // 7.5s * 30

export const Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Intro and section transitions
  const stageEnter = spring({
    frame,
    fps,
    config: {damping: 18, stiffness: 110},
  });

  const badgeEnter = spring({
    frame: frame - 4,
    fps,
    config: {damping: 16, stiffness: 120},
  });

  // Path drawing progress during Cue 7
  const branchProgress = interpolate(frame, [10, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const mainPathDraw = interpolate(frame, [28, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wrongPathOpacity = interpolate(frame, [45, 95], [0.55, 0.22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle compass indicator rotation settling toward the right path
  const needleRotation = interpolate(
    spring({
      frame: frame - 18,
      fps,
      config: {damping: 14, stiffness: 80},
    }),
    [0, 1],
    [-42, 0]
  );

  // Cue 8 success bloom & final stretch
  const successEnter = spring({
    frame: frame - CUE_8_START,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const successProgress = interpolate(
    frame,
    [CUE_8_START, CUE_8_START + 42],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const ringScale = interpolate(
    frame,
    [CUE_8_START + 6, CUE_8_END],
    [0.85, 1.45],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const ringOpacity = interpolate(
    frame,
    [CUE_8_START + 6, CUE_8_START + 30, CUE_8_END],
    [0, 0.55, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Subtle editorial top header shift
  const headerShift = interpolate(frame, [0, 20], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtitle animation helper (clear-subtitle treatment: white text, thin black outline, gentle fade + rise)
  const isCue7 = frame >= CUE_7_START && frame < CUE_7_END;
  const isCue8 = frame >= CUE_8_START && frame <= CUE_8_END;

  const activeCueStart = isCue8 ? CUE_8_START : CUE_7_START;
  const activeCueEnd = isCue8 ? CUE_8_END : CUE_7_END;
  const activeText = isCue8
    ? 'তবেই সফলতা আসবে!'
    : '৬. বুদ্ধির সাথে সঠিক পথ বেছে নিতে হবে!';

  const subFadeIn = interpolate(
    frame,
    [activeCueStart, activeCueStart + 10],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const subFadeOut = interpolate(
    frame,
    [activeCueEnd - 10, activeCueEnd],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const subOpacity = Math.min(subFadeIn, subFadeOut);
  const subRise = interpolate(
    frame,
    [activeCueStart, activeCueStart + 14],
    [18, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // SVG stroke dash lengths
  const WRONG_LEN = 520;
  const MAIN_LEN = 760;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        fontFamily:
          '"Noto Sans Bengali", "Hind Siliguri", "Inter", system-ui, -apple-system, sans-serif',
        color: INK,
        overflow: 'hidden',
      }}
    >
      {/* Subtle editorial baseline accents */}
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 88,
          right: 88,
          height: 1,
          backgroundColor: MUTED_LINE,
          transform: `scaleX(${stageEnter})`,
          transformOrigin: 'left center',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 88,
          width: 140,
          height: 3,
          backgroundColor: HOT_PINK,
          transform: `scaleX(${stageEnter})`,
          transformOrigin: 'left center',
        }}
      />

      {/* Minimal editorial header */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 88,
          right: 88,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: stageEnter,
          transform: `translateY(${headerShift}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: SOFT_PINK,
              border: `2px solid ${HOT_PINK}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              fontWeight: 800,
              color: HOT_PINK,
              transform: `scale(${badgeEnter})`,
            }}
          >
            ০৬
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#52525B',
            }}
          >
            {isCue8 ? 'Success' : 'Smart Decision'}
          </div>
        </div>

        {/* Minimal progress rule */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 6,
              borderRadius: 99,
              backgroundColor: HOT_PINK,
            }}
          />
          <div
            style={{
              width: 36,
              height: 6,
              borderRadius: 99,
              backgroundColor: isCue8 ? HOT_PINK : SOFT_PINK,
            }}
          />
        </div>
      </div>

      {/* Central editorial graphic: Choosing the right path -> Reaching success */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 0,
          right: 0,
          height: 580,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="1440"
          height="540"
          viewBox="0 0 1440 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Decorative soft editorial backdrop arc */}
          <circle
            cx="1115"
            cy="245"
            r="150"
            fill={SOFT_PINK}
            opacity={0.32 * (0.4 + 0.6 * successEnter)}
          />
          <circle
            cx="325"
            cy="315"
            r="96"
            stroke={SOFT_PINK}
            strokeWidth="2"
            strokeDasharray="8 10"
            opacity={stageEnter * 0.9}
          />

          {/* Distractor Path 1 (Upward, muted) */}
          <path
            d="M 280 315 C 430 315, 480 120, 740 120"
            stroke="#A1A1AA"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${WRONG_LEN}`}
            strokeDashoffset={`${WRONG_LEN * (1 - branchProgress)}`}
            opacity={wrongPathOpacity}
          />
          <circle
            cx="748"
            cy="120"
            r="9"
            fill="#D4D4D8"
            opacity={wrongPathOpacity * branchProgress}
          />

          {/* Distractor Path 2 (Downward, muted) */}
          <path
            d="M 280 315 C 450 315, 500 445, 760 445"
            stroke="#A1A1AA"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${WRONG_LEN}`}
            strokeDashoffset={`${WRONG_LEN * (1 - branchProgress)}`}
            opacity={wrongPathOpacity}
          />
          <circle
            cx="768"
            cy="445"
            r="9"
            fill="#D4D4D8"
            opacity={wrongPathOpacity * branchProgress}
          />

          {/* Soft pink underlay for chosen path */}
          <path
            d="M 280 315 C 460 315, 560 245, 790 245 C 930 245, 990 245, 1115 245"
            stroke={SOFT_PINK}
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={`${MAIN_LEN}`}
            strokeDashoffset={`${MAIN_LEN * (1 - mainPathDraw)}`}
            opacity={0.75}
          />

          {/* Active Hot Pink chosen path */}
          <path
            d="M 280 315 C 460 315, 560 245, 790 245 C 930 245, 990 245, 1115 245"
            stroke={HOT_PINK}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${MAIN_LEN}`}
            strokeDashoffset={`${MAIN_LEN * (1 - mainPathDraw)}`}
          />

          {/* Starting decision node with minimal compass needle */}
          <g transform={`translate(280, 315) scale(${stageEnter})`}>
            <circle cx="0" cy="0" r="34" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <g transform={`rotate(${needleRotation})`}>
              <polygon points="-8,0 24,0 -4,-7" fill={HOT_PINK} />
              <polygon points="-8,0 24,0 -4,7" fill={SOFT_PINK} />
            </g>
            <circle cx="0" cy="0" r="6" fill={INK} />
          </g>

          {/* Mid-point clarity milestone */}
          <g
            transform={`translate(715, 245) scale(${interpolate(
              frame,
              [62, 84],
              [0, 1],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
            )})`}
          >
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="#FFFFFF"
              stroke={HOT_PINK}
              strokeWidth="4"
            />
            <circle cx="0" cy="0" r="6" fill={HOT_PINK} />
          </g>

          {/* Subtle expanding concentric ring during Cue 8 */}
          <circle
            cx="1115"
            cy="245"
            r={86 * ringScale}
            stroke={HOT_PINK}
            strokeWidth="3"
            fill="none"
            opacity={ringOpacity}
          />

          {/* Destination / Success node */}
          <g
            transform={`translate(1115, 245) scale(${
              0.55 + 0.45 * successEnter
            })`}
            opacity={interpolate(frame, [92, 130], [0.25, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          >
            <circle
              cx="0"
              cy="0"
              r="68"
              fill={isCue8 ? HOT_PINK : '#FFFFFF'}
              stroke={HOT_PINK}
              strokeWidth="4"
            />
            <circle
              cx="0"
              cy="0"
              r="52"
              fill={isCue8 ? HOT_PINK : SOFT_PINK}
              opacity={isCue8 ? 1 : 0.45}
            />
            {/* Minimal geometric check mark for success */}
            <path
              d="M -22 2 L -6 18 L 24 -16"
              stroke={isCue8 ? '#FFFFFF' : HOT_PINK}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="72"
              strokeDashoffset={`${72 * (1 - (isCue8 ? successProgress : 0.4))}`}
            />
          </g>

          {/* Minimal editorial micro-labels anchored cleanly to nodes */}
          <text
            x="280"
            y="386"
            textAnchor="middle"
            fontSize="24"
            fontWeight="600"
            fill="#52525B"
            opacity={stageEnter}
          >
            সিদ্ধান্ত
          </text>
          <text
            x="715"
            y="302"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            fill={HOT_PINK}
            opacity={interpolate(frame, [68, 92], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          >
            সঠিক পথ
          </text>
          <text
            x="1115"
            y="356"
            textAnchor="middle"
            fontSize="28"
            fontWeight="800"
            fill={isCue8 ? HOT_PINK : '#52525B'}
            opacity={interpolate(frame, [105, 138], [0.3, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          >
            সফলতা
          </text>
        </svg>
      </div>

      {/* Clear-subtitle treatment: large white text with thin black outline near the bottom */}
      {(isCue7 || isCue8) && (
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            bottom: 86,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
            opacity: subOpacity,
            transform: `translateY(${subRise}px)`,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.25,
              textAlign: 'center',
              color: '#FFFFFF',
              WebkitTextStroke: '2.5px #000000',
              paintOrder: 'stroke fill',
              textShadow: '0 4px 14px rgba(0, 0, 0, 0.28)',
              letterSpacing: '0.01em',
            }}
          >
            {activeText}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
