"use client";

import { useState } from "react";

// A YouTube video that loads only when clicked: until then, its poster and a play button.
export function Video({ id, poster, title, label }: { id: string; poster: string; title: string; label: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="pn-video">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={label}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" loading="lazy" />
          <span className="pn-play" aria-hidden />
          <span className="pn-video-cap">{label}</span>
        </button>
      )}
    </div>
  );
}
