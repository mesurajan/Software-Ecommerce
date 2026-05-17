import React from "react";
import { Skeleton } from "../ui/skeleton";

const HomePageSkeleton = () => {
  return (
    <div className="space-y-10">
      <section className="site-shell pt-[6.5rem]">
        <div className="overflow-hidden rounded-[34px] border border-[#e5d6c4] bg-[linear-gradient(135deg,#f7efe4_0%,#efe0ce_100%)] px-4 py-8 md:px-10 md:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[220px_minmax(0,1fr)_320px]">
            <Skeleton className="h-48 rounded-[26px] bg-[#eadcc8]" />
            <div className="space-y-4">
              <Skeleton className="h-5 w-40 bg-[#e6d4be]" />
              <Skeleton className="h-12 w-full max-w-xl bg-[#eadcc8]" />
              <Skeleton className="h-20 w-full max-w-2xl bg-[#efe5d7]" />
              <Skeleton className="h-11 w-36 rounded-xl bg-[#d8c09d]" />
            </div>
            <Skeleton className="h-64 rounded-[30px] bg-[#eadcc8]" />
          </div>
        </div>
      </section>

      <section className="site-shell">
        <div className="section-shell px-4 py-10 md:px-8">
          <Skeleton className="mx-auto h-10 w-64 rounded-full bg-[#eadcc8]" />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="premium-panel p-5">
                <Skeleton className="h-14 w-14 rounded-2xl bg-[#eadcc8]" />
                <Skeleton className="mt-6 h-6 w-2/3 bg-[#e7d6c0]" />
                <Skeleton className="mt-3 h-4 w-full bg-[#efe5d7]" />
                <Skeleton className="mt-2 h-4 w-3/4 bg-[#efe5d7]" />
                <Skeleton className="mt-8 h-10 w-full rounded-2xl bg-[#e0ccb1]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="premium-panel p-6">
              <Skeleton className="h-8 w-2/3 bg-[#e7d6c0]" />
              <Skeleton className="mt-3 h-4 w-28 bg-[#efe4d6]" />
              <Skeleton className="mt-6 h-40 w-full rounded-2xl bg-[#eadcc9]" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePageSkeleton;
