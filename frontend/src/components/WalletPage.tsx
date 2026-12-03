// The shared wallet, with Roastify's coffee names and marks on the tiles
// and the credit tranches, plus this page's tour.

import { Wallet, useTour } from "@tollbooth-dpyc/web/react";
import { decorateTile, decorateTranche } from "../lib/tiles";

export default function WalletPage() {
  useTour("wallet");
  return (
    <div className="max-w-[90rem] mx-auto px-4 py-6">
      <Wallet decorateTile={decorateTile} decorateTranche={decorateTranche} />
    </div>
  );
}
