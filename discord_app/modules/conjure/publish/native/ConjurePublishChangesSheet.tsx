// discord_app/modules/conjure/publish/native/ConjurePublishChangesSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import showConjurePublishSheet from "showConjurePublishSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function ChangeRow(change) {
  change = change.change;
  const tmp = closure_10();
  obj = { style: tmp.row, accessible: true, accessibilityLabel: null, children: null };
  items = [,];
  ({ label: arr[0], detail: arr[1] } = change);
  const found = items.filter(Boolean);
  obj.accessibilityLabel = found.join(", ");
  colors = nativeDefault.colors;
  if ("cant_add" === change.group) {
    let ICON_DEFAULT = colors.ICON_SUBTLE;
  } else {
    ICON_DEFAULT = colors.ICON_DEFAULT;
  }
  const items1 = [timestampProducer(obj[change.icon], { size: "refresh_sm", color: ICON_DEFAULT }), ,];
  let str = "text-default";
  if ("cant_add" === change.group) {
    str = "text-subtle";
  }
  items1[1] = timestampProducer(Text_Text.Text, {
    variant: "body-md/medium",
    color: str,
    style: tmp.label,
    children: change.label,
  });
  let tmp5Result = null;
  if (null != change.detail) {
    const obj3 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.label, children: change.detail };
    tmp5Result = timestampProducer(Text_Text.Text, obj3);
  }
  items1[2] = tmp5Result;
  obj.children = items1;
  return metroImportDefault(View, obj);
}
function closeSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_CHANGES_SHEET_KEY);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let obj = {};
const merged = Object.assign(fn(12684).INCLUDE_ICONS);
obj.name = fn(8947).TagIcon;
obj.description = fn(6040).CircleInformationIcon;
obj.icon = fn(6879).ImageIcon;
obj.cover = fn(17952).ImageTextIcon;
obj.permission = fn(11173).ShieldIcon;
let items = [
  {
    group: "added",
    label() {
      const intl = util.intl;
      return intl.string(_modDef4434.X26fLM);
    },
    color: "text-feedback-positive",
  },
  {
    group: "modified",
    label() {
      const intl = util.intl;
      return intl.string(_modDef4434.A7KWfD);
    },
    color: "text-subtle",
  },
  {
    group: "removed",
    label() {
      const intl = util.intl;
      return intl.string(_modDef4434.XhxiEn);
    },
    color: "text-feedback-critical",
  },
  {
    group: "cant_add",
    label() {
      const intl = util.intl;
      return intl.string(_modDef4434.TK2mQq);
    },
    color: "text-feedback-warning",
  },
];
let createStyles = fn(5299);
let obj4 = { section: { gap: nativeDefault.space.PX_8 }, rows: null, row: null, label: null, summary: null };
let obj2 = {
  group: "added",
  label() {
    const intl = util.intl;
    return intl.string(_modDef4434.X26fLM);
  },
  color: "text-feedback-positive",
};
let obj5 = { gap: nativeDefault.space.PX_8 };
obj4.rows = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let obj6 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj4.row = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_48,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_12,
};
obj4.label = { flexShrink: 1 };
let obj7 = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_48,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_12,
};
obj4.summary = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
let closure_10 = createStyles.createStyles(obj4);
createStyles = fn(5299);
let closure_11 = createStyles.createStyles((arg0) => {
  obj = {
    content: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_32 },
    fade: null,
    footer: null,
  };
  const obj2 = { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_32 };
  obj.fade = { height: nativeDefault.space.PX_16 };
  const obj3 = { height: nativeDefault.space.PX_16 };
  obj.footer = {
    backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_16,
  };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishChangesSheet.tsx");

export default function ConjurePublishChangesSheet(projectId) {
  items = async function _handlePublish() {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            if (!disabled) {
              const usePublishReviewStatus6 = tmp6(tmp72[17]).usePublishReviewStatus;
              if (null == usePublishReviewStatus6.getState()[projectId]) {
                const usePublishReviewStatus7 = tmp6(tmp72[17]).usePublishReviewStatus;
                const obj4 = {};
                obj4[projectId] = "starting";
                usePublishReviewStatus7.setState(obj4);
                closeSheet();
                ({
                  pendingBotPermissions,
                  viewPlacement: closure_128_0,
                  removedAppChannelIds: closure_128_1,
                } = conjurePublishChanges);
                c3 = 2;
                if (null != pendingBotPermissions) {
                  c3 = 3;
                  c4 = 4;
                  c5 = 1;
                  const obj5 = {
                    value: (function allowBotPermissions(id, pendingBotPermissions) {
                      items = [closure_1_0(dependencyMap[15]).approveConjureBotPermissions(id, pendingBotPermissions)];
                      obj = closure_1_0(dependencyMap[15]);
                      items[1] = new Promise((arg0, arg1) => {
                        const timeout = setTimeout(() => {
                          const error = new Error("Timed out allowing bot permissions");
                          return closure_0(error);
                        }, 20000);
                      });
                      const promise = new Promise((arg0, arg1) => {
                        const timeout = setTimeout(() => {
                          const error = new Error("Timed out allowing bot permissions");
                          return closure_0(error);
                        }, 20000);
                      });
                      return Promise.race(items).finally(() => clearTimeout(closure_0));
                    })(projectId, pendingBotPermissions),
                    done: false,
                  };
                  return obj5;
                } else {
                  const obj9 = tmp6(tmp72[20]);
                  let tmp62;
                  if (null != closure_128_0) {
                    const obj6 = { viewMounts: closure_128_0, removedAppChannelIds: closure_128_1 };
                    tmp62 = obj6;
                  }
                  c4 = 5;
                  c5 = 1;
                  const obj7 = {
                    value: obj9.runConjurePublishAction(closure_129_1, closure_129_3, closure_129_2, tmp62),
                    done: false,
                  };
                  return obj7;
                }
              }
            }
            c5 = 3;
          }
        } else if (1 !== tmp9) {
          if (2 === tmp9) {
            c3 = 1;
            const platform2 = closure_129_2.platform;
            const intl2 = tmp6(tmp72[10]).intl;
            platform2.showError(intl2.string(tmp4(tmp72[11]).gMWZeG));
          } else if (3 === tmp9) {
            c3 = 2;
            const platform = closure_129_2.platform;
            const intl = tmp6(tmp72[10]).intl;
            platform.showError(intl.string(tmp4(tmp72[11])["Cf+Xxg"]));
            c3 = 0;
            const usePublishReviewStatus3 = tmp6(tmp72[17]).usePublishReviewStatus;
            const obj8 = {};
            obj8[closure_129_1] = undefined;
            usePublishReviewStatus3.setState(obj8);
            c5 = 3;
            const obj10 = { value: undefined, done: true };
            return obj10;
          } else if (4 === tmp9) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const usePublishReviewStatus2 = tmp6(tmp72[17]).usePublishReviewStatus;
              const obj11 = {};
              obj11[closure_129_1] = undefined;
              usePublishReviewStatus2.setState(obj11);
              c5 = 3;
              const obj12 = { value, done: true };
              return obj12;
            } else {
              c3 = 2;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            const usePublishReviewStatus = tmp6(tmp72[17]).usePublishReviewStatus;
            obj = {};
            obj[closure_129_1] = undefined;
            usePublishReviewStatus.setState(obj);
            c5 = 3;
            const obj13 = { value, done: true };
            return obj13;
          } else {
            c3 = 1;
          }
          c3 = 0;
          const usePublishReviewStatus4 = tmp6(tmp72[17]).usePublishReviewStatus;
          const obj14 = {};
          obj14[closure_129_1] = undefined;
          usePublishReviewStatus4.setState(obj14);
        }
        c3 = 0;
        const usePublishReviewStatus5 = tmp6(tmp72[17]).usePublishReviewStatus;
        const obj15 = {};
        obj15[closure_129_1] = undefined;
        usePublishReviewStatus5.setState(obj15);
        throw tmp72;
      } catch (tmp72) {
        if (tmp5 === c3) {
          c5 = tmp3;
          throw tmp72;
        } else if (tmp2 === tmp74) {
          c4 = tmp2;
        } else if (tmp === tmp74) {
          c4 = tmp;
        } else {
          c4 = tmp3;
        }
      }
    }
  };
  const tmp3 = projectId(publishOptions[18])();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = closure_11(num);
  const token = require("useToken").useToken(tmp(tmp2[13]).colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND);
  const tmp8 = closure_10();
  _require = tmp8;
  let intl = require("util").intl;
  const stringResult = intl.string(projectId(publishOptions[11]).oJcffl);
  projectId = projectId.projectId;
  publishOptions = projectId.publishOptions;
  const entryPoint = projectId.entryPoint;
  const tmp10 = projectId(publishOptions[20])(projectId, publishOptions);
  obj = require("useToken");
  const conjurePublishChanges = require("conjurePublishChanges").useConjurePublishChanges(projectId);
  closure_5 = tmp12;
  items = [null != tmp10 && conjurePublishChanges.listed];
  const effect = conjurePublishChanges.useEffect(() => {
    if (!closure_5) {
      ActionSheetActionCreatorsDefault.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_CHANGES_SHEET_KEY);
    }
  }, items);
  if (null != tmp10 && conjurePublishChanges.listed) {
    ({ changes: closure_6, summaryItems, appChannelsLimitCaption: closure_7 } = conjurePublishChanges);
    const hasReviewableChangesResult = tmp6(tmp2[17]).hasReviewableChanges(conjurePublishChanges);
    let tmp16 = hasReviewableChangesResult;
    if (!hasReviewableChangesResult) {
      let tmp17 = "up_to_date" !== tmp10.state;
      if (tmp17) {
        tmp17 = "auto_synced" !== tmp10.state;
      }
      tmp16 = tmp17;
    }
    const disabled = tmp10.disabled;
    let obj3 = { pointerEvents: "none", colors: null, style: null };
    const tmp6Result = tmp6(tmp2[17]);
    const tmpResult = tmp(tmp2[22]);
    let obj5 = tmp(tmp2[23])(token);
    const items1 = [tmp(tmp2[23])(token).alpha(0).hex(), token];
    obj3.colors = items1;
    obj3.style = tmp4Result.fade;
    const items2 = [closure_6(tmpResult, obj3)];
    let obj4 = { bottom: true, style: tmp4Result.footer, children: null };
    let obj6 = { ref, onLayout, children: null };
    let str3 = "secondary";
    if (tmp16) {
      str3 = "primary";
    }
    let obj7 = { pointerEvents: "box-none", children: null };
    let obj8 = { variant: str3, text: null, disabled: null, onPress: null };
    let intl2 = tmp6(tmp2[10]).intl;
    obj8.text = intl2.string(tmp(tmp2[11]).OHxDZh);
    obj8.disabled = disabled;
    obj8.onPress = function handlePublish() {
      const self = this;
      const apply = closure_9.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    obj6.children = closure_6(tmp6(tmp2[25]).Button, obj8);
    obj4.children = closure_6(closure_5, obj6);
    items2[1] = closure_6(tmp6(tmp2[24]).SafeAreaPaddingView, obj4);
    obj7.children = items2;
    const alphaResult = tmp(tmp2[23])(token).alpha(0);
    let obj9 = { startExpanded: true, header: null, dismissAccessibilityLabel: null, footer: null, children: null };
    let obj10 = { title: stringResult };
    obj9.header = closure_6(tmp6(tmp2[27]).BottomSheetTitleHeader, obj10);
    obj9.dismissAccessibilityLabel = stringResult;
    obj9.footer = closure_7(closure_5, obj7);
    let obj11 = { style: tmp4Result.content, children: null };
    let tmp20Result = null;
    if (!hasReviewableChangesResult) {
      tmp20Result = null;
      if (!tmp14) {
        let obj12 = { variant: "body-md/normal", color: "text-subtle", children: null };
        const intl3 = tmp6(tmp2[10]).intl;
        obj12.children = intl3.string(tmp(tmp2[11]).zujdWF);
        tmp20Result = closure_6(tmp6(tmp2[14]).Text, obj12);
      }
    }
    const items3 = [tmp20Result, ,];
    if (!(summaryItems.length > 0 || conjurePublishChanges.summaryLoading)) {
      items3[1] = null;
      items3[2] = items.map((group) => {
        group = group.group;
        ({ label, color } = group);
        const found = closure_1_6.filter((group) => group.group === group);
        let tmp = null;
        if (0 !== found.length) {
          const obj2 = { style: closure_0.section, children: null };
          const obj3 = { variant: "body-sm/medium", color, children: label() };
          items = [timestampProducer(Text_Text.Heading, obj3), ,];
          const obj4 = {
            style: closure_0.rows,
            children: found.map((change) => closure_1_6(closure_1_12, { change }, change.key)),
          };
          items[1] = timestampProducer(View, obj4);
          let tmp7Result = null;
          if ("cant_add" === group) {
            tmp7Result = null;
            if (null != closure_1_7) {
              obj = { variant: "body-xs/normal", color: "text-feedback-warning", children: tmp2 };
              tmp7Result = timestampProducer(Text_Text.Text, obj);
            }
          }
          items[2] = tmp7Result;
          obj2.children = items;
          tmp = metroImportDefault(View, obj2, group);
        }
        return tmp;
      });
      obj11.children = items3;
      obj9.children = closure_7(tmp19, obj11);
      return closure_6(tmp6(tmp2[26]).ActionSheet, obj9);
    } else {
      let obj13 = { style: tmp8.section, children: null };
      let obj14 = { variant: "body-sm/medium", color: "text-subtle", children: null };
      const intl4 = tmp6(tmp2[10]).intl;
      obj14.children = intl4.string(tmp(tmp2[11]).wwaNfN);
      const items4 = [closure_6(tmp6(tmp2[14]).Heading, obj14)];
      let obj15 = { style: null, children: null };
      const items5 = [,];
      ({ rows: arr6[0], summary: arr6[1] } = tmp8);
      obj15.style = items5;
      if (summaryItems.length > 0) {
        let mapped = summaryItems.map((children, index) =>
          closure_1_6(
            closure_0(publishOptions[14]).Text,
            { variant: "body-md/normal", color: "text-default", children },
            index,
          ),
        );
      } else {
        const obj16 = {
          variant: "body-sm/normal",
          color: "text-subtle",
          accessibilityLiveRegion: "polite",
          children: null,
        };
        const intl5 = tmp6(tmp2[10]).intl;
        obj16.children = intl5.string(tmp(tmp2[11]).aXnW9Z);
        mapped = closure_6(tmp6(tmp2[14]).Text, obj16);
      }
      obj15.children = mapped;
      obj15 = closure_6(tmp19, obj15);
      items4[1] = obj15;
      obj13.children = items4;
      closure_7(tmp19, obj13);
    }
    const tmp18Result = closure_7(closure_5, obj7);
  } else {
    return null;
  }
  let obj2 = require("conjurePublishChanges");
}
