import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Building2, Hash, Mail, Lock, ArrowRight } from "lucide-react";
import { supabase } from "../supabaseClient";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Logo from "../components/Logo";

function Field({ id, label, icon: Icon, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">
        {label}
      </label>
      <div className="relative">
        <Icon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40 dark:text-paper/40" />
        {children}
      </div>
    </div>
  );
}

const inputClass =
  "focus-ring w-full appearance-none rounded-xl border border-ink/12 bg-transparent py-3 pl-10 pr-3.5 text-sm text-ink placeholder:text-ink/35 dark:border-paper/15 dark:text-paper dark:placeholder:text-paper/35";

function Register() {
  const [fullName, setFullName] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [colleges, setColleges] = useState([]);
  const [loadingColleges, setLoadingColleges] = useState(true);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadColleges() {
      const { data, error } = await supabase
        .from("colleges")
        .select("id, name, code, email_domain")
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Could not load colleges:", error);
        setMessage("Could not load the college list.");
        setLoadingColleges(false);
        return;
      }

      setColleges(data || []);
      setLoadingColleges(false);
    }

    loadColleges();
  }, []);

  const selectedCollege = colleges.find((college) => college.id === collegeId);

  const handleRegister = async (event) => {
    event.preventDefault();

    setMessage("");

    if (!collegeId) {
      setMessage("Please select your college.");
      return;
    }

    if (!registrationNumber.trim()) {
      setMessage("Please enter your registration number.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    const requiredDomain = selectedCollege?.email_domain?.trim().toLowerCase();

    if (requiredDomain && !cleanEmail.endsWith(`@${requiredDomain}`)) {
      setMessage(
        `Please use your ${selectedCollege.name} email ending with @${requiredDomain}.`
      );
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,

      options: {
        data: {
          full_name: fullName.trim(),
          college_id: collegeId,
          registration_number: registrationNumber.trim(),
        },
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    console.log("Registered user:", data);

    if (data.user?.identities?.length === 0) {
      setMessage(
        "An account with this email may already exist. Please sign in instead."
      );
      setLoading(false);
      return;
    }

    setMessage(
      "Registration successful. Please check your college email to verify your account."
    );

    setFullName("");
    setCollegeId("");
    setRegistrationNumber("");
    setEmail("");
    setPassword("");

    setLoading(false);
  };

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
            Create your account
          </h1>
          <p className="mt-2 text-center text-sm text-ink/60 dark:text-paper/60">
            Register using your verified college information.
          </p>

          <form onSubmit={handleRegister} className="mt-8 space-y-4">
            <Field id="fullName" label="Full name" icon={User}>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
                className={inputClass}
              />
            </Field>

            <Field id="college" label="College" icon={Building2}>
              <select
                id="college"
                value={collegeId}
                onChange={(event) => setCollegeId(event.target.value)}
                disabled={loadingColleges}
                required
                className={inputClass}
              >
                <option value="">
                  {loadingColleges ? "Loading colleges..." : "Select your college"}
                </option>
                {colleges.map((college) => (
                  <option key={college.id} value={college.id}>
                    {college.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="registrationNumber" label="Registration number" icon={Hash}>
              <input
                id="registrationNumber"
                type="text"
                placeholder="Enter your registration number"
                value={registrationNumber}
                onChange={(event) => setRegistrationNumber(event.target.value)}
                required
                className={inputClass}
              />
            </Field>

            <Field id="email" label="College email" icon={Mail}>
              <input
                id="email"
                type="email"
                placeholder={
                  selectedCollege?.email_domain
                    ? `example@${selectedCollege.email_domain}`
                    : "example@college.edu"
                }
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className={inputClass}
              />
            </Field>

            <Field id="password" label="Password" icon={Lock}>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength="6"
                required
                className={inputClass}
              />
            </Field>

            {message && (
              <p className="rounded-lg bg-ember/10 px-3 py-2 text-sm font-medium text-ember">
                {message}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={loading || loadingColleges}
              className="mt-2 w-full"
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={16} />}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink/60 dark:text-paper/60">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-ember hover:underline">
              Sign in
            </Link>
          </p>
        </Card>
      </motion.div>
    </main>
  );
}

export default Register;
