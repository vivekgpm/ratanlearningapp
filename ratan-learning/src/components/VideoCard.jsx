import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <Link to={`/video/${video.video_id}`}>
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          overflow: "hidden",
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.06)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "none";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <img
          src={`https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`}
          alt={video.title}
          style={{ width: "100%", display: "block" }}
        />

        <div style={{ padding: "10px" }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.95rem",
              lineHeight: "1.4",
              color: "var(--text)",
            }}
          >
            {video.title}
          </p>
        </div>
      </div>
    </Link>
  );
}
