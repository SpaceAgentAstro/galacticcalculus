import { prisma } from "@/lib/db";

export default async function ProgressPage() {
  const attempts = await prisma.attempt.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  return (
    <main>
      <h1 className="text-2xl font-semibold">Recent Attempts</h1>
      <div className="mt-4 overflow-hidden rounded-lg border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2">When</th>
              <th className="px-4 py-2">Topic</th>
              <th className="px-4 py-2">Score</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map(a => (
              <tr key={a.id} className="border-t">
                <td className="px-4 py-2">{a.createdAt.toISOString()}</td>
                <td className="px-4 py-2">{a.topic}</td>
                <td className="px-4 py-2">{a.score} / {a.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

