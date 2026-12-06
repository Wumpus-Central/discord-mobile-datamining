// discord_app/modules/auth/native/components/RegisterPhoneOrEmailInput.tsx
import ConstantsIOS from "../../../../ConstantsIOS.tsx";
import PhoneOrEmailUtils from "../../../phone/PhoneOrEmailUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import PhoneStore from "../../../phone/PhoneStore.tsx";

require = fn;
const RegistrationUIStore = fn(18044);
({ setRegistrationErrors: hasOwnProperty, useRegistrationUIStore: closure_6 } = RegistrationUIStore);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/auth/native/components/RegisterPhoneOrEmailInput.tsx");

export function RegisterPhoneOrEmailInput(loginPhone) {
  loginPhone = loginPhone.loginPhone;
  const loginEmail = loginPhone.loginEmail;
  const setLoginPhone = loginPhone.setLoginPhone;
  const setLoginEmail = loginPhone.setLoginEmail;
  const inputMode = loginPhone.inputMode;
  ({ inputError, autoFocus } = loginPhone);
  closure_7 = undefined;
  let callback;
  ({ onSubmit, submitBehavior } = loginPhone);
  const navigation = loginPhone(setLoginPhone[4]).useNavigation();
  let ref = setLoginEmail.useRef(null);
  const obj3 = { inputRef: ref, enabled: null };
  let obj = loginPhone(setLoginPhone[4]);
  const tmp5 = loginEmail;
  if (autoFocus == null) {
    autoFocus = false;
  }
  obj3.enabled = autoFocus;
  loginEmail(setLoginPhone[5])(obj3);
  const tmp6 = loginEmail(setLoginPhone[5]);
  items = [inputMode];
  const stateFromStores = loginPhone(setLoginPhone[6]).useStateFromStores(items, () => inputMode.getCountryCode());
  const tmp9 = ref((errors) => errors.errors);
  closure_7 = tmp9;
  const items1 = [tmp9];
  callback = obj2.useCallback((arr) => {
    if (arr.some((item) => null != closure_1_7[item])) {
      const obj = {};
      const merged = Object.assign(closure_7);
      const item = arr.forEach((item) => {
        delete tmp3[tmp2];
        return tmp;
      });
      navigation(obj);
    }
  }, items1);
  const items2 = [inputMode, callback, setLoginPhone, setLoginEmail];
  const items3 = [navigation];
  const callback1 = obj2.useCallback((arg0, arg1) => {
    if (inputMode === PhoneOrEmailUtils.PhoneOrEmailSelectorForceMode.PHONE) {
      callback(["phone", "phone_token"]);
      setLoginPhone(arg0, arg1);
    } else {
      callback(["email"]);
      setLoginEmail(arg0);
    }
  }, items2);
  const callback2 = obj2.useCallback(() => {
    navigation.push(ConstantsIOS.AuthStates.COUNTRY_SELECT);
  }, items3);
  ref = obj2.useRef(inputMode);
  const items4 = [inputMode, loginEmail, loginPhone];
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (ref.current !== inputMode) {
      ref.current = inputMode;
      if (inputMode === PhoneOrEmailUtils.PhoneOrEmailSelectorForceMode.PHONE) {
        const current2 = ref.current;
        if (current2 != null) {
          current2.setText(loginPhone);
        }
      } else {
        const current = ref.current;
        if (current != null) {
          current.setText(loginEmail);
        }
      }
    }
  }, items4);
  if (inputMode === loginPhone(setLoginPhone[7]).PhoneOrEmailSelectorForceMode.PHONE) {
    const intl2 = tmp(tmp2[9]).intl;
    let stringResult = intl2.string(tmp(tmp2[9]).t["eJnn0+"]);
  } else {
    const intl = tmp(tmp2[9]).intl;
    stringResult = intl.string(tmp(tmp2[9]).t.dI4d4S);
  }
  if (inputMode === loginPhone(setLoginPhone[7]).PhoneOrEmailSelectorForceMode.PHONE) {
    const intl4 = tmp(tmp2[9]).intl;
    let stringResult1 = intl4.string(tmp(tmp2[9]).t.wpJ1dT);
  } else {
    const intl3 = tmp(tmp2[9]).intl;
    stringResult1 = intl3.string(tmp(tmp2[9]).t.a17rBk);
  }
  const obj4 = {
    ref,
    alpha2: stateFromStores.alpha2,
    countryCode: stateFromStores.code,
    onChange: callback1,
    onSubmitEditing: onSubmit,
    placeholder: stringResult,
    returnKeyType: "next",
    autoCapitalize: "none",
    accessibilityHint: stringResult1,
    label: stringResult,
    errorMessage: inputError,
    onPressCountrySelector: callback2,
    forceMode: inputMode,
    submitBehavior,
    autoComplete: null,
    keyboardType: null,
    clearable: true,
    status: null,
  };
  const tmp16 = closure_7;
  const tmpResult = loginPhone(setLoginPhone[6]);
  let str = "email";
  if (inputMode === loginPhone(setLoginPhone[7]).PhoneOrEmailSelectorForceMode.PHONE) {
    str = "tel";
  }
  obj4.autoComplete = str;
  let str2 = "email-address";
  if (inputMode === loginPhone(setLoginPhone[7]).PhoneOrEmailSelectorForceMode.PHONE) {
    str2 = "number-pad";
  }
  obj4.keyboardType = str2;
  let str3;
  if (null != inputError) {
    str3 = "error";
  }
  obj4.status = str3;
  return tmp16(tmp5(setLoginPhone[10]), obj4);
}
