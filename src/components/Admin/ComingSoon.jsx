// src/components/ComingSoon.jsx
import React from "react";
import ComingSoonImg from "../../assets/images/coming-soon.png";
import { Link } from "react-router-dom";
import AdminPage, { AdminSection } from "./AdminPage";

const ComingSoon = ({ title = "This Page" }) => {
  return (
    <AdminPage
      title={title}
      eyebrow="Admin module"
      description="This area is reserved in the admin workspace and is ready for the next implementation pass."
    >
      <AdminSection>
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-10 text-center">
          <h1 className="text-3xl font-extrabold text-primary md:text-5xl">
            {title} is coming soon
          </h1>
          <p className="mt-4 max-w-lg text-base text-[#6d5f4b] md:text-lg">
            We are keeping the navigation and structure ready so this feature can be integrated without disrupting the rest of the dashboard.
          </p>
          <img
            src={ComingSoonImg}
            alt="Coming Soon"
            className="my-10 w-72 animate-fade md:w-[28rem]"
          />
          <Link
            to="/admin/dashboard"
            className="rounded-2xl bg-primary px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#1d322b]"
          >
            Go Back to Dashboard
          </Link>
        </div>
      </AdminSection>
    </AdminPage>
  );
};

export default ComingSoon;
