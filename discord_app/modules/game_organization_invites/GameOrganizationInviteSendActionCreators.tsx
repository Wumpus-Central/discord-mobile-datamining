// discord_app/modules/game_organization_invites/GameOrganizationInviteSendActionCreators.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
const Endpoints = fn(1071).Endpoints;
const MessageSendLocation = fn(5247).MessageSendLocation;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/GameOrganizationInviteSendActionCreators.tsx",
);

export default {
  createInvite(arg0, arg1, arg2, arg3) {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_2 = arg2;
    ({ source: asyncGeneratorStep, linkedGuildId: Endpoints } = arg3);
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
          return { value: "IconComponent", done: "IconComponent" };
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
                url: c4.GAME_ORGANIZATION_INVITES(application_id, tmp3),
                body: null,
                rejectWithError: true,
                trackedActionData: null,
              };
              const obj4 = { target_user_id };
              request.body = obj4;
              const obj5 = {
                event: application_id(target_user_id[4]).NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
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
                  return application_id(target_user_id[5]).exact(obj2);
                },
              };
              request.trackedActionData = obj5;
              c4 = 2;
              c5 = 1;
              const obj7 = { value: tmp3(target_user_id[3]).post(request), done: false };
              return obj7;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_0 = target_user_id;
            const tmp17 = new tmp3(target_user_id[6])(closure_128_0);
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
      if (c3 === 2) {
        c3 = 3;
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
          c3 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              dependencyMap = 1;
              c3 = 1;
              const obj5 = { value: closure_1(8012).getOrEnsurePrivateChannel(closure_0), done: false };
              return obj5;
            }
          } else if (1 === tmp5) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_128_0 = value;
              const obj8 = closure_1(6063);
              const obj7 = {
                content: closure_1(12207)(closure_129_1),
                tts: false,
                invalidEmojis: [],
                validNonShortcutEmojis: [],
              };
              const obj9 = { location: constants.GAME_ORGANIZATION_INVITE };
              dependencyMap = 2;
              c3 = 1;
              const obj10 = { value: obj8.sendMessage(closure_128_0, obj7, false, obj9), done: false };
              return obj10;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp9) {
          c3 = tmp;
          throw tmp9;
        }
      }
    })();
  },
};
