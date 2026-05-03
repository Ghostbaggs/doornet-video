import { AbsoluteFill, Series } from 'remotion';
import { display } from './shared';
import { Scene00ColdOpen } from './scenes/Scene00ColdOpen';
import { Scene01 } from './scenes/Scene01';
import { Scene02 } from './scenes/Scene02';
import { Scene03 } from './scenes/Scene03';
import { SceneHowItWorks } from './scenes/SceneHowItWorks';
import { Scene04 } from './scenes/Scene04';
import { Scene05 } from './scenes/Scene05';
import { Scene06 } from './scenes/Scene06';
import { Scene07 } from './scenes/Scene07';
import { Scene08 } from './scenes/Scene08';
import { SceneReplaceGuard } from './scenes/SceneReplaceGuard';
import { SceneProofNumbers } from './scenes/SceneProofNumbers';
import { Scene09 } from './scenes/Scene09';
import { Scene10 } from './scenes/Scene10';
import { Scene11 } from './scenes/Scene11';

// Total: 2775 frames @ 30fps = 92.5 seconds
// 45+90+180+120+150+240+180+240+210+210+180+150+240+180+360 = 2775
export const DoornetExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: 'black', fontFamily: display }}>
      <Series>
        <Series.Sequence durationInFrames={45}>
          <Scene00ColdOpen />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <Scene01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <Scene02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <Scene03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={150}>
          <SceneHowItWorks />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Scene04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <Scene05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Scene06 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Scene07 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Scene08 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <SceneReplaceGuard />
        </Series.Sequence>
        <Series.Sequence durationInFrames={150}>
          <SceneProofNumbers />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Scene09 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <Scene10 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={360}>
          <Scene11 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
