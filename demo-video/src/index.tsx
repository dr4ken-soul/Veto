import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {VetoDemo} from './VetoDemo';
import timeline from './timeline.json';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="VetoDemo"
    component={VetoDemo}
    durationInFrames={timeline.durationInFrames}
    fps={timeline.fps}
    width={timeline.width}
    height={timeline.height}
  />
);

registerRoot(RemotionRoot);
