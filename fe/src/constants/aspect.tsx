import React from "react";

export const ASPECT_LIST = [
  {
    value: "16:9",
    label: "16:9",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]"
      >
        <rect
          x="2"
          y="6"
          width="16"
          height="9"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    ),
  },
  {
    value: "9:16",
    label: "9:16",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="6"
          y="2"
          width="8"
          height="16"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    value: "1:1",
    label: "1:1",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="4"
          y="4"
          width="12"
          height="12"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    value: "4:5",
    label: "4:5",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="5"
          y="3"
          width="10"
          height="14"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    value: "21:9",
    label: "21:9",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="1"
          y="7"
          width="18"
          height="6"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    value: "4:3",
    label: "4:3",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="6"
          width="14"
          height="10"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

export const recentPrompts = [
  "A cinematic shot of a dragon flying over snowy mountains at sunset",
  "Cyberpunk city with flying cars and neon lights",
  "Underwater coral reef with tropical fish",
  "Astronaut exploring an alien planet with two suns",
  "Time-lapse of flowers blooming in a magical garden",
];
