"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Icon, type IconName } from "@/components/ui/icon";
import { authClient } from "@/lib/auth-client";

const links: { href: string; label: string; icon: IconName }[] = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/projects", label: "Projects", icon: "projects" },
];

/** A sidebar on wide screens and a top bar on phones. */
export function SiteHeader({ user }: { user: { name: string; role: string } }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleLogout() {
    setPending(true);
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-ink px-4 py-3 text-surface lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-8 lg:p-5">
      <Link href="/dashboard" className="flex items-center gap-2.5 text-xl font-bold focus-visible:outline-signal">
        <span className="flex size-9 items-center justify-center rounded-xl bg-signal text-ink">
          <Icon name="check" />
        </span>
        Trackline
      </Link>

      <nav aria-label="Main" className="order-last flex w-full gap-1 lg:order-none lg:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            className="flex min-h-11 flex-1 items-center justify-center gap-3 rounded-xl px-3 text-surface/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-signal aria-[current=page]:bg-white/15 aria-[current=page]:font-bold aria-[current=page]:text-white lg:flex-none lg:justify-start"
          >
            <Icon name={link.icon} />
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-3 lg:mt-auto lg:ml-0 lg:border-t lg:border-white/15 lg:pt-4">
        <Avatar name={user.name} className="size-9 text-sm" />
        <div className="hidden min-w-0 flex-1 leading-tight sm:block">
          <p className="truncate font-bold">{user.name}</p>
          <p className="text-sm text-surface/70">{user.role === "ADMIN" ? "Admin" : "Member"}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={pending}
          aria-label={pending ? "Logging out" : "Log out"}
          title="Log out"
          className="flex size-11 items-center justify-center rounded-xl text-surface/70 hover:bg-white/10 hover:text-white focus-visible:outline-signal disabled:opacity-60"
        >
          <Icon name="logout" />
        </button>
      </div>
    </header>
  );
}
