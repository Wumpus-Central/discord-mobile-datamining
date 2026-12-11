// discord_app/modules/game_organization_invites/useGameOrganizationInviteFetch.tsx
import DurationsDefault from "../../utils/Durations.tsx";
import isRetryableFetchErrorDefault from "isRetryableFetchError.tsx";
import GameOrganizationInviteActionCreatorsDefault from "GameOrganizationInviteActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import GameOrganizationInviteStore from "GameOrganizationInviteStore.tsx";

const constants = fn(11567).GameOrganizationInviteStates;
const initialize = fn(504);
const obj2 = {
  getQueryId: fn(1071).QueryIds.GAME_ORGANIZATION_INVITE,
  staleAfter: 5 * DurationsDefault.Seconds.MINUTE,
  failureStaleAfter: 5 * DurationsDefault.Seconds.MINUTE,
  retryConfig: { retryableErrors: isRetryableFetchErrorDefault },
  get(arg0) {
    if (null == arg0) {
      return null;
    } else {
      const invite = GameOrganizationInviteStore.getInvite(arg0);
      state = undefined;
      if (invite != null) {
        state = invite.state;
      }
      let tmp5 = null;
      if (state === constants.RESOLVED) {
        tmp5 = invite;
      }
      return tmp5;
    }
  },
  load: null,
};
let closure_2 = asyncGeneratorStep(async (arg0) => {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else if (null != closure_0) {
          c2 = 1;
          c1 = 1;
          const obj5 = {
            value: GameOrganizationInviteActionCreatorsDefault.resolveGameOrganizationInvite(tmp5),
            done: false,
          };
          return obj5;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    } catch (tmp9) {
      c1 = tmp;
      throw tmp9;
    }
  }
});
obj2.load = function load() {
  const self = this;
  const apply = closure_2.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};
const fetchStore = initialize.createFetchStore(GameOrganizationInviteStore, obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/useGameOrganizationInviteFetch.tsx");

export const useGameOrganizationInviteFetch = fetchStore;
