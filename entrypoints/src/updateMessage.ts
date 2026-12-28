import { getItemInfo, msg } from "./util";

export function updateMessage(auctionOwner: Element) {
  const result = getItemInfo(auctionOwner);
  if (!result) return;

  const { itemName, price, ownerName, ulElement, original, auctionType } =
    result;

  const customMessage = ulElement.querySelector(".custom-message");

  if (!original.querySelector("input")) {
    customMessage?.remove();
    return;
  }

  if (customMessage) return;

  const clone = original.cloneNode(true) as HTMLLIElement;
  clone.classList.add("custom-message");

  const input = clone.querySelector("input");

  if (!input) return;

  const message = msg(auctionType, ownerName, itemName, price);

  if (input.value === message) return;

  input.value = message;

  clone.querySelector("button")?.remove();

  original.after(clone);

  input.focus();
  input.select();
}
