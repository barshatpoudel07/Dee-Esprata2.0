import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, CalendarDays, MapPin } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

const CATEGORIES = ["Workshop", "Hackathon", "Sports", "Competition", "Seminar"];

const fieldClass =
  "focus-ring w-full rounded-xl border border-ink/12 bg-transparent py-2.5 px-3.5 text-sm text-ink placeholder:text-ink/35 dark:border-paper/15 dark:text-paper dark:placeholder:text-paper/35";

function Admin({ events, addEvent, deleteEvent, updateEvent }) {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    venue: "",
    category: "Workshop",
  });
  const [editingId, setEditingId] = useState(null);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      updateEvent({ ...formData, id: editingId });
      alert("Event updated successfully!");
      setEditingId(null);
    } else {
      addEvent(formData);
      alert("Event added successfully!");
    }

    setFormData({ title: "", date: "", time: "", venue: "", category: "Workshop" });
  }

  const workshopCount = events.filter((e) => e.category === "Workshop").length;
  const sportsCount = events.filter((e) => e.category === "Sports").length;

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-display text-3xl font-bold text-ink dark:text-paper">Admin dashboard</h1>
        <p className="mt-2 text-ink/60 dark:text-paper/60">Add and manage campus events.</p>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <Card hover={false} className="p-7">
          <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">
            {editingId !== null ? "Update event" : "Add new event"}
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">Event title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter event title"
                required
                className={fieldClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required className={fieldClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">Time</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} required className={fieldClass} />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">Venue</label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="Example: ASMT Main Hall"
                required
                className={fieldClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink/80 dark:text-paper/80">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className={fieldClass}>
                {CATEGORIES.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <Button type="submit" variant="primary" className="w-full">
              {editingId !== null ? (
                <>
                  <Pencil size={15} /> Update event
                </>
              ) : (
                <>
                  <Plus size={15} /> Add event
                </>
              )}
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
          {[
            { label: "Total events", value: events.length },
            { label: "Workshops", value: workshopCount },
            { label: "Sports events", value: sportsCount },
          ].map((stat) => (
            <Card key={stat.label} hover={false} className="flex-1 bg-flame-gradient p-6 text-center text-white">
              <h2 className="font-display text-4xl font-bold">{stat.value}</h2>
              <p className="mt-1 text-sm text-white/85">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>

      <Card hover={false} className="mt-8 p-7">
        <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">Manage events</h2>

        <div className="mt-5 divide-y divide-ink/8 dark:divide-paper/10">
          {events.length === 0 && (
            <p className="py-8 text-center text-sm text-ink/50 dark:text-paper/50">No events yet.</p>
          )}

          {events.map((event) => (
            <div key={event.id} className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-ink dark:text-paper">{event.title}</h3>
                  <Badge>{event.category}</Badge>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm text-ink/55 dark:text-paper/55">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={13} className="text-ember" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-ember" /> {event.venue}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="subtle"
                  className="!px-3 !py-2"
                  onClick={() => {
                    setFormData({
                      title: event.title,
                      date: event.date,
                      time: event.time,
                      venue: event.venue,
                      category: event.category,
                    });
                    setEditingId(event.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <Pencil size={14} /> Edit
                </Button>
                <Button
                  variant="outline"
                  className="!px-3 !py-2 !border-blaze !text-blaze hover:!bg-blaze hover:!text-white"
                  onClick={() => {
                    const confirmed = window.confirm(`Delete "${event.title}"?`);
                    if (confirmed) deleteEvent(event.id);
                  }}
                >
                  <Trash2 size={14} /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}

export default Admin;
