import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link href="/" className="logo">GenderApp</Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/gender">Predict</Link>
        </div>
      </div>
    </nav>
  );
}
