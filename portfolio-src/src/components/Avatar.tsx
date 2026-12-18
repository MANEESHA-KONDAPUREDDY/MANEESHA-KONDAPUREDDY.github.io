import { forwardRef, useEffect, useId, useImperativeHandle, useMemo, useRef, useState } from 'react';

import { person } from '../data';

export type AvatarHandle = { play: (src: string, text: string) => void; stop: () => void };

type Props = {
  size?: 'hero' | 'small';
  label?: boolean;
  onTalkingChange?: (talking: boolean) => void;
  children?: React.ReactNode;
};

/** Splits an answer into caption-sized chunks: sentences, with long ones cut at a comma. */
function toChunks(text: string): string[] {
  const out: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (sentence.length <= 110) {
      out.push(sentence);
      continue;
    }
    const mid = sentence.length / 2;
    let cut = -1;
    for (let i = sentence.indexOf(', '); i !== -1; i = sentence.indexOf(', ', i + 1)) {
      if (cut === -1 || Math.abs(i - mid) < Math.abs(cut - mid)) cut = i;
    }
    if (cut === -1) out.push(sentence);
    else out.push(sentence.slice(0, cut + 1), sentence.slice(cut + 2));
  }
  return out;
}

const PLAY_EVENT = 'avatar:play';

/**
 * Her photo in a glowing frame. `play()` swaps the photo for an AI-animated talking clip with
 * captions, and returns to the photo when it ends. Only one avatar on the page talks at a time.
 */
const Avatar = forwardRef<AvatarHandle, Props>(function Avatar({ size = 'hero', label = false, onTalkingChange, children }, ref) {
  const id = useId();
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [chunk, setChunk] = useState(0);
  const chunks = useMemo(() => toChunks(text), [text]);
  // Where each chunk starts, as a share of the clip (by character count).
  const starts = useMemo(() => {
    const total = chunks.reduce((n, c) => n + c.length, 0) || 1;
    let acc = 0;
    return chunks.map((c) => {
      const at = acc / total;
      acc += c.length;
      return at;
    });
  }, [chunks]);

  const stop = () => {
    video.current?.pause();
    setSrc(null);
  };

  useEffect(() => onTalkingChange?.(src !== null), [src, onTalkingChange]);

  useEffect(() => {
    const other = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) stop();
    };
    window.addEventListener(PLAY_EVENT, other);
    return () => window.removeEventListener(PLAY_EVENT, other);
  }, [id]);

  useImperativeHandle(ref, () => ({
    play(next, answer) {
      window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id }));
      setText(answer);
      setChunk(0);
      setSrc(next);
      requestAnimationFrame(() => {
        const v = video.current;
        if (!v) return;
        v.currentTime = 0;
        v.play().catch((err: DOMException) => {
          // A play() cut short by the clip still loading is harmless: autoPlay picks it up.
          if (err.name === 'AbortError') return;
          console.warn('avatar clip could not play:', err.name);
          setSrc(null);
        });
      });
    },
    stop,
  }));

  const onTime = () => {
    const v = video.current;
    if (!v || !v.duration) return;
    const at = v.currentTime / v.duration;
    let i = 0;
    while (i + 1 < starts.length && starts[i + 1] <= at) i++;
    if (i !== chunk) setChunk(i);
  };

  return (
    <figure className={`avatar avatar-${size} ${src ? 'is-talking' : ''}`}>
      <div className="avatar-glow" aria-hidden="true" />
      <div className="avatar-frame">
        <img src={person.photo} alt="Maneesha Kondapureddy smiling, holding a laptop" decoding="async" />
        {src && (
          <video
            ref={video}
            src={src}
            playsInline
            autoPlay
            preload="auto"
            onTimeUpdate={onTime}
            onEnded={() => setSrc(null)}
            aria-label="Maneesha's AI-animated answer"
          />
        )}
        {src && chunks[chunk] && (
          <figcaption className="avatar-caption" key={chunk}>
            {chunks[chunk]}
          </figcaption>
        )}
        {children}
      </div>
      {label && <span className="avatar-label">AI-animated from my photo · AI voice</span>}
    </figure>
  );
});

export default Avatar;
