import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Part1, PART1_DURATION} from './scenes/part1';
import {Part2, PART2_DURATION} from './scenes/part2';
import {Part3, PART3_DURATION} from './scenes/part3';
import {Part4, PART4_DURATION} from './scenes/part4';

export const VIDEO_FPS = 30;
export const VIDEO_DURATION = PART1_DURATION + PART2_DURATION + PART3_DURATION + PART4_DURATION;

export const Video: React.FC = () => <AbsoluteFill style={{backgroundColor:'#101827'}}>
  <Audio src={staticFile('video.mp4')} />
  <Sequence from={0} durationInFrames={PART1_DURATION}><Part1 /></Sequence>
  <Sequence from={PART1_DURATION} durationInFrames={PART2_DURATION}><Part2 /></Sequence>
  <Sequence from={PART1_DURATION + PART2_DURATION} durationInFrames={PART3_DURATION}><Part3 /></Sequence>
  <Sequence from={PART1_DURATION + PART2_DURATION + PART3_DURATION} durationInFrames={PART4_DURATION}><Part4 /></Sequence>
</AbsoluteFill>;
