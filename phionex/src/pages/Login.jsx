import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { supabase } from "../supabaseClient";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Logo from "../components/Logo";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    // Sign in using Supabase Authentication
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError) {
      setMessage(authError.message);
      setLoading(false);
      return;
    }

    // Get the user's role and profile information
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, role, is_verified, is_active")
      .eq("id", authData.user.id)
      .single();

    if (profileError) {
      console.error(profileError);
      alert(JSON.stringify(profileError));
      setLoading(false);
      return;
    }

    // Block suspended accounts
    if (!profile.is_active) {
      await supabase.auth.signOut();

      setMessage(
        "This account has been suspended. Please contact an administrator."
      );

      setLoading(false);
      return;
    }

    // Save the profile in React state
    setUser({
      id: profile.id,
      name: profile.full_name,
      role: profile.role,
      isVerified: profile.is_verified,
    });

    setLoading(false);

    // Redirect according to role
    if (profile.role === "college_admin" || profile.role === "super_admin") {
      navigate("/admin");
      return;
    }

    navigate("/events");
  }

  return (
    <main className="relative flex min-h-[calc(100vh-64px)] items-center justify-center overflow-hidden px-5 py-16">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-flame-radial blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-md"
      >
        <Card hover={false} className="p-8 sm:p-10">
          <div className="flex justify-center">
            <Logo size="md" />
          </div>

          <h1 className="mt-6 text-center font-display text-2xl font-bold text-ink dark:text-paper">
            Welcome back
          </h1>
          <p className="mt-2 text-center text-sm text-ink/60 dark:text-paper/60">
            Sign in to access the Phionex platform.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
                College email
              </label>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40 dark:text-paper/40" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@college.edu"
                  autoComplete="email"
                  required
                  className="focus-ring w-full rounded-xl border border-ink/12 bg-transparent py-3 pl-10 pr-3.5 text-sm text-ink placeholder:text-ink/35 dark:border-paper/15 dark:text-paper dark:placeholder:text-paper/35"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40 dark:text-paper/40" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="focus-ring w-full rounded-xl border border-ink/12 bg-transparent py-3 pl-10 pr-3.5 text-sm text-ink placeholder:text-ink/35 dark:border-paper/15 dark:text-paper dark:placeholder:text-paper/35"
                />
              </div>
            </div>

            {message && (
              <p className="rounded-lg bg-blaze/10 px-3 py-2 text-sm font-medium text-blaze">
                {message}
              </p>
            )}

            <Button type="submit" variant="primary" disabled={loading} className="mt-2 w-full">
              {loading ? "Signing in..." : "Sign in"} {!loading && <ArrowRight size={16} />}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink/60 dark:text-paper/60">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-ember hover:underline">
              Create one
            </Link>
          </p>
        </Card>
      </motion.div>
    </main>
  );
}

export default Login;
