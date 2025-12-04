import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <h1> Book Shelf</h1>
      <nav style={styles.nav}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/register">Register</Link>
        <Link style={styles.link} to="/about">About</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    background: "#222",
    padding: "10px",
  },
  nav: {
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px"
  },
};