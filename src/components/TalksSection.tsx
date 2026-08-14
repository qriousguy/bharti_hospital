"use client";

import React, { useState, useEffect } from "react";
import { Play, Clock, User, X, Video as VideoIcon, Tag } from "lucide-react";

interface VideoPost {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  speaker: string;
  specialty: string;
  tags: string[];
  date: string;
}

export default function TalksSection() {
  const [videos, setVideos] = useState<VideoPost[]>([]);
  const [activeVideo, setActiveVideo] = useState<VideoPost | null>(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await fetch("/api/videos");
      const data = await res.json();
      if (data.success) {
        setVideos(data.data);
      }
    } catch {
      // Fallback
    }
  };

  return (
    <section id="talks" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-semibold mb-2">
              <VideoIcon className="w-3.5 h-3.5" />
              <span>Video Library & Educational CME</span>
            </div>
            <h2 className="text-3xl font-extrabold font-serif text-bharti-950 tracking-tight">
              Latest Talks & CME
            </h2>
          </div>
        </div>

        {/* Split grid matching PDF layout (Text topic list left + Video thumbnail cards right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Topic List cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {videos.slice(0, 4).map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-bharti-300 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                    {vid.date}
                  </span>
                  <h3 className="text-base font-bold font-serif text-slate-900 group-hover:text-bharti-700 transition-colors">
                    {vid.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-4 mt-3 border-t border-slate-100 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-bharti-600" />
                    {vid.speaker}
                  </span>
                  <span className="font-semibold text-bharti-900 group-hover:underline flex items-center gap-1">
                    Watch <Play className="w-3 h-3 fill-bharti-900" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Featured Video Cards with Play Thumbnail Overlay */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {videos.slice(0, 2).map((vid) => (
              <div
                key={`feat_${vid.id}`}
                onClick={() => setActiveVideo(vid)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              >
                {/* Thumbnail with Play Icon overlay matching PDF */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-bharti-950/40 group-hover:bg-bharti-950/20 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-bharti-900 shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-bharti-900 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/70 text-white text-[11px] px-2.5 py-1 rounded-md flex items-center gap-1 backdrop-blur-sm">
                    <Clock className="w-3 h-3" />
                    {vid.duration}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold font-serif text-slate-900 group-hover:text-bharti-700 transition-colors line-clamp-2">
                    {vid.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <span>{vid.speaker}</span>
                    <span className="text-bharti-700 font-semibold">{vid.specialty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-800 relative">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-10 p-2 text-white bg-black/50 hover:bg-black/80 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-6 text-white space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{activeVideo.speaker} • {activeVideo.specialty}</span>
                <span>{activeVideo.date}</span>
              </div>
              <h3 className="text-xl font-bold font-serif text-white">{activeVideo.title}</h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeVideo.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 bg-white/10 text-cyan-300 text-xs rounded-md">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
