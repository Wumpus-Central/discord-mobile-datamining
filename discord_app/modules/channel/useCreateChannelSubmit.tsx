// discord_app/modules/channel/useCreateChannelSubmit.tsx
import CreateChannelActionCreatorsDefault from "../../actions/CreateChannelActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";

const require = fn;
const Constants = fn(1071);
({ ChannelTypes: metroImportDefault, Permissions: closure_8 } = Constants);
const CreateChannelMode = { PREMIUM_CHANNEL: 0, [0]: "PREMIUM_CHANNEL" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/channel/useCreateChannelSubmit.tsx");

export default function useCreateChannelSubmit(arg0) {
  [tmp2, importDefault] = noop.useState(false);
  const tmp3 = _slicedToArray(noop.useState({}), 2);
  closure_2 = tmp3[1];
  closure_0 = asyncGeneratorStep(async (arg0) => {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_4 = tmp4;
            closure_3 = tmp8;
            closure_131_0 = undefined;
            closure_131_1 = undefined;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            closure_131_7 = undefined;
            closure_131_8 = undefined;
            closure_131_9 = undefined;
            ({
              overwrites: closure_131_0,
              bitrate: closure_131_1,
              userLimit: closure_131_2,
              createMode: closure_131_3,
              guildId: closure_131_4,
              name: closure_131_5,
              channelType: closure_131_6,
              categoryId: closure_131_7,
              applicationId: closure_131_8,
              flags: closure_131_9,
            } = closure_0);
            closure_131_10 = undefined;
            closure_131_11 = undefined;
            let id;
            let guild_id;
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            if (closure_131_3 === constants3.PREMIUM_CHANNEL) {
              const obj7 = {
                id: closure_131_4,
                type: closure_0(2119).PermissionOverwriteType.ROLE,
                deny: constants2.VIEW_CHANNEL,
                allow: closure_2(1083).getFlag(0),
              };
              closure_131_0.push(obj7);
              const obj3 = closure_2(1083);
            }
            closure_1(true);
            c6 = 2;
            const obj8 = {
              guildId: closure_131_4,
              type: closure_131_6,
              name: closure_131_5,
              permissionOverwrites: closure_131_0,
              bitrate: closure_131_1,
              userLimit: closure_131_2,
              parentId: null,
              applicationId: null,
              flags: null,
            };
            let tmp70 = null;
            if (closure_131_6 !== constants.GUILD_CATEGORY) {
              tmp70 = closure_131_7;
            }
            obj8.parentId = tmp70;
            obj8.applicationId = closure_131_8;
            obj8.flags = closure_131_9;
            c7 = 4;
            c8 = 1;
            const obj9 = { value: CreateChannelActionCreatorsDefault.createChannel(obj8), done: false };
            return obj9;
          }
        } else if (2 === tmp8) {
          c6 = 0;
          closure_1(false);
          throw closure_5;
        } else {
          if (3 === tmp8) {
            c6 = 1;
            closure_131_14 = closure_5;
            const AccessibilityAnnouncer = closure_0(5051).AccessibilityAnnouncer;
            const intl = closure_0(1112).intl;
            AccessibilityAnnouncer.announce(intl.string(closure_0(1112).t["0SbUzm"]));
            const body = closure_131_14.body;
            let errors;
            if (body != null) {
              errors = body.errors;
            }
            closure_1 = errors;
            if (errors == null) {
              closure_1 = {};
            }
            closure_2(closure_1);
            c6 = 0;
            closure_1(false);
            c8 = 3;
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_131_10 = value;
            if (null != closure_131_10) {
              const body2 = closure_131_10.body;
              closure_2 = body2;
              if (body2 == null) {
                closure_2 = {};
              }
              closure_131_11 = closure_2;
              id = closure_131_11.id;
              guild_id = closure_131_11.guild_id;
              if (null != id) {
                const AccessibilityAnnouncer2 = closure_0(5051).AccessibilityAnnouncer;
                const intl2 = closure_0(1112).intl;
                const obj10 = { name: closure_131_5 };
                AccessibilityAnnouncer2.announce(intl2.formatToPlainString(closure_0(1112).t.Wke70b, obj10));
                if (closure_0 != null) {
                  tmp97(id, guild_id);
                }
              }
            }
            c6 = 1;
          }
          c6 = 0;
          closure_1(false);
          c8 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp75) {
        closure_5 = tmp75;
        if (tmp5 === c6) {
          c8 = tmp3;
          throw tmp75;
        } else if (tmp2 === tmp77) {
          c7 = tmp;
        } else {
          c7 = tmp3;
        }
      }
    }
  });
  items = [arg0];
  const items1 = [
    tmp2,
    tmp3[0],
    noop.useCallback(function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items),
  ];
  return items1;
}
export { CreateChannelMode };
