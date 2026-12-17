// discord_app/modules/conjure/builder/native/ConjurePublishHeaderButton.tsx
import useConjureStartPublishDefault from "../../publish/useConjureStartPublish.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

const _modDef4454 = tmp(4454);
const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(project) {
  project = project.project;
  const button = project.button;
  ({ publish, state, hint } = button);
  ({ publishOptions, variant, text } = button);
  importDefault = useConjureStartPublishDefault(project.id, publish, publishOptions);
  const publishReviewStatus = project(19381).usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj = project(19381);
  const conjurePublishChanges = project(19392).useConjurePublishChanges(project.id);
  project(504);
  [][0] = ActionSheetStore;
  if (null == publish) {
    return null;
  } else {
    let tmp8 = "starting" === publishReviewStatus;
    if (!tmp8) {
      tmp8 = "publishing" === state;
    }
    let listed = conjurePublishChanges.listed;
    if (listed) {
      listed = tmp3(19381).hasReviewableChanges(conjurePublishChanges);
      const tmp3Result = tmp3(19381);
    }
    let tmp9 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp9) {
        if (!tmp8) {
          if (null == publishReviewStatus) {
            if (!tmp7) {
              return null;
            }
          }
        }
      }
    }
    let tmp10 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp10) {
      tmp10 = !tmp3(10958).approvalPending(project.id);
      const tmp3Result2 = tmp3(10958);
    }
    let tmp11 = tmp8;
    if (!tmp8) {
      if (tmp10) {
        tmp9 = listed;
      }
      tmp11 = tmp9;
    }
    if ("up_to_date" === state) {
      if (!tmp11) {
        const intl = tmp3(1114).intl;
        const stringResult = intl.string(_modDef4454.JLHlRK);
      }
    }
    let str5 = "secondary";
    if (tmp11) {
      str5 = "primary";
    }
    const obj3 = {
      size: "sm",
      variant: str5,
      text,
      shrink: true,
      onPress() {
        return closure_1("header");
      },
      loading: null,
      disabled: null,
      accessibilityHint: null,
    };
    if (tmp8) {
      tmp8 = !publish.showsProgress;
    }
    obj3.loading = tmp8;
    let disabled = publish.disabled;
    if (!disabled) {
      disabled = "opening" === publishReviewStatus;
    }
    obj3.disabled = disabled;
    if (hint == null) {
      hint = stringResult;
    }
    obj3.accessibilityHint = hint;
    return jsx(tmp3(5860).Button, {
      size: "sm",
      variant: str5,
      text,
      shrink: true,
      onPress() {
        return closure_1("header");
      },
      loading: null,
      disabled: null,
      accessibilityHint: null,
    });
  }
  const obj2 = project(19392);
}
