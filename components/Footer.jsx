export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} <span className="brand">GenderApp</span> | Built with ❤️ using Next.js
      </p>
    </footer>
  );
}
