import React from "react";
import { getBlogs, getDoctors, getResearchPapers, getVideos } from "@/lib/content";
import HomeClient from "@/components/HomeClient";

export default function HomePage() {
  const blogs = getBlogs();
  const doctors = getDoctors();
  const research = getResearchPapers();
  const videos = getVideos();

  return (
    <HomeClient
      blogs={blogs}
      doctors={doctors}
      research={research}
      videos={videos}
    />
  );
}
