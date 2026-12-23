
import auto from "@/assets/difficulties/auto.png";
import easy from "@/assets/difficulties/easy.png";
import hard from "@/assets/difficulties/hard.png";
import harder from "@/assets/difficulties/harder.png";
import insane from "@/assets/difficulties/insane.png";
import normal from "@/assets/difficulties/normal.png";
import demonEasy from "@/assets/difficulties/demon-easy.png";
import demonExtreme from "@/assets/difficulties/demon-extreme.png";
import demonHard from "@/assets/difficulties/demon-hard.png";
import demonInsane from "@/assets/difficulties/demon-insane.png";
import demonMedium from "@/assets/difficulties/demon-medium.png";

const difficultyFaces = {
  Auto: auto,
  Easy: easy,
  Normal: normal,
  Hard: hard,
  Harder: harder,
  Insane: insane,
  "Easy Demon": demonEasy,
  "Medium Demon": demonMedium,
  "Hard Demon": demonHard,
  "Insane Demon": demonInsane,
  "Extreme Demon": demonExtreme,
};

export function DifficultyFace({ difficulty }) {
  return (
    <img
      className="difficulty-face"
      src={difficultyFaces[difficulty]}
      alt={difficulty}
      title={difficulty}
    />
  );
}
