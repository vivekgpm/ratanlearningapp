export default function Header({ query, setQuery }) {
  return (
    <header
      style={{
        background: "white",
        borderBottom: "1px solid var(--border)",
        padding: "20px 16px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
          Ratan’s Learning App
        </h1>

        <input
          type="text"
          placeholder="Search lessons, chapters, exams…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "520px",
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            fontSize: "1rem",
            outline: "none",
          }}
        />
      </div>
    </header>
  );
}
