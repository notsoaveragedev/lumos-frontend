import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuLock, LuMail, LuSend } from "react-icons/lu";
import { team } from "../data";
import { Segmented } from "./controls";
import {
  initialGrants,
  permissions,
  roleOf,
  type Permission,
  type Role,
} from "./data";

const ROLES = ["Admin", "Reviewer", "Finance"] as const;

const Team = () => {
  const [roles, setRoles] = useState(roleOf);
  const [grants, setGrants] = useState(initialGrants);
  const [invites, setInvites] = useState<{ email: string; role: Role }[]>([]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Reviewer");
  const valid = /^\S+@\S+\.\S+$/.test(email);

  const toggle = (r: Role, p: Permission) =>
    setGrants((g) => ({
      ...g,
      [r]: g[r].includes(p) ? g[r].filter((x) => x !== p) : [...g[r], p],
    }));

  const invite = (e: FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    setInvites((i) => [...i, { email: email.trim(), role }]);
    setEmail("");
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
        <h2 className="text-base font-semibold tracking-tight text-text-primary">
          People
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Who can open this console, and as what.
        </p>
        <ul className="mt-4 divide-y divide-lightborder">
          {team.map((m) => (
            <li
              key={m.name}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <span className="flex items-center gap-3">
                <img
                  src={m.avatar}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover"
                />
                <span>
                  <span className="block text-sm font-medium text-text-primary">
                    {m.name}
                    {m.you && (
                      <span className="ml-2 text-xs font-normal text-text-muted">
                        You
                      </span>
                    )}
                  </span>
                  <span className="block text-xs text-text-muted">
                    {grants[roles[m.name]].length} of {permissions.length}{" "}
                    permissions
                  </span>
                </span>
              </span>
              {m.you ? (
                <span className="flex items-center gap-1.5 rounded-xl bg-bg-grey px-3 py-1.5 text-sm font-medium text-text-secondary">
                  <LuLock size={13} /> Admin
                </span>
              ) : (
                <Segmented
                  id={`role-${m.name}`}
                  label={`Role for ${m.name}`}
                  value={roles[m.name]}
                  options={ROLES}
                  onChange={(r) => setRoles((x) => ({ ...x, [m.name]: r }))}
                />
              )}
            </li>
          ))}
          <AnimatePresence initial={false}>
            {invites.map((i) => (
              <motion.li
                key={i.email}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="overflow-hidden"
              >
                <span className="flex items-center justify-between gap-3 py-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-dashed border-border-dark text-text-muted">
                      <LuMail size={15} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-text-primary">
                        {i.email}
                      </span>
                      <span className="block text-xs text-text-muted">
                        Invited as {i.role}, link expires in 7 days
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md bg-primary-light px-2 py-1 text-[11px] font-semibold text-primary">
                    Pending
                  </span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <form
          onSubmit={invite}
          className="mt-4 grid gap-3 rounded-2xl bg-bg-grey p-4"
        >
          <label
            htmlFor="invite-email"
            className="text-sm font-medium text-text-primary"
          >
            Invite someone
          </label>
          <input
            id="invite-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@lumos.app"
            className="rounded-xl bg-white px-3.5 py-2.5 text-sm text-text-primary outline-none ring-1 ring-lightborder placeholder:text-text-muted focus:ring-primary"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented
              id="invite-role"
              label="Role for invite"
              value={role}
              options={ROLES}
              onChange={setRole}
            />
            <button
              type="submit"
              disabled={!valid}
              className="flex items-center gap-2 rounded-xl bg-black-primary px-4 py-2.5 text-sm font-semibold text-white transition active:scale-[0.98] disabled:bg-disabled-bg disabled:text-disabled"
            >
              <LuSend size={14} /> Send invite
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-[22px] bg-white ring-1 ring-lightborder">
        <div className="p-5 pb-3 sm:p-6 sm:pb-3">
          <h2 className="text-base font-semibold tracking-tight text-text-primary">
            What each role can do
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Admin always has everything, so nobody gets locked out.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] text-sm">
            <thead>
              <tr className="text-xs text-text-muted">
                <th className="px-5 py-3 text-left font-medium sm:px-6">
                  Permission
                </th>
                {ROLES.map((r) => (
                  <th key={r} className="w-24 px-2 py-3 font-medium">
                    {r}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.id} className="border-t border-lightborder">
                  <td className="px-5 py-3 text-text-primary sm:px-6">
                    {p.label}
                  </td>
                  {ROLES.map((r) => {
                    const on = grants[r].includes(p.id);
                    const locked = r === "Admin";
                    return (
                      <td key={r} className="px-2 py-3 text-center">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          aria-label={`${r} can ${p.label.toLowerCase()}`}
                          disabled={locked}
                          onClick={() => toggle(r, p.id)}
                          className={`mx-auto flex h-7 w-7 items-center justify-center rounded-lg transition ${on ? (locked ? "bg-primary/60 text-white" : "bg-primary text-white") : "bg-bg-grey text-transparent ring-1 ring-lightborder hover:ring-primary/40"} ${locked ? "cursor-not-allowed" : "active:scale-90"}`}
                        >
                          <motion.span
                            initial={false}
                            animate={{ scale: on ? 1 : 0.4 }}
                          >
                            <LuCheck size={14} />
                          </motion.span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Team;
