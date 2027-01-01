import { addMsgButton } from "./addMsgButton";

export function initAuctions() {
  const update = () => {
    const container = document.querySelector(
      '[class*="content__body"] .container',
    );

    if (!container) return;

    addMsgButton(container);
  };

  update();

  const observer = new MutationObserver(() => {
    update();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  return () => observer.disconnect();
}
