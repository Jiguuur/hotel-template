"use client";

import usePage from "../../lib/usePage";
import { useSearchParams } from "next/navigation";
import React from "react";

const AboutPage = () => {
  const searchParams = useSearchParams();

  const pageName = searchParams.get("pageName"); //pageName = about, tours, contact etc
  const PageContent = usePage(pageName);
  return (
    <div className="min-h-[60vh]">
      <PageContent />
    </div>
  );
};

export default AboutPage;
