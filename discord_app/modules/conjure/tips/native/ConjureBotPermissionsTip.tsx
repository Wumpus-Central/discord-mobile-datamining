// discord_app/modules/conjure/tips/native/ConjureBotPermissionsTip.tsx
import conjureBotPermissionsTip from "../conjureBotPermissionsTip.tsx";
import askConjureToRemoveBotPermissionsDefault from "../../publish/askConjureToRemoveBotPermissions.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function BotPermissionsHint(allowableBotPermissions) {
  ({ projectId: closure_0, pendingBotPermissions } = allowableBotPermissions);
  allowableBotPermissions = allowableBotPermissions.allowableBotPermissions;
  const copy = allowableBotPermissions.copy;
  noop = undefined;
  asyncGeneratorStep = noop.useRef(false);
  noop = noop.useRef(false);
  if (null != pendingBotPermissions) {
    if (null != copy) {
      let tmp = pendingBotPermissions;
      if ("allow" === copy) {
        if (allowableBotPermissions == null) {
          allowableBotPermissions = pendingBotPermissions;
        }
        tmp = allowableBotPermissions;
      }
      const result = require("conjureBotPermissions").conjureBotPermissionNames(tmp);
      const joined = result.join(", ");
      _require = asyncGeneratorStep(async () => {
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp7 === 3) {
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
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                if (null != closure_2) {
                  if (!ref.current) {
                    ref.current = true;
                    ref = 2;
                    c1 = 3;
                    c4 = 1;
                    const obj5 = { value: pendingBotPermissions(allowableBotPermissions[4])(tmp4, tmp25), done: false };
                    return obj5;
                  }
                }
                c4 = 3;
              }
            } else if (1 !== tmp8) {
              if (2 === tmp8) {
                ref = 1;
                const obj6 = { text: null, variant: "critical" };
                const intl = tmp4(allowableBotPermissions[6]).intl;
                obj6.text = intl.string(pendingBotPermissions(allowableBotPermissions[7])["Cf+Xxg"]);
                pendingBotPermissions(allowableBotPermissions[5]).open("CONJURE_BOT_PERMISSIONS_ALLOW_FAILED", obj6);
                const obj2 = pendingBotPermissions(allowableBotPermissions[5]);
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref = 0;
                ref.current = false;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                ref = 1;
              }
              ref = 0;
              ref.current = false;
            }
            ref = 0;
            ref.current = false;
            throw closure_2;
          } catch (tmp31) {
            closure_2 = tmp31;
            if (tmp5 === ref) {
              c4 = tmp3;
              throw tmp31;
            } else if (tmp2 === tmp33) {
              c1 = tmp2;
            } else {
              c1 = tmp;
            }
          }
        }
      });
      function onRemove() {
        if (!ref.current) {
          ref.current = true;
          if (!askConjureToRemoveBotPermissionsDefault(closure_0, pendingBotPermissions)) {
            ref.current = false;
          }
        }
      }
      let obj2 = { icon: null, children: null };
      let obj = require("conjureBotPermissions");
      obj2.icon = require("ShieldIcon").ShieldIcon;
      if ("turned_off" === copy) {
        const intl4 = tmp2(tmp3[6]).intl;
        let obj3 = { permissions: joined, count: length, onRemove };
        let formatResult = intl4.format(pendingBotPermissions(tmp3[7])["R/h9HT"], obj3);
      } else if ("remove" === copy) {
        const intl3 = tmp2(tmp3[6]).intl;
        let obj4 = { permissions: joined, count: length, onRemove };
        formatResult = intl3.format(pendingBotPermissions(tmp3[7]).SKdPYf, obj4);
      } else {
        function onAllow() {
          const self = this;
          const apply = closure_0.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        }
        if ("allow_or_remove" === copy) {
          const intl2 = tmp2(tmp3[6]).intl;
          let obj5 = { permissions: joined, onAllow, onRemove };
          formatResult = intl2.format(pendingBotPermissions(tmp3[7]).cfst54, obj5);
        } else {
          let intl = tmp2(tmp3[6]).intl;
          let obj6 = { permissions: joined, onAllow };
          formatResult = intl.format(pendingBotPermissions(tmp3[7]).wROpSg, obj6);
        }
      }
      obj2.children = formatResult;
      return jsx(pendingBotPermissions(allowableBotPermissions[9]), { icon: null, children: null });
    }
  }
  return null;
}
const jsx = fn(21).jsx;
let obj = {};
const merged = Object.assign(fn(19248).CONJURE_BOT_PERMISSIONS_TIP_BASE);
obj.render = function render(arg0, context) {
  context = context.context;
  const obj = {
    projectId: context.projectId,
    pendingBotPermissions: context.pendingBotPermissions,
    allowableBotPermissions: conjureBotPermissionsTip.allowableTipBotPermissions(context),
    copy: null,
  };
  obj.copy = conjureBotPermissionsTip.botPermissionsHintCopy(context);
  return (
    <BotPermissionsHint
      projectId={context.projectId}
      pendingBotPermissions={context.pendingBotPermissions}
      allowableBotPermissions={conjureBotPermissionsTip.allowableTipBotPermissions(context)}
      copy={null}
    />
  );
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/native/ConjureBotPermissionsTip.tsx");

export const CONJURE_BOT_PERMISSIONS_TIP = obj;
