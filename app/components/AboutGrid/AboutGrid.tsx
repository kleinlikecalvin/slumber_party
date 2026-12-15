import Image from "next/image";
import yawn from "@/public/images/morty_yawn.jpg";
import gasp from "@/public/images/morty_gasp.jpg";

export default function AboutGrid() {
  const COLUMN_CLASSES =
    "lg:py-30 px-10 py-15 md:w-1/2 flex flex-col gap-6 text-muted-orange";
  const HEADER_CLASSES = "font-headers text-lavender text-lg";
  const CALLOUT_CLASSES = "font-headers text-4xl text-orange";
  const IMAGE_CONTAINER_CLASSES = "md:overflow-hidden md:w-1/2";
  const IMAGE_CLASSES = "object-cover h-full w-auto";
  return (
    <div
      className="text-center rounded-container overflow-hidden bg-navy"
      data-component="AboutGrid"
    >
      <div className="flex max-md:flex-col-reverse" data-component="top-row">
        <div className={COLUMN_CLASSES}>
          <h3 className={HEADER_CLASSES}>SLUMBER PARTY</h3>
          <p className={CALLOUT_CLASSES}>I was just resting my eyes!</p>
          <p data-component="copy">
            You know those sleepovers where you talk all night, watch movies,
            and have no idea what's going to happen next? That's what we're
            doing here. Welcome to Slumber Party! A campy, nostalgic,
            all-things-slumber-party variety show.{" "}
            <a
              href="https://www.youtube.com/@slumber_party_day?sub_confirmation=1"
              target="_blank"
              className="anti-link"
            >
              Make sure to RSVP{" "}
            </a>
            (subscribe 😉) so you don’t miss out on the party!
          </p>
        </div>
        <div className={IMAGE_CONTAINER_CLASSES}>
          <Image
            src={yawn}
            height={2438}
            width={2690}
            alt="Slumber party host Morty Day yawning."
            className={IMAGE_CLASSES}
          />
        </div>
      </div>
      <div
        className="flex flex-row-reverse max-md:flex-col-reverse"
        data-component="bottom-row"
      >
        <div className={COLUMN_CLASSES}>
          <h3 className={HEADER_CLASSES}>MORTY DAY</h3>
          <p className={CALLOUT_CLASSES}>Movies are the plate...</p>
          <p data-component="copy">
            On which Morty serves all the killer times! Think Elvira meets
            Clarissa Explains It All in Pee-Wee's Playhouse: Morty has a sharp
            tongue, big ideas, and tons of creativity. With unfiltered energy
            and satirical commentary, every party is legendary!
          </p>
        </div>
        <div className={IMAGE_CONTAINER_CLASSES}>
          <Image
            src={gasp}
            height={3024}
            width={4032}
            alt="Slumber party host Morty Day gasping"
            className={IMAGE_CLASSES}
          />
        </div>
      </div>
    </div>
  );
}
