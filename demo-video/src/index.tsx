import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EndCard, VetoDemo} from './VetoDemo';
import timeline from './timeline.json';

const closing = timeline.scenes[timeline.scenes.length - 1];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="VetoDemo"
      component={VetoDemo}
      durationInFrames={timeline.durationInFrames}
      fps={timeline.fps}
      width={timeline.width}
      height={timeline.height}
    />
    <Composition
      id="VetoEndCard"
      component={EndCard}
      durationInFrames={closing.durationInFrames}
      fps={timeline.fps}
      width={timeline.width}
      height={timeline.height}
    />
  </>
);

registerRoot(RemotionRoot);
