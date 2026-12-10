import { useRef } from "react";
import { LuCamera, LuGlobe, LuStar } from "react-icons/lu";
import LumenRays from "../../../components/fx/LumenRays";
import Tilt from "../../../components/fx/Tilt";
import { Field, Panel, inputClass } from "../../settings/components/ui";
import { totals } from "../data";
import type { StudioPrefs } from "./data";

interface Props {
  prefs: StudioPrefs;
  set: (patch: Partial<StudioPrefs>) => void;
}

const PublicCard = ({ prefs }: { prefs: StudioPrefs }) => (
  <Tilt max={5}>
    <article className="overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder shadow-[0_30px_70px_-34px_rgba(107,102,222,0.6)]">
      <div className="relative isolate h-24 overflow-hidden bg-gradient-to-br from-primary to-[#9b97ee]">
        <LumenRays
          tone="light"
          intensity={0.6}
          showSource={false}
          className="-z-10 left-1/2 top-0 h-full w-full -translate-x-1/2"
        />
      </div>
      <div className="px-5 pb-5">
        <img
          src={prefs.avatar}
          alt=""
          className="relative -mt-10 h-20 w-20 rounded-full object-cover ring-4 ring-white"
        />
        <h3 className="mt-3 text-lg font-semibold tracking-tight text-text-primary">
          {prefs.name || "Your name"}
        </h3>
        <p className="text-sm text-text-secondary">
          {prefs.headline || "A one line headline"}
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-bg-grey p-3 text-center">
          <div>
            <dt className="text-[10px] text-text-muted">Rating</dt>
            <dd className="flex items-center justify-center gap-1 text-sm font-semibold text-text-primary">
              <LuStar size={12} className="fill-warning text-warning" />
              {totals.rating.toFixed(1)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] text-text-muted">Students</dt>
            <dd className="text-sm font-semibold tabular-nums text-text-primary">
              {totals.students.toLocaleString("en-US")}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] text-text-muted">Courses</dt>
            <dd className="text-sm font-semibold text-text-primary">
              {totals.live}
            </dd>
          </div>
        </dl>
        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-text-secondary">
          {prefs.bio || "Tell learners who you are and why you teach."}
        </p>
        {prefs.website && (
          <p className="mt-3 flex items-center gap-1.5 truncate text-xs font-medium text-primary">
            <LuGlobe size={12} /> {prefs.website}
          </p>
        )}
      </div>
    </article>
  </Tilt>
);

const ProfileSection = ({ prefs, set }: Props) => {
  const file = useRef<HTMLInputElement>(null);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <Panel
        title="Public profile"
        hint="Shown on every course page and in search."
      >
        <div className="mb-6 flex items-center gap-4">
          <img
            src={prefs.avatar}
            alt=""
            className="h-16 w-16 rounded-full object-cover"
          />
          <button
            type="button"
            onClick={() => file.current?.click()}
            className="flex h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-medium text-text-primary ring-1 ring-lightborder transition hover:ring-primary/40"
          >
            <LuCamera size={15} /> Change photo
          </button>
          <input
            ref={file}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const picked = e.target.files?.[0];
              if (picked) set({ avatar: URL.createObjectURL(picked) });
            }}
          />
        </div>
        <div className="grid gap-4">
          <Field
            label="Name"
            value={prefs.name}
            onChange={(e) => set({ name: e.target.value })}
          />
          <Field
            label="Headline"
            value={prefs.headline}
            maxLength={70}
            onChange={(e) => set({ headline: e.target.value })}
          />
          <label className="block">
            <span className="mb-1.5 flex justify-between text-xs font-medium text-text-secondary">
              Bio
              <span className="tabular-nums text-text-muted">
                {prefs.bio.length}/300
              </span>
            </span>
            <textarea
              rows={4}
              maxLength={300}
              value={prefs.bio}
              onChange={(e) => set({ bio: e.target.value })}
              className={`${inputClass} h-auto resize-none py-3 leading-relaxed`}
            />
          </label>
          <Field
            label="Website"
            prefix="https://"
            value={prefs.website}
            onChange={(e) => set({ website: e.target.value })}
          />
        </div>
      </Panel>
      <div className="xl:sticky xl:top-0">
        <p className="mb-3 text-xs font-medium text-text-muted">
          What learners see
        </p>
        <PublicCard prefs={prefs} />
      </div>
    </div>
  );
};

export default ProfileSection;
