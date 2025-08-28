import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST() {
  await prisma.lesson.upsert({
    where: { slug: "diff-basics" },
    update: {},
    create: {
      slug: "diff-basics",
      title: "Differentiation Basics",
      category: "DIFFERENTIATION",
      contentMd: "Power rule, product rule, chain rule",
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "int-basics" },
    update: {},
    create: {
      slug: "int-basics",
      title: "Integration Basics",
      category: "INTEGRATION",
      contentMd: "Power rule, substitution, parts",
    },
  });

  return NextResponse.json({ ok: true });
}

