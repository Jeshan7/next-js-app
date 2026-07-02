import Link from "next/link";

export default function Home() {
  console.log("running JS")
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Welcome to Home</h1>
      <Link href="/about">About</Link>
    </div>
  );
}
