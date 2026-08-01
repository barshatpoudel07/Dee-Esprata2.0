import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, CalendarDays, MapPin, ArrowRight } from "lucide-react";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function Events({ events }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(events.map((event) => event.category).filter(Boolean)),
  ];

  const filteredEvents = events.filter((event) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      event.title.toLowerCase().includes(searchText) ||
      event.venue.toLowerCase().includes(searchText) ||
      event.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <motion.div initial="hidden" animate="show" variants={fadeUp}>
        <h1 className="font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          Upcoming events
        </h1>
        <p className="mt-3 max-w-xl text-ink/60 dark:text-paper/60">
          Discover workshops, competitions, sports, and other ASMT events.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        transition={{ delay: 0.1 }}
        className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40 dark:text-paper/40" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="focus-ring w-full rounded-xl border border-ink/12 bg-transparent py-2.5 pl-10 pr-3.5 text-sm text-ink placeholder:text-ink/35 dark:border-paper/15 dark:text-paper dark:placeholder:text-paper/35"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`focus-ring rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-flame-gradient text-white"
                  : "border border-ink/12 text-ink/65 hover:border-ember/40 hover:text-ember dark:border-paper/15 dark:text-paper/65"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.05 * i }}
            >
              <Card className="h-full p-6">
                <Badge>{event.category}</Badge>
                <h2 className="mt-4 font-display text-lg font-semibold text-ink dark:text-paper">
                  {event.title}
                </h2>
                <div className="mt-3 space-y-1.5 text-sm text-ink/55 dark:text-paper/55">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={14} className="text-ember" />
                    {event.date}
                    {event.time ? ` · ${event.time}` : ""}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-ember" />
                    {event.venue}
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
          ))
        ) : (
          <p className="col-span-full py-16 text-center text-ink/50 dark:text-paper/50">
            No events found.
          </p>
        )}
      </div>
    </main>
  );
}

export default Events;
