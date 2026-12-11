// discord_app/modules/age_assurance/native/AgeVerificationExpressiveV2Modal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import user from "../../../../discord_common/js/packages/protos/discord_protos/users/v1/user.tsx";
import HelpdeskUtilsDefault from "../../../utils/HelpdeskUtils.tsx";
import AgeVerificationUtils from "../AgeVerificationUtils.tsx";
import AgeVerificationAnalyticsUtils from "../AgeVerificationAnalyticsUtils.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import AgeVerificationActionCreatorsDefault from "../AgeVerificationActionCreators.native.tsx";
import AgeVerificationCustomTab from "AgeVerificationCustomTab.tsx";
import AgeVerificationAuthSession from "AgeVerificationAuthSession.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function startsVerificationRequest(method) {
  let tmp3 = method.method !== user.AgeAssuranceMethod.GOOGLE_WALLET;
  if (tmp3) {
    tmp3 = method.method !== user.AgeAssuranceMethod.OS_SIGNAL;
  }
  return tmp3;
}
function MethodsScreen(onClose) {
  ({ entryPoint, navigation } = onClose);
  _require = navigation;
  onClose = onClose.onClose;
  const modalSessionId = onClose.modalSessionId;
  methods = undefined;
  let onComplete;
  c6 = undefined;
  initiateAgeVerificationV2 = undefined;
  c9 = undefined;
  c10 = undefined;
  closure_11 = undefined;
  const tmp = closure_11();
  const shouldShowExpressiveModalSubtitleAlt =
    require("ShowExpressiveModalSubtitleAltFlag").useShouldShowExpressiveModalSubtitleAlt(
      "age_verification_expressive_v2_modal",
    );
  let obj = require("ShowExpressiveModalSubtitleAltFlag");
  const ageVerificationMethodsV2 = require("useAgeVerificationMethodsV2").useAgeVerificationMethodsV2();
  ({ loading, methods } = ageVerificationMethodsV2);
  ({ footerMessage, outageBannerMessage, refetch, error } = ageVerificationMethodsV2);
  let obj2 = require("useAgeVerificationMethodsV2");
  const availableMethodsV2 = require("AgeVerificationMethodAvailability").useAvailableMethodsV2(methods);
  items = [onComplete, onClose];
  onComplete = onComplete.useCallback(() => {
    if (onComplete != null) {
      tmp();
    }
    onClose();
  }, items);
  let obj3 = require("AgeVerificationMethodAvailability");
  const initiateAgeVerificationV21 = require("useInitiateAgeVerification").useInitiateAgeVerificationV2({
    onComplete,
    entryPoint,
    onMethodUnavailable: refetch,
  });
  ({ rateLimited: c6, initiateAgeVerificationV2 } = initiateAgeVerificationV21);
  closure_8 = onComplete.useRef(false);
  let obj4 = require("useInitiateAgeVerification");
  [c9, c10] = methods(onComplete.useState(null), 2);
  _require = modalSessionId((arg0, arg1) => {
    const navigation = arg0;
    closure_1 = arg1;
    c3 = 0;
    c6 = 0;
    c5 = 0;
    return (function* (arg0, value) {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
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
          c6 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_2 = tmp3;
              if (!ref.current) {
                const obj2 = navigation(onComplete[21]);
                const result = obj2.trackAgeVerificationModalClicked(
                  c3,
                  navigation(onComplete[21]).AgeVerificationModalVersion.EXPRESSIVE_V2,
                  navigation(onComplete[21]).AgeVerificationModalCta.METHOD_SELECT,
                  navigation.method,
                );
                if (memo(navigation)) {
                  const result1 = navigation(onComplete[22]).releaseAgeVerificationCustomTab();
                  const tmp22Result = navigation(onComplete[22]);
                  const result2 = navigation(onComplete[23]).closeAgeVerificationAuthSession();
                  ref.current = true;
                  _undefined(tmp48);
                  c5 = 1;
                  c3 = 2;
                  c6 = 1;
                  const obj5 = { value: initiateAgeVerificationV2(navigation), done: false };
                  return obj5;
                } else {
                  if (navigation.method === navigation(onComplete[7]).AgeAssuranceMethod.GOOGLE_WALLET) {
                    let APP_STORE_VERIFICATION = isAgeVerificationCustomTabOpen.GOOGLE_WALLET_VERIFICATION;
                  } else {
                    APP_STORE_VERIFICATION = isAgeVerificationCustomTabOpen.APP_STORE_VERIFICATION;
                  }
                  navigation.navigate(APP_STORE_VERIFICATION);
                }
              }
              c6 = 3;
            }
          } else if (1 === tmp7) {
            c5 = 0;
            ref.current = false;
            _undefined(null);
            throw closure_4;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c5 = 0;
            ref.current = false;
            _undefined(null);
          }
          c5 = 0;
          ref.current = false;
          _undefined(null);
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp39) {
          closure_4 = tmp39;
          if (tmp4 === c5) {
            c6 = tmp2;
            throw tmp39;
          } else {
            c3 = tmp;
          }
        }
      }
    })();
  });
  const items1 = [navigation, initiateAgeVerificationV2, modalSessionId];
  closure_11 = onComplete.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items1);
  const tmp9 = methods(onComplete.useState(null), 2);
  const isAgeVerificationCustomTabOpen = require("AgeVerificationCustomTab").useIsAgeVerificationCustomTabOpen();
  let obj5 = require("AgeVerificationCustomTab");
  const items2 = [methods];
  const ageVerificationCustomTabCopy = require("AgeVerificationCustomTab").useAgeVerificationCustomTabCopy();
  const memo = onComplete.useMemo(() => {
    let externalWindow;
    const found = methods.find((externalWindow) => null != externalWindow.externalWindow);
    if (found != null) {
      externalWindow = found.externalWindow;
    }
    return externalWindow;
  }, items2);
  const effect = onComplete.useEffect(() => {
    const result = closure_0(onComplete[22]).resumeAgeVerificationCustomTab();
  }, []);
  const items3 = [memo];
  const effect1 = onComplete.useEffect(() => {
    if (null != memo) {
      const result = AgeVerificationCustomTab.setAgeVerificationCustomTabCopy(tmp);
    }
  }, items3);
  const items4 = [onComplete];
  const callback1 = onComplete.useCallback(() => {
    if (obj.isAgeVerified()) {
      if (tmpResult.getIsAgeVerificationCustomTabAwaitingResult()) {
        if (!tmpResult6.getIsAgeVerificationCustomTabOpen()) {
          const result = AgeVerificationCustomTab.releaseAgeVerificationCustomTab();
          callback();
          const tmpResult7 = AgeVerificationCustomTab;
        }
        tmpResult6 = AgeVerificationCustomTab;
      }
      tmpResult = AgeVerificationCustomTab;
      let isAgeVerificationAuthSessionAwaitingResult =
        AgeVerificationAuthSession.getIsAgeVerificationAuthSessionAwaitingResult();
      if (isAgeVerificationAuthSessionAwaitingResult) {
        isAgeVerificationAuthSessionAwaitingResult = !AgeVerificationAuthSession.getIsAgeVerificationAuthSessionOpen();
        const tmpResult9 = AgeVerificationAuthSession;
      }
      if (isAgeVerificationAuthSessionAwaitingResult) {
        const result1 = AgeVerificationAuthSession.closeAgeVerificationAuthSession();
        callback();
        const tmpResult10 = AgeVerificationAuthSession;
      }
      const tmpResult8 = AgeVerificationAuthSession;
    }
    obj = AgeVerificationUtils;
  }, items4);
  const obj6 = require("AgeVerificationCustomTab");
  const watchAgeVerificationStatusChange =
    require("AgeVerificationUtils").useWatchAgeVerificationStatusChange(callback1);
  let obj7 = require("AgeVerificationUtils");
  const isAgeVerificationAuthSessionOpen = require("AgeVerificationAuthSession").useIsAgeVerificationAuthSessionOpen();
  onComplete.useRef(isAgeVerificationCustomTabOpen);
  onComplete.useRef(isAgeVerificationAuthSessionOpen);
  const items5 = [isAgeVerificationCustomTabOpen, callback1];
  const effect2 = onComplete.useEffect(() => {
    let current = ref.current;
    if (current) {
      current = !isAgeVerificationCustomTabOpen;
    }
    if (current) {
      callback1();
    }
    ref.current = isAgeVerificationCustomTabOpen;
  }, items5);
  const items6 = [isAgeVerificationAuthSessionOpen, callback1];
  const effect3 = onComplete.useEffect(() => {
    let current = ref2.current;
    if (current) {
      current = !isAgeVerificationAuthSessionOpen;
    }
    if (current) {
      callback1();
    }
    ref2.current = isAgeVerificationAuthSessionOpen;
  }, items6);
  if (isAgeVerificationCustomTabOpen) {
    const obj9 = { copy: ageVerificationCustomTabCopy };
    let tmp20Result = tmp20(onClose(tmp3[25]), obj9);
  } else {
    const obj10 = { align: "stretch", spacing: 24, style: tmp.container, children: null };
    const items7 = [tmp20(tmp2(tmp3[29]).AgeVerificationSpotIllustration, { width: 150, height: 100 })];
    const obj11 = {
      accessibilityRole: "header",
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      children: tmp2(tmp3[24]).getAgeVerificationGetStartedTitle(entryPoint, true),
    };
    const items8 = [tmp20(tmp2(tmp3[30]).Text, obj11)];
    const obj12 = { variant: "body-md/medium", color: "text-subtle", style: tmp.header, children: null };
    const tmp2Result2 = tmp2(tmp3[24]);
    let fn;
    if (shouldShowExpressiveModalSubtitleAlt) {
      fn = () => {
        AgeVerificationActionCreatorsDefault.openUrl(TRUSTED_PROVIDERS_URL);
        const result = AgeVerificationAnalyticsUtils.trackAgeVerificationModalClicked(
          modalSessionId,
          AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_V2,
          AgeVerificationAnalyticsUtils.AgeVerificationModalCta.TRUSTED_PROVIDERS,
        );
      };
    }
    const obj13 = { align: "center", justify: "center", spacing: 16, children: null };
    const obj14 = { align: "center", justify: "center", spacing: 8, children: null };
    obj12.children = tmp2Result2.getAgeVerificationGetStartedSubtitle(
      entryPoint,
      () => {
        const obj = AgeVerificationActionCreatorsDefault;
        obj.openUrl(HelpdeskUtilsDefault.getArticleURL(HelpdeskArticles.AGE_VERIFICATION_LEARN_MORE));
        const result = AgeVerificationAnalyticsUtils.trackAgeVerificationModalClicked(
          modalSessionId,
          AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_V2,
          AgeVerificationAnalyticsUtils.AgeVerificationModalCta.LEARN_MORE,
        );
      },
      undefined,
      fn,
      true,
    );
    items8[1] = tmp20(tmp2(tmp3[30]).Text, obj12);
    obj14.children = items8;
    items7[1] = c10(tmp2(tmp3[28]).Stack, obj14);
    obj13.children = items7;
    const items9 = [c10(tmp2(tmp3[28]).Stack, obj13), , ,];
    let tmp20Result6 = loading;
    if (loading) {
      const obj15 = {
        align: "center",
        justify: "center",
        style: tmp.loadingContainer,
        children: tmp20(c6, { size: "large" }),
      };
      tmp20Result6 = tmp20(tmp2(tmp3[28]).Stack, obj15);
    }
    items9[1] = tmp20Result6;
    let tmp21Result = !loading;
    if (!loading) {
      let tmp20Result7 = tmp6;
      if (tmp6) {
        tmp20Result7 = null != outageBannerMessage;
      }
      if (tmp20Result7) {
        const obj16 = { type: "warning", message: outageBannerMessage, role: "status" };
        tmp20Result7 = tmp20(tmp2(tmp3[33]).InlineNotice, obj16);
      }
      const items10 = [tmp20Result7, tmp20(onClose(tmp3[34]), {}), ,];
      if (tmp6) {
        items10[2] = !tmp6;
        let tmp20Result8 = tmp6;
        if (tmp6) {
          const obj17 = {
            hasIcons: true,
            children: availableMethodsV2.map((children) => {
              closure_0 = children;
              const method = children.method;
              if (closure_0(onComplete[7]).AgeAssuranceMethod.FACIAL_AGE_ESTIMATION === method) {
                let KeyIcon = tmp(onComplete[8]).VideoSelfieIcon;
              } else if (tmp(onComplete[7]).AgeAssuranceMethod.ID_SELFIE_MATCH === method) {
                KeyIcon = tmp(onComplete[9]).IdCardIcon;
              } else if (tmp(onComplete[7]).AgeAssuranceMethod.GOOGLE_WALLET === method) {
                KeyIcon = tmp(onComplete[10]).GoogleNeutralIcon;
              } else if (tmp(onComplete[7]).AgeAssuranceMethod.OS_SIGNAL === method) {
                if (tmpResult.isIOS()) {
                  let GoogleNeutralIcon = tmp(onComplete[12]).AppleNeutralIcon;
                } else {
                  GoogleNeutralIcon = tmp(onComplete[10]).GoogleNeutralIcon;
                }
                KeyIcon = GoogleNeutralIcon;
                tmpResult = tmp(onComplete[11]);
              } else if (tmp(onComplete[7]).AgeAssuranceMethod.CREDIT_CARD === method) {
                KeyIcon = tmp(onComplete[13]).CreditCardIcon;
              } else if (tmp(onComplete[7]).AgeAssuranceMethod.AGE_KEY === method) {
                KeyIcon = tmp(onComplete[14]).KeyIcon;
              }
              if (null != KeyIcon) {
                const obj = { IconComponent: KeyIcon, variant: "secondary" };
                let tmp4 = _undefined(tmp(onComplete[38]).TableRow.Icon, obj);
                let tmp5 = _undefined;
              } else if (null != children.icon) {
                const obj2 = { icon: children.icon };
                tmp4 = _undefined(onClose(onComplete[39]), obj2);
                tmp5 = _undefined;
              } else {
                const obj3 = { IconComponent: tmp(onComplete[40]).UnknownGameIcon, variant: "secondary" };
                tmp4 = _undefined(tmp(onComplete[38]).TableRow.Icon, obj3);
                tmp5 = _undefined;
              }
              const combined = "" + children.method + "-" + children.vendor;
              if (_undefined === combined) {
                let tmp5Result = tmp5(c6, {});
              } else {
                const obj4 = { size: "md", color: onClose(onComplete[16]).colors.INTERACTIVE_ICON_DEFAULT };
                tmp5Result = tmp5(tmp(onComplete[41]).ChevronSmallRightIcon, obj4);
              }
              const obj5 = {
                trailing: tmp5Result,
                disabled: null,
                icon: null,
                label: null,
                subLabel: null,
                onPress: null,
              };
              let tmp14 = null != _undefined;
              if (!tmp14) {
                let tmp15 = c6;
                if (c6) {
                  let tmp16 = children.method !== tmp(onComplete[7]).AgeAssuranceMethod.GOOGLE_WALLET;
                  if (tmp16) {
                    tmp16 = children.method !== tmp(onComplete[7]).AgeAssuranceMethod.OS_SIGNAL;
                  }
                  tmp15 = tmp16;
                }
                tmp14 = tmp15;
              }
              obj5.disabled = tmp14;
              obj5.icon = tmp4;
              obj5.label = children.title;
              items = [
                tmp5(closure_0(onComplete[30]).Text, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: children.description,
                }),
              ];
              let tmp5Result2 = null != children.providedBy;
              if (tmp5Result2) {
                const obj7 = { variant: "body-sm/normal", color: "text-muted", children: children.providedBy };
                tmp5Result2 = tmp5(tmp(onComplete[30]).Text, obj7);
              }
              items[1] = tmp5Result2;
              obj5.subLabel = _undefined(closure_0(onComplete[28]).Stack, {
                direction: "vertical",
                spacing: 4,
                children: items,
              });
              obj5.onPress = function onPress() {
                return closure_11(closure_0, combined);
              };
              return tmp5(closure_0(onComplete[38]).TableRow, obj5, combined);
            }),
          };
          tmp20Result8 = tmp20(tmp2(tmp3[37]).TableRowGroup, obj17);
        }
        const obj18 = { direction: "vertical", spacing: 12, children: null };
        items10[3] = tmp20Result8;
        obj18.children = items10;
        tmp21Result = tmp21(tmp2(tmp3[28]).Stack, obj18);
      } else {
        const obj19 = { style: tmp.emptyContainer, children: null };
        let string = tmp2(tmp3[35]).intl;
        let string2 = string.string;
        let tmp20Result9 = tmp29(tmp3[36]);
        const obj20 = {
          type: "critical",
          message: string2(error ? tmp20Result9.Bkmk4Y : tmp20Result9.cR6336),
          role: "alert",
          action: null,
        };
        const obj21 = { text: null, onPress: null };
        const intl = tmp2(tmp3[35]).intl;
        string = intl.string;
        string2 = string(tmp29(tmp3[36]).hDvmYP);
        obj21.text = string2;
        obj21.onPress = refetch;
        obj20.action = obj21;
        tmp20Result9 = tmp20(tmp2(tmp3[33]).InlineNotice, obj20);
        obj19.children = tmp20Result9;
        tmp20(tmp2(tmp3[28]).Stack, obj19);
      }
    }
    items9[2] = tmp21Result;
    let tmp20Result11 = !loading;
    if (!loading) {
      tmp20Result11 = tmp6;
    }
    if (tmp20Result11) {
      tmp20Result11 = null != footerMessage;
    }
    if (tmp20Result11) {
      const obj22 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.footer, children: footerMessage };
      tmp20Result11 = tmp20(tmp2(tmp3[30]).Text, obj22);
    }
    const obj23 = { children: null };
    const obj24 = { children: null };
    items9[3] = tmp20Result11;
    obj10.children = items9;
    obj24.children = c10(tmp2(tmp3[28]).Stack, obj10);
    obj23.children = tmp20(tmp2(tmp3[27]).ModalContent, obj24);
    tmp20Result = tmp20(tmp2(tmp3[26]).ModalScreen, obj23);
    const tmp2Result = tmp2(tmp3[24]);
  }
  return tmp20Result;
}
const ActivityIndicator = fn(17).ActivityIndicator;
const TRUSTED_PROVIDERS_URL = fn(5897).TRUSTED_PROVIDERS_URL;
const HelpdeskArticles = fn(1071).HelpdeskArticles;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  headerStyle: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, shadowColor: "transparent" },
  container: { alignSelf: "stretch" },
  header: { textAlign: "center" },
  loadingContainer: null,
  emptyContainer: null,
  footer: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, shadowColor: "transparent" };
obj2.loadingContainer = { marginTop: nativeDefault.space.PX_24 };
let obj4 = { marginTop: nativeDefault.space.PX_24 };
obj2.emptyContainer = { marginTop: nativeDefault.space.PX_24 };
obj2.footer = { textAlign: "center" };
let closure_11 = createStyles.createStyles(obj2);
const constants = {
  METHODS: "METHODS",
  GOOGLE_WALLET_VERIFICATION: "GOOGLE_WALLET_VERIFICATION",
  APP_STORE_VERIFICATION: "APP_STORE_VERIFICATION",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationExpressiveV2Modal.tsx");

export default function AgeVerificationExpressiveV2Modal(entryPoint) {
  entryPoint = entryPoint.entryPoint;
  const onClose = entryPoint.onClose;
  const onComplete = entryPoint.onComplete;
  const tmp = closure_11();
  closure_3 = tmp;
  const memo = noop.useMemo(() => entryPoint(onComplete[46]).v4(), []);
  items = [tmp, memo, entryPoint, onClose, onComplete];
  const items1 = [memo, entryPoint];
  const memo1 = noop.useMemo(() => {
    const modalSessionId = memo;
    closure_2 = onClose;
    function closeModal() {
      onClose(onComplete[42]).pop();
      closure_2();
    }
    const obj = {};
    const obj2 = {
      headerStyle: onComplete.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: NavigatorHeader.getHeaderCloseButton(closeModal),
      render(arg0, navigation) {
        return closure_2_9(MethodsScreen, { entryPoint, navigation, onClose: closeModal, onComplete, modalSessionId });
      },
    };
    obj[constants.METHODS] = obj2;
    const obj4 = {
      headerStyle: onComplete.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: null,
      render: null,
    };
    obj4.headerLeft = NavigatorHeader.getHeaderBackButton();
    obj4.render = function render() {
      return closure_2_9(onClose(onComplete[44]), { onClose: closeModal, onComplete, modalSessionId });
    };
    obj[constants.GOOGLE_WALLET_VERIFICATION] = obj4;
    const obj6 = {
      headerStyle: onComplete.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: null,
      render: null,
    };
    obj6.headerLeft = NavigatorHeader.getHeaderBackButton();
    obj6.render = function render() {
      return closure_2_9(onClose(onComplete[45]), { onClose: closeModal, modalSessionId });
    };
    obj[constants.APP_STORE_VERIFICATION] = obj6;
    return obj;
  }, items);
  const effect = noop.useEffect(() => {
    const result = AgeVerificationAnalyticsUtils.trackAgeVerificationModalViewed(
      memo,
      AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_V2,
      entryPoint,
    );
  }, items1);
  let obj = { screens: memo1, initialRouteName: constants.METHODS, headerBackTitle: null };
  const intl = entryPoint(onComplete[35]).intl;
  obj.headerBackTitle = intl.string(entryPoint(onComplete[35]).t["13/7kX"]);
  return closure_9(entryPoint(onComplete[47]).Navigator, obj);
}
