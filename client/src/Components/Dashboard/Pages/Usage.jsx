import { useState, useEffect } from "react";
import axios from "axios";
import { ProgressBar } from "react-step-progress-bar";

export const Usage = ({ usage, limit ,title }) => {
  const percent = limit > 0 ? (usage / limit) * 100 : 0;

  let color = "linear-gradient(to right, #22c55e, #16a34a)"; // green
  if (percent >= 70 && percent < 90) {
    color = "linear-gradient(to right, #facc15, #eab308)"; // yellow
  } else if (percent >= 90) {
    color = "linear-gradient(to right, #ef4444, #dc2626)"; // red
  }

  return (
    <div className="w-full max-w-md mx-start sm:mt-4">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-lg font-medium text-gray-700">
          {title} Usage
        </h3>
        <span className="text-sm font-semibold text-gray-600">
          {usage}/{limit}
        </span>
      </div>

      <ProgressBar percent={percent} filledBackground={color} height="12px" />

      <p className="text-xs text-gray-500 mt-2 text-start">
        {percent < 90
          ? "You still have room to add more categories 🚀"
          : "Limit almost reached! Upgrade your plan 🔒"}
      </p>
    </div>
  );
};
