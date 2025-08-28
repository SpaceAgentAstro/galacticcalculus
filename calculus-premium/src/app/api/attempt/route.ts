import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const currentUserId = (session?.user as any)?.id ?? null;
  const { topic, questionIds, selected, score, total } = await req.json();
  if (!topic || !Array.isArray(questionIds) || !Array.isArray(selected) || typeof score !== 'number' || typeof total !== 'number') {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  // Anonymous attempts allowed: map to null user if none present
  const attempt = await prisma.attempt.create({
    data: {
      userId: currentUserId,
      topic,
      questionIds: questionIds.join(","),
      selectedJson: JSON.stringify(selected),
      score,
      total,
    },
  });
  return NextResponse.json({ id: attempt.id });
}

