import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes } from "react-icons/fa";
import { useApi } from "../../context/ApiContext";

const ARABIC = /[\u0600-\u06FF]/;

/**
 * The site is English/Ukrainian only. Text already in another language is shown as sent;
 * Arabic text is replaced by its translation (profile.welcome.messages.<id>), or null if
 * there is none so the slide is skipped.
 */
const localizeMessage = (message, i18n) => {
  if (!ARABIC.test(`${message.title} ${message.description}`)) return message;
  const key = `profile.welcome.messages.${message.id}`;
  if (!i18n.exists(`${key}.title`)) return null;
  return { ...message, title: i18n.t(`${key}.title`), description: i18n.t(`${key}.description`) };
};

/**
 * Welcome slides managed from the admin panel (GET welcome-messages).
 * Renders nothing until messages arrive, and closes itself if there are none.
 */
export default function WelcomeMessagesModal({ isOpen, onClose }) {
  const { t, i18n } = useTranslation();
  const { getWelcomeMessages } = useApi();
  const [messages, setMessages] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    let isMounted = true;
    setIndex(0);

    getWelcomeMessages()
      .then((all) => {
        if (!isMounted) return;
        const list = all.filter((m) => localizeMessage(m, i18n));
        if (list.length === 0) {
          onClose();
          return;
        }
        // Preload every slide image so moving between messages is instant
        list.forEach(({ image }) => {
          if (image) new Image().src = image;
        });
        setMessages(list);
      })
      .catch((err) => {
        console.warn("Failed to load welcome messages:", err);
        if (isMounted) onClose();
      });

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, getWelcomeMessages]);

  if (!isOpen || messages.length === 0) return null;

  const message = localizeMessage(messages[index], i18n);
  const isLast = index === messages.length - 1;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-message-title"
        className="relative w-full max-w-2xl overflow-hidden bg-surface rounded-3xl shadow-2xl border border-border/80 flex flex-col max-h-[92vh]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t("common.close", "Close")}
          className="absolute z-10 flex items-center justify-center text-white transition-colors rounded-full w-9 h-9 top-4 right-4 bg-black/50 hover:bg-black/70"
        >
          <FaTimes />
        </button>

        <div className="flex-1 overflow-y-auto">
          {message.image && (
            <div className="h-56 sm:h-72 bg-border/60">
              <img key={message.id} src={message.image} alt="" className="object-cover w-full h-full" />
            </div>
          )}
          <div className="p-6 space-y-3 text-center sm:p-8">
            <h2 id="welcome-message-title" className="text-xl font-bold sm:text-2xl text-text">
              {message.title}
            </h2>
            <p className="text-sm leading-relaxed whitespace-pre-line text-text-secondary">
              {message.description}
            </p>
          </div>
        </div>

        <div className="p-6 space-y-4 border-t border-border/60">
          {messages.length > 1 && (
            <div className="flex justify-center gap-1.5">
              {messages.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${i + 1} / ${messages.length}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-primary" : "w-2 bg-border"}`}
                />
              ))}
            </div>
          )}
          <div className="flex items-center gap-3">
            {index > 0 && (
              <button
                type="button"
                onClick={() => setIndex((i) => i - 1)}
                className="py-3.5 px-5 rounded-2xl border border-border hover:bg-background text-text font-bold text-sm transition-all"
              >
                {t("common.back", "Back")}
              </button>
            )}
            <button
              type="button"
              onClick={() => (isLast ? onClose() : setIndex((i) => i + 1))}
              className="flex-1 py-3.5 px-6 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-sm shadow-lg shadow-primary/25 transition-all"
            >
              {isLast ? t("profile.welcome.start", "Let's Start") : t("common.next", "Next")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
