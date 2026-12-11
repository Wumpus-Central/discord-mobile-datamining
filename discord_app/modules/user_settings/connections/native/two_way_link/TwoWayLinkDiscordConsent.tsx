// discord_app/modules/user_settings/connections/native/two_way_link/TwoWayLinkDiscordConsent.tsx
import LoggerDefault from "../../../../debug/Logger.tsx";
import _modDef38 from "../../../../../../_runtime/metro/00038__.js";
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsxs: closure_9, jsx: closure_10 } = jsxProd);
let closure_11 = new LoggerDefault("TwoWayLinkDiscordConsentNative");
const createStyles = fn(5242);
let closure_12 = createStyles.createStyles({ scroller: { alignSelf: "stretch", flexShrink: 1 }, flex: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/connections/native/two_way_link/TwoWayLinkDiscordConsent.tsx",
);

export function TwoWayLinkDiscordConsent(callbackCode) {
  callbackCode = callbackCode.callbackCode;
  _require = callbackCode;
  const callbackState = callbackCode.callbackState;
  const platformType = callbackCode.platformType;
  const onNext = callbackCode.onNext;
  const onError = callbackCode.onError;
  noop = undefined;
  ({ clientId, scopes, redirectUri } = callbackCode);
  const tmp = closure_12();
  const twoWayLinkStyles = require("TwoWayLinkStyles").useTwoWayLinkStyles();
  let obj = require("TwoWayLinkStyles");
  [tmp6, c5] = onError(noop.useState(false), 2);
  const tmp5 = onError(noop.useState(false), 2);
  const route = require("Link").useRoute();
  _require = onNext((arg0) => {
    const _location = arg0;
    c5 = 0;
    c6 = 0;
    c4 = 0;
    return (function* (arg0) {
      if (name === 2) {
        name = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
          name = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              name = 3;
              throw value;
            } else if (arg0 === 2) {
              name = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              platform_type = tmp3;
              closure_1 = tmp5;
              closure_129_0 = undefined;
              closure_129_1 = undefined;
              let status;
              v0 = 1;
              const obj2 = callbackState(platformType[10]);
              c5 = 2;
              name = 1;
              const obj5 = {
                value: obj2.completeTwoWayLink(platform_type, _location.location, _location, closure_1),
                done: false,
              };
              return obj5;
            }
          } else {
            if (1 === tmp8) {
              v0 = 0;
              closure_129_3 = tmp42;
              const _HermesInternal = HermesInternal;
              logger.error("" + platform_type + " link error:", closure_129_3);
              const body = closure_129_3.body;
              let code;
              if (body != null) {
                code = body.code;
              }
              closure_129_1 = code;
              status = closure_129_3.status;
            } else if (arg0 === 1) {
              name = 3;
              throw value;
            } else if (arg0 === 2) {
              v0 = 0;
              name = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              closure_129_0 = value;
              v0 = 0;
            }
            if (null != closure_129_0) {
              tmp42();
            } else {
              const obj7 = { current_step: name.name, platform_type, status_code: null, error_code: null };
              let str1;
              if (status != null) {
                str1 = str4.toString();
              }
              obj7.status_code = str1;
              obj7.error_code = closure_129_1;
              callbackState(platformType[11]).track(constants.ACCOUNT_LINK_FAILED, obj7);
              v0(closure_129_1);
              const obj6 = callbackState(platformType[11]);
              str4 = status;
            }
            name = 3;
          }
        } catch (tmp42) {
          if (tmp4 === v0) {
            name = tmp2;
            throw tmp42;
          } else {
            c5 = tmp;
          }
        }
      }
    })();
  });
  items = [callbackCode, callbackState, platformType, route.name, onNext, onError];
  const callback = noop.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items);
  const tmp9 = callbackState(platformType[12])({
    clientId,
    scopes,
    responseType: "code",
    callback,
    isTrustedName: true,
    isEmbeddedFlow: true,
    redirectUri,
    withBackPressHandler: false,
  });
  const sendAuthorize = tmp9.sendAuthorize;
  const items1 = [sendAuthorize];
  ({ header, body, appDetails } = tmp9);
  let obj3 = { style: twoWayLinkStyles.container, children: null };
  const callback1 = noop.useCallback(() => {
    _modDef38(null != sendAuthorize, "sendAuthorize not available");
    _undefined(true);
    sendAuthorize({ isAuthorized: true });
  }, items1);
  let obj4 = { style: tmp.flex, children: null };
  let obj5 = { style: tmp.scroller, children: null };
  let obj6 = { style: twoWayLinkStyles.body, children: null };
  const items2 = [header];
  let obj7 = { style: twoWayLinkStyles.bodyContent, children: null };
  const items3 = [body, appDetails];
  obj7.children = items3;
  let obj2 = require("Link");
  items2[1] = closure_9(route, obj7);
  obj6.children = items2;
  const items4 = [closure_9(route, obj6)];
  const obj8 = { bottom: true, style: twoWayLinkStyles.footerContainer, children: null };
  let tmp11Result = null != sendAuthorize;
  if (tmp11Result) {
    const obj9 = { style: twoWayLinkStyles.footerButton, children: null };
    const obj10 = { size: "lg", variant: "primary", text: null, onPress: null, loading: null };
    const intl = tmp2(tmp3[17]).intl;
    obj10.text = intl.string(tmp2(tmp3[17]).t.ZN4hkc);
    obj10.onPress = callback1;
    obj10.loading = tmp6;
    obj9.children = closure_10(tmp2(tmp3[16]).Button, obj10);
    tmp11Result = closure_10(tmp12, obj9);
  }
  obj8.children = tmp11Result;
  items4[1] = closure_10(require("common/SafeAreaView").SafeAreaPaddingView, obj8);
  obj5.children = items4;
  obj4.children = closure_9(sendAuthorize, obj5);
  obj3.children = closure_10(callbackState(platformType[14]), obj4);
  return closure_10(route, obj3);
}
