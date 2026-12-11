// discord_app/modules/user_settings/connections/native/two_way_link/TwoWayLinkPreConnect.tsx
import LoggerDefault from "../../../../debug/Logger.tsx";
import DispatcherDefault from "../../../../../Dispatcher.tsx";
import ConnectedAccountsActionCreatorsDefault from "../../../../../actions/ConnectedAccountsActionCreators.tsx";
import TwoWayLinkType from "../../../../../../discord_common/js/shared/shared-constants/TwoWayLinkType.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
let closure_13 = async function _fetchAuthorizeURL() {
  await ConnectedAccountsActionCreatorsDefault.authorize(closure_0, {
    twoWayLinkType: TwoWayLinkType.TwoWayLinkType.MOBILE,
  });
  return value.body.url;
};
const View = fn(17).View;
const Constants = fn(1071);
({ AnalyticEvents: metroImportDefault, WebBrowserType: closure_8 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
let closure_11 = new LoggerDefault("TwoWayLink");
const createStyles = fn(5242);
let closure_12 = createStyles.createStyles({ image: { marginBottom: 32 }, redirect: { marginTop: 8 } });
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/connections/native/two_way_link/TwoWayLinkPreConnect.tsx",
);

export function TwoWayLinkPreConnect(platformType) {
  platformType = platformType.platformType;
  const onError = platformType.onError;
  const onNext = platformType.onNext;
  ({ imgStyle, redirectDestination, autoStart } = platformType);
  ({ img, title, body } = platformType);
  if (autoStart === undefined) {
    autoStart = false;
  }
  asyncGeneratorStep = undefined;
  let route;
  const tmp = closure_12();
  const twoWayLinkStyles = platformType(onNext[10]).useTwoWayLinkStyles();
  let obj = platformType(onNext[10]);
  [tmp6, c4] = autoStart(route.useState(false), 2);
  const tmp5 = autoStart(route.useState(false), 2);
  route = platformType(onNext[11]).useRoute();
  const ref = route.useRef(undefined);
  closure_7 = route.useRef(false);
  const effect = route.useEffect(() => {
    closure_7.current = true;
    return () => {
      closure_1_7.current = false;
    };
  }, []);
  items = [onError, platformType, route.name];
  const onPress = route.useCallback(
    asyncGeneratorStep(async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === v2) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              platformType = tmp7;
              closure_128_0 = undefined;
              state = undefined;
              v2(true);
              c3 = 1;
              v2 = 2;
              c5 = 1;
              const obj5 = {
                value: (function fetchAuthorizeURL() {
                  const self = this;
                  const apply = closure_1_13.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })(platformType),
                done: false,
              };
              return obj5;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_2 = tmp56;
            const obj6 = {
              current_step: closure_129_5.name,
              platform_type: closure_129_0,
              status_code: null,
              error_code: null,
            };
            let str1;
            if (closure_128_2.status != null) {
              str1 = str.toString();
            }
            obj6.status_code = str1;
            const body = closure_128_2.body;
            let code;
            if (body != null) {
              code = body.code;
            }
            obj6.error_code = code;
            tmp3(tmp56[12]).track(constants.ACCOUNT_LINK_FAILED, obj6);
            if (closure_129_7.current) {
              closure_129_4(false);
              closure_129_1();
              c5 = 3;
              const obj7 = { value: undefined, done: true };
              return obj7;
            } else {
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
            const obj3 = tmp3(tmp56[12]);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_128_0 = value;
            c3 = 0;
            if (!closure_129_7.current) {
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              let tmp12 = tmp3(tmp56[13]);
              let getCallbackParamsFromURL = tmp12.openURL;
              let tmp13 = closure_128_0;
              let tmp17 = onPress;
              if (obj.isAndroid()) {
                let IN_APP = tmp17.EXTERNAL;
              } else {
                IN_APP = tmp17.IN_APP;
              }
              const callbackParamsFromURL = getCallbackParamsFromURL(tmp13, IN_APP);
              closure_129_4(false);
              tmp12 = platformType(tmp56[15]);
              getCallbackParamsFromURL = tmp12.getCallbackParamsFromURL;
              state = getCallbackParamsFromURL(closure_128_0).state;
              tmp13 = tmp3(tmp56[16]);
              tmp13(null != state, "Authorize URL state query parameter must be present");
              tmp17 = state;
              closure_129_6.current = state;
              obj = platformType(tmp56[14]);
            }
          }
        } catch (tmp56) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp56;
          } else {
            v2 = tmp;
          }
        }
      }
    }),
    items,
  );
  onError(onNext[17])(() => {
    if (autoStart) {
      callback();
    }
  });
  const items1 = [platformType, onNext];
  const callback1 = route.useCallback((callbackState) => {
    callbackState = callbackState.callbackState;
    if (callbackState === ref.current) {
      const obj = { callbackCode: tmp, callbackState };
      onNext(obj);
    } else {
      const _HermesInternal = HermesInternal;
      logger.warn("" + platformType + " link: received mismatching callback state!");
    }
  }, items1);
  const items2 = [callback1];
  const effect1 = route.useEffect(() => {
    const subscription = DispatcherDefault.subscribe("USER_CONNECTIONS_LINK_CALLBACK", callback1);
    return () => {
      onError(onNext[18]).unsubscribe("USER_CONNECTIONS_LINK_CALLBACK", callback1);
    };
  }, items2);
  let obj3 = { style: twoWayLinkStyles.container, children: null };
  let obj4 = { style: twoWayLinkStyles.content, children: null };
  let obj5 = { source: img, style: null };
  const items3 = [tmp.image];
  let obj2 = platformType(onNext[11]);
  if (imgStyle == null) {
    imgStyle = false;
  }
  items3[1] = imgStyle;
  obj5.style = items3;
  const items4 = [
    callback1(onError(onNext[19]), obj5),
    callback1(platformType(onNext[20]).Text, {
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      style: twoWayLinkStyles.title,
      accessibilityRole: "header",
      children: title,
    }),
    callback1(platformType(onNext[20]).Text, {
      variant: "body-md/medium",
      color: "text-default",
      style: twoWayLinkStyles.body,
      children: body,
    }),
  ];
  let tmp15Result = null != redirectDestination;
  if (tmp15Result) {
    let obj8 = { style: tmp.redirect, variant: "body-sm/medium", color: "text-default", children: null };
    const intl = tmp2(tmp3[21]).intl;
    const obj9 = { redirectUrl: redirectDestination };
    obj8.children = intl.format(tmp2(tmp3[21]).t.XhlYYn, obj9);
    tmp15Result = tmp15(tmp2(tmp3[20]).Text, obj8);
  }
  items4[3] = tmp15Result;
  obj4.children = items4;
  const items5 = [closure_10(ref, obj4)];
  const obj10 = { bottom: true, style: twoWayLinkStyles.footerContainer, children: null };
  const obj11 = { style: twoWayLinkStyles.footerButton, children: null };
  const obj12 = { variant: "primary", size: "lg", text: null, onPress: null, loading: null };
  const intl2 = tmp2(tmp3[21]).intl;
  obj12.text = intl2.string(platformType(onNext[21]).t["3PatSz"]);
  obj12.onPress = onPress;
  obj12.loading = tmp6;
  obj11.children = callback1(platformType(onNext[23]).Button, obj12);
  obj10.children = callback1(ref, obj11);
  items5[1] = callback1(platformType(onNext[22]).SafeAreaPaddingView, obj10);
  obj3.children = items5;
  return closure_10(ref, obj3);
}
