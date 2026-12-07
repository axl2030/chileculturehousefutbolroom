import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="chileculturehousemainroom.netlify.app" className="brand">
        <img src="/Flag_of_Chile.svg" alt="Chilean Culture House" />
        Main Room
      </Link>
      <nav>
        <Link to="https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_Chile.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original">Next Room</Link>
      </nav>
    </header>
  );
}
