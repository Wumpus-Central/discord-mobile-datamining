// discord_app/modules/game_organization_invites/sendGameOrganizationInvite.tsx
import util from "../../intl/index.native.tsx";
import shared from "../../design/shared.tsx";
import GameOrganizationInviteSendActionCreatorsDefault from "GameOrganizationInviteSendActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_8 = async function _sendGameOrganizationInvite(arg0, arg1, arg2, arg3, arg4) {
  closure_0 = arg0;
  closure_1 = arg1;
  let user = arg2;
  closure_3 = arg3;
  closure_4 = arg4;
  c9 = 0;
  c10 = 0;
  c8 = 0;
  return (async (arg0, value, arg2, arg3, arg4) => {
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c10 = 2;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_6 = tmp3;
            closure_5 = tmp5;
            closure_133_0 = closure_0;
            closure_133_1 = closure_1;
            closure_133_2 = user;
            closure_133_3 = closure_3;
            closure_133_4 = closure_4;
            closure_133_5 = undefined;
            closure_133_6 = undefined;
            closure_133_7 = undefined;
            closure_133_8 = undefined;
            setSendState(closure_0, user.id, constants.SENDING);
            const AccessibilityAnnouncer3 = shared.AccessibilityAnnouncer;
            const intl3 = util.intl;
            AccessibilityAnnouncer3.announce(intl3.string(util.t.kC3ZRG));
            c8 = 1;
            const _HermesInternal = HermesInternal;
            const combined = "" + closure_0 + ":" + user.id;
            closure_133_5 = combined;
            closure_133_6 = map.get(combined);
            closure_133_7 = null != closure_133_6;
            if (null == closure_133_6) {
              const obj9 = GameOrganizationInviteSendActionCreatorsDefault;
              c9 = 2;
              c10 = 1;
              const obj5 = {
                value: obj9.createInvite(closure_1.applicationId, closure_1.gameOrganizationId, user.id, closure_4),
                done: false,
              };
              return obj5;
            } else {
              const obj6 = {
                invite_code: closure_133_6,
                target_user_id: closure_133_2.id,
                source: closure_133_4.source,
                application_id: closure_133_1.applicationId,
                game_organization_id: closure_133_1.gameOrganizationId,
                linked_guild_id: closure_133_4.linkedGuildId,
                is_retry: closure_133_7,
              };
              closure_133_8 = obj6;
              c8 = 2;
              closure_134_1(closure_134_2[6]).sendInvite(closure_133_2.id, closure_133_6);
              c9 = 4;
              c10 = 1;
              const obj8 = closure_134_1(closure_134_2[6]);
            }
          }
        } else {
          if (1 === tmp8) {
            c8 = 0;
            closure_134_4(closure_133_0, closure_133_2.id, closure_134_6.ERROR);
            const AccessibilityAnnouncer = closure_134_0(closure_134_2[4]).AccessibilityAnnouncer;
            const intl = closure_134_0(closure_134_2[5]).intl;
            AccessibilityAnnouncer.announce(intl.string(closure_134_0(closure_134_2[5]).t.fEptJP));
            closure_133_3();
            c10 = 3;
          } else if (2 === tmp8) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_133_6 = value;
              const result = closure_134_7.set(closure_133_5, closure_133_6);
            }
          } else if (3 === tmp8) {
            c8 = 1;
            closure_133_9 = closure_7;
            const obj7 = {};
            const merged = Object.assign(closure_133_8);
            obj7.success = false;
            if (closure_133_9 instanceof closure_134_1(closure_134_2[8])) {
              const obj10 = {
                failure_step: closure_133_9.step,
                status_code: closure_133_9.statusCode,
                error_code: closure_133_9.errorCode,
              };
              let obj11 = obj10;
            } else {
              obj11 = {};
            }
            const merged1 = Object.assign(obj11);
            closure_134_1(closure_134_2[7]).track(closure_134_5.GAME_ORGANIZATION_INVITE_SEND, obj7);
            throw closure_133_9;
          } else if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c8 = 1;
            const obj12 = {};
            const merged2 = Object.assign(closure_133_8);
            obj12.success = true;
            closure_134_1(closure_134_2[7]).track(closure_134_5.GAME_ORGANIZATION_INVITE_SEND, obj12);
            closure_134_7.delete(closure_133_5);
            closure_134_4(closure_133_0, closure_133_2.id, closure_134_6.SENT);
            const AccessibilityAnnouncer2 = closure_134_0(closure_134_2[4]).AccessibilityAnnouncer;
            const intl2 = closure_134_0(closure_134_2[5]).intl;
            AccessibilityAnnouncer2.announce(intl2.string(closure_134_0(closure_134_2[5]).t.PuLLzP));
            c8 = 0;
            const obj13 = closure_134_1(closure_134_2[7]);
          }
          c8 = 0;
          c10 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c8 = 0;
        c10 = 3;
        const obj14 = { value, done: true };
        return obj14;
      } catch (tmp73) {
        closure_7 = tmp73;
        if (tmp4 === c8) {
          c10 = tmp2;
          throw tmp73;
        } else if (tmp === tmp75) {
          c9 = tmp;
        } else {
          c9 = tmp2;
        }
      }
    }
  })();
};
const setSendState = fn(10990).setSendState;
const AnalyticEvents = fn(1071).AnalyticEvents;
const InviteSendStates = fn(6037).InviteSendStates;
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/game_organization_invites/sendGameOrganizationInvite.tsx");

export default function sendGameOrganizationInvite() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
