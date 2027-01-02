// discord_app/modules/conjure/builder/native/ConjurePublishHeaderButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import useMeasuredLayoutDefault from "../../../screen/native/useMeasuredLayout.tsx";
import ConjureEditorIconButton from "ConjureEditorIconButton.tsx";
import useConjureStartPublishDefault from "../../publish/useConjureStartPublish.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let closure_6 = createStyles.createStyles((minWidth) => {
  const obj = {
    adding: { minWidth },
    pill: {
      minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg,
      minWidth: nativeDefault.space.PX_64,
      borderRadius: nativeDefault.radii.lg,
      paddingHorizontal: nativeDefault.space.PX_16,
    },
    spinner: null,
  };
  const obj2 = { minWidth };
  const obj3 = {
    minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg,
    minWidth: nativeDefault.space.PX_64,
    borderRadius: nativeDefault.radii.lg,
    paddingHorizontal: nativeDefault.space.PX_16,
  };
  let tmp3;
  if (obj4.isIOS()) {
    items = [{ scale: 0.8 }];
    tmp3 = items;
  }
  obj4 = PlatformUtils;
  obj.spinner = { transform: tmp3, marginEnd: nativeDefault.space.PX_4 / 2 };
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
  const publishReviewStatus = project(19718).usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj = project(19718);
  const conjurePublishStarting = project(19713).useConjurePublishStarting(project.id);
  const obj2 = project(19713);
  const conjurePublishHeaderVariant = project(19732).useConjurePublishHeaderVariant(project.id, button);
  const obj3 = project(19732);
  items = [ActionSheetStore];
  const stateFromStores = project(504).useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[9]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj4 = project(504);
  let preparingPublish = project(11090).usePreparingPublish(project.id);
  const tmp9 = useMeasuredLayoutDefault();
  const tmp10 = closure_6(tmp9.width);
  const obj5 = project(11090);
  project(5946);
  if (null == publish) {
    return null;
  } else {
    const status = publish.status;
    if (status != null) {
      const safetyHold = status.safetyHold;
    }
    let tmp13 = conjurePublishStarting;
    if (!conjurePublishStarting) {
      tmp13 = "publishing" === state;
    }
    if ("guild" !== project.install_scope) {
      if ("primary" !== variant) {
        if ("primary" !== conjurePublishHeaderVariant) {
          if (!tmp13) {
            if (null == publishReviewStatus) {
              if (!stateFromStores) {
                if (true !== safetyHold) {
                  return null;
                }
              }
            }
          }
        }
      }
    }
    let tmp14 = tmp13;
    if (!tmp13) {
      tmp14 = "primary" === conjurePublishHeaderVariant;
    }
    if ("up_to_date" === state) {
      if (!tmp14) {
        const intl = tmp3(1114).intl;
        const stringResult = intl.string(tmp(4499).JLHlRK);
      }
    }
    let tmp16 = "guild" === project.install_scope;
    if (tmp16) {
      tmp16 = "first_publish" === tmp3(13082).conjurePublishReviewReason(project, publish.status, null);
      const tmp3Result = tmp3(13082);
    }
    let tmp17 = tmp16;
    if (tmp16) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp17 = preparingPublish;
    }
    if (tmp17) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4499).ygxMYI);
    }
    if (tmp17) {
      let str6 = "primary";
    } else {
      str6 = "secondary";
    }
    const obj7 = {
      size: "sm",
      variant: str6,
      pillStyle: tmp10.pill,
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
    let tmp18Result;
    if (tmp17) {
      let str7 = 19.2;
      if (tmp3Result2.isIOS()) {
        str7 = "small";
      }
      const obj8 = { size: str7, color: obj6.useButtonTextColorStyles("primary").color, style: null };
      const items1 = [tmp12, tmp10.spinner];
      obj8.style = items1;
      tmp18Result = jsx(tmp3(6868).ActivityIndicator, {
        size: str7,
        color: obj6.useButtonTextColorStyles("primary").color,
        style: null,
      });
      tmp3Result2 = tmp3(1383);
    }
    obj7.icon = tmp18Result;
    let onLayout;
    if (tmp16) {
      if (!tmp17) {
        onLayout = tmp9.onLayout;
      }
    }
    obj7.onLayout = onLayout;
    let fn;
    if (!tmp17) {
      fn = () => closure_1("header");
    }
    obj7.onPress = fn;
    let tmp21 = !tmp17;
    if (!tmp17) {
      tmp21 = tmp13;
    }
    if (tmp21) {
      tmp21 = !publish.showsProgress;
    }
    obj7.loading = tmp21;
    let tmp22 = !tmp17;
    if (!tmp17) {
      let disabled = publish.disabled;
      if (!disabled) {
        disabled = "opening" === publishReviewStatus;
      }
      tmp22 = disabled;
    }
    obj7.disabled = tmp22;
    obj7.accessible = !tmp17;
    let str9 = "auto";
    if (tmp17) {
      str9 = "no-hide-descendants";
    }
    obj7.importantForAccessibility = str9;
    if (hint == null) {
      hint = stringResult;
    }
    obj7.accessibilityHint = hint;
    const tmp18Result3 = jsx(tmp3(5941).BaseTextButton, {
      size: "sm",
      variant: str6,
      pillStyle: tmp10.pill,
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
    let tmp18Result4 = tmp18Result3;
    if (tmp17) {
      const obj9 = {
        style: tmp10.adding,
        accessible: true,
        accessibilityRole: "button",
        accessibilityLabel: text,
        accessibilityState: { busy: true, disabled: true },
        pointerEvents: "none",
        children: tmp18Result3,
      };
      tmp18Result4 = (
        <View
          style={tmp10.adding}
          accessible
          accessibilityRole="button"
          accessibilityLabel={text}
          accessibilityState={{ busy: true, disabled: true }}
          pointerEvents="none"
        >
          {tmp18Result3}
        </View>
      );
    }
    return tmp18Result4;
  }
  obj6 = project(5946);
}
