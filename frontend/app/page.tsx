import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-5xl font-bold">TelcoPulse</h1>
      <p className="mt-4 text-gray-600 max-w-md">
        Identify customers at risk of churn before they leave.
      </p>
      <Link href="/dashboard" className="mt-8 bg-black text-white px-8 py-3 rounded-lg">
        Open Dashboard →
      </Link>
    </div>
  );
}