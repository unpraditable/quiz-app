let counter = 0;

export async function GET() {
  counter++;

  if (counter < 3) {
    return Response.json({ status: "processing" });
  }

  return Response.json({
    status: "completed",
    score: 85,
    level: "Intermediate",
    certificateUrl: "https://example.com/cert",
  });
}
