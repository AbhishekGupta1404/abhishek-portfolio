import Particles from "react-tsparticles";

function ParticlesBackground() {
  return (
    <Particles
      options={{
        background: { color: "#020617" },
        particles: {
          number: { value: 60 },
          size: { value: 3 },
          move: { enable: true, speed: 1 },
          links: { enable: true, color: "#3b82f6" }
        }
      }}
    />
  );
}

export default ParticlesBackground;