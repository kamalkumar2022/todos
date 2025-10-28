import db from "@/lib/database.js";

export async function GET() {
  const todos = db.prepare("SELECT * FROM todos").all();
  return Response.json(todos);
}

export async function POST(req) {
  const { title } = await req.json();
  if (!title) {
    return Response.json({ error: "Title required" }, { status: 400 })
  }

  const info = db.prepare("INSERT INTO todos (title) VALUES (?)").run(title);
  const newNote = db.prepare("SELECT * FROM todos WHERE id = ?").get(info.lastInsertRowid);

  return Response.json(newNote);
}