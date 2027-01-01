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

  const formControl = input.parentElement;
  if (!formControl) return;

  input.addEventListener("focus", () => {
    formControl.style.setProperty(
      "border-color",
      "var(--color_link--active)",
      "important",
    );
  });

  input.addEventListener("blur", () => {
    formControl.style.setProperty("border", "1px solid #000", "important");
    formControl.style.setProperty(
      "background-color",
      "rgba(0, 0, 0, .55)",
      "important",
    );
    formControl.style.setProperty(
      "box-shadow",
      "inset 0 0 5px 0 rgb(var(--color_input_inner_shadow)/10%)",
      "important",
    );
  });

  if (button) {
    button.style.color = "var(--color_dark_text)";
    button.style.borderColor = "var(--color_link--active)";
    const span = button.querySelector("span");
    if (!span) return;

    button.addEventListener("click", async () => {
      try {
        // 현재는 warframe.market 자체에서 input 내용 수정이 안됨
        // 추후에 수정이 가능해질 경우를 대비
        await navigator.clipboard.writeText(input.value);
        span.textContent = "Copied!";
      } catch (e) {
        console.error("Clipboard copy failed:", e);
        span.textContent = "Failed : check console message plz";
      }
    });

    span.textContent = "Copy";
  }

  original.after(clone);

  input.focus();
  input.select();
}
