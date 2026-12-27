"use client";

import { useState } from "react";
import Icon from "./Icon";

/** The picture first. YouTube is only loaded when someone presses play, so the page stays fast. */
export default function Video({ id, title }) {
  const [on, setOn] = useState(false);
  return (
    <div className="video" data-in>
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width="480" height="360" fetchPriority="high" />
          <span className="play"><Icon name="play" /></span>
        </button>
      )}
    </div>
  );
}
