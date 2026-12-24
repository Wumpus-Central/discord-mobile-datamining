// discord_app/modules/conjure/builder/native/ConjurePublishHeaderButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import useMeasuredLayoutDefault from "../../../screen/native/useMeasuredLayout.tsx";
import useConjureStartPublishDefault from "../../publish/useConjureStartPublish.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let closure_6 = createStyles.createStyles((minWidth) => {
  const obj = { adding: { minWidth }, spinner: null };
  let tmp2;
  if (obj3.isIOS()) {
    items = [{ scale: 0.8 }];
    tmp2 = items;
  }
  const obj2 = { minWidth };
  obj3 = PlatformUtils;
  obj.spinner = { transform: tmp2, marginEnd: nativeDefault.space.PX_4 / 2 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(project) {
  project = project.project;
  const button = project.button;
  ({ publish, state, text, hint } = button);
  ({ publishOptions, variant } = button);
  importDefault = useConjureStartPublishDefault(project.id, publish, publishOptions);
  const publishReviewStatus = project(19561).usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj = project(19561);
  const conjurePublishStarting = project(19553).useConjurePublishStarting(project.id);
  const obj2 = project(19553);
  const conjurePublishChanges = project(19556).useConjurePublishChanges(project.id);
  const obj3 = project(19556);
  items = [ActionSheetStore];
  const stateFromStores = project(504).useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[8]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj4 = project(504);
  let preparingPublish = project(11074).usePreparingPublish(project.id);
  const tmp9 = useMeasuredLayoutDefault();
  const tmp10 = closure_6(tmp9.width);
  const obj5 = project(11074);
  project(5945);
  if (null == publish) {
    return null;
  } else {
    const status = publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    let tmp14 = conjurePublishStarting;
    if (!conjurePublishStarting) {
      tmp14 = "publishing" === state;
    }
    let listed = conjurePublishChanges.listed;
    if (listed) {
      listed = tmp3(19561).hasReviewableChanges(conjurePublishChanges);
      const tmp3Result = tmp3(19561);
    }
    let tmp15 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp15) {
        if (!tmp14) {
          if (null == publishReviewStatus) {
            if (!stateFromStores) {
              if (!tmp16) {
                return null;
              }
            }
          }
        }
      }
    }
    let tmp17 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp17) {
      tmp17 = !tmp3(11074).approvalPending(project.id);
      const tmp3Result4 = tmp3(11074);
    }
    if (tmp17) {
      tmp17 = !tmp16;
    }
    let tmp18 = tmp14;
    if (!tmp14) {
      if (tmp17) {
        tmp15 = listed;
      }
      tmp18 = tmp15;
    }
    if ("up_to_date" === state) {
      if (!tmp18) {
        const intl = tmp3(1114).intl;
        const stringResult = intl.string(tmp(4499).JLHlRK);
      }
    }
    let tmp20 = "guild" === project.install_scope;
    if (tmp20) {
      tmp20 = "first_publish" === tmp3(12856).conjurePublishReviewReason(project, publish.status, null);
      const tmp3Result5 = tmp3(12856);
    }
    let tmp21 = tmp20;
    if (tmp20) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp21 = preparingPublish;
    }
    if (tmp21) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4499).ygxMYI);
    }
    if (tmp21) {
      let str6 = "primary";
    } else {
      str6 = "secondary";
    }
    const obj7 = {
      size: "sm",
      variant: str6,
      text,
      icon: null,
      onLayout: null,
      shrink: true,
      onPress: null,
      loading: null,
      disabled: null,
      accessible: null,
      importantForAccessibility: null,
      accessibilityHint: null,
    };
    let tmp22Result;
    if (tmp21) {
      let str7 = 19.2;
      if (tmp3Result6.isIOS()) {
        str7 = "small";
      }
      const obj8 = { size: str7, color: obj6.useButtonTextColorStyles("primary").color, style: null };
      const items1 = [tmp12, tmp10.spinner];
      obj8.style = items1;
      tmp22Result = jsx(tmp3(6867).ActivityIndicator, {
        size: str7,
        color: obj6.useButtonTextColorStyles("primary").color,
        style: null,
      });
      tmp3Result6 = tmp3(1383);
    }
    obj7.icon = tmp22Result;
    let onLayout;
    if (tmp20) {
      if (!tmp21) {
        onLayout = tmp9.onLayout;
      }
    }
    obj7.onLayout = onLayout;
    let fn;
    if (!tmp21) {
      fn = () => closure_1("header");
    }
    obj7.onPress = fn;
    let tmp25 = !tmp21;
    if (!tmp21) {
      tmp25 = tmp14;
    }
    if (tmp25) {
      tmp25 = !publish.showsProgress;
    }
    obj7.loading = tmp25;
    let tmp26 = !tmp21;
    if (!tmp21) {
      let disabled = publish.disabled;
      if (!disabled) {
        disabled = "opening" === publishReviewStatus;
      }
      tmp26 = disabled;
    }
    obj7.disabled = tmp26;
    obj7.accessible = !tmp21;
    let str9 = "auto";
    if (tmp21) {
      str9 = "no-hide-descendants";
    }
    obj7.importantForAccessibility = str9;
    if (hint == null) {
      hint = stringResult;
    }
    obj7.accessibilityHint = hint;
    const tmp22Result3 = jsx(tmp3(5939).Button, {
      size: "sm",
      variant: str6,
      text,
      icon: null,
      onLayout: null,
      shrink: true,
      onPress: null,
      loading: null,
      disabled: null,
      accessible: null,
      importantForAccessibility: null,
      accessibilityHint: null,
    });
    let tmp22Result4 = tmp22Result3;
    if (tmp21) {
      const obj9 = {
        style: tmp10.adding,
        accessible: true,
        accessibilityRole: "button",
        accessibilityLabel: text,
        accessibilityState: { busy: true, disabled: true },
        pointerEvents: "none",
        children: tmp22Result3,
      };
      tmp22Result4 = (
        <View
          style={tmp10.adding}
          accessible
          accessibilityRole="button"
          accessibilityLabel={text}
          accessibilityState={{ busy: true, disabled: true }}
          pointerEvents="none"
        >
          {tmp22Result3}
        </View>
      );
    }
    return tmp22Result4;
  }
  obj6 = project(5945);
}
