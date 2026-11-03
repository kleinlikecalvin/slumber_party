import Image from "next/image";
import yawn from "@/public/images/morty_yawn.jpg";
import gasp from "@/public/images/morty_gasp.jpg";

export default function AboutGrid() {
  return (
    <div className="AboutGrid text-center rounded-container overflow-hidden bg-navy">
      <div className="top-row flex  max-md:flex-col">
        <div className="left-col py-30 px-20 w-[50%] flex flex-col gap-6 text-muted-orange">
          <h3 className="font-headers">BIOGRAPHY</h3>
          <p className="callout font-headers text-4xl text-orange">call out</p>
          <p className="copy">placeholder</p>
        </div>
        <div className="right-col w-[50%] ">
          <Image
            src={yawn}
            height={2438}
            width={2690}
            alt="Slumber party host Morty Day gasping"
          />
        </div>
      </div>
      <div className="bottom-row flex flex-row-reverse max-md:flex-col-reverse">
        <div className="left-col py-30 px-20 w-[50%] flex flex-col gap-6 text-muted-lavender">
          <h3 className="font-headers">BIOGRAPHY</h3>
          <p className="callout font-headers text-4xl text-lavender">
            call out
          </p>
          <p className="copy">placeholder</p>
        </div>
        <div className="right-col w-[50%]">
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
