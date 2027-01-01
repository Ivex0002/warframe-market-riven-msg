import { msg } from "../util";
import { getItemInfo_fromList } from "./getItemInfo_fromList";

export function addMsgButton(container: Element) {
  const auctionEntries = container.querySelectorAll(".auction-entry");
  // console.log("auctionEntries:", auctionEntries.length);

  auctionEntries.forEach((auctionEntry) => {
    if (auctionEntry.querySelector(".custom-copy-button")) return;

    const button = document.createElement("button");
    button.classList.add("custom-copy-button");
    button.textContent = "Copy Message";

    button.addEventListener("click", async (event) => {
      const target = event.currentTarget as HTMLButtonElement;
      const auctionEntry = target.closest(".auction-entry");

      if (!auctionEntry) return;

      const result = getItemInfo_fromList(auctionEntry);

      if (!result) return;

      const message = msg(result);

      try {
        await navigator.clipboard.writeText(message);
        button.textContent = "Copied Message!";
      } catch (e) {
        console.error("Clipboard copy failed:", e);
        button.textContent = "Failed : check console message plz";
      }
    });

    auctionEntry.querySelector(".auction-entry__footer")?.append(button);
  });
}
