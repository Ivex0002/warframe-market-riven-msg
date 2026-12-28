import type { AuctionType } from "../type/types";

export function msg(
  auctionType: AuctionType,
  name: string,
  item: string,
  price: string,
) {
  const typeMsg =
    auctionType === "riven" ? `${auctionType} mod` : `${auctionType} weapon`;

  return `/w "${name}" Hi! I want to buy ${typeMsg} : "${item}" for ${price} platinum. (warframe.market)`;
}

export function getItemInfo(auctionOwner: Element) {
  // eng, ja : .auction__item-name
  // else : .auction__fallback-name
  const itemName =
    document.querySelector(".auction__fallback-name")?.textContent ??
    document.querySelector(".auction__item-name h1")?.textContent;

  if (!itemName) return;

  const auctionItem = document.querySelector(".auction__item");
  const auctionType: AuctionType = auctionItem?.querySelector(
    ".auction__mod-attributes",
  )
    ? "riven"
    : itemName.includes("Tenet")
      ? "Tenet"
      : itemName.includes("Kuva")
        ? "Kuva"
        : "";

  const price = document.querySelector(
    '.auction__info [class^="price--"] b',
  )?.textContent;

  const ownerName = auctionOwner
    .querySelector('span[class^="name--"]')
    ?.textContent?.trim();

  // 삽입 위치
  const ulElement = auctionOwner.querySelector("ul");

  const original = auctionOwner.querySelector(
    ".auction__message-to-owner:not(.custom-message)",
  );

  if (!price || !ownerName || !ulElement || !original || !auctionType) return;

  const result = {
    itemName,
    price,
    ownerName,
    ulElement,
    original,
    auctionType,
  };

  // console.log(result)

  return result;
}
