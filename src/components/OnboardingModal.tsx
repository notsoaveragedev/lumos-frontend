import { useState } from "react";
import { Modal, Button } from "antd";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowRight, LuCheck, LuUser } from "react-icons/lu";
import CustomInput from "./CustomInput";
import LumenRays from "./fx/LumenRays";

import m1 from "../assets/images/avatars/m1.jpg";
import m2 from "../assets/images/avatars/m2.jpg";
import m3 from "../assets/images/avatars/m3.jpg";
import m4 from "../assets/images/avatars/m4.jpg";
import f1 from "../assets/images/avatars/f1.jpg";
import f2 from "../assets/images/avatars/f2.jpg";
import f3 from "../assets/images/avatars/f3.jpg";
import f4 from "../assets/images/avatars/f4.jpg";

const avatars = [m1, f1, m2, f2, m3, f3, m4, f4];

interface OnboardingModalProps {
  open: boolean;
  onSave: (data: { username: string; avatar: string }) => void;
}

const OnboardingModal = ({ open, onSave }: OnboardingModalProps) => {
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const name = username.trim();
  const nameError = submitted && !name ? "Pick a username to continue." : undefined;
  const avatarError = submitted && !avatar;

  const handleSave = () => {
    setSubmitted(true);
    if (name && avatar) onSave({ username: name, avatar });
  };

  return (
    <Modal
      open={open}
      closable={false}
      maskClosable={false}
      keyboard={false}
      footer={null}
      centered
      width={460}
      styles={{ container: { padding: 0, overflow: "hidden", borderRadius: 24 } }}
    >
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-primary to-[#8a86e8]">
        <LumenRays tone="light" className="left-1/2 top-0 h-full w-full -translate-x-1/2" spread={56} intensity={0.8} />
      </div>

      <div className="-mt-12 flex flex-col items-center px-7 pb-7 text-center">
        {/* Live preview of the chosen avatar */}
        <div className="relative h-24 w-24 overflow-hidden rounded-full bg-primary-light ring-4 ring-white">
          <AnimatePresence mode="wait" initial={false}>
            {avatar ? (
              <motion.img
                key={avatar}
                src={avatar}
                alt="Selected avatar"
                className="h-full w-full object-cover"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
              />
            ) : (
              <motion.span key="empty" className="flex h-full w-full items-center justify-center text-3xl text-primary/60">
                <LuUser />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-black-primary">
          Welcome to Lumos{name ? `, ${name}` : ""}
        </h2>
        <p className="mt-1.5 max-w-xs text-sm text-text-secondary [text-wrap:pretty]">
          Pick a face and a name. No pressure, but everyone will judge you.
        </p>

        <div className="mt-6 grid w-full grid-cols-4 gap-3 sm:grid-cols-8 sm:gap-2">
          {avatars.map((src, i) => {
            const selected = avatar === src;
            return (
              <button
                key={src}
                type="button"
                aria-label={`Avatar ${i + 1}`}
                aria-pressed={selected}
                onClick={() => setAvatar(src)}
                className={`relative aspect-square rounded-full transition duration-200 ${
                  selected ? "ring-2 ring-primary ring-offset-2" : "opacity-80 hover:-translate-y-0.5 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" className="h-full w-full rounded-full object-cover" />
                {selected && (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white ring-2 ring-white">
                    <LuCheck />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {avatarError && <p className="mt-2 text-[11px] font-medium text-error">Choose an avatar to continue.</p>}

        <CustomInput
          label="Username"
          placeholder="something cooler than xX_darkLord_Xx"
          value={username}
          maxLength={20}
          onChange={(e) => setUsername(e.target.value)}
          onPressEnter={handleSave}
          error={nameError}
          containerClass="mt-6 w-full text-left"
        />

        <Button type="primary" size="large" block onClick={handleSave} className="mt-6" iconPlacement="end" icon={<LuArrowRight />}>
          Start learning
        </Button>
      </div>
    </Modal>
  );
};

export default OnboardingModal;
