import { motion } from "framer-motion";
import { LuCamera, LuMapPin } from "react-icons/lu";
import photo from "../../../assets/images/avatars/m1.jpg";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import LumenRays from "../../../components/fx/LumenRays";
import { Field, Panel, inputClass } from "../components/ui";
import type { Prefs, SetPrefs } from "../prefs";

const PEEPS = ["Ollie", "Juniper", "Basil", "Marlow", "Kit"];
const BIO_MAX = 160;

export const Avatar = ({ id, size }: { id: string; size: number }) =>
  id === "photo" ? (
    <img src={photo} alt="" style={{ width: size, height: size }} className="rounded-2xl object-cover" />
  ) : (
    <PeepAvatar seed={id} size={size} className="rounded-2xl!" />
  );

// Form on the left, and a card on the right that shows the changes as you type.
const ProfileSection = ({ prefs, set }: { prefs: Prefs; set: SetPrefs }) => (
  <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
    <div className="space-y-6">
      <Panel title="Your picture" hint="Use your photo, or pick a doodle if you'd rather stay low key.">
        <div className="flex flex-wrap items-center gap-2">
          {["photo", ...PEEPS].map((id) => (
            <button
              key={id}
              type="button"
              aria-label={id === "photo" ? "Use my photo" : `Use the ${id} doodle`}
              onClick={() => set({ avatar: id })}
              className="relative rounded-[18px] p-1 transition hover:-translate-y-0.5"
            >
              {prefs.avatar === id && (
                <motion.span layoutId="avatar-pick" className="absolute inset-0 rounded-[18px] ring-2 ring-primary" transition={{ type: "spring", bounce: 0.3, duration: 0.45 }} />
              )}
              <Avatar id={id} size={44} />
            </button>
          ))}
          <label className="flex h-[52px] w-[52px] cursor-pointer flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-lightborder text-text-muted transition hover:border-primary/40 hover:text-primary">
            <LuCamera />
            <span className="text-[10px] font-medium">Upload</span>
            <input type="file" accept="image/*" className="sr-only" />
          </label>
        </div>
      </Panel>

      <Panel title="About you">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" value={prefs.name} onChange={(e) => set({ name: e.target.value })} />
          <Field label="Username" prefix="lumos.app/u/" value={prefs.username} onChange={(e) => set({ username: e.target.value.replace(/\s/g, "").toLowerCase() })} />
          <Field label="Email" type="email" value={prefs.email} onChange={(e) => set({ email: e.target.value })} />
          <Field label="Location" value={prefs.location} onChange={(e) => set({ location: e.target.value })} />
        </div>
        <label className="mt-4 block">
          <span className="mb-1.5 flex justify-between text-xs font-medium text-text-secondary">
            Bio
            <span className={`tabular-nums ${prefs.bio.length > BIO_MAX - 20 ? "text-warning" : "text-text-muted"}`}>
              {prefs.bio.length}/{BIO_MAX}
            </span>
          </span>
          <textarea
            rows={3}
            maxLength={BIO_MAX}
            value={prefs.bio}
            onChange={(e) => set({ bio: e.target.value })}
            className={`${inputClass} h-auto resize-none py-3 leading-relaxed`}
          />
        </label>
      </Panel>
    </div>

    {/* Live preview */}
    <div className="xl:sticky xl:top-0 xl:self-start">
      <p className="mb-2 text-xs font-medium text-text-muted">How others see you</p>
      <div className="relative isolate overflow-hidden rounded-[22px] bg-black-primary p-5 text-white">
        <LumenRays tone="light" className="-z-10 right-0 top-0 h-full w-full" intensity={0.45} />
        <span className="absolute -bottom-20 -left-10 -z-10 h-44 w-44 rounded-full bg-primary/60 blur-3xl" />
        <motion.div key={prefs.avatar} initial={{ scale: 0.7, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }} className="w-fit">
          <Avatar id={prefs.avatar} size={64} />
        </motion.div>
        <p className="mt-4 truncate text-lg font-semibold">{prefs.name || "Your name"}</p>
        <p className="truncate text-xs text-white/55">@{prefs.username || "username"}</p>
        <p className="mt-3 line-clamp-3 min-h-[3lh] text-sm leading-relaxed text-white/80">{prefs.bio || "Say something about yourself."}</p>
        {prefs.location && (
          <p className="mt-4 flex items-center gap-1.5 text-xs text-white/55">
            <LuMapPin /> {prefs.location}
          </p>
        )}
      </div>
    </div>
  </div>
);

export default ProfileSection;
