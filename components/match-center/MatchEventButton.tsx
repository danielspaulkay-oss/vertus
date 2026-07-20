"use client";

import { ReactNode } from "react";

type Props = {
  title: string;
  icon: ReactNode;
  color: string;
  onClick?: () => void;
};

export default function MatchEventButton({
  title,
  icon,
  color,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`${color} flex h-24 w-full flex-col items-center justify-center rounded-2xl text-white shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95`}
    >
      <div className="mb-2">{icon}</div>

      <span className="text-sm font-semibold">
        {title}
      </span>
    </button>
  );
}