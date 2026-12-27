export function FormMessage({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p role="alert" className="rounded-md border border-danger bg-danger-soft px-3 py-2 font-bold text-danger">
      {message}
    </p>
  );
}
