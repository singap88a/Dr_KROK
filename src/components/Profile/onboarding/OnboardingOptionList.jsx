import React, { useState } from "react";
import { FaCheck, FaSearch } from "react-icons/fa";

const SEARCH_THRESHOLD = 8;

/**
 * Always-visible option picker. The list scrolls inside itself, so choosing an
 * option never needs the popup to be scrolled the way a dropdown did.
 */
export default function OnboardingOptionList({ options, selectedId, onSelect, searchPlaceholder, emptyText }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const visible = query ? options.filter((o) => o.name.toLowerCase().includes(query)) : options;

  return (
    <div className="flex flex-col min-h-0 gap-3">
      {options.length > SEARCH_THRESHOLD && (
        <label className="flex items-center gap-3 px-4 transition-all shrink-0 border rounded-2xl bg-background border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <FaSearch className="text-sm text-text-secondary shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="flex-1 min-w-0 py-3 text-sm bg-transparent outline-none text-text"
          />
        </label>
      )}

      {visible.length === 0 ? (
        <p className="py-8 text-sm text-center text-text-secondary">{emptyText}</p>
      ) : (
        <ul className="custom-sidebar-scrollbar grid gap-2 p-1 overflow-y-auto sm:grid-cols-2 min-h-[7rem]">
          {visible.map((option) => {
            const selected = String(selectedId) === String(option.id);
            return (
              <li key={option.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onSelect(option.id)}
                  className={`flex items-center justify-between w-full h-full gap-3 px-4 py-3 text-sm text-start border rounded-xl transition-all ${
                    selected
                      ? "border-primary bg-primary/10 font-bold text-primary ring-1 ring-primary"
                      : "border-border bg-background text-text hover:border-primary/50"
                  }`}
                >
                  <span>{option.name}</span>
                  {selected && <FaCheck className="text-xs shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
