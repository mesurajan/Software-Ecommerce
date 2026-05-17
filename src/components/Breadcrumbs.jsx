import React from "react";
import { Link, useLocation } from "react-router-dom";

const AppBreadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter(Boolean);
  const formatLabel = (value) => {
    const cleaned = decodeURIComponent(value).replace(/-/g, " ");
    if (cleaned.toLowerCase() === "productdetails") return "Product details";
    return cleaned;
  };

  return (
    <div>
    <nav className="px-3 py-2 text-sm">
      <ol className="flex flex-wrap items-center gap-y-2 text-[#6b5c49]">
        <li>
          <Link to="/" className="font-medium transition hover:text-primary">
            Home
          </Link>
        </li>

        {pathnames.map((name, index) => {
          const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return (
            <li key={name} className="flex items-center">
              <span className="mx-2 text-[#b38a5a]">/</span>
              {isLast ? (
                <span className="font-semibold capitalize text-primary">
                  {formatLabel(name)}
                </span>
              ) : (
                <Link
                  to={routeTo}
                  className="capitalize transition hover:text-primary"
                >
                  {formatLabel(name)}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
</div>
  );
};

export default AppBreadcrumbs;
