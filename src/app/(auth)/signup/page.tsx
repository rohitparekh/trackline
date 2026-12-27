import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "@/components/signup-form";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <h1>Create an account</h1>
      <p className="text-muted">You will see projects once an admin assigns you to one.</p>
      <SignupForm />
      <p className="text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-pine underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
