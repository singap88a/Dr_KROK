import React from "react";
import ZoomableImage from "./ZoomableImage";

/** The three multiple-choice types: one option out of any number, in the order received. */
export default function ChoiceQuestion({ question, answer, onChange }) {
  const options = question.options || [];
  const withImages = question.type === "mcq_image_options";

  return (
    <div
      role="radiogroup"
      className={withImages ? "grid grid-cols-2 gap-3 md:grid-cols-3" : "space-y-3"}
    >
      {options.map((option) => {
        const selected = answer === option.id;
        const inputId = `option-${question.id}-${option.id}`;
        return (
          <div
            key={option.id}
            className={`relative border-2 rounded-xl transition-colors ${
              selected
                ? "border-primary bg-cyan-500/10"
                : "border-border bg-background hover:border-cyan-600/50"
            }`}
          >
            {/* htmlFor is required: otherwise a tap on the card would press the zoom button */}
            <label
              htmlFor={inputId}
              className={`flex min-h-[52px] h-full p-3 cursor-pointer ${
                withImages ? "flex-col gap-2" : "items-center gap-3"
              }`}
            >
              {option.image_url && (
                <ZoomableImage
                  url={option.image_url}
                  openOnClick={false}
                  className={withImages ? "w-full h-32 sm:h-40" : "w-24 h-20"}
                />
              )}
              <span className={`flex items-center flex-1 gap-3 ${withImages ? "min-h-[24px]" : ""}`}>
                <input
                  id={inputId}
                  type="radio"
                  name={`question-${question.id}`}
                  checked={selected}
                  onChange={() => onChange(option.id)}
                  className="w-5 h-5 shrink-0 accent-cyan-600"
                />
                {option.text && (
                  <span dir="auto" className="flex-1 min-w-0 text-sm break-words sm:text-base text-text">
                    {option.text}
                  </span>
                )}
              </span>
            </label>
          </div>
        );
      })}
    </div>
  );
}
