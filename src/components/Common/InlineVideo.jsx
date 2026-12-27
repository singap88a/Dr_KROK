import React from "react";
import { getEmbedVideoUrl, isDirectVideoFile, isYouTubeShort } from "../../utils/videoUrl";

/** Video played in place, full width of its container and in its own aspect ratio (never cropped). */
export default function InlineVideo({ url, title, className = "" }) {
  if (isDirectVideoFile(url)) {
    return (
      <video
        // #t makes mobile Safari paint the first frame instead of a blank box
        src={`${url}#t=0.001`}
        controls
        playsInline
        preload="metadata"
        aria-label={title}
        className={`block w-full h-auto bg-black ${className}`}
      />
    );
  }

  return (
    <iframe
      src={getEmbedVideoUrl(url)}
      title={title}
      loading="lazy"
      className={`block w-full bg-black ${isYouTubeShort(url) ? "aspect-[9/16]" : "aspect-video"} ${className}`}
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}
