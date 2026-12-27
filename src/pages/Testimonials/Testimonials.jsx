import React, { useState, useEffect, useMemo } from "react";
import { FaStar, FaTimes, FaFire, FaBookOpen, FaQuoteLeft } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useApi } from "../../context/ApiContext";
import Pagination from "../../components/Common/Pagination";
import InlineVideo from "../../components/Common/InlineVideo";
import { isDirectVideoFile, isYouTubeShort } from "../../utils/videoUrl";

const PER_PAGE = 12;

const getVideoUrl = (item) => item.video?.trim() || "";

// Approximate card height relative to a text card, used to keep the columns balanced
const getCardWeight = (item) => {
  const url = getVideoUrl(item);
  if (!url) return 1;
  return isDirectVideoFile(url) || isYouTubeShort(url) ? 3 : 1.5;
};

// Same breakpoints as Tailwind's md / lg
const getColumnCount = () => {
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  return window.matchMedia("(min-width: 768px)").matches ? 2 : 1;
};

const useColumnCount = () => {
  const [count, setCount] = useState(getColumnCount);
  useEffect(() => {
    const update = () => setCount(getColumnCount());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
};

export default function Testimonials() {
  const { t } = useTranslation();
  const { request } = useApi();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTestimonialForText, setSelectedTestimonialForText] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTestimonials = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await request(`testimonial?page=${page}&per_page=${PER_PAGE}`);
      setTestimonials(response.data || []);
      if (response.pagination) {
        setTotalPages(response.pagination.total_pages || 1);
        setCurrentPage(response.pagination.current_page || page);
      } else {
        setTotalPages(1);
      }
    } catch (err) {
      console.error("Failed to fetch testimonials:", err);
      setError(t("testimonials.error", "Error loading testimonials"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials(1);
  }, []);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchTestimonials(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeTextModal = () => setSelectedTestimonialForText(null);

  useEffect(() => {
    if (!selectedTestimonialForText) return;
    const handleKeyDown = (e) => e.key === "Escape" && setSelectedTestimonialForText(null);
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedTestimonialForText]);

  // Put each review in the shortest column so far, keeping the API order from the top
  const columnCount = useColumnCount();
  const columns = useMemo(() => {
    const cols = Array.from({ length: columnCount }, () => ({ weight: 0, items: [] }));
    testimonials.forEach((item) => {
      const shortest = cols.reduce((a, b) => (b.weight < a.weight ? b : a));
      shortest.items.push(item);
      shortest.weight += getCardWeight(item);
    });
    return cols.map((col) => col.items);
  }, [testimonials, columnCount]);

  if (loading && testimonials.length === 0) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary"></div>
          <p className="text-gray-500">{t("testimonials.loading", "Loading...")}</p>
        </div>
      </section>
    );
  }

  if (error && testimonials.length === 0) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4 text-red-500">{error}</p>
          <button
            onClick={() => fetchTestimonials(currentPage)}
            className="px-4 py-2 text-white transition-colors rounded-lg bg-primary hover:bg-primary/90"
          >
            {t("common.retry", "Retry")}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="px-4 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {t("testimonials.all_reviews", "Students Reviews")}
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("testimonials.subtitle", "See what our students are saying about us.")}
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500">{t("testimonials.no_testimonials", "No testimonials available at the moment.")}</p>
          </div>
        ) : (
          <div>
            {/* Independent columns, so a tall video never stretches the cards beside it */}
            <div className="flex items-start gap-6 sm:gap-8">
              {columns.map((column, columnIndex) => (
                <div key={columnIndex} className="flex flex-col flex-1 min-w-0 gap-6 sm:gap-8">
                  {column.map((item) => {
                    const isTop = Boolean(item.is_top);
                    const videoUrl = getVideoUrl(item);

                    return (
                      <div
                        key={item.id}
                        className={`relative flex flex-col bg-white dark:bg-gray-800 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
                          isTop
                            ? "border-2 border-amber-400 dark:border-amber-500 shadow-xl ring-2 ring-amber-400/20"
                            : "border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-xl"
                        }`}
                      >
                        {/* Top Review Badge */}
                        {isTop && (
                          <div className="absolute -top-3.5 right-4 z-10">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-md">
                              <FaFire className="text-[11px]" />
                              {t("testimonials.top_badge", "Top Review")}
                            </span>
                          </div>
                        )}

                        {videoUrl && (
                          <InlineVideo
                            url={videoUrl}
                            title={`${t("testimonials.watch_video", "Watch Video")} - ${item.name}`}
                            className="rounded-t-[14px]"
                          />
                        )}

                        {/* Card Content Area */}
                        <div className="flex flex-col p-6">
                          {/* Avatar & Student Info */}
                          <div className="flex items-start gap-4 mb-4">
                            <div className="flex-shrink-0">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className={`object-cover w-14 h-14 rounded-full border-2 ${
                                    isTop ? "border-amber-400" : "border-primary"
                                  }`}
                                  onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/64x64?text=Student";
                                  }}
                                />
                              ) : (
                                <div
                                  className={`flex items-center justify-center w-14 h-14 rounded-full border-2 font-bold text-xl ${
                                    isTop
                                      ? "bg-amber-500/10 border-amber-400 text-amber-500"
                                      : "bg-gray-200 border-primary text-primary dark:bg-gray-700"
                                  }`}
                                >
                                  {item.name?.charAt(0)?.toUpperCase() || "S"}
                                </div>
                              )}
                            </div>

                            <div className="flex flex-col min-w-0 flex-1">
                              <h3 className="mb-0.5 text-lg font-bold text-gray-900 dark:text-white truncate">
                                {item.name}
                              </h3>
                              {item.university && (
                                <span className="mb-1 text-xs text-gray-500 dark:text-gray-400 truncate">
                                  {item.university}
                                </span>
                              )}

                              {item.rating && (
                                <div className="flex items-center gap-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <FaStar
                                      key={i}
                                      className={`text-xs ${
                                        i < Number(item.rating)
                                          ? "text-yellow-400 fill-yellow-400"
                                          : "text-gray-300 dark:text-gray-600"
                                      }`}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Written review: behind a button when the video is the main content */}
                          {!videoUrl && (
                            <p className="text-sm leading-relaxed text-left text-gray-600 dark:text-gray-300 line-clamp-4">
                              {item.description}
                            </p>
                          )}

                          {item.description && (
                            <div className={videoUrl ? "" : "mt-4 pt-4 border-t border-gray-100 dark:border-gray-700/60"}>
                              <button
                                type="button"
                                onClick={() => setSelectedTestimonialForText(item)}
                                className={
                                  videoUrl
                                    ? "flex items-center justify-center w-full gap-2 px-4 py-2.5 text-sm font-semibold transition-colors rounded-xl border border-primary text-primary hover:bg-primary hover:text-white"
                                    : "inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                                }
                              >
                                <FaBookOpen className="text-xs" />
                                {videoUrl
                                  ? t("testimonials.read_text_review", "Read Written Review")
                                  : t("testimonials.read_more", "Read More")}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                loading={loading}
              />
            </div>
          </div>
        )}
      </div>

      {/* Full Text Review Modal (Popup) */}
      {selectedTestimonialForText && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedTestimonialForText.name}
          onClick={closeTextModal}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl p-6 sm:p-8 mx-auto bg-white shadow-2xl rounded-2xl dark:bg-gray-800 max-h-[85vh] flex flex-col"
          >
            <button
              type="button"
              onClick={closeTextModal}
              className="absolute text-gray-400 top-4 right-4 hover:text-gray-900 dark:hover:text-white p-1 rounded-lg transition-colors"
              title={t("common.close", "Close")}
            >
              <FaTimes className="text-xl" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100 dark:border-gray-700">
              {selectedTestimonialForText.image ? (
                <img
                  src={selectedTestimonialForText.image}
                  alt={selectedTestimonialForText.name}
                  className="object-cover w-16 h-16 border-2 rounded-full border-primary shadow-sm"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/64x64?text=Student";
                  }}
                />
              ) : (
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 border-2 rounded-full border-primary text-primary font-bold text-xl">
                  {selectedTestimonialForText.name?.charAt(0)?.toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate">
                    {selectedTestimonialForText.name}
                  </h3>
                  {selectedTestimonialForText.is_top && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold text-white bg-amber-500 rounded-full">
                      <FaFire className="text-[9px]" />
                      {t("testimonials.top_badge", "Top Review")}
                    </span>
                  )}
                </div>
                {selectedTestimonialForText.university && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedTestimonialForText.university}
                  </p>
                )}
                {selectedTestimonialForText.rating && (
                  <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-sm ${
                          i < Number(selectedTestimonialForText.rating)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Content - Scrollable Text */}
            <div className="mt-5 overflow-y-auto p-5 custom-scrollbar flex-grow rounded-xl border-l-4 border-primary bg-surface dark:bg-gray-900/40">
              <FaQuoteLeft className="mb-3 text-2xl opacity-40 text-primary" />
              <p className="text-base leading-relaxed text-gray-700 dark:text-gray-200 whitespace-pre-line text-left">
                {selectedTestimonialForText.description}
              </p>
            </div>

            {/* Modal Footer (with date if present) */}
            {selectedTestimonialForText.created_at && (
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400 dark:text-gray-500 text-right">
                {selectedTestimonialForText.created_at}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

