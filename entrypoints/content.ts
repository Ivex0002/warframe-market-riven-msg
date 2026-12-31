import { initAuction } from "./src/auction/initAuction";
import { initAuctions } from "./src/auctions/initAuctions";
import { isPath } from "./src/util";
import "./src/style.css";

export default defineContentScript({
  matches: [
    // auction one item
    // eng
    "https://warframe.market/auction/*",
    // else
    "https://warframe.market/*/auction/*",

    // list of auctions
    // eng
    "https://warframe.market/auctions",
    // else
    "https://warframe.market/*/auctions",

    // list of auctions + params
    // eng
    "https://warframe.market/auctions/*",
    // else
    "https://warframe.market/*/auctions/*",
  ],
  main() {
    const pathname = location.pathname;

    if (isPath("auctions", pathname)) {
      initAuctions();
    } else if (isPath("auction", pathname)) {
      initAuction();
    }
  },
});
