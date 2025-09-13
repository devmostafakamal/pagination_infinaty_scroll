"use client";

import { useState } from "react";
import { format, addDays, subDays } from "date-fns";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function DateNavigator() {
  const [date, setDate] = useState(new Date());

  const prevDate = () => setDate((d) => subDays(d, 1));
  const nextDate = () => setDate((d) => addDays(d, 1));

  return (
    <div className="flex items-center gap-4 bg-gray-100 px-4 py-2 rounded-lg w-fit">
      {/* Left arrow */}
      <button onClick={prevDate} className="p-2 rounded-full hover:bg-gray-200">
        <FaChevronLeft />
      </button>

      {/* Middle text */}
      <span className="font-medium">
        {format(date, "EEE, dd MMM")} {/* Example: Wed, 13 Aug */}
      </span>

      {/* Right arrow */}
      <button onClick={nextDate} className="p-2 rounded-full hover:bg-gray-200">
        <FaChevronRight />
      </button>
    </div>
  );
}
