import { Link } from "react-router-dom";
import Logo from "./Logo";

function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-paper dark:border-paper/10 dark:bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2.5">
          <Logo size="sm" />
          <span className="font-display text-sm font-bold text-ink dark:text-paper">
            Phionex
          </span>
        </div>

        <p className="text-xs text-ash">
          © 2026 PHIONEX. Developed by Dee Esprata. All Rights Reserved.
        </p>

        <div className="flex items-center gap-5 text-xs font-medium text-ink/60 dark:text-paper/60">
          <Link to="/events" className="hover:text-ember">Events</Link>
          <Link to="/login" className="hover:text-ember">Sign in</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
