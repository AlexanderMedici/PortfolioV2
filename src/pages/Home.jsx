import { Suspense, useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Loader from "../components/Loader";
import { Island } from "../models/Island";
import { Sky } from "../models/Sky";
import { Bird } from "../models/Bird";
import { Plane } from "../models/Plane";
import HomeInfo from "../components/HomeInfo";
import rhapsody from "../assets/Rhapsody.mp3";
import { soundoff, soundon } from "../assets/icons";

const Home = () => {
  const audioRef = useRef(new Audio(rhapsody));
  audioRef.current.volume = 0.2;
  audioRef.current.loop = true;
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    if (isPlayingMusic) {
      audioRef.current.play();
    }

    return () => {
      audioRef.current.pause();
    };
  }, [isPlayingMusic]);

  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1);
  const adjustIslandForScreenSize = () => {
    let screenScale = null;
    let screenPosition = [0, -4.5, -150];
    let rotation = [0.1, 4.7, 0];
    if (window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [3, 3, 3];
    }

    return [screenScale, screenPosition, rotation];
  };
  const [islandScale, islandPosition, islandRotation] =
    adjustIslandForScreenSize();

  const adjustPlaneForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }

    return [screenScale, screenPosition];
  };
  const [planeScale, planePosition] = adjustPlaneForScreenSize();
  return (
    <section className="page">
      <div className="gridline absolute inset-0" aria-hidden />
      <div className="wrap space-y-8 relative z-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="accent-pill">V-004</span>
          <span className="accent-pill">Following Wildfire</span>
          <span className="text-sm text-gray-400">
            Available for freelance — Montréal / Remote
          </span>
        </div>

        <div className="hero-grid">
          <div className="surface dashed p-6 lg:p-8 rounded-2xl">
            <p className="eyebrow mb-3">Creative Developer / R3F Experiments</p>
            <h1 className="hero-title">Following Wildfire</h1>
            <p className="hero-subtitle">
              A realtime, reactive playground that fuses 3D motion, soft neon
              accents, and tactile UI to showcase the studio portfolio. Built
              with React, Vite, and Three.js.
            </p>

            <div className="meta-grid">
              <div className="meta-item">
                <span>Client</span>
                <span>Dentsu Creative</span>
              </div>
              <div className="meta-item">
                <span>Agency</span>
                <span>Reflektor Digital</span>
              </div>
              <div className="meta-item">
                <span>Role</span>
                <span>Creative Dev</span>
              </div>
              <div className="meta-item">
                <span>Year</span>
                <span>2024</span>
              </div>
            </div>

            <div className="cta-row">
              <button
                onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                className="ghost-button"
                type="button"
              >
                <img
                  src={!isPlayingMusic ? soundoff : soundon}
                  alt="sound toggle"
                  className="w-5 h-5 object-contain"
                />
                {isPlayingMusic ? "Sound on" : "Sound off"}
              </button>
              <div className="text-sm text-gray-400">
                {isRotating ? "Drag to explore the scene" : "Tap and drag to rotate"}
              </div>
            </div>

            <div className="mt-4">
              <HomeInfo currentStage={currentStage} />
            </div>
          </div>

          <div className="hero-media">
            <Canvas
              className={isRotating ? "cursor-grabbing" : "cursor-grab"}
              style={{ width: "100%", height: "100%" }}
              camera={{ near: 0.1, far: 1000 }}
            >
              <Suspense fallback={<Loader />}>
                <directionalLight position={[1, 1, 1]} intensity={2} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 5, 10]} intensity={2} />
                <spotLight
                  position={[0, 50, 10]}
                  angle={0.15}
                  penumbra={1}
                  intensity={2}
                />
                <hemisphereLight
                  skyColor="#b1e1ff"
                  groundColor="#000000"
                  intensity={1}
                />

                <Bird />
                <Sky isRotating={isRotating} />
                <Island
                  position={islandPosition}
                  scale={islandScale}
                  rotation={islandRotation}
                  isRotating={isRotating}
                  setIsRotating={setIsRotating}
                  setCurrentStage={setCurrentStage}
                />
                <Plane
                  isRotating={isRotating}
                  planeScale={planeScale}
                  planePosition={planePosition}
                  rotation={[0, 20, 0]}
                />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
