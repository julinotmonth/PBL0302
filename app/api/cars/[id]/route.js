import { openDB } from "../../../../db/sqlite";

export async function GET(req, context) {
  const { id } = await context.params; // WAJIB await
  const db = await openDB();

  const car = await db.get("SELECT * FROM tbcars WHERE id=?", [id]);
  return Response.json(car);
}

export async function PUT(req, context) {
  const { id } = await context.params; // WAJIB await
  const body = await req.json();
  const { carname, carbrand, carmodel, carprice } = body;

  const db = await openDB();
  await db.run(
    "UPDATE tbcars SET carname=?, carbrand=?, carmodel=?, carprice=? WHERE id=?",
    [carname, carbrand, carmodel, carprice, id]
  );

  return Response.json({ message: "Updated" });
}

export async function DELETE(req, context) {
  const { id } = await context.params; // WAJIB await
  const db = await openDB();

  await db.run("DELETE FROM tbcars WHERE id=?", [id]);

  return Response.json({ message: "Deleted" });
}
