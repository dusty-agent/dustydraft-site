"use client";

import { useState } from "react";
import type { DustyDraftVideo } from "../../config/videos";

type Props = {
  videos: readonly DustyDraftVideo[];
  columns?: 2 | 3;
};

export default function VideoGallery({ videos, columns = 3 }: Props) {
  const [playing, setPlaying] = useState<string | null>(null);

  const layout =
    videos.length === 1
      ? "grid-cols-1 max-w-2xl"
      : columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={"grid gap-5 " + layout}>
      {videos.map((video) => (
        <article
          key={video.id}
          className="min-w-0 overflow-hidden rounded-[20px] border border-black/10 bg-[#faf8f3]"
        >
          <div className="relative aspect-video overflow-hidden bg-[#14242c]">
            {playing === video.id ? (
              <iframe
                src={"https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&playsinline=1"}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(video.id)}
                aria-label={video.title + " 재생"}
                className="group absolute inset-0 h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#e3c483]"
              >
                {/* Official YouTube thumbnail; no remote Next.js Image config needed. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={"https://i.ytimg.com/vi/" + video.id + "/hqdefault.jpg"}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-black/15 transition group-hover:bg-black/25" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-[#111b20]/80 text-white shadow-lg">
                    <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M7 4v16l14-8z" /></svg>
                  </span>
                </span>
                <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-1 text-xs font-medium tabular-nums text-white">
                  {video.duration}
                </span>
              </button>
            )}
          </div>
          <div className="p-4 sm:p-5">
            <h3 className="text-base font-semibold leading-snug tracking-tight">{video.title}</h3>
            <a
              href={"https://www.youtube.com/watch?v=" + video.id}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm text-black/55 underline decoration-black/25 underline-offset-4 transition hover:text-black"
            >
              YouTube에서 보기
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
