import React from "react";
import { Skeleton } from "../ui/skeleton";

export default function HomeSectionSkeleton({
  title,
  tabs = 0,
  cards = 4,
  showPromo = false,
}) {
  return (
    <div className="px-4 mx-auto max-w-7xl md:px-0">
      {title ? (
        <div className="mb-3 flex justify-center">
          <Skeleton className="h-10 w-56 rounded-full bg-[#e8dac8]" />
        </div>
      ) : null}

      <div className="mb-8 flex justify-center">
        <Skeleton className="h-4 w-72 rounded-full bg-[#f0e4d4]" />
      </div>

      {tabs > 0 ? (
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {Array.from({ length: tabs }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-9 w-28 rounded-full bg-[#efe4d6]"
            />
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: cards }).map((_, index) => (
          <div
            key={index}
            className="premium-panel overflow-hidden p-4 md:p-5"
          >
            <Skeleton className="h-[150px] w-full rounded-2xl bg-[#eadcc9] md:h-[240px]" />
            <Skeleton className="mt-4 h-5 w-3/4 bg-[#e7d6c0]" />
            <Skeleton className="mt-2 h-4 w-1/3 bg-[#eee3d7]" />
            <div className="mt-4 flex gap-2">
              <Skeleton className="h-10 flex-1 rounded-xl bg-[#e7d6c0]" />
              <Skeleton className="h-10 flex-1 rounded-xl bg-[#e0ccb1]" />
            </div>
          </div>
        ))}
      </div>

      {showPromo ? (
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="premium-panel p-6">
              <Skeleton className="h-8 w-2/3 bg-[#e7d6c0]" />
              <Skeleton className="mt-3 h-4 w-28 bg-[#efe4d6]" />
              <Skeleton className="mt-6 h-40 w-full rounded-2xl bg-[#eadcc9]" />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
