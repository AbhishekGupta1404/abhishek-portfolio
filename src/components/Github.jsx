import { GitHubCalendar } from "react-github-calendar";

function Github() {
  return (
    <section
      style={{
        padding: "80px",
        background: "#111827",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>
        GitHub Activity
      </h2>

      <GitHubCalendar username="Abhishek680-arch" />
    </section>
  );
}

export default Github;