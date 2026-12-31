import { msg } from "../util";
import { getItemInfo_oneItem } from "./getItemInfo_oneItem";

export function updateMessage(auctionOwner: Element) {
  const result = getItemInfo_oneItem(auctionOwner);
  if (!result) return;

  const { ulElement, original, msgProps } = result;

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

  const message = msg(msgProps);

  if (input.value === message) return;

  input.value = message;

  const button = clone.querySelector("button");

  if (button) {
    button.style.color = "#ffffff";
    button.style.borderColor = "#19a187";
    const span = button.querySelector("span");
    if (!span) return;

    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(message);
      span.textContent = "Copied!";
    });

    span.textContent = "Copy";
  }

  original.after(clone);

  input.focus();
  input.select();
}
