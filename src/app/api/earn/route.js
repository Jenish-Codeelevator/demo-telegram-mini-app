import { earn } from "@/lib/db";

export async function POST(req) {
  const body = await req.json();

  if (!body.userId) {
    return Response.json({ error: "Missing userId" }, { status: 400 });
  }

  const balance = earn(body.userId);

  return Response.json({ balance });
}
