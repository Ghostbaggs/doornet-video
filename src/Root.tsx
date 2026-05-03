import './index.css';
import { Composition } from 'remotion';
import { MyComposition } from './Composition';
import { MyFirstClip } from './MyFirstClip';
import { DoornetExplainer } from './DoornetExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="MyFirstClip"
        component={MyFirstClip}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DoornetExplainer"
        component={DoornetExplainer}
        durationInFrames={2775}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
