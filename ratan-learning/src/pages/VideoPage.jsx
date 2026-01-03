import { useParams, Link } from "react-router-dom";
import videos from "../data/videos.json";

export default function VideoPage() {
  const { id } = useParams();
  const video = videos.find((v) => v.video_id === id);

  if (!video) return <p>Video not found</p>;

  return (
    <div
      style={{
        maxWidth: "100%",
        margin: "0 auto",
        padding: "24px 16px",
      }}
    >
      <Link to="/">← Back</Link>
      <h3>{video.title}</h3>
      <div
        style={{
          marginTop: "12px",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid var(--border)",
        }}
      >
        <iframe
          width="100%"
          height="500"
          src={`https://www.youtube.com/embed/${video.video_id}`}
          title={video.title}
          allowFullScreen
        />
      </div>
    </div>
  );
}
