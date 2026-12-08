import Image from "next/image";
import logo from "@/public/logos/party_logo_real_googly.svg";
import bigGoogly from "@/public/decorations/big_googly_left.png";
import Link from "next/link";
import GlobalNav from "./GlobalNav";
import { SocialLink, socials } from "@/app/types/SocialLink";

export default function GlobalFooter() {
  return (
    <footer
      className="bg-navy  rounded-container p-10 flex flex-col gap-10"
      data-component="GlobalFooter"
    >
      <div className="top-content flex max-md:flex-col gap-10 md:justify-between max-md:items-center">
        <div className="left-col flex flex-col gap-10">
          <Image
            src={logo}
            width={267}
            height={150}
            alt="Slumber party logo"
            className="ml-3 block"
          />
          <div className="socials-container flex gap-4">
            {socials.map(({ id, url, imageUrl, imageWidth, imageHeight }) => (
              <Link href={url} className="overflow-hidden h-20 w-20">
                <span className="sr-only">Visit {id}</span>
                <Image
                  src={imageUrl}
                  width={imageWidth}
                  height={imageHeight}
                  alt=""
                  className="h-full object-fill"
                />
              </Link>
            ))}
          </div>
        </div>
        <div className="center-col flex-2 max-md:border-t max-md:border-b max-md:py-5 border-foreground md:border-l md:pl-15">
          <GlobalNav usage="footer" />
        </div>
        <div className="right-col flex-1 max-w-40 ">
          <Image
            src={bigGoogly}
            width={414}
            height={410}
            alt="Googly eye"
            className="h-auto w-full rotate-90 animate-look-around"
          />
        </div>
      </div>
      <p className="bottom-content ml-4 max-md:text-center text-sm">
        &#169; Tubes & Tape Productions {new Date().getFullYear()}
      </p>
    </footer>
  );
}
