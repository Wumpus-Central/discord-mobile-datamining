// === Module 12154: useInvitableGameOrganizations ===

// Module 12154 (useInvitableGameOrganizations)
import DurationsDefault from "Durations" /* 1088 */;
import useCanInviteGuildIdsDefault from "useCanInviteGuildIds" /* 12152 */;
import useCanInviteToLinkedGameOrganizationDefault from "useCanInviteToLinkedGameOrganization" /* 12153 */;
import isRetryableFetchErrorDefault from "isRetryableFetchError" /* 12156 */;
import GameOrganizationInviteActionCreatorsDefault from "GameOrganizationInviteActionCreators" /* 12157 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import InvitableGameOrganizationStore from "InvitableGameOrganizationStore" /* 12155 */;

let closure_4 = [];
const initialize = fn(504);
const obj2 = {
  getQueryId: fn(1071).QueryIds.INVITABLE_GAME_ORGANIZATIONS,
  staleAfter: DurationsDefault.Seconds.MINUTE,
  failureStaleAfter: DurationsDefault.Seconds.MINUTE,
  retryConfig: { retryableErrors: isRetryableFetchErrorDefault },
  get(guildIds) {
    return InvitableGameOrganizationStore.getInvitableGameOrganizations(guildIds);
  },
  load: null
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
        } else {
          c2 = 1;
          c1 = 1;
          const obj5 = { value: GameOrganizationInviteActionCreatorsDefault.fetchInvitableGameOrganizations(closure_0), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c1 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp8) {
      c1 = tmp;
      throw tmp8;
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
const fetchStore = initialize.createFetchStore(InvitableGameOrganizationStore, obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/useInvitableGameOrganizations.tsx");

export default function useInvitableGameOrganizations(arg0) {
  return fetchStore(useCanInviteGuildIdsDefault(arg0));
};
export const useInvitableGameOrganizationsFetch = fetchStore;
export function useIsLinkedGameOrganizationInvitable(guild, guild_action_sheet) {
  let tmp = useCanInviteToLinkedGameOrganizationDefault(guild, guild_action_sheet);
  let tmp2 = useCanInviteGuildIdsDefault(guild_action_sheet);
  if (!tmp) {
    tmp2 = closure_4;
  }
  const data = fetchStore(tmp2).data;
  if (tmp) {
    tmp = null == data || data.some((organization) => organization.organization.guildId === guild.id);
    const tmp5 = null == data || data.some((organization) => organization.organization.guildId === guild.id);
  }
  return tmp;
}