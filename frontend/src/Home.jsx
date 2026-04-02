import { useState, useEffect } from "react";

function Home() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/notes");
        const data = await response.json();
        setNotes(data);
      } catch (error) {
        console.error("Lỗi khi fetch data", error);
      }
    };

    loadNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      await fetch("http://localhost:5000/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ content })
      });

      setContent("");

      // load lại dữ liệu
      const response = await fetch("http://localhost:5000/api/notes");
      const data = await response.json();
      setNotes(data);

    } catch (error) {
      console.error("Lỗi khi thêm ghi chú", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Ứng dụng Ghi chú</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Nhập ghi chú mới..."
          style={{ padding: "6px", marginRight: "10px" }}
        />

        <button type="submit" style={{ padding: "6px 12px" }}>
          Thêm
        </button>
      </form>

      <ul>
        {notes.map((note) => (
          <li key={note._id}>{note.content}</li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
