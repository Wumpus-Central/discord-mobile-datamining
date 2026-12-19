// discord_app/modules/conjure/tips/conjureLiveBehindTip.tsx
import conjurePublishCard from "../publish/conjurePublishCard.tsx";
import conjureTipImpressions from "conjureTipImpressions.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function resolveLiveBehindTip(draftHasText) {
  ({ turn, publish } = draftHasText);
  if (null != turn) {
    if (!draftHasText.draftHasText) {
      state = undefined;
      if (publish != null) {
        state = publish.state;
      }
      if ("action_needed" === state) {
        if (publish.isUpdate) {
          if (null == publish.disabledReason) {
            const status = publish.status;
            let safetyHold;
            if (status != null) {
              safetyHold = status.safetyHold;
            }
            if (true !== safetyHold) {
              if (tmp >= c3) {
                if (null == turn.publishCta) {
                  conjureTipImpressions;
                  let tmp10 = "hint";
                } else {
                  conjurePublishCard;
                }
              }
              return tmp10;
            }
          }
        }
      }
    }
  }
  tmp10 = null;
}
const live_behind = "live_behind";
let c3 = 120000;
const result = size.fileFinishedImporting("modules/conjure/tips/conjureLiveBehindTip.tsx");

export const CONJURE_TIP_LIVE_BEHIND_IDLE_MS = 120000;
export const CONJURE_TIP_LIVE_BEHIND_COOLDOWN_MESSAGES = 10;
export { resolveLiveBehindTip };
export const CONJURE_LIVE_BEHIND_TIP_BASE = {
  id: "live_behind",
  priority: 2,
  resolve: resolveLiveBehindTip,
  dismissal: "session",
};
