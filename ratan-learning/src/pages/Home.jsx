import { useState } from "react";
import videos from "../data/videos.json";
import Header from "../components/Header";
import VideoGrid from "../components/VideoGrid";

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = videos.filter((v) =>
    v.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Header query={query} setQuery={setQuery} />
      <div
        style={{
          padding: "24px 16px",
          maxWidth: "100%",
          margin: "0 auto",
        }}
      >
        <VideoGrid videos={filtered} />
      </div>
    </>
  );
}
