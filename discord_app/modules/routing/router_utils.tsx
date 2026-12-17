// discord_app/modules/routing/router_utils.tsx
import LoggerDefault from "../debug/Logger.tsx";
import ComponentDispatchUtils from "../../utils/ComponentDispatchUtils.tsx";
import RoutingSources from "RoutingSources.tsx";
import Constants from "../../Constants.tsx";
import _extends_mod from "../../../_runtime/metro/01101__.js";
import size from "../../../_runtime/metro/00002__.js";

function transitionTo(CHANNELResult, source) {
  closure_0 = CHANNELResult;
  let tmp = typeof CHANNELResult !== "string";
  if (typeof CHANNELResult === "string") {
    tmp = !items.some((item) => ME.startsWith(item));
  }
  let flag = !tmp;
  if (!tmp) {
    const _HermesInternal = HermesInternal;
    logger.log("" + "assign" + " - route to external path " + CHANNELResult);
    const _window = window;
    const _Event = Event;
    const event = new Event("beforeunload");
    window.dispatchEvent(event);
    const _window2 = window;
    const _location = window.location;
    _location.assign(CHANNELResult);
    flag = true;
  }
  if (!flag) {
    const _URL = URL;
    const _window3 = window;
    const _HermesInternal2 = HermesInternal;
    const uRL = new URL(CHANNELResult, "https:" + window.GLOBAL_ENV.WEBAPP_ENDPOINT);
    const obj = { pathname: null, search: null, hash: null };
    ({ pathname: obj.pathname, search: obj.search, hash: obj.hash } = uRL);
    const merged = Object.assign(source);
    const _HermesInternal3 = HermesInternal;
    logger.log("transitionTo - Transitioning to " + CHANNELResult);
    source = undefined;
    if (source != null) {
      source = source.source;
    }
    sourceLocationStack = undefined;
    if (source != null) {
      sourceLocationStack = source.sourceLocationStack;
    }
    let tmp26Result;
    if (global != null) {
      tmp26Result = tmp26(obj, _extends.location.pathname);
    }
    if (tmp26Result == null) {
      tmp26Result = obj;
    }
    const _location2 = _extends.location;
    let tmp29 = _location2.pathname === tmp26Result.pathname;
    if (tmp29) {
      const search = tmp26Result.search;
      let str9 = "";
      if (null != search) {
        str9 = "";
        if ("" !== search) {
          str9 = "";
          if (search !== "?") {
            let text = search;
            if (!search.startsWith("?")) {
              text = `?${search}`;
            }
            str9 = text;
          }
        }
      }
      tmp29 = _location2.search === str9;
    }
    if (tmp29) {
      const hash = tmp26Result.hash;
      let str12 = "";
      if (null != hash) {
        str12 = "";
        if ("" !== hash) {
          str12 = "";
          if (hash !== "#") {
            let text1 = hash;
            if (!hash.startsWith("#")) {
              text1 = `#${hash}`;
            }
            str12 = text1;
          }
        }
      }
      tmp29 = _location2.hash === str12;
    }
    if (tmp29) {
      const replaced = _extends.replace(tmp26Result);
    } else {
      if (tmp26Result !== obj) {
        _extends.push(tmp26Result);
      } else if (null != source) {
        _extends.push(obj);
      }
      _extends.push(CHANNELResult);
    }
    c3 = source;
  }
}
({ Routes: hasOwnProperty, PageAnalyticsLocations: closure_6, ComponentActions: metroImportDefault } = Constants);
const logger = new LoggerDefault("Routing/Utils");
const items = [Constants.RelativeMarketingURLs.DEVELOPER_PORTAL];
const set = new Set();
let _extends = _extends_mod;
_extends = _extends.createMemoryHistory();
let closure_12 = _extends.listen((arg0, arg1) => {
  if ("REPLACE" !== arg1) {
    closure_12();
  }
});
const result = size.fileFinishedImporting("modules/routing/router_utils.tsx");

export function addNavigationBlocker(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
export function shouldNavigate() {
  const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
  return !ComponentDispatch.hasSubscribers(constants2.MODAL_CLOSE);
}
export function setChannelRouteRewriter(arg0) {
  global = arg0;
}
export { transitionTo };
export function transitionToGuild(guildId, channelId, messageId, source) {
  logger.log("transitionToGuild - Transitioning to " + JSON.stringify({ guildId, channelId, messageId }));
  transitionTo(hasOwnProperty.CHANNEL(guildId, channelId, messageId), source);
}
export function currentRouteHasBackNavigation() {
  let hasItem = null != c3;
  if (hasItem) {
    const ChannelBackNavigationSources = RoutingSources.ChannelBackNavigationSources;
    hasItem = ChannelBackNavigationSources.has(c3);
  }
  return hasItem;
}
export function replaceWith(ME, state, arg2) {
  let tmp = typeof ME !== "string";
  if (typeof ME === "string") {
    tmp = !items.some((item) => ME.startsWith(item));
  }
  let flag = !tmp;
  if (!tmp) {
    const _HermesInternal = HermesInternal;
    logger.log("" + "replace" + " - route to external path " + ME);
    const _window = window;
    const _Event = Event;
    const event = new Event("beforeunload");
    window.dispatchEvent(event);
    const _window2 = window;
    const replaced = window.location.replace(ME);
    flag = true;
    const str5 = window.location;
  }
  if (!flag) {
    const _HermesInternal2 = HermesInternal;
    logger.log("Replacing route with " + ME);
    if (typeof ME === "string") {
      const replaced1 = _extends.replace(ME, state);
    } else {
      const replaced2 = _extends.replace(ME);
    }
    c3 = arg2;
  }
}
export function getHistory() {
  return _extends;
}
export function getLastRouteChangeSource() {
  return c3;
}
export function getLastRouteChangeSourceLocationStack() {
  return sourceLocationStack;
}
export function isValidFingerprintRoute(arg0) {
  return true;
}
export function getFingerprintLocation(arg0) {
  let ACCOUNT_REVERT = arg0;
  if (null == arg0) {
    let str = _extends.location.pathname;
    if (str == null) {
      str = "";
    }
    ACCOUNT_REVERT = str;
  }
  if (ACCOUNT_REVERT.startsWith(hasOwnProperty.LOGIN)) {
    ACCOUNT_REVERT = constants.LOGIN;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.REGISTER)) {
    ACCOUNT_REVERT = constants.REGISTER;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.INVITE(""))) {
    ACCOUNT_REVERT = constants.INVITE;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.VERIFY)) {
    ACCOUNT_REVERT = constants.VERIFY;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.DISABLE_EMAIL_NOTIFICATIONS)) {
    ACCOUNT_REVERT = constants.DISABLE_EMAIL_NOTIFICATIONS;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS)) {
    ACCOUNT_REVERT = constants.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.REJECT_IP)) {
    ACCOUNT_REVERT = constants.REJECT_IP;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.REJECT_MFA)) {
    ACCOUNT_REVERT = constants.REJECT_MFA;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.AUTHORIZE_IP)) {
    ACCOUNT_REVERT = constants.AUTHORIZE_IP;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.AUTHORIZE_PAYMENT)) {
    ACCOUNT_REVERT = constants.AUTHORIZE_PAYMENT;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.RESET)) {
    ACCOUNT_REVERT = constants.RESET;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.REPORT)) {
    ACCOUNT_REVERT = constants.REPORT;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.REPORT_SECOND_LOOK)) {
    ACCOUNT_REVERT = constants.REPORT_SECOND_LOOK;
  } else if (ACCOUNT_REVERT.startsWith(hasOwnProperty.ACCOUNT_REVERT(""))) {
    ACCOUNT_REVERT = constants.ACCOUNT_REVERT;
  }
  return ACCOUNT_REVERT;
}
export function hasNavigated() {
  return false;
}
export function back() {
  const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
  if (!hasSubscribersResult) {
    c3 = null;
    _extends.goBack();
  }
  hasSubscribersResult = ComponentDispatch.hasSubscribers(constants2.MODAL_CLOSE);
}
export function forward() {
  const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
  if (!hasSubscribersResult) {
    c3 = null;
    _extends.goForward();
  }
  hasSubscribersResult = ComponentDispatch.hasSubscribers(constants2.MODAL_CLOSE);
}
