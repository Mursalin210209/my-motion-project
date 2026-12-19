import React from 'react';
import {getVideoMetadata} from '@remotion/media-utils';
import {Composition, staticFile} from 'remotion';
import {Video, VIDEO_FPS, VIDEO_DURATION} from './Video';

export const Root: React.FC = () => <Composition
  id="MainVideo"
  component={Video}
  durationInFrames={VIDEO_DURATION}
  fps={VIDEO_FPS}
  calculateMetadata={async () => {
    const {width, height} = await getVideoMetadata(staticFile('video.mp4'));
    return {width, height};
  }}
/>;
