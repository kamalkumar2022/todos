"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setNotes] = useState([]);
  const [title, setTitle] = useState("");

  // Load all todos
  useEffect(() => {
    fetch("/api/todos").then(res => res.json()).then(setNotes);
  }, []);

  // Add new todo
  async function addNote() {
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const newNote = await res.json();
    setNotes([...todos, newNote]);
    setTitle("");
  }

  // Delete todo
  async function deleteNote(id) {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setNotes(todos.filter(n => n.id !== id));
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>🗒️ todos</h1>

      <div>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New todo title"
        />
        <button onClick={addNote}>Add</button>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.title}{" "}
            <button onClick={() => deleteNote(todo.id)}>delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
