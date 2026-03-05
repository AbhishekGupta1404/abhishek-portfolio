import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px",
      background: "#0f172a",
      color: "white"
    }}>
      <h2>Abhishek</h2>

      <ul style={{display:"flex", gap:"20px", listStyle:"none"}}>
        <li>Home</li>
        <li>Projects</li>
        <li>Skills</li>
        <li>Contact</li>
      </ul>

      <div style={{display:"flex", gap:"15px"}}>
        <FaGithub/>
        <FaLinkedin/>
      </div>
    </nav>
  );
}

export default Navbar;