import type { AltAuctionType, AuctionType, MsgProps } from "../type/types";

export function msg({ auctionType, userName, itemName, price }: MsgProps) {
  const typeMsg =
    auctionType === "riven" ? `${auctionType} mod` : `${auctionType} weapon`;

  return `/w "${userName}" Hi! I want to buy ${typeMsg} : "${itemName}" for ${price} platinum. (warframe.market)`;
}

export function isPath(target: string, pathname: string) {
  return new RegExp(`^(\\/[^/]+)?\\/${target}(?:\\/.*)?$`).test(pathname);
}

export const auctionTypeMap: Record<AltAuctionType, AuctionType> = {
  "Riven Mod": "riven",
  "Sister of parvos": "Tenet",
  "Kuva Lich": "Kuva",
};
