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
const createStyles = fn(5327);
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
  const publishReviewStatus = project(19462).usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj = project(19462);
  const conjurePublishChanges = project(19477).useConjurePublishChanges(project.id);
  const obj2 = project(19477);
  items = [ActionSheetStore];
  const stateFromStores = project(504).useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[8]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj3 = project(504);
  let preparingPublish = project(10979).usePreparingPublish(project.id);
  const tmp8 = useMeasuredLayoutDefault();
  const tmp9 = closure_6(tmp8.width);
  const obj4 = project(10979);
  project(5875);
  if (null == publish) {
    return null;
  } else {
    let tmp12 = "starting" === publishReviewStatus;
    if (!tmp12) {
      tmp12 = "publishing" === state;
    }
    let listed = conjurePublishChanges.listed;
    if (listed) {
      listed = tmp3(19462).hasReviewableChanges(conjurePublishChanges);
      const tmp3Result = tmp3(19462);
    }
    let tmp13 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp13) {
        if (!tmp12) {
          if (null == publishReviewStatus) {
            if (!stateFromStores) {
              return null;
            }
          }
        }
      }
    }
    let tmp14 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp14) {
      tmp14 = !tmp3(10979).approvalPending(project.id);
      const tmp3Result4 = tmp3(10979);
    }
    let tmp15 = tmp12;
    if (!tmp12) {
      if (tmp14) {
        tmp13 = listed;
      }
      tmp15 = tmp13;
    }
    if ("up_to_date" === state) {
      if (!tmp15) {
        const intl = tmp3(1114).intl;
        const stringResult = intl.string(tmp(4462).JLHlRK);
      }
    }
    let tmp17 = "guild" === project.install_scope;
    if (tmp17) {
      tmp17 = "first_publish" === tmp3(12599).conjurePublishReviewReason(project, publish.status, null);
      const tmp3Result5 = tmp3(12599);
    }
    let tmp18 = tmp17;
    if (tmp17) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp18 = preparingPublish;
    }
    if (tmp18) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4462).ygxMYI);
    }
    if (tmp18) {
      let str6 = "primary";
    } else {
      str6 = "secondary";
    }
    const obj6 = {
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
    let tmp19Result;
    if (tmp18) {
      let str7 = 16;
      if (tmp3Result6.isIOS()) {
        str7 = "small";
      }
      const obj7 = { size: str7, color: obj5.useButtonTextColorStyles("primary").color, style: null };
      const items1 = [tmp11, tmp9.spinner];
      obj7.style = items1;
      tmp19Result = jsx(tmp3(6797).ActivityIndicator, {
        size: str7,
        color: obj5.useButtonTextColorStyles("primary").color,
        style: null,
      });
      tmp3Result6 = tmp3(1382);
    }
    obj6.icon = tmp19Result;
    let onLayout;
    if (tmp17) {
      if (!tmp18) {
        onLayout = tmp8.onLayout;
      }
    }
    obj6.onLayout = onLayout;
    let fn;
    if (!tmp18) {
      fn = () => closure_1("header");
    }
    obj6.onPress = fn;
    let tmp22 = !tmp18;
    if (!tmp18) {
      tmp22 = tmp12;
    }
    if (tmp22) {
      tmp22 = !publish.showsProgress;
    }
    obj6.loading = tmp22;
    let tmp23 = !tmp18;
    if (!tmp18) {
      let disabled = publish.disabled;
      if (!disabled) {
        disabled = "opening" === publishReviewStatus;
      }
      tmp23 = disabled;
    }
    obj6.disabled = tmp23;
    obj6.accessible = !tmp18;
    let str9 = "auto";
    if (tmp18) {
      str9 = "no-hide-descendants";
    }
    obj6.importantForAccessibility = str9;
    if (hint == null) {
      hint = stringResult;
    }
    obj6.accessibilityHint = hint;
    const tmp19Result3 = jsx(tmp3(5869).Button, {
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
    let tmp19Result4 = tmp19Result3;
    if (tmp18) {
      const obj8 = {
        style: tmp9.adding,
        accessible: true,
        accessibilityRole: "button",
        accessibilityLabel: text,
        accessibilityState: { busy: true, disabled: true },
        pointerEvents: "none",
        children: tmp19Result3,
      };
      tmp19Result4 = (
        <View
          style={tmp9.adding}
          accessible
          accessibilityRole="button"
          accessibilityLabel={text}
          accessibilityState={{ busy: true, disabled: true }}
          pointerEvents="none"
        >
          {tmp19Result3}
        </View>
      );
    }
    return tmp19Result4;
  }
  obj5 = project(5875);
}
