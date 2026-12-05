// discord_app/modules/conjure/tips/native/ConjureBotPermissionsTip.tsx
import util from "../../../../intl/index.native.tsx";
import conjureBotPermissions from "../../publish/conjureBotPermissions.tsx";
import ShieldIcon from "../../../../design/components/Icon/native/redesign/generated/ShieldIcon.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function BotPermissionsHint(arg0) {
  ({ projectId: require, pendingBotPermissions } = arg0);
  dependencyMap = undefined;
  asyncGeneratorStep = noop.useRef(false);
  let tmp = null;
  if (null != pendingBotPermissions) {
    let obj = { icon: ShieldIcon.ShieldIcon, children: null };
    let intl = util.intl;
    let obj2 = { permissions: null, onAllow: null };
    const tmp5 = pendingBotPermissions(19073);
    const result = conjureBotPermissions.conjureBotPermissionNames(pendingBotPermissions);
    obj2.permissions = result.join(", ");
    dependencyMap = asyncGeneratorStep(async () => {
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
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === v3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else if (ref.current) {
              c4 = 3;
            } else {
              ref.current = true;
              c3 = 2;
              v3 = 3;
              c4 = 1;
              const obj5 = { value: v3(tmp31[8])(require, pendingBotPermissions), done: false };
              return obj5;
            }
          } else if (1 !== tmp8) {
            if (2 === tmp8) {
              c3 = 1;
              const obj6 = { text: null, variant: "critical" };
              const intl = tmp4(tmp31[5]).intl;
              obj6.text = intl.string(v3(tmp31[6])["Cf+Xxg"]);
              v3(tmp31[9]).open("CONJURE_BOT_PERMISSIONS_ALLOW_FAILED", obj6);
              const obj2 = v3(tmp31[9]);
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_128_3.current = false;
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 1;
            }
            c3 = 0;
            closure_128_3.current = false;
          }
          c3 = 0;
          closure_128_3.current = false;
          throw tmp31;
        } catch (tmp31) {
          if (tmp5 === c3) {
            c4 = tmp3;
            throw tmp31;
          } else if (tmp2 === tmp33) {
            v3 = tmp2;
          } else {
            v3 = tmp;
          }
        }
      }
    });
    obj2.onAllow = function onAllow() {
      const self = this;
      const apply = closure_2.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    obj.children = intl.format(pendingBotPermissions(4338).wROpSg, obj2);
    tmp = <tmp5 icon={ShieldIcon.ShieldIcon}>{null}</tmp5>;
  }
  return tmp;
}
const jsx = fn(21).jsx;
let obj = {};
const merged = Object.assign(fn(19063).CONJURE_BOT_PERMISSIONS_TIP_BASE);
obj.render = function render(arg0, context) {
  context = context.context;
  const publish = context.publish;
  const obj = { projectId: context.projectId, pendingBotPermissions: null };
  let prop;
  if (publish != null) {
    prop = publish.pendingBotPermissions;
  }
  if (prop == null) {
    prop = null;
  }
  obj.pendingBotPermissions = prop;
  return <BotPermissionsHint projectId={context.projectId} pendingBotPermissions={null} />;
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/native/ConjureBotPermissionsTip.tsx");

export const CONJURE_BOT_PERMISSIONS_TIP = obj;
