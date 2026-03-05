import { ReactTyped } from "react-typed";
import Canvas3D from "./Canvas3D";

function Hero() {
  return (
    <section
      style={{
        background: "#020617",
        color: "white",
        minHeight: "80vh",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "50px",
      }}
    >
      <div>
        <h1 style={{ fontSize: "50px" }}>
          Hi I'm Abhishek 👋
        </h1>

        <h2 style={{ marginTop: "20px" }}>
          <ReactTyped
            strings={[
              "Data Analyst",
              "Python Developer",
              "SAP Basis Learner",
              "Web Developer",
            ]}
            typeSpeed={60}
            backSpeed={40}
            loop
          />
        </h2>
      </div>

      <Canvas3D />
    </section>
  );
}

export default Hero;