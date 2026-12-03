import type { Translate } from "../../i18n";
import type { Guide } from "./types";

export const wallet = (t: Translate): Guide => ({
  claim: t("howto.wallet.claim"),
  phenomenon: (
    <>
      <p>{t("howto.wallet.p1")}</p>
      <p>{t("howto.wallet.p2")}</p>
    </>
  ),
  facts: [
    [t("howto.wallet.fact1"), t("howto.wallet.fact1Body")],
    [t("howto.wallet.fact2"), t("howto.wallet.fact2Body")],
    [t("howto.wallet.fact3"), t("howto.wallet.fact3Body")],
  ],
  using: [
    { emoji: "👀", heading: t("howto.wallet.read"), steps: [
      [t("howto.wallet.read1"), t("howto.wallet.read1Does")],
      [t("howto.wallet.read2"), t("howto.wallet.read2Does")],
    ]},
    { emoji: "⚡️", heading: t("howto.wallet.topup"), steps: [
      [t("howto.wallet.topup1"), t("howto.wallet.topup1Does")],
      [t("howto.wallet.topup2"), t("howto.wallet.topup2Does")],
    ]},
  ],
  agent: {
    lead: t("howto.wallet.agentLead"),
    say: t("howto.wallet.agentSay"),
    does: t("howto.wallet.agentDoes"),
    tools: ["check_balance", "create_invoice", "list_coupons"],
  },
});
