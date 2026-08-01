import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

function EventDetails({ events }) {
  const { id } = useParams();

  const event = events.find((item) => String(item.id) === String(id));

  if (!event) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-display text-2xl font-bold text-ink dark:text-paper">
          Event not found
        </h1>
        <p className="mt-2 text-ink/60 dark:text-paper/60">
          This event may have been removed or the link is incorrect.
        </p>
        <Link
          to="/events"
          className="focus-ring mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ember"
        >
          <ArrowLeft size={14} /> Back to events
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Card hover={false} className="p-8 sm:p-10">
          <Badge>{event.category}</Badge>

          <h1 className="mt-4 font-display text-2xl font-bold text-ink dark:text-paper sm:text-3xl">
            {event.title}
          </h1>

          <div className="mt-6 grid gap-3 border-t border-ink/8 pt-6 dark:border-paper/10 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 text-sm text-ink/70 dark:text-paper/70">
              <CalendarDays size={16} className="text-ember" />
              {event.date}
            </div>
            {event.time && (
              <div className="flex items-center gap-2.5 text-sm text-ink/70 dark:text-paper/70">
                <Clock size={16} className="text-ember" />
                {event.time}
              </div>
            )}
            <div className="flex items-center gap-2.5 text-sm text-ink/70 dark:text-paper/70 sm:col-span-2">
              <MapPin size={16} className="text-ember" />
              {event.venue}
            </div>
          </div>

          <Link
            to="/events"
            className="focus-ring mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ember hover:gap-2.5 transition-all"
          >
            <ArrowLeft size={14} /> Back to events
          </Link>
        </Card>
      </motion.div>
    </main>
  );
}

export default EventDetails;
