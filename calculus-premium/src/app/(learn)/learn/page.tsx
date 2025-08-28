import { prisma } from "@/lib/db";

export default async function LearnIndex() {
  const lessons = await prisma.lesson.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <main className="grid gap-4 sm:grid-cols-2">
      {lessons.map((l) => (
        <a key={l.id} href={`/learn/${l.category.toLowerCase()}`} className="rounded-lg border bg-white p-4 shadow-sm hover:bg-gray-50">
          <div className="text-sm text-gray-500">{l.category}</div>
          <div className="text-lg font-semibold">{l.title}</div>
          <div className="mt-1 text-sm text-gray-600 line-clamp-2">{l.contentMd}</div>
        </a>
      ))}
    </main>
  );
}

