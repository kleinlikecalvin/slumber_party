import yt from "@/public/icons/youtube_icon_orange.svg";
import ig from "@/public/icons/ig_icon_orange.svg";
import tiktok from "@/public/icons/tiktok_icon_orange.svg";
import mastadon from "@/public/icons/mastadon_icon_orange.svg";

export type SocialLink = {
  id: string;
  url: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
};

export const socials: SocialLink[] = [
  {
    id: "Youtube",
    url: "tbd🚨",
    imageUrl: yt,
    imageWidth: 267,
    imageHeight: 150,
  },
  {
    id: "Instagram",
    url: "tbd🚨",
    imageUrl: ig,
    imageWidth: 267,
    imageHeight: 150,
  },
  {
    id: "Tiktok",
    url: "tbd🚨",
    imageUrl: tiktok,
    imageWidth: 267,
    imageHeight: 150,
  },
  {
    id: "Mastadon",
    url: "tbd🚨",
    imageUrl: mastadon,
    imageWidth: 267,
    imageHeight: 150,
  },
];
