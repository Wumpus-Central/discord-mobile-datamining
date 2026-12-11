// discord_app/modules/parent_tools/native/FamilyCenterModalRequest.tsx
import _modDef38 from "../../../../_runtime/metro/00038__.js";
import useStateFromStores from "../../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import useNavigation from "../../../design/components/Navigator/native/useNavigation.native.tsx";
import Server from "../../../flow/Server.tsx";
import _modDef2881 from "../FamilyCenter.messages.js";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import ActivityIndicator_ActivityIndicator from "../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import NavigatorHeader2 from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import _modDef7915 from "../../../../_runtime/metro/07915__.js";
import ModalScreen from "../../../design/components/Modal/native/ModalScreen.native.tsx";
import ModalContent from "../../../design/components/Modal/native/ModalContent.native.tsx";
import FamilyCenterActionCreatorsDefault from "../FamilyCenterActionCreators.tsx";
import _modDef11950 from "../../../../_runtime/metro/11950__.js";
import ModalFooter from "../../../design/components/Modal/native/ModalFooter.native.tsx";
import FamilyCenterModalRequestRouting from "../FamilyCenterModalRequestRouting.tsx";
import useIsParentExperienceDefault from "../hooks/useIsParentExperience.tsx";
import EnvelopeSpotIllustration from "../../../design/components/mana-assets/native/generated/EnvelopeSpotIllustration.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
class FamilyCenterModalRequestConfirm {
  constructor(arg0) {
    userId = global.userId;
    linkCode = global.linkCode;
    teenIdentity = global.teenIdentity;
    closure_2 = undefined;
    requestLink = undefined;
    tmp = closure_14();
    tmp2 = userId;
    tmp3 = closure_2;
    obj = userId(closure_2[8]);
    navigation = obj.useNavigation();
    closure_2 = navigation;
    obj2 = userId(closure_2[9]);
    items = [];
    items[0] = closure_6;
    stateFromStores = obj2.useStateFromStores(items, () => currentUser.getCurrentUser());
    items1 = [];
    items1[0] = navigation;
    items2 = [];
    items2[0] = navigation;
    callback = closure_4.useCallback(() => {
      const result = FamilyCenterActionCreatorsDefault.clearPendingConnection();
      navigation.push(FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.SENT);
    }, items1);
    callback1 = closure_4.useCallback((code) => {
      const requestErrorTarget = FamilyCenterModalRequestRouting.getRequestErrorTarget(code);
      if (requestErrorTarget.section === FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.ERROR) {
        navigation.push(requestErrorTarget.section, requestErrorTarget.params);
      } else {
        navigation.push(requestErrorTarget.section);
      }
    }, items2);
    obj3 = userId(closure_2[12]);
    familyCenterActions = obj3.useFamilyCenterActions({ onSuccess: callback, onError: callback1 });
    requestLink = familyCenterActions.requestLink;
    isRequestingLink = familyCenterActions.isRequestingLink;
    items3 = [, ,];
    items3[0] = requestLink;
    items3[1] = userId;
    items3[2] = linkCode;
    tmp10 = jsxs;
    callback2 = closure_4.useCallback(() => {
      requestLink(userId, linkCode);
    }, items3);
    if (null != teenIdentity) {
      tmp11 = View;
      obj1 = { style: null, children: null };
      obj1.style = tmp.connectionHeader;
      obj30 = { style: null, children: null };
      obj30.style = tmp.headerIcons;
      tmp12 = jsx;
      userAvatarSource = undefined;
      if (null != stateFromStores) {
        tmp14 = linkCode;
        obj6 = linkCode(tmp3[16]);
        userAvatarSource = obj6.getUserAvatarSource(stateFromStores);
      }
      obj31 = { source: null, size: null, accessibilityLabel: null };
      obj31.source = userAvatarSource;
      obj31.size = tmp2(tmp3[15]).AvatarSizes.LARGE;
      intl = tmp2(tmp3[17]).intl;
      tmp15 = linkCode;
      str = undefined;
      if (stateFromStores != null) {
        str = stateFromStores.globalName;
      }
      if (str == null) {
        username1 = undefined;
        if (stateFromStores != null) {
          username1 = stateFromStores.username;
        }
        str = username1;
      }
      if (str == null) {
        str = "";
      }
      obj32 = { name: null };
      obj32.name = str;
      obj31.accessibilityLabel = intl.formatToPlainString(linkCode(tmp3[18]).kFj4h1, obj32);
      items4 = [, ,];
      items4[0] = tmp12(tmp2(tmp3[15]).Avatar, obj31);
      obj33 = { style: null, children: null };
      obj33.style = tmp.ellipseGroup;
      obj34 = { style: null };
      obj34.style = tmp.ellipse;
      items5 = [, ,];
      items5[0] = tmp12(tmp11, obj34);
      obj35 = { style: null };
      obj35.style = tmp.ellipse;
      items5[1] = tmp12(tmp11, obj35);
      obj36 = { style: null };
      obj36.style = tmp.ellipse;
      items5[2] = tmp12(tmp11, obj36);
      obj33.children = items5;
      items4[1] = tmp10(tmp11, obj33);
      obj37 = { source: null, size: null, accessibilityLabel: null };
      tmp15Result = tmp15(tmp3[16]);
      obj38 = { id: null, avatar: null, discriminator: "0" };
      ({ id: obj15.id, avatar: obj15.avatar } = teenIdentity);
      obj37.source = tmp15Result.getUserAvatarSource(obj38);
      obj37.size = tmp2(tmp3[15]).AvatarSizes.LARGE;
      intl2 = tmp2(tmp3[17]).intl;
      username = teenIdentity.global_name;
      if (username == null) {
        username = teenIdentity.username;
      }
      obj39 = { name: null };
      obj39.name = username;
      obj37.accessibilityLabel = intl2.formatToPlainString(tmp15(tmp3[18]).kFj4h1, obj39);
      items4[2] = tmp12(tmp2(tmp3[15]).Avatar, obj37);
      obj30.children = items4;
      items6 = [, , ,];
      items6[0] = tmp10(tmp11, obj30);
      obj40 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: null, children: null };
      obj40.style = tmp.title;
      intl3 = tmp2(tmp3[17]).intl;
      obj40.children = intl3.string(tmp15(tmp3[18]).sMmIbm);
      items6[1] = tmp12(tmp2(tmp3[19]).Text, obj40);
      obj41 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: null, children: null };
      obj41.style = tmp.teenName;
      username2 = teenIdentity.global_name;
      if (username2 == null) {
        username2 = teenIdentity.username;
      }
      obj41.children = username2;
      items6[2] = tmp12(tmp2(tmp3[19]).Text, obj41);
      obj42 = { variant: "body-sm/medium", color: "text-muted", style: null, children: null };
      obj42.style = tmp.consent;
      intl4 = tmp2(tmp3[17]).intl;
      username3 = teenIdentity.global_name;
      if (username3 == null) {
        username3 = teenIdentity.username;
      }
      obj43 = { username: null };
      obj43.username = username3;
      obj42.children = intl4.format(tmp15(tmp3[18]).yiUJNU, obj43);
      items6[3] = tmp12(tmp2(tmp3[19]).Text, obj42);
      obj1.children = items6;
      tmp10Result = tmp10(tmp11, obj1);
      tmp18 = tmp15;
      tmp19 = tmp12;
    } else {
      tmp20 = Fragment;
      obj44 = { children: null };
      tmp21 = jsx;
      tmp22 = linkCode;
      obj45 = { style: null, source: null };
      obj45.style = tmp.art;
      tmp23 = linkCode(tmp3[20]);
      obj45.source = linkCode(tmp3[21]);
      items7 = [,];
      items7[0] = jsx(tmp23, obj45);
      obj46 = { style: null, variant: "body-lg/semibold", children: null };
      obj46.style = tmp.headerText;
      intl7 = tmp2(tmp3[17]).intl;
      obj46.children = intl7.string(linkCode(tmp3[18]).GH11eI);
      items7[1] = jsx(tmp2(tmp3[19]).Text, obj46);
      obj44.children = items7;
      tmp10Result = tmp10(Fragment, obj44);
      tmp18 = linkCode;
      tmp19 = jsx;
    }
    obj47 = { children: null };
    obj48 = { children: null };
    items8 = [,];
    items8[0] = tmp10Result;
    items8[1] = tmp19(tmp18(tmp3[22]), {});
    obj48.children = items8;
    items9 = [,];
    items9[0] = tmp10(userId(closure_2[14]).ModalContent, obj48);
    obj49 = { children: null };
    obj50 = { children: null };
    obj51 = {
      variant: "primary",
      size: "lg",
      disabled: isRequestingLink,
      loading: isRequestingLink,
      text: null,
      onPress: null,
    };
    intl5 = tmp2(tmp3[17]).intl;
    obj51.text = intl5.string(tmp18(tmp3[18]).ISg34l);
    obj51.onPress = callback2;
    items10 = [,];
    items10[0] = tmp19(tmp2(tmp3[25]).Button, obj51);
    obj52 = { variant: "secondary", size: "lg", text: null, onPress: null };
    intl6 = tmp2(tmp3[17]).intl;
    obj52.text = intl6.string(tmp2(tmp3[17]).t["ETE/oC"]);
    obj52.onPress = tmp18(tmp3[26]).pop;
    items10[1] = tmp19(tmp2(tmp3[25]).Button, obj52);
    obj50.children = items10;
    obj49.children = tmp10(tmp2(tmp3[24]).ButtonGroup, obj50);
    items9[1] = tmp19(tmp2(tmp3[23]).ModalFooter, obj49);
    obj47.children = items9;
    return tmp10(userId(closure_2[13]).ModalScreen, obj47);
  }
}
class FamilyCenterModalRequestSuccess {
  constructor() {
    tmp = closure_16();
    tmp2 = closure_0;
    tmp3 = closure_2;
    obj = closure_0(closure_2[9]);
    items = [];
    items[0] = closure_6;
    stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
    callback = closure_4.useCallback(() => {
      ModalActionCreatorsDefault.pop();
    }, []);
    if (null === stateFromStores) {
      tmp6 = closure_1;
      arr2 = closure_1(tmp3[26]);
      arr1 = arr2.pop();
    }
    tmp8 = jsxs;
    tmp9 = jsx;
    tmp10 = View;
    obj1 = { style: tmp.content, children: null };
    obj11 = { style: tmp.textWrapper, children: null };
    obj12 = { style: tmp.illustration, children: jsx(tmp2(tmp3[27]).EnvelopeSpotIllustration, { scale: 0.7 }) };
    items1 = [, ,];
    items1[0] = jsx(View, obj12);
    obj13 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp.header, children: null };
    intl = tmp2(tmp3[17]).intl;
    obj13.children = intl.string(closure_1(tmp3[18]).EpwfZl);
    items1[1] = jsx(tmp2(tmp3[19]).Text, obj13);
    obj14 = { variant: "body-sm/medium", color: "text-muted", style: tmp.description, children: null };
    intl2 = tmp2(tmp3[17]).intl;
    email = undefined;
    if (stateFromStores != null) {
      email = stateFromStores.email;
    }
    obj15 = { children: null };
    obj16 = { children: null };
    obj14.children = intl2.format(closure_1(tmp3[18]).dVtWId, { email });
    items1[2] = tmp9(tmp2(tmp3[19]).Text, obj14);
    obj11.children = items1;
    obj1.children = tmp8(tmp10, obj11);
    obj16.children = tmp9(tmp10, obj1);
    items2 = [,];
    items2[0] = tmp9(tmp2(tmp3[14]).ModalContent, obj16);
    obj17 = { children: null };
    obj18 = { size: "lg", text: null, onPress: null };
    intl3 = tmp2(tmp3[17]).intl;
    obj18.text = intl3.string(tmp2(tmp3[17]).t.cpT0Cq);
    obj18.onPress = callback;
    obj17.children = tmp9(tmp2(tmp3[25]).Button, obj18);
    items2[1] = tmp9(tmp2(tmp3[23]).ModalFooter, obj17);
    obj15.children = items2;
    return tmp8(tmp2(tmp3[13]).ModalScreen, obj15);
  }
}
class FamilyCenterModalRequestError {
  constructor(arg0) {
    tmp = closure_18();
    tmp2 = closure_0;
    tmp3 = closure_2;
    obj = closure_0(closure_2[9]);
    items = [];
    items[0] = closure_6;
    stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
    tmp5 = closure_1;
    tmp6 = closure_1(closure_2[28])();
    obj2 = closure_0(closure_2[15]);
    boxShadowStyle = obj2.generateBoxShadowStyle(closure_0(closure_2[15]).FOUR_DP_ELEVATION_SHADOW_PARAMS);
    callback = closure_4.useCallback(() => {
      ModalActionCreatorsDefault.pop();
    }, []);
    tmp9 = closure_1(closure_2[29])(null != stateFromStores, "User must be logged in to see this modal.");
    obj3 = closure_8[global.failureCode];
    obj1 = { isAdult: tmp6, email: null };
    email = stateFromStores.email;
    obj1.email = email;
    headerResult = obj3.header(obj1);
    icon = obj3.icon;
    tmp13 = jsxs;
    descriptionResult = obj3.description(obj1);
    tmp12 = FamilyCenterIconType;
    tmp14 = jsx;
    tmp15 = View;
    obj15 = { style: null, children: null };
    items1 = [,];
    items1[0] = tmp.ring;
    items1[1] = boxShadowStyle;
    obj15.style = items1;
    items2 = [,];
    items2[0] = tmp.iconContainer;
    obj16 = { style: items2, children: null };
    items2[1] = icon === FamilyCenterIconType.CHECK ? tmp.positive : tmp.negative;
    if (icon === tmp12.CHECK) {
      obj17 = { source: null, color: "#FFF" };
      obj17.source = tmp5(tmp3[30]);
      tmp14Result = tmp14(tmp2(tmp3[15]).Icon, obj17);
    } else {
      obj18 = { source: null, color: "#FFF" };
      obj18.source = tmp5(tmp3[31]);
      tmp14Result = tmp14(tmp2(tmp3[15]).Icon, obj18);
    }
    obj19 = { children: null };
    obj20 = { children: null };
    obj16.children = tmp14Result;
    obj15.children = tmp14(tmp15, obj16);
    items3 = [, ,];
    items3[0] = tmp14(tmp15, obj15);
    obj21 = {
      variant: "heading-lg/semibold",
      color: "mobile-text-heading-primary",
      style: tmp.header,
      children: headerResult,
    };
    items3[1] = tmp14(tmp2(tmp3[19]).Text, obj21);
    obj22 = { variant: "body-sm/medium", color: "text-muted", style: tmp.description, children: descriptionResult };
    items3[2] = tmp14(tmp2(tmp3[19]).Text, obj22);
    obj20.children = items3;
    items4 = [,];
    items4[0] = tmp13(tmp2(tmp3[14]).ModalContent, obj20);
    obj23 = { children: null };
    obj24 = { text: null, onPress: null };
    intl = tmp2(tmp3[17]).intl;
    obj24.text = intl.string(tmp2(tmp3[17]).t.cpT0Cq);
    obj24.onPress = callback;
    obj23.children = tmp14(tmp2(tmp3[25]).Button, obj24);
    items4[1] = tmp14(tmp2(tmp3[23]).ModalFooter, obj23);
    obj19.children = items4;
    return tmp13(tmp2(tmp3[13]).ModalScreen, obj19);
  }
}
function FamilyCenterPrereqLoading(arg0) {
  ({ userId: require, linkCode: importDefault } = arg0);
  const tmp = closure_20();
  dependencyMap = useNavigation.useNavigation();
  const effect = noop.useEffect(() => {
    closure_1 = async function _runPrereq() {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              c2 = 1;
              c3 = 1;
              const obj5 = {
                value: FamilyCenterModalRequestRouting.resolveConnectionPrereqTarget(closure_0, closure_1),
                done: false,
              };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            if (closure_129_0) {
              c3 = 3;
            } else if (
              closure_128_0.section !== FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.ERROR
            ) {
              if (closure_128_0.section !== FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.REQUEST) {
                if (
                  closure_128_0.section !== FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.CONFIRM_AGE
                ) {
                  const replaced = c2.replace(closure_128_0.section);
                }
              }
            }
            const replaced1 = c2.replace(closure_128_0.section, closure_128_0.params);
          }
        } catch (tmp29) {
          c3 = tmp;
          throw tmp29;
        }
      }
    };
    c0 = false;
    (function runPrereq() {
      const self = this;
      const apply = closure_1.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })();
    return () => {
      c0 = true;
    };
  }, []);
  const obj2 = { children: null };
  obj2.children = closure_11(View, {
    style: tmp.container,
    children: closure_11(ActivityIndicator_ActivityIndicator.ActivityIndicator, {}),
  });
  return closure_11(ModalScreen.ModalScreen, obj2);
}
function FamilyCenterPrereqScreen(primaryButton) {
  primaryButton = primaryButton.primaryButton;
  ({ title, description } = primaryButton);
  const tmp = closure_22();
  const obj = { children: null };
  const obj2 = { style: tmp.content, children: null };
  items = [
    closure_1_11(Text_Text.Text, {
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      style: tmp.title,
      children: title,
    }),
    closure_1_11(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-muted",
      style: tmp.description,
      children: description,
    }),
  ];
  obj2.children = items;
  const items1 = [application_id(View, obj2)];
  const obj5 = {
    children: closure_1_11(components_Button_Button.Button, {
      text: primaryButton.text,
      onPress: primaryButton.onPress,
    }),
  };
  items1[1] = closure_1_11(ModalFooter.ModalFooter, obj5);
  obj.children = items1;
  return application_id(ModalScreen.ModalScreen, obj);
}
function FamilyCenterConfirmAgeScreen(teenIdentity) {
  teenIdentity = teenIdentity.teenIdentity;
  const tmp = closure_24();
  let navigation;
  navigation = navigation(1506).useNavigation();
  let obj = navigation(1506);
  items = [UserStore];
  const stateFromStores = navigation(563).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return prop;
  });
  const tmp7 = stateFromStores(5902)(stateFromStores);
  dependencyMap = tmp7;
  const items1 = [stateFromStores, tmp7, navigation];
  const effect = noop.useEffect(() => {
    let tmp2 = null != closure_2;
    if (tmp2) {
      tmp2 = tmp !== stateFromStores;
    }
    if (tmp2) {
      tmp2 = null != stateFromStores;
    }
    if (tmp2) {
      tmp2 = stateFromStores !== Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
    }
    if (tmp2) {
      const replaced = navigation.replace(FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.VERIFYING);
    }
  }, items1);
  const obj2 = navigation(563);
  const syncMessages = navigation(1113).useSyncMessages(navigation(3635).messagesLoader);
  const callback = noop.useCallback(() => {
    const obj = stateFromStores(8034);
    const result = obj.showAgeVerificationGetStartedModal({
      entryPoint: navigation(5898).AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION,
    });
  }, []);
  const obj4 = { style: tmp.content, children: null };
  const obj3 = navigation(1113);
  const items2 = [
    closure_11(View, { style: tmp.art, children: closure_11(navigation(12606).FamilyShieldSpotIllustration, {}) }),
    ,
  ];
  const obj6 = {
    variant: "heading-xl/semibold",
    color: "mobile-text-heading-primary",
    style: tmp.title,
    children: null,
  };
  const intl = navigation(1113).intl;
  let str;
  if (teenIdentity != null) {
    str = teenIdentity.global_name;
  }
  if (str == null) {
    let username;
    if (teenIdentity != null) {
      username = teenIdentity.username;
    }
    str = username;
  }
  if (str == null) {
    str = "";
  }
  const obj7 = { children: null };
  obj6.children = intl.formatToPlainString(stateFromStores(2881).pQQMJ7, { username: str });
  items2[1] = closure_11(navigation(5762).Text, obj6);
  const obj8 = { variant: "body-sm/medium", color: "text-muted", style: tmp.description, children: null };
  const intl2 = tmp2(1113).intl;
  obj8.children = intl2.format(stateFromStores(2881)["0o3yg8"], {
    link: "https://support.discord.com/hc/articles/14155060633623",
  });
  items2[2] = closure_11(navigation(5762).Text, obj8);
  obj4.children = items2;
  const items3 = [closure_12(View, obj4)];
  const obj9 = { children: null };
  const obj10 = { children: null };
  const obj11 = { variant: "primary", text: null, onPress: null };
  const intl3 = tmp2(1113).intl;
  obj11.text = intl3.string(stateFromStores(3635)["cI+bc/"]);
  obj11.onPress = callback;
  const items4 = [closure_11(navigation(5776).Button, obj11)];
  const obj12 = { variant: "tertiary", text: null, onPress: null };
  const intl4 = tmp2(1113).intl;
  obj12.text = intl4.string(navigation(1113).t.oEAioF);
  obj12.onPress = function onPress() {
    return stateFromStores(5809).pop();
  };
  items4[1] = closure_11(navigation(5776).Button, obj12);
  obj10.children = items4;
  obj9.children = closure_12(navigation(6092).ButtonGroup, obj10);
  items3[1] = closure_11(navigation(12349).ModalFooter, obj9);
  obj7.children = items3;
  return closure_12(navigation(8042).ModalScreen, obj7);
}
function FamilyCenterVerifyingScreen() {
  const tmp = closure_20();
  navigation = navigation(stateFromStores[8]).useNavigation();
  let obj = navigation(stateFromStores[8]);
  const isAgeVerified = navigation(stateFromStores[39]).useIsAgeVerified();
  const obj2 = navigation(stateFromStores[39]);
  items = [UserStore];
  stateFromStores = navigation(stateFromStores[9]).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return prop;
  });
  noop.useRef(false);
  const items1 = [isAgeVerified, stateFromStores, navigation];
  const effect = noop.useEffect(() => {
    if (isAgeVerified) {
      if (!ref.current) {
        tmp9.current = true;
        const replaced = navigation.replace(
          FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.PREREQ_LOADING,
        );
      }
    } else if (stateFromStores === Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED) {
      const obj = { failureCode: constants.GENERIC_ERROR };
      const replaced1 = navigation.replace(FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.ERROR, obj);
    }
  }, items1);
  const items2 = [navigation];
  const effect1 = noop.useEffect(() => {
    const timeout = setTimeout(() => {
      const replaced = closure_0.replace(navigation(stateFromStores[11]).FamilyCenterModalRequestSections.ERROR, {
        failureCode: constants.GENERIC_ERROR,
      });
    }, closure_1_7);
    return () => clearTimeout(closure_0);
  }, items2);
  const obj4 = { children: null };
  const obj3 = navigation(stateFromStores[9]);
  obj4.children = closure_11(View, {
    style: tmp.container,
    children: closure_11(navigation(stateFromStores[32]).ActivityIndicator, {}),
  });
  return closure_11(navigation(stateFromStores[13]).ModalScreen, obj4);
}
function FamilyCenterPrereqInvalidCodeScreen() {
  const obj = { title: null, description: null, primaryButton: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2881.ewSb6o);
  const intl2 = util.intl;
  obj.description = intl2.string(_modDef2881.jcUN2F);
  const obj2 = { text: null, onPress: null };
  const intl3 = util.intl;
  obj2.text = intl3.string(util.t.WAI6xu);
  obj2.onPress = ModalActionCreatorsDefault.pop;
  obj.primaryButton = obj2;
  return closure_1_11(FamilyCenterPrereqScreen, obj);
}
function FamilyCenterPrereqMustBeAdultScreen() {
  navigation = navigation(1506).useNavigation();
  let obj = navigation(1506);
  items = [UserStore];
  const stateFromStores = navigation(563).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return prop;
  });
  const tmp3 = stateFromStores(5902)(stateFromStores);
  dependencyMap = tmp3;
  const items1 = [stateFromStores, tmp3, navigation];
  const effect = noop.useEffect(() => {
    let tmp2 = null != closure_2;
    if (tmp2) {
      tmp2 = tmp !== stateFromStores;
    }
    if (tmp2) {
      tmp2 = null != stateFromStores;
    }
    if (tmp2) {
      tmp2 = stateFromStores !== Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
    }
    if (tmp2) {
      const replaced = navigation.replace(FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.VERIFYING);
    }
  }, items1);
  const obj3 = { title: null, description: null, primaryButton: null };
  const callback = noop.useCallback(() => {
    const obj = stateFromStores(8034);
    const result = obj.showAgeVerificationGetStartedModal({
      entryPoint: navigation(5898).AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION,
    });
  }, []);
  const intl = navigation(1113).intl;
  obj3.title = intl.string(stateFromStores(2881).BQFHXW);
  const intl2 = navigation(1113).intl;
  obj3.description = intl2.format(stateFromStores(2881).WDjaKn, { link: { onClick: callback } });
  const obj5 = { text: null, onPress: null };
  const intl3 = navigation(1113).intl;
  obj5.text = intl3.string(navigation(1113).t["NX+WJN"]);
  obj5.onPress = stateFromStores(5809).pop;
  obj3.primaryButton = obj5;
  return closure_11(FamilyCenterPrereqScreen, obj3);
}
const View = fn(17).View;
const FamilyCenterConstants = fn(8342);
({
  FAMILY_CENTER_AGE_VERIFICATION_RESUME_TIMEOUT: metroImportDefault,
  FAMILY_CENTER_LINK_REQUEST_ERROR_EXPERIENCES: closure_8,
  FamilyCenterFailureCode: closure_9,
  FamilyCenterIconType: closure_10,
} = FamilyCenterConstants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
let createStyles = fn(5242);
let obj2 = {
  headerText: { marginTop: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_16 },
  art: { width: 165, height: 119 },
  connectionHeader: null,
  headerIcons: null,
  ellipseGroup: null,
  ellipse: null,
  title: null,
  teenName: null,
  consent: null,
};
let obj3 = { marginTop: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_16 };
obj2.connectionHeader = { alignItems: "center", marginBottom: nativeDefault.space.PX_16 };
let obj4 = { alignItems: "center", marginBottom: nativeDefault.space.PX_16 };
obj2.headerIcons = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  alignSelf: "center",
  padding: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderRadius: nativeDefault.radii.round,
  marginBottom: nativeDefault.space.PX_24,
};
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  alignSelf: "center",
  padding: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderRadius: nativeDefault.radii.round,
  marginBottom: nativeDefault.space.PX_24,
};
obj2.ellipseGroup = { flexDirection: "row", marginHorizontal: nativeDefault.space.PX_12 };
let size = {
  width: 4,
  height: 4,
  marginHorizontal: 2,
  backgroundColor: nativeDefault.colors.ICON_MUTED,
  borderRadius: nativeDefault.radii.round,
};
obj2.ellipse = size;
obj2.title = { textAlign: "center" };
let obj6 = { flexDirection: "row", marginHorizontal: nativeDefault.space.PX_12 };
obj2.teenName = { marginTop: nativeDefault.space.PX_4, textAlign: "center" };
let obj7 = { marginTop: nativeDefault.space.PX_4, textAlign: "center" };
obj2.consent = {
  marginTop: nativeDefault.space.PX_8,
  textAlign: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
};
const gesture = createStyles.createStyles(obj2);
createStyles = fn(5242);
let obj9 = { content: null, textWrapper: null, header: null, description: null, illustration: null };
let obj8 = { marginTop: nativeDefault.space.PX_8, textAlign: "center", paddingHorizontal: nativeDefault.space.PX_16 };
obj9.content = {
  flex: 1,
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
};
obj9.textWrapper = { alignItems: "center" };
let obj11 = {
  flex: 1,
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
};
obj9.header = { marginBottom: nativeDefault.space.PX_8 };
obj9.description = { textAlign: "center" };
const rect = {
  position: "absolute",
  bottom: "100%",
  left: 0,
  right: 0,
  alignItems: "center",
  paddingBottom: nativeDefault.space.PX_24,
};
obj9.illustration = rect;
const value = createStyles.createStyles(obj9);
createStyles = fn(5242);
let obj13 = {
  header: { marginBottom: 8, textAlign: "center" },
  description: { textAlign: "center" },
  ring: null,
  iconContainer: null,
  positive: null,
  negative: null,
};
const size1 = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: 64,
  width: 64,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  marginBottom: 24,
};
obj13.ring = size1;
const size2 = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: 48,
  width: 48,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.STATUS_POSITIVE,
};
obj13.iconContainer = size2;
let obj12 = { marginBottom: nativeDefault.space.PX_8 };
obj13.positive = { backgroundColor: nativeDefault.colors.STATUS_POSITIVE };
let obj14 = { backgroundColor: nativeDefault.colors.STATUS_POSITIVE };
obj13.negative = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
const collapsedCategories = createStyles.createStyles(obj13);
createStyles = fn(5242);
let closure_20 = createStyles.createStyles({ container: { flex: 1, justifyContent: "center", alignItems: "center" } });
createStyles = fn(5242);
let obj17 = {
  content: { flex: 1, flexDirection: "column", alignItems: "center", justifyContent: "center", paddingHorizontal: 32 },
  title: null,
  description: null,
};
let obj16 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
obj17.title = { textAlign: "center", marginBottom: nativeDefault.space.PX_8 };
obj17.description = { textAlign: "center" };
let closure_22 = createStyles.createStyles(obj17);
createStyles = fn(5242);
let obj19 = {
  content: { flex: 1, flexDirection: "column", alignItems: "center", justifyContent: "center", paddingHorizontal: 32 },
  art: null,
  title: null,
  description: null,
};
let obj18 = { textAlign: "center", marginBottom: nativeDefault.space.PX_8 };
obj19.art = { marginBottom: nativeDefault.space.PX_24 };
let obj20 = { marginBottom: nativeDefault.space.PX_24 };
obj19.title = { textAlign: "center", marginBottom: nativeDefault.space.PX_8 };
obj19.description = { textAlign: "center" };
let closure_24 = createStyles.createStyles(obj19);
let obj24 = { headerShown: true, headerLeft: null, headerTitle: null };
const NavigatorHeader = fn(6884);
obj24.headerLeft = NavigatorHeader.getHeaderCloseButton(ModalActionCreatorsDefault.pop);
obj24.headerTitle = function headerTitle() {
  return null;
};
size = fn(2);
let result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterModalRequest.tsx");

export default function FamilyCenterRequestModal(userId) {
  userId = userId.userId;
  const linkCode = userId.linkCode;
  items = [linkCode, userId];
  const memo = noop.useMemo(() => {
    let obj = {};
    const obj2 = {};
    const merged = Object.assign(obj24);
    obj2.render = function render() {
      return closure_2_11(FamilyCenterPrereqLoading, { userId, linkCode });
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.PREREQ_LOADING] = obj2;
    const obj3 = {};
    const merged1 = Object.assign(obj24);
    obj3.render = function render(teenIdentity) {
      teenIdentity = undefined;
      if (teenIdentity != null) {
        teenIdentity = teenIdentity.teenIdentity;
      }
      return closure_1_11(closure_1_25, { teenIdentity });
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.CONFIRM_AGE] = obj3;
    const obj4 = {};
    const merged2 = Object.assign(obj24);
    obj4.render = function render() {
      return closure_1_11(closure_1_26, {});
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.VERIFYING] = obj4;
    const obj5 = {
      headerLeft: NavigatorHeader2.getHeaderCloseButton(ModalActionCreatorsDefault.pop),
      headerShown: true,
      headerTitle() {
        return null;
      },
      render(teenIdentity) {
        const obj = { userId, linkCode, teenIdentity: null };
        teenIdentity = undefined;
        if (teenIdentity != null) {
          teenIdentity = teenIdentity.teenIdentity;
        }
        obj.teenIdentity = teenIdentity;
        return closure_2_11(FamilyCenterModalRequestConfirm, obj);
      },
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.REQUEST] = obj5;
    const obj7 = {};
    const merged3 = Object.assign(obj24);
    obj7.render = function render() {
      return closure_1_11(closure_1_27, {});
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.INVALID_CODE] = obj7;
    const obj8 = {};
    const merged4 = Object.assign(obj24);
    obj8.render = function render() {
      return closure_1_11(closure_1_28, {});
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.MUST_BE_ADULT] = obj8;
    const obj9 = { headerShown: true, headerLeft: null, headerTitle: null, render: null };
    obj9.headerLeft = NavigatorHeader2.getHeaderCloseButton(ModalActionCreatorsDefault.pop);
    obj9.headerTitle = function headerTitle() {
      return null;
    };
    obj9.render = function render() {
      return closure_1_11(closure_1_17, {});
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.SENT] = obj9;
    const obj11 = { headerShown: true, headerLeft: null, headerTitle: null, render: null };
    obj11.headerLeft = NavigatorHeader2.getHeaderCloseButton(ModalActionCreatorsDefault.pop);
    obj11.headerTitle = function headerTitle() {
      return null;
    };
    obj11.render = function render(failureCode) {
      return closure_1_11(closure_1_19, { failureCode: failureCode.failureCode });
    };
    obj[FamilyCenterModalRequestRouting.FamilyCenterModalRequestSections.ERROR] = obj11;
    return obj;
  }, items);
  let obj = {
    initialRouteName: userId(12591).FamilyCenterModalRequestSections.PREREQ_LOADING,
    screens: memo,
    headerBackTitle: null,
  };
  const intl = userId(1113).intl;
  obj.headerBackTitle = intl.string(userId(1113).t["13/7kX"]);
  return closure_11(userId(12145).Modal, obj);
}
export { FamilyCenterModalRequestConfirm };
export { FamilyCenterModalRequestSuccess };
export { FamilyCenterModalRequestError };
