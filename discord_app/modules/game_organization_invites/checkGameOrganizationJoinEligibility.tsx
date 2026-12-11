// === Module 12335: checkGameOrganizationJoinEligibility ===

// Module 12335 (checkGameOrganizationJoinEligibility)
import withGameOrganizationJoinFlowPendingDefault from "withGameOrganizationJoinFlowPending" /* 12336 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11570 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import GameOrganizationCharacterEligibilityStore from "GameOrganizationCharacterEligibilityStore" /* 12158 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11566 */;

const require = fn;
let closure_11 = async function _checkGameOrganizationJoinEligibility(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          c2 = 0;
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          let channelId2;
          let characters;
          invite = invite.getInvite(closure_0);
          state = undefined;
          if (invite != null) {
            state = invite.state;
          }
          if (state === constants2.RESOLVED) {
            if (!invite.isJoinFlowPending(closure_0)) {
              if (config.getConfig(invite.application.id).characterMode !== constants.MULTI) {
                c4 = 3;
                return { value: "eligible", done: true };
              } else {
                channelId2 = channelId.getChannelId();
                c3 = 1;
                c4 = 1;
                const obj4 = {
                  value: withGameOrganizationJoinFlowPendingDefault(closure_0, () => {
                                  const useGameOrganizationCharacterEligibilityFetch = closure_0(c2[7]).useGameOrganizationCharacterEligibilityFetch;
                                  items = [closure_1_0];
                                  return useGameOrganizationCharacterEligibilityFetch.fetchMany(items);
                                }),
                  done: false
                };
                return obj4;
              }
            }
          }
          c4 = 3;
          return { value: "noop", done: true };
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else if (closure_130_5.getChannelId() !== channelId2) {
        c4 = 3;
        return { value: "noop", done: true };
      } else {
        characters = closure_130_6.getCharacters(closure_129_0);
        if (null == characters) {
          const ERROR = closure_130_9.ERROR;
        } else if (0 === characters.length) {
          const NO_CHARACTERS = closure_130_9.NO_CHARACTERS;
        }
        c4 = 3;
      }
    } catch (tmp25) {
      c4 = tmp;
      throw tmp25;
    }
  }
};
const GameOrganizationInviteConstants = fn(11567);
({ GameOrganizationCharacterMode: closure_8, GameOrganizationCantJoinReasons: closure_9, GameOrganizationInviteStates: closure_10 } = GameOrganizationInviteConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/checkGameOrganizationJoinEligibility.tsx");

export default function checkGameOrganizationJoinEligibility() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};