import React, { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaMinus, FaPlus, FaSearchPlus, FaTimes } from "react-icons/fa";
import QuizDialog from "./QuizDialog";
import { resolveImageUrl } from "../liveQuizUtils";

const ZOOM_LEVELS = [100, 175, 250, 400];

function Lightbox({ src, onClose }) {
  const { t } = useTranslation();
  const [level, setLevel] = useState(0);
  const buttonClass =
    "flex items-center justify-center w-11 h-11 text-white rounded-full bg-white/20 hover:bg-white/30 disabled:opacity-40";

  return (
    <QuizDialog
      label={t("liveQuiz.zoomImage")}
      onClose={onClose}
      className="flex flex-col w-full h-full max-w-6xl gap-3 pointer-events-none"
    >
      <div className="flex justify-end gap-2 pointer-events-auto">
        <button
          type="button"
          aria-label={t("liveQuiz.zoomOut")}
          disabled={level === 0}
          onClick={() => setLevel(level - 1)}
          className={buttonClass}
        >
          <FaMinus />
        </button>
        <button
          type="button"
          aria-label={t("liveQuiz.zoomIn")}
          disabled={level === ZOOM_LEVELS.length - 1}
          onClick={() => setLevel(level + 1)}
          className={buttonClass}
        >
          <FaPlus />
        </button>
        <button type="button" aria-label={t("liveQuiz.close")} onClick={onClose} className={buttonClass}>
          <FaTimes />
        </button>
      </div>
      <div className="flex flex-1 min-h-0 overflow-auto pointer-events-auto rounded-xl">
        <img
          src={src}
          alt=""
          style={level > 0 ? { width: `${ZOOM_LEVELS[level]}%` } : undefined}
          className={`m-auto bg-white rounded-lg ${
            level > 0 ? "max-w-none" : "max-w-full max-h-full object-contain"
          }`}
        />
      </div>
    </QuizDialog>
  );
}

/** Quiz image with a zoom button. With `openOnClick`, the image itself opens it too. */
export default function ZoomableImage({ url, className = "", openOnClick = true }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const src = resolveImageUrl(url);
  if (!src) return null;

  return (
    <div className="relative">
      <img
        src={src}
        alt=""
        draggable={false}
        onClick={openOnClick ? () => setOpen(true) : undefined}
        className={`${className} object-contain bg-white rounded-xl ${openOnClick ? "cursor-zoom-in" : ""}`}
      />
      <button
        type="button"
        aria-label={t("liveQuiz.zoomImage")}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className="absolute flex items-center justify-center w-10 h-10 text-white rounded-full top-2 right-2 bg-black/60 hover:bg-black/80"
      >
        <FaSearchPlus />
      </button>
      {open && <Lightbox src={src} onClose={close} />}
    </div>
  );
}
