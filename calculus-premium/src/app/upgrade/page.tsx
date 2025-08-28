import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function UpgradePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect("/login");
  const user = await prisma.user.findUnique({ where: { email: session.user.email }, include: { subscription: true } });
  const isPremium = user?.subscription?.tier === 'PREMIUM';
  async function UpgradeButton() {
    async function upgrade() {
      'use server';
      if (!user) return;
      await prisma.subscription.update({ where: { userId: user.id }, data: { tier: 'PREMIUM', status: 'ACTIVE' } });
      redirect('/learn/premium');
    }
    return <form action={upgrade}><button className="rounded bg-indigo-600 px-4 py-2 text-white">Upgrade to Premium</button></form>;
  }
  return (
    <main className="mx-auto max-w-lg px-6 py-12">
      <h1 className="text-2xl font-semibold">Upgrade</h1>
      {isPremium ? (
        <p className="mt-2 text-green-700">You are already on Premium. Enjoy the content!</p>
      ) : (
        <>
          <p className="mt-2 text-gray-700">Unlock premium lessons and advanced quizzes.</p>
          {/* In real app, integrate Stripe. This is a stub */}
          <UpgradeButton />
        </>
      )}
    </main>
  );
}

