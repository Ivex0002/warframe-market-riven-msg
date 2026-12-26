export default defineContentScript({
  matches: [
    "https://warframe.market/*/auction/*",
    "https://warframe.market/auction/*",
  ],
  main() {
    // eng : .auction__item-name
    // else : .auction__fallback-name
    const itemName =
      document.querySelector(".auction__fallback-name")?.textContent ??
      document.querySelector(".auction__item-name")?.querySelector("h1")
        ?.textContent;

    // console.log(`itemName : ${itemName}`);

    const auctionInfo = document.querySelector(".auction__info");
    const price = auctionInfo?.querySelector(
      '[class^="price--"] b',
    )?.textContent;

    // console.log(`price : ${price}`);

    const auctionOwner = document.querySelector(".auction__owner");

    if (!auctionOwner) return;

    const ownerName = auctionOwner
      .querySelector('span[class^="name--"]')
      ?.textContent?.trim();

    // 삽입 위치
    const ulElement = auctionOwner.querySelector("ul");

    if (!ownerName || !itemName || !price || !ulElement) return;

    const observer = new MutationObserver(() => {
      // 스타일을 복제할 대상
      const original = auctionOwner.querySelector(
        ".auction__message-to-owner:not(.custom-message)",
      );
      if (!original) return;

      // 이미 있는 요소인가
      const customMessage = ulElement.querySelector(".custom-message");

      // 닫힘 상태일때만 없는 요소
      if (!original || !original.querySelector("input")) {
        customMessage?.remove();
        // console.log("removed customMessage");
        return;
      }

      if (customMessage) return;

      const clone = original.cloneNode(true) as HTMLLIElement;
      clone.classList.add("custom-message");

      const input = clone.querySelector("input");

      if (!input) return;

      const message = msg(ownerName, itemName, price);

      if (input.value === message) return;

      input.value = message;

      clone.querySelector("button")?.remove();

      original.after(clone);

      input.focus();
      input.select();
    });

    observer.observe(auctionOwner, {
      childList: true,
      subtree: true,
    });
  },
});

function msg(name: string, item: string, price: string) {
  return `/w ${name} Hi! I want to buy riven mod : "${item}" for ${price} platinum. (warframe.market)`;
}
