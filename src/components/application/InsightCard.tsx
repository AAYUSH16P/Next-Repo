"use client";

import { useEffect, useRef, useState } from "react";
import InsightModal from "./InsightModal";

interface InsightCardProps {
  type: "high" | "low";
  score: string;
  title: string;
  location: string;
  dateRange: string;
  percentage: string;
  muted: boolean;
  accentColor: string;
}

export default function InsightCard({
  type,
  score,
  title,
  location,
  dateRange,
  percentage,
  muted,
  accentColor,
}: InsightCardProps) {
  const isHigh = type === "high";
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/sounds/click.mp3");
  }, []);

  const playSound = () => {
    if (!muted && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  const openModal = () => {
    playSound();
    setIsOpen(true);
  };

  return (
    <>
      <div
        onClick={openModal}
        style={{ borderLeftColor: accentColor }}
        className="w-full max-w-sm cursor-pointer rounded-xl border-l-4 bg-white p-4 shadow-sm transition hover:shadow-md"
      >
        <div className="mb-3 flex items-center justify-between">
          <span
            className={`rounded-full px-2 py-1 text-xs font-semibold ${
              isHigh
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {isHigh ? "High demand" : "Low demand"}
          </span>

          <span
            style={{ color: accentColor }}
            className="text-xs font-semibold"
          >
            {percentage}
          </span>
        </div>

        <div className="mb-1 text-3xl font-bold text-gray-800">{score}</div>
        <div className="text-sm font-medium text-gray-800">{title}</div>

        <div className="mt-1 text-xs text-gray-500">
          <div>{location}</div>
          <div>{dateRange}</div>
        </div>

        <div className="mt-3 flex h-10 items-end gap-1">
          {[40, 60, 30, 80, 50].map((h, i) => (
            <div
              key={i}
              className="w-2 rounded"
              style={{ height: `${h}%`, backgroundColor: accentColor }}
            />
          ))}
        </div>
      </div>

      {isOpen && (
        <InsightModal
          isHigh={isHigh}
          title={title}
          score={score}
          location={location}
          dateRange={dateRange}
          muted={muted}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
