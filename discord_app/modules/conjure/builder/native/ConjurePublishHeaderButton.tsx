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
const createStyles = fn(5299);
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
  const publishReviewStatus = project(19421).usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj = project(19421);
  const conjurePublishChanges = project(19436).useConjurePublishChanges(project.id);
  const obj2 = project(19436);
  items = [ActionSheetStore];
  const stateFromStores = project(504).useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[8]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj3 = project(504);
  let preparingPublish = project(10955).usePreparingPublish(project.id);
  const tmp8 = useMeasuredLayoutDefault();
  const tmp9 = closure_6(tmp8.width);
  const obj4 = project(10955);
  project(5847);
  if (null == publish) {
    return null;
  } else {
    const status = publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    let tmp13 = "starting" === publishReviewStatus;
    if (!tmp13) {
      tmp13 = "publishing" === state;
    }
    let listed = conjurePublishChanges.listed;
    if (listed) {
      listed = tmp3(19421).hasReviewableChanges(conjurePublishChanges);
      const tmp3Result = tmp3(19421);
    }
    let tmp14 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp14) {
        if (!tmp13) {
          if (null == publishReviewStatus) {
            if (!stateFromStores) {
              if (!tmp15) {
                return null;
              }
            }
          }
        }
      }
    }
    let tmp16 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp16) {
      tmp16 = !tmp3(10955).approvalPending(project.id);
      const tmp3Result4 = tmp3(10955);
    }
    if (tmp16) {
      tmp16 = !tmp15;
    }
    let tmp17 = tmp13;
    if (!tmp13) {
      if (tmp16) {
        tmp14 = listed;
      }
      tmp17 = tmp14;
    }
    if ("up_to_date" === state) {
      if (!tmp17) {
        const intl = tmp3(1114).intl;
        const stringResult = intl.string(tmp(4434).JLHlRK);
      }
    }
    let tmp19 = "guild" === project.install_scope;
    if (tmp19) {
      tmp19 = "first_publish" === tmp3(12684).conjurePublishReviewReason(project, publish.status, null);
      const tmp3Result5 = tmp3(12684);
    }
    let tmp20 = tmp19;
    if (tmp19) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp20 = preparingPublish;
    }
    if (tmp20) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4434).ygxMYI);
    }
    if (tmp20) {
      let str7 = "primary";
    } else {
      str7 = "secondary";
    }
    const obj6 = {
      size: "sm",
      variant: str7,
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
    let tmp21Result;
    if (tmp20) {
      let str8 = 19.2;
      if (tmp3Result6.isIOS()) {
        str8 = "small";
      }
      const obj7 = { size: str8, color: obj5.useButtonTextColorStyles("primary").color, style: null };
      const items1 = [tmp11, tmp9.spinner];
      obj7.style = items1;
      tmp21Result = jsx(tmp3(6769).ActivityIndicator, {
        size: str8,
        color: obj5.useButtonTextColorStyles("primary").color,
        style: null,
      });
      tmp3Result6 = tmp3(1382);
    }
    obj6.icon = tmp21Result;
    let onLayout;
    if (tmp19) {
      if (!tmp20) {
        onLayout = tmp8.onLayout;
      }
    }
    obj6.onLayout = onLayout;
    let fn;
    if (!tmp20) {
      fn = () => closure_1("header");
    }
    obj6.onPress = fn;
    let tmp24 = !tmp20;
    if (!tmp20) {
      tmp24 = tmp13;
    }
    if (tmp24) {
      tmp24 = !publish.showsProgress;
    }
    obj6.loading = tmp24;
    let tmp25 = !tmp20;
    if (!tmp20) {
      let disabled = publish.disabled;
      if (!disabled) {
        disabled = "opening" === publishReviewStatus;
      }
      tmp25 = disabled;
    }
    obj6.disabled = tmp25;
    obj6.accessible = !tmp20;
    let str10 = "auto";
    if (tmp20) {
      str10 = "no-hide-descendants";
    }
    obj6.importantForAccessibility = str10;
    if (hint == null) {
      hint = stringResult;
    }
    obj6.accessibilityHint = hint;
    const tmp21Result3 = jsx(tmp3(5841).Button, {
      size: "sm",
      variant: str7,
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
    let tmp21Result4 = tmp21Result3;
    if (tmp20) {
      const obj8 = {
        style: tmp9.adding,
        accessible: true,
        accessibilityRole: "button",
        accessibilityLabel: text,
        accessibilityState: { busy: true, disabled: true },
        pointerEvents: "none",
        children: tmp21Result3,
      };
      tmp21Result4 = (
        <View
          style={tmp9.adding}
          accessible
          accessibilityRole="button"
          accessibilityLabel={text}
          accessibilityState={{ busy: true, disabled: true }}
          pointerEvents="none"
        >
          {tmp21Result3}
        </View>
      );
    }
    return tmp21Result4;
  }
  obj5 = project(5847);
}
