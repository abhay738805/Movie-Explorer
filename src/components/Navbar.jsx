import { Link, Links } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/" >
        <h2>🎬 Movie Explorer</h2>
      </Link>
      <Link href="/" data-discover="true">Home</Link>
    </nav>
  );
}

export default Navbar;
