// === Module 18186: BackButton ===

// Module 18186 (BackButton)
import jsxProd from "jsxProd" /* 21 */;
import MfaStepsTypes from "MfaStepsTypes" /* 18181 */;
import buttonDefault from "button" /* 18187 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/mfa/native/components/BackButton.tsx");

export default function BackButton(props) {
  props = props.props;
  importDefault = props(1508).useNavigation();
  const obj2 = { variant: "secondary", text: null, onPress: null };
  const obj = props(1508);
  const intl = props(1114).intl;
  obj2.text = intl.string(props(1114).t.Tot4EC);
  obj2.onPress = function onPress() {
    closure_1.push(MfaStepsTypes.MfaScreens.SELECT, props);
  };
  return jsx(buttonDefault, { variant: "secondary", text: null, onPress: null });
};