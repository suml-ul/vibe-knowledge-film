import React from "react";
import { Composition } from "remotion";
import { JiangyinFilm } from "./film/JiangyinFilm";
import { FPS, WIDTH, HEIGHT, DURATION } from "./film/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="JiangyinFilm"
        component={JiangyinFilm}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
