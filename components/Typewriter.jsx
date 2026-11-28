"use client";
import { useEffect, useState } from "react";

// Types each phrase, pauses, deletes it, then moves to the next.
export default function Typewriter({ phrases, className = "" }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let i = 0;
    let len = phrases[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      if (deleting) {
        len--;
        if (len === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
        }
      } else {
        len++;
      }
      setText(phrases[i].slice(0, len));

      let wait = deleting ? 35 : 70;
      if (!deleting && len === phrases[i].length) {
        deleting = true;
        wait = 2200;
      }
      timer = setTimeout(tick, wait);
    };

    timer = setTimeout(tick, 2600); // let the first phrase sit before cycling
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <span className={className}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true" className="caret">
        {text}
      </span>
    </span>
  );
}
