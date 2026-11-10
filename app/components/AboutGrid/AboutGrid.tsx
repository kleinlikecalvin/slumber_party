import Image from "next/image";
import yawn from "@/public/images/morty_yawn.jpg";
import gasp from "@/public/images/morty_gasp.jpg";

export default function AboutGrid() {
  const COLUMN_CLASSES =
    "py-30 px-20 md:w-[50%] flex flex-col gap-6 text-muted-orange";
  const HEADER_CLASSES = "font-headers text-lavender";
  const CALLOUT_CLASSES = "font-headers text-4xl text-orange";
  const IMAGE_CONTAINER_CLASSES = "md:w-[50%]";
  return (
    <div className="AboutGrid text-center rounded-container overflow-hidden bg-navy">
      <div className="top-row flex max-md:flex-col">
        <div className={COLUMN_CLASSES}>
          <h3 className={HEADER_CLASSES}>BIOGRAPHY</h3>
          <p className={CALLOUT_CLASSES}>call out</p>
          <p data-component="copy">placeholder</p>
        </div>
        <div className={IMAGE_CONTAINER_CLASSES}>
          <Image
            src={yawn}
            height={2438}
            width={2690}
            alt="Slumber party host Morty Day gasping"
          />
        </div>
      </div>
      <div className="bottom-row flex flex-row-reverse max-md:flex-col">
        <div className={COLUMN_CLASSES}>
          <h3 className={HEADER_CLASSES}>BIOGRAPHY</h3>
          <p className={CALLOUT_CLASSES}>call out</p>
          <p data-component="copy">placeholder</p>
        </div>
        <div className={IMAGE_CONTAINER_CLASSES}>
          <Image
            src={gasp}
            height={3024}
            width={4032}
            alt="Slumber party host Morty Day gasping"
          />
        </div>
      </div>
    </div>
  );
}
