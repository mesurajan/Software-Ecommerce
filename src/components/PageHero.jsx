import React from "react";
import AppBreadcrumbs from "./Breadcrumbs";

const PageHero = ({ title, eyebrow, description }) => {
  return (
    <section className="site-shell pt-24">
      <div className="relative overflow-hidden rounded-[32px] border border-[#e4d4bf] bg-[linear-gradient(135deg,rgba(255,250,244,0.96)_0%,rgba(246,236,224,0.92)_52%,rgba(235,222,204,0.92)_100%)] px-5 py-6 shadow-[0_18px_55px_rgba(58,40,21,0.08)] backdrop-blur md:px-8 md:py-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(180,123,57,0.16),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(35,64,56,0.12),transparent_28%)]" />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {eyebrow ? (
              <span className="inline-flex rounded-full border border-[#d7c1a3] bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8a633d]">
                {eyebrow}
              </span>
            ) : null}
            <h1 className="mt-4 text-3xl font-bold leading-tight text-mainbackground md:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#645543] md:text-base">
                {description}
              </p>
            ) : null}
          </div>

          <div className="rounded-[22px] border border-white/70 bg-white/60 px-2 py-1 shadow-sm backdrop-blur">
            <AppBreadcrumbs />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
