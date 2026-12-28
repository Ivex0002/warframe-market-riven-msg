import { updateMessage } from "./src/updateMessage";
import type { AuctionType } from "./type/types";

export default defineContentScript({
  matches: [
    "https://warframe.market/*/auction/*",
    "https://warframe.market/auction/*",
  ],
  main() {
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
  },
});
