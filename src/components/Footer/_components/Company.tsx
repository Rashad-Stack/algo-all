import { Link } from "react-router";

export default function Company() {
  return (
    <div className="space-y-5">
      <h2 className="text-background text-lg">Company</h2>

      <ul className="space-y-3.5 text-sm">
        <li>
          <Link to="/about-us">About Us</Link>
        </li>
        <li>
          <Link to="/careers">Careers</Link>
        </li>
        <li>
          <Link to="/press">Press</Link>
        </li>
        <li>
          <Link to="/partners">Partners</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </div>
  );
}
