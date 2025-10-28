import db from "@/lib/database.js";

export async function PUT(req, { params }) {
  const { id } = await params;
  const { title } = await req.json();

  db.prepare("UPDATE todos SET title = ? WHERE id = ?").run(title, id);
  const updated = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

  return Response.json(updated);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  db.prepare("DELETE FROM todos WHERE id = ?").run(id);
  return Response.json({ success: true });
}
