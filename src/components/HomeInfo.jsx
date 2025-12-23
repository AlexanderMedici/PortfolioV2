import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";

const HomeInfo = ({ currentStage }) => {
  if (currentStage === 1)
    return (
      <div className="surface dashed p-4 rounded-xl">
        <div className="eyebrow">Stage 1</div>
        <p className="text-sm text-gray-300 leading-relaxed mt-2">
          Hey, I&apos;m <span className="font-semibold">Alexander Medici</span>,
          a Canadian software engineer crafting expressive, interactive web
          experiences.
        </p>
      </div>
    );

  if (currentStage === 2) {
    return (
      <div className="surface dashed p-4 rounded-xl">
        <div className="eyebrow">Stage 2</div>
        <p className="text-sm text-gray-300 leading-relaxed mt-2">
          Built products with teams of all sizes—design systems, immersive
          launches, and resilient backends.
        </p>

        <Link to="/about" className="ghost-button mt-3 inline-flex">
          Learn more
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  if (currentStage === 3) {
    return (
      <div className="surface dashed p-4 rounded-xl">
        <div className="eyebrow">Stage 3</div>
        <p className="text-sm text-gray-300 leading-relaxed mt-2">
          Led interactive builds end-to-end: concept, prototyping, polish, and
          production support.
        </p>

        <Link to="/projects" className="ghost-button mt-3 inline-flex">
          View projects
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  if (currentStage === 4) {
    return (
      <div className="surface dashed p-4 rounded-xl">
        <div className="eyebrow">Stage 4</div>
        <p className="text-sm text-gray-300 leading-relaxed mt-2">
          Need a creative dev for your next launch? I&apos;m ready to
          collaborate.
        </p>

        <Link to="/contact" className="ghost-button mt-3 inline-flex">
          Let&apos;s talk
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  return (
    <div className="surface dashed p-4 rounded-xl">
      <div className="eyebrow">Explore</div>
      <p className="text-sm text-gray-300 leading-relaxed mt-2">
        Rotate the scene to unlock stage cues and navigation prompts.
      </p>
    </div>
  );
};

export default HomeInfo;
