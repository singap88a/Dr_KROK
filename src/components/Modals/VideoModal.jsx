import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaTimes } from "react-icons/fa";

// Convert YouTube / Vimeo links to their embed format; other URLs are returned as is
const getEmbedVideoUrl = (url) => {
  const yt = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/i
  );
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=0&rel=0`;

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?([0-9]+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return url;
};

const isDirectVideoFile = (url) => /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
const isYouTubeShort = (url) => /youtube\.com\/shorts\//i.test(url);

/** Popup with the video only, sized to the video's own shape so nothing is cropped. */
export default function VideoModal({ videoUrl, onClose }) {
  const { t } = useTranslation();
  const url = videoUrl?.trim();

  useEffect(() => {
    if (!url) return;
    const handleKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [url, onClose]);

  if (!url) return null;

  const isDirect = isDirectVideoFile(url);
  const isShort = isYouTubeShort(url);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("testimonials.watch_video", "Watch Video")}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-w-full ${isDirect || isShort ? "w-fit" : "w-full max-w-4xl"}`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute z-10 flex items-center justify-center w-9 h-9 text-white bg-red-500 rounded-full shadow-lg -top-3 -right-3 hover:bg-red-600"
          aria-label={t("testimonials.close_video", "Close")}
          title={t("testimonials.close_video", "Close")}
        >
          <FaTimes />
        </button>

        {isDirect ? (
          <video
            src={url}
            controls
            autoPlay
            playsInline
            className="block object-contain w-auto h-auto max-w-full max-h-[88vh] bg-black rounded-xl shadow-2xl"
          />
        ) : (
          <iframe
            src={getEmbedVideoUrl(url)}
            title={t("testimonials.watch_video", "Watch Video")}
            className={`block max-w-full bg-black rounded-xl shadow-2xl ${isShort ? "h-[88vh] aspect-[9/16]" : "w-full aspect-video"}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
