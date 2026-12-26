import { useState } from "react";

/**
 * Lets a card be placed either by dragging it (mouse) or by tapping it and then
 * tapping its destination (touch and keyboard).
 */
export function useTapOrDrag(onPlace) {
  const [pickedId, setPickedId] = useState(null);

  const place = (id, targetId) => {
    if (id === null) return;
    onPlace(id, targetId);
    setPickedId(null);
  };

  return {
    pickedId,
    cardProps: (id) => ({
      draggable: true,
      "aria-pressed": pickedId === id,
      onClick: (e) => {
        e.stopPropagation();
        setPickedId(pickedId === id ? null : id);
      },
      onDragStart: (e) => {
        e.dataTransfer.setData("text/plain", id);
        e.dataTransfer.effectAllowed = "move";
        setPickedId(id);
      },
      onDragEnd: () => setPickedId(null),
    }),
    targetProps: (targetId) => ({
      onClick: () => place(pickedId, targetId),
      onDragOver: (e) => e.preventDefault(),
      onDrop: (e) => {
        e.preventDefault();
        place(pickedId, targetId);
      },
    }),
  };
}

export const cardClass = (picked) =>
  `px-3 py-2.5 min-h-[44px] text-sm font-medium text-start break-words max-w-full rounded-xl border-2 cursor-grab transition-colors ${
    picked
      ? "border-primary bg-primary text-white"
      : "border-cyan-600/40 bg-cyan-500/10 text-text hover:border-primary"
  }`;
