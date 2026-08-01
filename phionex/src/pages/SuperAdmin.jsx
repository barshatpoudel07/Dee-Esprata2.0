import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, ShieldCheck, ArrowUpCircle, Ban, CheckCircle2 } from "lucide-react";
import { supabase } from "../supabaseClient";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

function SuperAdmin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadUsers() {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase
      .from("profiles")
      .select(
        `id, full_name, registration_number, role, is_verified, is_active, colleges ( name, code )`
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Could not load users:", error);
      setMessage("Could not load users. Check the browser console.");
      setLoading(false);
      return;
    }

    setUsers(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function verifyStudent(userId) {
    const { error } = await supabase
      .from("profiles")
      .update({ is_verified: true })
      .eq("id", userId);

    if (error) {
      console.error(error);
      setMessage("Could not verify the student.");
      return;
    }

    setMessage("Student verified successfully.");
    loadUsers();
  }

  async function promoteToAdmin(userId) {
    const { error } = await supabase
      .from("profiles")
      .update({ role: "college_admin" })
      .eq("id", userId);

    if (error) {
      console.error(error);
      setMessage("Could not promote the student.");
      return;
    }

    setMessage("Student promoted to College Admin.");
    loadUsers();
  }

  async function toggleUserStatus(userId, currentStatus) {
    const { error } = await supabase
      .from("profiles")
      .update({ is_active: !currentStatus })
      .eq("id", userId);

    if (error) {
      console.error(error);
      setMessage("Could not update account status.");
      return;
    }

    setMessage(currentStatus ? "Account suspended." : "Account reactivated.");
    loadUsers();
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h1 className="font-display text-3xl font-bold text-ink dark:text-paper">Super admin dashboard</h1>
          <p className="mt-2 text-ink/60 dark:text-paper/60">
            Manage students and college admins across Phionex.
          </p>
        </div>
        <Button variant="ghost" onClick={loadUsers}>
          <RefreshCw size={14} /> Refresh
        </Button>
      </motion.div>

      {message && (
        <p className="mt-6 rounded-lg bg-ember/10 px-4 py-2.5 text-sm font-medium text-ember">{message}</p>
      )}

      <Card hover={false} className="mt-8 overflow-hidden p-0">
        {loading ? (
          <p className="p-10 text-center text-sm text-ink/50 dark:text-paper/50">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="p-10 text-center text-sm text-ink/50 dark:text-paper/50">No users found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-ink/8 text-xs uppercase tracking-wide text-ink/45 dark:border-paper/10 dark:text-paper/45">
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">College</th>
                  <th className="px-6 py-4 font-medium">Reg. no.</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Verified</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/8 dark:divide-paper/10">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 font-medium text-ink dark:text-paper">{user.full_name}</td>
                    <td className="px-6 py-4 text-ink/65 dark:text-paper/65">
                      {user.colleges?.name || "No college"}
                    </td>
                    <td className="px-6 py-4 text-ink/65 dark:text-paper/65">
                      {user.registration_number || "Not provided"}
                    </td>
                    <td className="px-6 py-4 text-ink/65 dark:text-paper/65">{user.role}</td>
                    <td className="px-6 py-4">
                      <Badge className={user.is_verified ? "" : "border-ash/30 bg-ash/10 text-ash"}>
                        {user.is_verified ? "Verified" : "Pending"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                          user.is_active
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-blaze/10 text-blaze"
                        }`}
                      >
                        {user.is_active ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {!user.is_verified && user.role === "student" && (
                          <Button variant="subtle" className="!px-2.5 !py-1.5 !text-xs" onClick={() => verifyStudent(user.id)}>
                            <ShieldCheck size={13} /> Verify
                          </Button>
                        )}
                        {user.is_verified && user.role === "student" && (
                          <Button variant="subtle" className="!px-2.5 !py-1.5 !text-xs" onClick={() => promoteToAdmin(user.id)}>
                            <ArrowUpCircle size={13} /> Make admin
                          </Button>
                        )}
                        {user.role !== "super_admin" && (
                          <Button
                            variant="outline"
                            className={`!px-2.5 !py-1.5 !text-xs ${
                              user.is_active
                                ? "!border-blaze !text-blaze hover:!bg-blaze hover:!text-white"
                                : "!border-emerald-500 !text-emerald-600 hover:!bg-emerald-500 hover:!text-white"
                            }`}
                            onClick={() => toggleUserStatus(user.id, user.is_active)}
                          >
                            {user.is_active ? <Ban size={13} /> : <CheckCircle2 size={13} />}
                            {user.is_active ? "Suspend" : "Activate"}
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </main>
  );
}

export default SuperAdmin;
