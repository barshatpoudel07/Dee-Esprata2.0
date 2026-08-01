import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, ShieldCheck, LayoutDashboard, MapPin, Clock } from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

function getNextEvent(events) {
  if (!events || events.length === 0) return null;
  const today = new Date().setHours(0, 0, 0, 0);
  const upcoming = events
    .filter((e) => new Date(e.date).setHours(0, 0, 0, 0) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  return upcoming[0] ?? events[0];
}

function Home({ events, user }) {
  const nextEvent = getNextEvent(events);

  const steps = [
    {
      n: "01",
      title: "Create your account",
      body: "Register with your college email and student registration number.",
    },
    {
      n: "02",
      title: "Get verified",
      body: "A campus admin verifies your account so you're recognized as a student.",
    },
    {
      n: "03",
      title: "Join events",
      body: "Browse what's happening on campus and see full details for each event.",
    },
  ];

  const capabilities = [
    {
      icon: CalendarDays,
      title: "Campus events, in one feed",
      body: "Workshops, hackathons, sports and more — searchable and filterable by category.",
    },
    {
      icon: ShieldCheck,
      title: "Verified student access",
      body: "Every account is tied to a real college and confirmed before it's treated as active.",
    },
    {
      icon: LayoutDashboard,
      title: "Role-based dashboards",
      body: "Students, college admins and super admins each see exactly what they need.",
    },
  ];

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <motion.div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-flame-radial blur-3xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge>ASMT Campus Platform</Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink dark:text-paper sm:text-5xl lg:text-6xl"
            >
              Campus life,
              <br />
              <span className="bg-flame-gradient bg-clip-text text-transparent">
                finally organized.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-base leading-relaxed text-ink/65 dark:text-paper/65"
            >
              Phionex is where ASMT students discover events, register with a
              verified account, and where admins run the whole calendar — all
              in one place.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
              {user ? (
                <Button as={Link} to="/events" variant="primary">
                  Browse events <ArrowRight size={16} />
                </Button>
              ) : (
                <>
                  <Button as={Link} to="/register" variant="primary">
                    Create account <ArrowRight size={16} />
                  </Button>
                  <Button as={Link} to="/login" variant="ghost">
                    Sign in
                  </Button>
                </>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="animate-float">
              <Card className="mx-auto max-w-sm p-6" hover={false}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-ember">
                    {nextEvent ? "Next up" : "No events yet"}
                  </span>
                  <span className="h-2 w-2 animate-pulse rounded-full bg-ember" />
                </div>

                {nextEvent ? (
                  <>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink dark:text-paper">
                      {nextEvent.title}
                    </h3>
                    <div className="mt-4 space-y-2 text-sm text-ink/60 dark:text-paper/60">
                      <div className="flex items-center gap-2">
                        <CalendarDays size={15} className="text-ember" />
                        {nextEvent.date}
                        {nextEvent.time ? ` · ${nextEvent.time}` : ""}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={15} className="text-ember" />
                        {nextEvent.venue}
                      </div>
                    </div>
                    <Badge className="mt-5">{nextEvent.category}</Badge>
                    <Link
                      to={`/events/${nextEvent.id}`}
                      className="focus-ring mt-5 flex items-center gap-1.5 text-sm font-semibold text-ember hover:gap-2.5 transition-all"
                    >
                      View details <ArrowRight size={14} />
                    </Link>
                  </>
                ) : (
                  <p className="mt-4 text-sm text-ink/60 dark:text-paper/60">
                    Check back soon — campus events will show up here as
                    they're announced.
                  </p>
                )}
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="max-w-lg">
            <h2 className="font-display text-2xl font-bold text-ink dark:text-paper sm:text-3xl">
              Three steps to your first event
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <motion.div key={step.n} variants={fadeUp}>
                <span className="font-display text-3xl font-bold text-ember/30">
                  {step.n}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink dark:text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-paper/60">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CAPABILITIES */}
      <section className="border-y border-ink/8 bg-ink/[0.02] dark:border-paper/10 dark:bg-paper/[0.03]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid gap-6 sm:grid-cols-3"
          >
            {capabilities.map((cap) => (
              <motion.div key={cap.title} variants={fadeUp}>
                <Card className="h-full p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-flame-gradient text-white">
                    <cap.icon size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-ink dark:text-paper">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-paper/60">
                    {cap.body}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* UPCOMING EVENTS PREVIEW */}
      {events && events.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-paper sm:text-3xl">
                What's happening
              </h2>
              <Link
                to="/events"
                className="focus-ring hidden items-center gap-1.5 text-sm font-semibold text-ember sm:flex"
              >
                View all <ArrowRight size={14} />
              </Link>
            </motion.div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.slice(0, 3).map((event) => (
                <motion.div key={event.id} variants={fadeUp}>
                  <Card className="h-full p-6">
                    <Badge>{event.category}</Badge>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-paper">
                      {event.title}
                    </h3>
                    <div className="mt-3 space-y-1.5 text-sm text-ink/55 dark:text-paper/55">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-ember" /> {event.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-ember" /> {event.venue}
                      </div>
                    </div>
                    <Link
                      to={`/events/${event.id}`}
                      className="focus-ring mt-5 flex items-center gap-1.5 text-sm font-semibold text-ember hover:gap-2.5 transition-all"
                    >
                      View details <ArrowRight size={14} />
                    </Link>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* CTA */}
      {!user && (
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-flame-gradient px-8 py-14 text-center sm:px-16"
          >
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Your campus, one platform.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/85">
              Create your account with your college email to get started.
            </p>
            <div className="mt-8">
              <Button
                as={Link}
                to="/register"
                variant="subtle"
                className="!bg-white !text-ember hover:!bg-white/90"
              >
                Create account <ArrowRight size={16} />
              </Button>
            </div>
          </motion.div>
        </section>
      )}
    </main>
  );
}

export default Home;
