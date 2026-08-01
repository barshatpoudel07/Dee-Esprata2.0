import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, LogOut } from "lucide-react";
import { supabase } from "../supabaseClient";
import { useTheme } from "../context/ThemeContext";
import Logo from "./Logo";
import Button from "./ui/Button";

function NavLink({ to, children, active }) {
  return (
    <Link
      to={to}
      className="focus-ring relative px-1 py-1.5 text-sm font-medium text-ink/70 transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper"
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-active"
          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-flame-gradient"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

function Navbar({ user, setUser }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin = user?.role === "college_admin" || user?.role === "super_admin";
  const isSuperAdmin = user?.role === "super_admin";

  const links = [
    { to: "/", label: "Home" },
    { to: "/events", label: "Events" },
    ...(isAdmin ? [{ to: "/admin", label: "Admin" }] : []),
    ...(isSuperAdmin ? [{ to: "/super-admin", label: "Super Admin" }] : []),
  ];

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setMobileOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/8 bg-paper/70 backdrop-blur-xl dark:border-paper/10 dark:bg-ink/70">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <Logo size="sm" />
          <span className="font-display text-base font-bold tracking-tight text-ink dark:text-paper">
            Phionex
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} active={location.pathname === link.to}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-ember/40 hover:text-ember dark:border-paper/15 dark:text-paper/70"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-ink/80 dark:text-paper/80">
                {user.name}
              </span>
              <Button variant="ghost" onClick={handleLogout} className="!px-3 !py-2">
                <LogOut size={14} />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Button as={Link} to="/login" variant="ghost">
                Sign in
              </Button>
              <Button as={Link} to="/register" variant="primary">
                Register
              </Button>
            </div>
          )}
        </div>

        <button
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink dark:text-paper md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-ink/8 bg-paper/95 backdrop-blur-xl dark:border-paper/10 dark:bg-ink/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`focus-ring rounded-lg px-3 py-2.5 text-sm font-medium ${
                    location.pathname === link.to
                      ? "bg-ember/10 text-ember"
                      : "text-ink/70 dark:text-paper/70"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <button
                onClick={toggleTheme}
                className="focus-ring flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-ink/70 dark:text-paper/70"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>

              <div className="mt-2 flex flex-col gap-2 border-t border-ink/8 pt-3 dark:border-paper/10">
                {user ? (
                  <>
                    <span className="px-3 text-sm font-medium text-ink/80 dark:text-paper/80">
                      {user.name}
                    </span>
                    <Button variant="ghost" onClick={handleLogout}>
                      <LogOut size={14} />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button as={Link} to="/login" variant="ghost" onClick={() => setMobileOpen(false)}>
                      Sign in
                    </Button>
                    <Button as={Link} to="/register" variant="primary" onClick={() => setMobileOpen(false)}>
                      Register
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
