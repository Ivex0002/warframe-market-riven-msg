// infiniteTranslate >> 아이템 리스트
// child 바뀔때마다 내부 아이템에 버튼 추가 필요
// 각 아이템 element 구조
// .auction-entry 각 아이템
// .auction-entry__header 헤더
//    .auction-entry__wrap 아이템 이름 wrap
//        .auction-entry__name
//            img 의 alt : 아이템 종류
//            span 의 text content : 아이템 이름
//        .auction-entry__fallback-name 번역 전 이름 (eng 에는 없음)
// .auction-entry__body 바디
// .price b 의 text content : 아이템 가격
// .auction-entry__footer 풋터
//    .auction-entry__user 유저
//        span .name 의 text content : 유저 이름

import type { AltAuctionType, MsgProps } from "@/entrypoints/type/types";
import { auctionTypeMap } from "../util";

export function getItemInfo_fromList(auctionEntry: Element): MsgProps | null {
  const altAuctionType = auctionEntry
    .querySelector(".auction-entry__item-image")
    ?.getAttribute("alt");

  const userName = auctionEntry.querySelector(
    ".auction-entry__user span",
  )?.textContent;

  const itemName =
    auctionEntry.querySelector(".auction-entry__fallback-name")?.textContent ??
    auctionEntry.querySelector(".auction-entry__name span")?.textContent;

  const price = auctionEntry.querySelector('[class^="price"] b')?.textContent;

  //   console.log({
  //     altAuctionType,
  //     itemName,
  //     userName,
  //     price,
  //   });

  if (!altAuctionType || !itemName || !userName || !price) return null;

  const auctionType = auctionTypeMap[altAuctionType as AltAuctionType] ?? "";

  return {
    auctionType,
    userName,
    itemName,
    price,
  };
}
