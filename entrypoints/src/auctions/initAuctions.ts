import { addMsgButton } from "./addMsgButton";

export function initAuctions() {
  const observer = new MutationObserver(() => {
    const container = document.querySelector(
      '[class*="content__body"] .container',
    );
    if (!container) return;

    observer.disconnect();

    observer.observe(container, {
      childList: true,
      subtree: true,
    });

    addMsgButton(container);
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}
