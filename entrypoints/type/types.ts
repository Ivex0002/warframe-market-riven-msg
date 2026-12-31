export type AuctionType = "riven" | "Tenet" | "Kuva" | "";

export type AltAuctionType = "Riven Mod" | "Sister of parvos" | "Kuva Lich";

export type MsgProps = {
  auctionType: AuctionType;
  userName: string;
  itemName: string;
  price: string;
};
