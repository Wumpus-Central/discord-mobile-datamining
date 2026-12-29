// discord_app/modules/game_organization_invites/GameOrganizationInviteSendActionCreators.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
let closure_4 = fn(12014).GameOrganizationInviteSendFailureSteps;
const Endpoints = fn(1071).Endpoints;
const MessageSendLocation = fn(5403).MessageSendLocation;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/GameOrganizationInviteSendActionCreators.tsx",
);

export default {
  createInvite(arg0, arg1, arg2, arg3) {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_2 = arg2;
    ({ source: asyncGeneratorStep, linkedGuildId: closure_4 } = arg3);
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              application_id = tmp7;
              c3 = 1;
              const request = {
                url: c5.GAME_ORGANIZATION_INVITES(application_id, tmp3),
                body: null,
                rejectWithError: true,
                trackedActionData: null,
              };
              const obj4 = { target_user_id };
              request.body = obj4;
              const obj5 = {
                event: application_id(target_user_id[5]).NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
                properties(ok) {
                  let code;
                  if (ok.ok) {
                    code = ok.body.code;
                  }
                  const obj2 = {
                    invite_code: code,
                    target_user_id,
                    source,
                    max_uses: null,
                    expires_at: null,
                    application_id: null,
                    game_organization_id: null,
                    linked_guild_id: null,
                    character_mode: null,
                  };
                  let max_uses;
                  if (ok.ok) {
                    max_uses = ok.body.max_uses;
                  }
                  obj2.max_uses = max_uses;
                  let expires_at;
                  if (ok.ok) {
                    expires_at = ok.body.expires_at;
                  }
                  obj2.expires_at = expires_at;
                  obj2.application_id = application_id;
                  obj2.game_organization_id = game_organization_id;
                  obj2.linked_guild_id = linked_guild_id;
                  obj2.character_mode = game_organization_id(target_user_id[7])(application_id);
                  return application_id(target_user_id[6]).exact(obj2);
                },
              };
              request.trackedActionData = obj5;
              c4 = 2;
              c5 = 1;
              const obj7 = { value: tmp3(target_user_id[4]).post(request), done: false };
              return obj7;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_0 = target_user_id;
            const tmp17 = new tmp3(target_user_id[8])(closure_128_0);
            throw tmp17;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            c3 = 0;
            c5 = 3;
            const obj = { value: value.body.code, done: true };
            return obj;
          }
        } catch (tmp19) {
          target_user_id = tmp19;
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp19;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  sendInvite(arg0, arg1) {
    closure_0 = arg0;
    closure_1 = arg1;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c5 = 2;
          if (0 === constants) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp8;
              closure_128_0 = undefined;
              c3 = 1;
              constants = 3;
              c5 = 1;
              const obj5 = { value: tmp4(tmp36[9]).getOrEnsurePrivateChannel(closure_0), done: false };
              return obj5;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            closure_128_1 = tmp36;
            const tmp31 = new tmp4(tmp36[10])(constants.DM_CHANNEL, closure_128_1);
            throw tmp31;
          } else if (2 === tmp8) {
            c3 = 0;
            closure_128_2 = tmp36;
            const tmp19 = new tmp4(tmp36[10])(constants.MESSAGE, closure_128_2);
            throw tmp19;
          } else if (3 === tmp8) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_128_0 = value;
              c3 = 2;
              const obj8 = tmp4(tmp36[11]);
              const obj7 = {
                content: tmp4(tmp36[12])(closure_129_1),
                tts: false,
                invalidEmojis: [],
                validNonShortcutEmojis: [],
              };
              const obj9 = { location: constants2.GAME_ORGANIZATION_INVITE };
              constants = 4;
              c5 = 1;
              const obj10 = { value: obj8.sendMessage(closure_128_0, obj7, false, obj9), done: false };
              return obj10;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            c5 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp36) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp36;
          } else if (tmp2 === tmp38) {
            constants = tmp2;
          } else {
            constants = tmp;
          }
        }
      }
    })();
  },
};
