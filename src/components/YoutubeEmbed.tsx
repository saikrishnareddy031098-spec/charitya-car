export default function YoutubeEmbed({ videoId }: { videoId: string }) {
  return (
    <div className="aspect-video rounded-2xl overflow-hidden shadow-sm">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="Car video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  );
}
