import { openDB } from "../../../db/sqlite";


export async function GET() {
  const db = await openDB();
  const cars = await db.all("SELECT * FROM tbcars");
  return Response.json(cars);
}

export async function POST(req) {
  const { carname, carbrand, carmodel, carprice } = await req.json();
  const db = await openDB();

  await db.run(
    "INSERT INTO tbcars (carname, carbrand, carmodel, carprice) VALUES (?, ?, ?, ?)",
    [carname, carbrand, carmodel, carprice]
  );

  return Response.json({ message: "Data berhasil ditambahkan" });
}
