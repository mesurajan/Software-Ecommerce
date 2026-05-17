import React from "react";

export function AdminStatGrid({ stats = [] }) {
  if (!stats.length) return null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="premium-panel p-5">
            {Icon ? (
              <div className="mb-3 inline-flex rounded-2xl bg-[#f1e6d8] p-3 text-[#8a633d]">
                <Icon className="h-5 w-5" />
              </div>
            ) : null}
            <p className="text-sm text-[#6d5f4b]">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold text-primary">{stat.value}</p>
            {stat.hint ? (
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#8a633d]">
                {stat.hint}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function AdminSection({ title, description, action, children, className = "" }) {
  return (
    <section className={`section-shell p-5 md:p-7 ${className}`.trim()}>
      {(title || description || action) && (
        <div className="mb-6 flex flex-col gap-3 border-b border-[#e5d5c1] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            {title ? <h2 className="text-2xl font-bold text-primary">{title}</h2> : null}
            {description ? <p className="mt-1 text-sm text-[#6d5f4b]">{description}</p> : null}
          </div>
          {action ? <div>{action}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}

export default function AdminPage({
  title,
  eyebrow = "Admin workspace",
  description,
  action,
  stats = [],
  children,
}) {
  return (
    <div className="min-h-screen bg-transparent px-4 py-6 md:px-6 lg:px-8">
      <div className="rounded-[30px] border border-white/60 bg-[linear-gradient(135deg,#1f312b_0%,#274239_55%,#7d5a43_100%)] px-6 py-8 text-white shadow-[0_20px_60px_rgba(31,49,43,0.18)] md:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#f0d29d]">{eyebrow}</p>
            <h1 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h1>
            {description ? (
              <p className="mt-3 max-w-2xl text-sm text-white/78 md:text-base">
                {description}
              </p>
            ) : null}
          </div>
          {action ? <div className="flex flex-wrap gap-3">{action}</div> : null}
        </div>
      </div>

      {stats.length ? <div className="mt-6"><AdminStatGrid stats={stats} /></div> : null}

      <div className="mt-6 space-y-6">{children}</div>
    </div>
  );
}
