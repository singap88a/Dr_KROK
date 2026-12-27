// Convert YouTube / Vimeo links to their embed format; other URLs are returned as is
export const getEmbedVideoUrl = (url) => {
  const yt = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/i
  );
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=0&rel=0`;

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?([0-9]+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return url;
};

export const isDirectVideoFile = (url) => /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
export const isYouTubeShort = (url) => /youtube\.com\/shorts\//i.test(url);
