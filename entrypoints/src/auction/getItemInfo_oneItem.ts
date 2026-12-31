import type { AuctionType, MsgProps } from "@/entrypoints/type/types";

export function getItemInfo_oneItem(auctionOwner: Element) {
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

  const userName = auctionOwner
    .querySelector('span[class^="name--"]')
    ?.textContent?.trim();

  // 삽입 위치
  const ulElement = auctionOwner.querySelector("ul");

  const original = auctionOwner.querySelector(
    ".auction__message-to-owner:not(.custom-message)",
  );

  if (!price || !userName || !ulElement || !original || !auctionType) return;

  const msgProps = {
    auctionType,
    userName,
    itemName,
    price,
  } satisfies MsgProps;

  return {
    ulElement,
    original,
    msgProps,
  };
}
