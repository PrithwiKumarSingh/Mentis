interface YoutubeProps {
  link: string;
}

export function Youtube({ link }: YoutubeProps) {
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([^&\n?#]+)/;

  const match = link.match(regExp);
  const videoId = match ? match[1] : "";

  return (
    <iframe
      className="mt-4 aspect-video h-auto w-full max-w-full rounded-2xl"
      src={`https://www.youtube.com/embed/${videoId}`}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}
