// discord_app/modules/conjure/tips/conjureIdeasIntroTip.tsx
import conjureBotPermissionsTip from "conjureBotPermissionsTip.tsx";
import conjureTipDismissals from "conjureTipDismissals.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function resolveIdeasIntroTip(agentIdle) {
  if (agentIdle.agentIdle) {
    if (!agentIdle.draftHasText) {
      if (!agentIdle.isPublishing) {
        if (!agentIdle.publishEvalPending) {
          if (!agentIdle.publishEvalShown) {
            if (obj.isBotPermissionsReviewPending(agentIdle)) {
              return null;
            } else {
              if (agentIdle.justRemixed) {
                let tmp8 = c3;
              } else {
                tmp8 = null;
                if (null != tmp4) {
                  if (tmp5) {
                  }
                }
              }
              let str = null;
              if (null != tmp8) {
                str = null;
                if (tmp >= tmp8) {
                  str = "card";
                }
              }
              return str;
            }
            obj = conjureBotPermissionsTip;
          }
        }
      }
    }
  }
  return null;
}
let c3 = 60000;
const CONJURE_IDEAS_INTRO_TIP_BASE = {
  id: "ideas_intro",
  priority: 1,
  resolve: resolveIdeasIntroTip,
  dismissal: "forever",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/tips/conjureIdeasIntroTip.tsx");

export const CONJURE_TIP_IDEAS_INTRO_IDLE_MS = 60000;
export const CONJURE_TIP_IDEAS_INTRO_UNPUBLISHED_IDLE_MS = 90000;
export const CONJURE_TIP_IDEAS_INTRO_UNPUBLISHED_MIN_TURNS = 2;
export { resolveIdeasIntroTip };
export { CONJURE_IDEAS_INTRO_TIP_BASE };
export function useRetireIdeasIntroTip(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  items = [arg1];
  memo = memo.useMemo(
    () =>
      closure_1.some((ideas) => {
        ideas = ideas.ideas;
        let num;
        if (ideas != null) {
          num = ideas.length;
        }
        if (num == null) {
          num = 0;
        }
        return num > 0;
      }),
    items,
  );
  const items1 = [memo, arg0];
  const effect = memo.useEffect(() => {
    if (memo) {
      const obj = conjureTipDismissals;
      obj.dismissConjureTip(obj, closure_0);
    }
  }, items1);
}
