export async function POST() {
  return Response.json({ taskId: Math.random().toString(36).substring(7) });
}
