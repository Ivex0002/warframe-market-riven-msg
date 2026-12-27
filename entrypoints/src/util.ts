export function msg(name: string, item: string, price: string) {
  return `/w "${name}" Hi! I want to buy riven mod : "${item}" for ${price} platinum. (warframe.market)`;
}

export function getItemInfo(auctionOwner: Element) {
  // eng, ja : .auction__item-name
  // else : .auction__fallback-name
  const itemName =
    document.querySelector(".auction__fallback-name")?.textContent ??
    document.querySelector(".auction__item-name h1")?.textContent;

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

  if (!itemName || !price || !ownerName || !ulElement || !original) return;

  const result = {
    auctionOwner,
    itemName,
    price,
    ownerName,
    ulElement,
    original,
  };

  // console.log(result)

  return result;
}
