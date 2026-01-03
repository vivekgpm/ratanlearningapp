import VideoCard from "./VideoCard";

export default function VideoGrid({ videos }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
        gap: "12px",
      }}
    >
      {videos.map((v) => (
        <VideoCard key={v.video_id} video={v} />
      ))}
    </div>
  );
}
