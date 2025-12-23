import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { CTA } from "../components";
import { projects } from "../constants";
import { arrow } from "../assets/icons";

const Projects = () => {
  const [typed, setTyped] = useState({});
  const timersRef = useRef({});

  const startTyping = (name, text) => {
    if (!text) return;
    if (timersRef.current[name]) {
      clearInterval(timersRef.current[name]);
    }
    setTyped((prev) => ({ ...prev, [name]: "" }));
    let i = 0;
    timersRef.current[name] = setInterval(() => {
      i += 1;
      setTyped((prev) => ({
        ...prev,
        [name]: text.slice(0, i),
      }));
      if (i >= text.length) {
        clearInterval(timersRef.current[name]);
        delete timersRef.current[name];
      }
    }, 22);
  };

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((id) => clearInterval(id));
    };
  }, []);

  return (
    <section className="max-container">
      <h1 className="head-text">
        My{" "}
        <span className="blue-gradient_text drop-shadow font-semibold">
          Projects
        </span>
      </h1>

      <p className="text-white-500 mt-2 leading-relaxed">
        Over the years, I've built and shipped a range of MERN-stack projects,
        many of which I'm especially proud of for their real-world impact and
        thoughtful design. Several are open-source, and I welcome anyone who's
        curious to explore the codebase, suggest improvements, or contribute
        directly. Collaboration and continuous improvement are core to how I
        build.
      </p>

      <div className="flex flex-wrap my-20 gap-16">
        {projects.map((project) => (
          <div className="lg:w-[400px] w-full" key={project.name}>
            <div className="block-container w-12 h-12">
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={project.iconUrl}
                  alt="threads"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>

            <div
              className="mt-5 flex flex-col cursor-pointer"
              onClick={() => startTyping(project.name, project.description)}
              title="Click to reveal description"
            >
              <h4 className="text-2xl font-poppins font-semibold">
                {project.name}
              </h4>
              <p className="mt-2 min-h-[3rem] text-white">
                {typed[project.name] || "Click to reveal"}
              </p>
              <div className="mt-5 flex items-center gap-2 font-poppins">
                <Link
                  to={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600"
                >
                  Live Link
                </Link>
                <img
                  src={arrow}
                  alt="arrow"
                  className="w-4 h-4 object-contain"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-slate-200" />

      <CTA />
    </section>
  );
};

export default Projects;
