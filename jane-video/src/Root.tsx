import { CalculateMetadataFunction, Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./config";
import { JaneProps, JaneVideo } from "./JaneVideo";
import { buildTimeline } from "./timeline";

const calculateMetadata: CalculateMetadataFunction<JaneProps> = async ({ props }) => {
  const timeline = await buildTimeline();
  return {
    durationInFrames: timeline.total,
    props: { ...props, timeline },
    defaultOutName: "jane-historia",
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="JaneHistoria"
      component={JaneVideo}
      durationInFrames={FPS * 60}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ timeline: null }}
      calculateMetadata={calculateMetadata}
    />
  );
};
