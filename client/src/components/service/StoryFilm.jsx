import { useState } from 'react';

export default function StoryFilm({ uuid, title }) {
  const [playing, setPlaying] = useState(false);
  if (!uuid) return null;
  if (playing) {
    return (
      <iframe
        title={title}
        src={`https://play.vidyard.com/${uuid}.html?autoplay=1`}
        className="aspect-video w-full rounded-2xl bg-[#032d60]"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="relative block w-full" aria-label={`Play ${title}`} onClick={() => setPlaying(true)}>
      <img src={`https://play.vidyard.com/${uuid}.jpg`} alt="" className="aspect-video w-full rounded-2xl object-cover" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-black/70 text-2xl text-white">▶</span>
      </span>
    </button>
  );
}
