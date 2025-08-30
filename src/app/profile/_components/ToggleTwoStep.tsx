"use client";

import { toggleTwoStepuAction } from "@/server/auth_action";
import Spinner from "@/shared/spinner";
import React, { useState } from "react";
import toast from "react-hot-toast";

interface Iprop {
  userId: string;
  isTwoStepEnable: boolean;
}

const ToggleTwoStep = ({ userId, isTwoStepEnable }: Iprop) => {
  const [enabled, setEnabled] = useState(isTwoStepEnable);
  const [loading, setLoading] = React.useState(false);
  console.log(isTwoStepEnable);

  const handleToggle = async () => {
    setEnabled(!enabled);
  };

  const handleSubmit = async () => {
    setLoading(true);
    const res = await toggleTwoStepuAction(userId, enabled);
    if (!res.success) {
      toast.error(res.error!);
    } else {
      toast.success(
        `Two-step authentication ${enabled ? "enabled" : "disabled"}!`
      );
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-4 p-4 border rounded-lg bg-gray-50">
      <span className="font-semibold text-gray-700">
        Two-Step Authentication
      </span>

      <button
        onClick={handleToggle}
        className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
          enabled ? "bg-green-500" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-300 ${
            enabled ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>

      <span className="font-medium text-gray-600">
        {enabled ? "Enabled" : "Disabled"}
      </span>
      <button
        disabled={loading}
        onClick={handleSubmit}
        type="button"
        className={`${
          loading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
        } cursor-pointer rounded transition-colors duration-300 focus:outline-none bg-gray-600 p-2`}
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <Spinner color="white" /> <p>loading</p>
          </div>
        ) : (
          "Sing in"
        )}
      </button>
    </div>
  );
};

export default ToggleTwoStep;
