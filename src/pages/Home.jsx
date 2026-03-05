import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DeveloperRoom from "../components/DeveloperRoom";
import TechStack from "../components/TechStack";
import TechPlanets from "../components/TechPlanets";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Github from "../components/Github";
import Galaxy from "../components/Galaxy";

function Home() {

  return (

    <div style={{position:"relative"}}>

      {/* Galaxy Background */}
      <Galaxy />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* 3D Developer Workspace */}
      <DeveloperRoom />

      {/* Tech Stack Icons */}
      <TechStack />

      {/* 3D Tech Planets */}
      <TechPlanets />

      {/* Skills Section */}
      <Skills />

      {/* Projects Section */}
      <Projects />

      {/* GitHub Contribution Graph */}
      <Github />

    </div>

  )

}

export default Home;