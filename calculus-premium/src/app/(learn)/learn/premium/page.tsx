import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function PremiumLessonPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect("/login");
  const user = await prisma.user.findUnique({ where: { email: session.user.email } , include: { subscription: true }});
  if (user?.subscription?.tier !== 'PREMIUM') redirect("/upgrade");
  return (
    <main className="prose prose-indigo max-w-none">
      <h1>Premium: Advanced Techniques</h1>
      <p>Access advanced differentiation and integration strategies with step-by-step walkthroughs.</p>
    </main>
  );
}

