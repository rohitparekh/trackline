import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/server/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-signal focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>
      <SiteHeader user={{ name: user.name, role: user.role }} />
      <main id="content" className="mx-auto w-full max-w-6xl animate-rise space-y-8 px-4 py-6 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}
