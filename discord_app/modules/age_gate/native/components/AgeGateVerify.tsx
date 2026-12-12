// discord_app/modules/age_gate/native/components/AgeGateVerify.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import AgeVerificationAnalyticsUtils from "../../../age_assurance/AgeVerificationAnalyticsUtils.tsx";
import AgeGateUtils from "../../AgeGateUtils.tsx";
import ButtonGroup from "../../../../design/components/ButtonGroup/native/ButtonGroup.native.tsx";
import common_SafeAreaView from "../../../../components_native/common/SafeAreaView.tsx";
import AgeVerificationActionCreatorsDefault from "../../../age_assurance/AgeVerificationActionCreators.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: {
    padding: nativeDefault.space.PX_16,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_16,
  },
  header: { textAlign: "center" },
  body: { textAlign: "center" },
  buttonWrapper: null,
};
let obj3 = {
  padding: nativeDefault.space.PX_16,
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_16,
};
obj2.buttonWrapper = { width: "100%", maxWidth: fn(11680).BUTTON_GROUP_MAX_WIDTH };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_gate/native/components/AgeGateVerify.tsx");

export default function AgeGateVerify(onBack) {
  onBack = onBack.onBack;
  const tmp = closure_5();
  const ageGateVerifyContent = AgeGateUtils.useAgeGateVerifyContent(onBack.source);
  ({ verifyAgreementButtonText, verifyDisagreementButtonText, verifyEmphasiseDisagree } = ageGateVerifyContent);
  let tmp6Result = null;
  ({ verifyGateDescription, verifyTitle } = ageGateVerifyContent);
  if (null != verifyAgreementButtonText) {
    let str = "primary";
    if (true === verifyEmphasiseDisagree) {
      str = "secondary";
    }
    const obj2 = {
      variant: str,
      text: verifyAgreementButtonText,
      onPress: function handleConfirm() {
        const obj = AgeVerificationActionCreatorsDefault;
        const result = obj.showAgeVerificationGetStartedModal({
          entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.NSFW_AGE_GATE,
        });
      },
    };
    tmp6Result = React3(components_Button_Button.Button, obj2, "agree");
  }
  let tmp8Result = null;
  if (null != verifyDisagreementButtonText) {
    tmp8Result = null;
    if (null != onBack) {
      let str3 = "secondary";
      if (true === verifyEmphasiseDisagree) {
        str3 = "primary";
      }
      const obj3 = { variant: str3, text: verifyDisagreementButtonText, onPress: onBack };
      tmp8Result = React3(components_Button_Button.Button, obj3, "disagree");
    }
  }
  const obj4 = { top: true, style: tmp.container, children: null };
  items = [
    React3(Text_Text.Heading, {
      style: tmp.header,
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      children: verifyTitle,
    }),
    React3(Text_Text.Text, {
      style: tmp.body,
      variant: "body-md/medium",
      color: "interactive-text-default",
      children: verifyGateDescription,
    }),
  ];
  if (!(null != tmp6Result || null != tmp8Result)) {
    items[2] = tmp11;
    obj4.children = items;
    return React4(common_SafeAreaView.SafeAreaPaddingView, obj4);
  } else {
    const obj7 = { style: tmp.buttonWrapper, children: null };
    if (true === verifyEmphasiseDisagree) {
      const items1 = [tmp8Result, tmp6Result];
      let items2 = items1;
    } else {
      items2 = [tmp6Result, tmp8Result];
    }
    obj7.children = items2;
    React3(ButtonGroup.ButtonGroup, obj7);
  }
  const obj5 = {
    style: tmp.header,
    variant: "heading-xl/semibold",
    color: "mobile-text-heading-primary",
    children: verifyTitle,
  };
  const obj6 = {
    style: tmp.body,
    variant: "body-md/medium",
    color: "interactive-text-default",
    children: verifyGateDescription,
  };
}
