import { Link } from "react-router";

export default function BottomBar() {
  return (
    <div className="max-sm: space-y-5.5">
      <div className="flex flex-col justify-between gap-5.5 sm:flex-row">
        <p className="text-background text-center text-sm">
          © {new Date().getFullYear()} Algo All, Inc. All rights reserved.
        </p>
        <div className="text-background space-x-6 text-center text-sm font-normal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
      </div>

      <p className="text-symbol-xs text-center">
        Algo All™ is a trademark of Algo All, Inc. All trading involves risk.
        Past performance does not guarantee future results.
      </p>
    </div>
  );
}
