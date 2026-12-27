import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <h1>Log in</h1>
      <LoginForm />
      <p className="text-muted">
        No account yet?{" "}
        <Link href="/signup" className="font-bold text-pine underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
