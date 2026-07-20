"use client";

import { useEffect, useRef, useState } from "react";
import { MatchQuarter, MatchStatus } from "@/types/match";

const QUARTER_LENGTH = 15 * 60; // 15 minutes = 900 seconds

export default function useMatchClock() {
  const [status, setStatus] = useState<MatchStatus>("Not Started");
  const [quarter, setQuarter] = useState<MatchQuarter>("Q1");
  const [secondsRemaining, setSecondsRemaining] =
    useState(QUARTER_LENGTH);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // ----------------------------
  // Clock Timer
  // ----------------------------
  useEffect(() => {
    // Always stop any existing timer first
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (status !== "Live") {
      return;
    }

    console.log("▶ Timer Started");

    intervalRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          console.log("⏹ Quarter Finished");

          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          setStatus("Paused");

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [status]);

  // ----------------------------
  // Format Clock
  // ----------------------------
  function formatClock(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  }

  // ----------------------------
  // Controls
  // ----------------------------

  function startMatch() {
    console.log("▶ Start Match Clicked");

    setQuarter("Q1");
    setSecondsRemaining(QUARTER_LENGTH);
    setStatus("Live");
  }

  function pauseMatch() {
    console.log("⏸ Pause");

    setStatus("Paused");
  }

  function resumeMatch() {
    console.log("▶ Resume");

    setStatus("Live");
  }

  function finishMatch() {
    console.log("🏁 Finish Match");

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setStatus("Finished");
  }

  function resetMatch() {
    console.log("🔄 Reset Match");

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setStatus("Not Started");
    setQuarter("Q1");
    setSecondsRemaining(QUARTER_LENGTH);
  }

  function nextQuarter() {
    console.log("⏭ Next Quarter");

    switch (quarter) {
      case "Q1":
        setQuarter("Q2");
        break;

      case "Q2":
        setQuarter("Half Time");
        break;

      case "Half Time":
        setQuarter("Q3");
        break;

      case "Q3":
        setQuarter("Q4");
        break;

      case "Q4":
        setQuarter("Finished");
        setStatus("Finished");
        break;

      default:
        break;
    }

    setSecondsRemaining(QUARTER_LENGTH);
  }

  return {
    status,
    quarter,
    secondsRemaining,
    clock: formatClock(secondsRemaining),

    startMatch,
    pauseMatch,
    resumeMatch,
    finishMatch,
    resetMatch,
    nextQuarter,
  };
}