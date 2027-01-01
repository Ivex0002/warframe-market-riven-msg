import { updateMessage } from "./updateMessage";

export function initAuction() {
  const observer = new MutationObserver(() => {
    const auctionOwner = document.querySelector(".auction__owner");

    if (!auctionOwner) return;

    observer.disconnect();

    observer.observe(auctionOwner, {
      childList: true,
      subtree: true,
    });

    updateMessage(auctionOwner);
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  return () => observer.disconnect();
}
