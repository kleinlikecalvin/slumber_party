import AboutGrid from "./components/AboutGrid/AboutGrid";
import CurrentlyWatching from "./components/CurrentlyWatching/CurrentlyWatching";

export default function Home() {
  return (
    <main className="flex flex-col gap-12" data-component="Home">
      <CurrentlyWatching />
      <AboutGrid />
    </main>
  );
}
