import { Link } from "react-router";

export default function Product() {
  return (
    <div className="space-y-5">
      <h2 className="text-background text-lg">Product</h2>
      <ul className="space-y-3.5 text-sm">
        <li>
          <Link to="/features">Features</Link>
        </li>
        <li>
          <Link to="/pricing">Pricing</Link>
        </li>
        <li>
          <Link to="/blog">API Documentation</Link>
        </li>
        <li>
          <Link to="/contact">Integrations</Link>
        </li>
        <li>
          <Link to="/contact">Security</Link>
        </li>
      </ul>
    </div>
  );
}
