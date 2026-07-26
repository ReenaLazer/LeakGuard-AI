import netflix from "../assets/net.jpg";
import spotify from "../assets/spo.jpg";
import canva from "../assets/can.jpg";
import uber from "../assets/uber.jpg";
import zomato from "../assets/zomato.jpg";

import amazonPrime from "../assets/amazonprime.jpg";
import disneyPlus from "../assets/disneyplus.jpg";
import youtubePremium from "../assets/youtubepremium.jpg";
import chatgpt from "../assets/chatgpt.jpg";
import microsoft365 from "../assets/microsoft365.jpg";
import adobeCreativeCloud from "../assets/adobecreativecloud.jpg";
import appleMusic from "../assets/applemusic.jpg";
import swiggy from "../assets/swiggy.jpg";
import googleOne from "../assets/googleone.jpg";

export const merchantLogos: Record<string, string> = {
  Netflix: netflix,
  Spotify: spotify,
  Canva: canva,
  Uber: uber,
  Zomato: zomato,

  "Amazon Prime": amazonPrime,
  "Disney+": disneyPlus,
  "YouTube Premium": youtubePremium,
  ChatGPT: chatgpt,
  "Microsoft 365": microsoft365,
  "Adobe Creative Cloud": adobeCreativeCloud,
  "Apple Music": appleMusic,
  Swiggy: swiggy,
"Google One": googleOne,

// Optional aliases
GoogleOne: googleOne,
Google: googleOne,
};

export function getMerchantLogo(name: string) {
  return merchantLogos[name] || "";
}