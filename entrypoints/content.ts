import { initAuction } from "./src/auction/initAuction";
import { initAuctions } from "./src/auctions/initAuctions";
import { isPath } from "./src/util";
import "./src/style.css";

export default defineContentScript({
  matches: ["*://warframe.market/*"],
  main(ctx) {
    const handleRoute = (pathname: string) => {
      if (isPath("auctions", pathname)) {
        initAuctions();
      } else if (isPath("auction", pathname)) {
        initAuction();
      }
    };

    ctx.addEventListener(window, "wxt:locationchange", ({ newUrl }) => {
      handleRoute(newUrl.pathname);
    });

    handleRoute(location.pathname);
  },
});
