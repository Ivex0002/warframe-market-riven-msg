import type { AltAuctionType, AuctionType, MsgProps } from "../type/types";

export function msg({ auctionType, userName, itemName, price }: MsgProps) {
  // 리븐, 테넷, 쿠바 외 새로운 경매 유형 추가시 일단 ` weapon`으로 리턴됨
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
