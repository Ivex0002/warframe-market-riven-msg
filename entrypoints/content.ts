import { initAuction } from "./src/auction/initAuction";
import { initAuctions } from "./src/auctions/initAuctions";
import { isPath } from "./src/util";
import "./src/style.css";

export default defineContentScript({
  matches: ["*://warframe.market/*"],
  main(ctx) {
    let cleanup: (() => void) | undefined;

    const handleRoute = (pathname: string) => {
      cleanup?.();
      cleanup = undefined;

      if (isPath("auctions", pathname)) {
        cleanup = initAuctions();
      } else if (isPath("auction", pathname)) {
        cleanup = initAuction();
      }
    };

    ctx.addEventListener(window, "wxt:locationchange", ({ newUrl }) => {
      handleRoute(newUrl.pathname);
    });

    handleRoute(location.pathname);
  },
});
