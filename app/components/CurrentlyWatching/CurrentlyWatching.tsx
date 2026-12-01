import Link from "next/link";

export default function CurrentlyWatching() {
  return (
    <div
      className="text-center border p-10 md:p-20 rounded-container animate-border-color-cycle"
      data-component="CurrentlyWatching"
    >
      <h2 className="text-2xl font-headers">
        Time to grab some snacks and get comfy cause today we’re watching...
      </h2>
      <Link href="/">[🚨 insert dynamic link to most recent video]</Link>
    </div>
  );
}
