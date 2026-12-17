import type { CorgiPose } from "../logic/corgi";

interface Props {
  pose: CorgiPose;
  size?: "small" | "large";
}

/** Image file for each pose in public/corgi/. There is no celebrate art yet, so it reuses happy. */
const POSE_FILE: Record<CorgiPose, string> = {
  idle: "corgi-idle.png",
  happy: "corgi-happy.png",
  sad: "corgi-sad.png",
  celebrate: "corgi-happy.png",
};

/** The mascot. Swap the files in public/corgi/ to change the art. */
export function Corgi({ pose, size = "small" }: Props) {
  return (
    <img
      class={`corgi corgi-${size}`}
      src={`${import.meta.env.BASE_URL}corgi/${POSE_FILE[pose]}`}
      alt=""
      data-pose={pose}
      draggable={false}
    />
  );
}
