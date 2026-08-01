import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { supabase } from "./supabaseClient";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import SuperAdmin from "./pages/SuperAdmin";
import Register from "./pages/Register";

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  const [events, setEvents] = useState([]);

  // Keep the premium splash on screen for a minimum, consistent duration
  // regardless of how fast the session check resolves.
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  async function loadUserProfile(authUser) {
    if (!authUser) {
      setUser(null);
      setAuthLoading(false);
      return;
    }

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("id, full_name, role, is_verified, is_active")
      .eq("id", authUser.id)
      .single();

    if (error) {
      console.error("Could not load user profile:", error);

      setUser(null);
      setAuthLoading(false);
      return;
    }

    if (!profile.is_active) {
      await supabase.auth.signOut();

      setUser(null);
      setAuthLoading(false);
      return;
    }

    setUser({
      id: profile.id,
      name: profile.full_name,
      role: profile.role,
      isVerified: profile.is_verified,
    });

    setAuthLoading(false);
  }

  useEffect(() => {
    async function loadSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      await loadUserProfile(session?.user ?? null);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUserProfile(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function fetchEvents() {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("date", { ascending: true });

    if (error) {
      console.error("Error loading events:", error);
      return;
    }

    setEvents(data);
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  async function addEvent(newEvent) {
    const { error } = await supabase.from("events").insert([
      {
        title: newEvent.title,
        date: newEvent.date,
        time: newEvent.time,
        venue: newEvent.venue,
        category: newEvent.category,
      },
    ]);

    if (error) {
      console.error(error);
      alert("Could not add event.");
      return;
    }

    await fetchEvents();
    alert("Event added successfully!");
  }

  async function deleteEvent(id) {
    const { error } = await supabase.from("events").delete().eq("id", id);

    if (error) {
      console.error(error);
      alert("Could not delete event.");
      return;
    }

    await fetchEvents();
    alert("Event deleted successfully!");
  }

  async function updateEvent(updatedEvent) {
    const { error } = await supabase
      .from("events")
      .update({
        title: updatedEvent.title,
        date: updatedEvent.date,
        time: updatedEvent.time,
        venue: updatedEvent.venue,
        category: updatedEvent.category,
      })
      .eq("id", updatedEvent.id);

    if (error) {
      console.error(error);
      alert("Could not update event.");
      return;
    }

    await fetchEvents();
    alert("Event updated successfully!");
  }

  const booting = authLoading || showSplash;

  return (
    <ThemeProvider>
      <LoadingScreen visible={booting} />

      {!authLoading && (
        <BrowserRouter>
          <div className="flex min-h-screen flex-col bg-paper text-ink dark:bg-ink dark:text-paper">
            <Navbar user={user} setUser={setUser} />

            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home events={events} user={user} />} />

                <Route path="/login" element={<Login setUser={setUser} />} />

                <Route path="/register" element={<Register />} />

                <Route path="/events" element={<Events events={events} />} />

                <Route
                  path="/events/:id"
                  element={<EventDetails events={events} />}
                />

                <Route
                  path="/admin"
                  element={
                    user &&
                    (user.role === "college_admin" || user.role === "super_admin") ? (
                      <Admin
                        events={events}
                        addEvent={addEvent}
                        deleteEvent={deleteEvent}
                        updateEvent={updateEvent}
                      />
                    ) : (
                      <Login setUser={setUser} />
                    )
                  }
                />

                <Route
                  path="/super-admin"
                  element={
                    user?.role === "super_admin" ? (
                      <SuperAdmin />
                    ) : (
                      <Login setUser={setUser} />
                    )
                  }
                />
              </Routes>
            </div>

            <Footer />
          </div>
        </BrowserRouter>
      )}
    </ThemeProvider>
  );
}

export default App;
