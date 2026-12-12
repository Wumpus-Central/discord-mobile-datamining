// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverStatus.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import _modDef2689 from "../../Waterwheels.messages.js";
import AccessibilityAnnouncer4 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingVertical: nativeDefault.space.PX_48,
  },
  copy: null,
  centered: null,
  banner: null,
  bannerText: null,
};
let obj3 = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_24,
  paddingVertical: nativeDefault.space.PX_48,
};
obj2.copy = { alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.centered = { textAlign: "center" };
let obj4 = { alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.banner = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_8,
};
obj2.bannerText = { flex: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverStatus.tsx");

export default function WaterwheelsDiscoverStatus(status) {
  status = status.status;
  const visible = status.visible;
  const visibilityInitialized = status.visibilityInitialized;
  const retryAfterAt = status.retryAfterAt;
  noop = undefined;
  const tmp = closure_7();
  items = [retryAfterAt];
  const items1 = [retryAfterAt];
  const callback = noop.useCallback(() => {
    let tmp2 = null != retryAfterAt;
    if (tmp2) {
      tmp2 = retryAfterAt > 0;
    }
    if (tmp2) {
      const _Date = Date;
      tmp2 = retryAfterAt > Date.now();
    }
    return tmp2;
  }, items);
  const syncExternalStore = noop.useSyncExternalStore(
    noop.useCallback((fn) => {
      closure_0 = fn;
      function checkDeadline() {
        let num = retryAfterAt;
        if (retryAfterAt == null) {
          num = 0;
        }
        const diff = num - Date.now();
        if (diff > 0) {
          const _setTimeout = setTimeout;
          const _Math = Math;
          const timeout = setTimeout(checkDeadline, Math.min(diff, 2147483647));
        } else {
          closure_0();
        }
      }
      let num = closure_0;
      if (closure_0 == null) {
        num = 0;
      }
      let diff = num - Date.now();
      if (diff > 0) {
        let _setTimeout = setTimeout;
        let _Math = Math;
        let timeout = setTimeout(checkDeadline, Math.min(diff, 2147483647));
      } else {
        fn();
      }
      return () => clearTimeout(closure_1);
    }, items1),
    callback,
  );
  noop = noop.useRef(visible);
  const items2 = [visible];
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_3.current = visible;
  }, items2);
  const items3 = [status, visibilityInitialized];
  const effect = noop.useEffect(() => {
    let current = PlatformUtils.isIOS() && visibilityInitialized;
    if (current) {
      current = ref.current;
    }
    if (current) {
      if ("loading" === retryAfterAt) {
        const AccessibilityAnnouncer3 = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl4 = util.intl;
        AccessibilityAnnouncer3.announce(intl4.string(_modDef2689["71GnER"]), "polite");
      } else if ("error" === tmp4) {
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl2 = util.intl;
        items = [intl2.string(_modDef2689.vtx6nV)];
        const intl3 = util.intl;
        items[1] = intl3.string(_modDef2689["9KIqrW"]);
        AccessibilityAnnouncer2.announce(items.join(", "), "polite");
      } else {
        const AccessibilityAnnouncer = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl = util.intl;
        AccessibilityAnnouncer.announce(intl.string(_modDef2689["9KIqrW"]), "polite");
      }
    }
  }, items3);
  if ("loading" === status) {
    let tmp19Result = closure_5(visible(visibilityInitialized[9]), {});
  } else {
    const obj2 = { style: tmp.container, accessibilityLiveRegion: "polite", children: null };
    const obj3 = { style: tmp.copy, children: null };
    let tmp10 = null;
    if ("error" === status) {
      let obj = { variant: "heading-sm/semibold", color: "text-strong", style: tmp.centered, children: null };
      let intl = retryAfterAt(visibilityInitialized[7]).intl;
      obj.children = intl.string(visible(visibilityInitialized[8]).vtx6nV);
      tmp10 = closure_5(retryAfterAt(visibilityInitialized[10]).Heading, obj);
    }
    const items4 = [tmp10];
    const obj4 = { variant: "body-sm/normal", color: "text-default", style: tmp.centered, children: null };
    let intl2 = retryAfterAt(visibilityInitialized[7]).intl;
    obj4.children = intl2.string(visible(visibilityInitialized[8])["9KIqrW"]);
    items4[1] = closure_5(retryAfterAt(visibilityInitialized[10]).Text, obj4);
    obj3.children = items4;
    const items5 = [closure_6(View, obj3)];
    const obj5 = { size: "sm", variant: "primary", text: null, onPress: null, disabled: null };
    let intl3 = retryAfterAt(visibilityInitialized[7]).intl;
    obj5.text = intl3.string(retryAfterAt(visibilityInitialized[7]).t["7NqTJn"]);
    obj5.onPress = status.onRetry;
    obj5.disabled = syncExternalStore;
    items5[1] = closure_5(retryAfterAt(visibilityInitialized[11]).Button, obj5);
    obj2.children = items5;
    tmp19Result = closure_6(View, obj2);
  }
  return tmp19Result;
}
export function WaterwheelsDiscoverRefreshError(visible) {
  visible = visible.visible;
  const visibilityInitialized = visible.visibilityInitialized;
  const retryAfterAt = visible.retryAfterAt;
  const tmp = closure_7();
  items = [retryAfterAt];
  const items1 = [retryAfterAt];
  const callback = noop.useCallback(() => {
    let tmp2 = null != retryAfterAt;
    if (tmp2) {
      tmp2 = retryAfterAt > 0;
    }
    if (tmp2) {
      const _Date = Date;
      tmp2 = retryAfterAt > Date.now();
    }
    return tmp2;
  }, items);
  const syncExternalStore = noop.useSyncExternalStore(
    noop.useCallback((fn) => {
      closure_0 = fn;
      function checkDeadline() {
        let num = retryAfterAt;
        if (retryAfterAt == null) {
          num = 0;
        }
        const diff = num - Date.now();
        if (diff > 0) {
          const _setTimeout = setTimeout;
          const _Math = Math;
          const timeout = setTimeout(checkDeadline, Math.min(diff, 2147483647));
        } else {
          closure_0();
        }
      }
      let num = closure_0;
      if (closure_0 == null) {
        num = 0;
      }
      let diff = num - Date.now();
      if (diff > 0) {
        let _setTimeout = setTimeout;
        let _Math = Math;
        let timeout = setTimeout(checkDeadline, Math.min(diff, 2147483647));
      } else {
        fn();
      }
      return () => clearTimeout(closure_1);
    }, items1),
    callback,
  );
  dependencyMap = noop.useRef(visible);
  const items2 = [visible];
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_2.current = retryAfterAt;
  }, items2);
  const items3 = [visibilityInitialized];
  const effect = noop.useEffect(() => {
    let current = PlatformUtils.isIOS() && visibilityInitialized;
    if (current) {
      current = ref.current;
    }
    if (current) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer4.AccessibilityAnnouncer;
      const intl = util.intl;
      AccessibilityAnnouncer.announce(intl.string(_modDef2689["4O8kV0"]), "polite");
    }
  }, items3);
  let obj = { style: tmp.banner, accessibilityLiveRegion: "polite", children: null };
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.bannerText, children: null };
  let intl = retryAfterAt(1113).intl;
  obj2.children = intl.string(visibilityInitialized(2689)["4O8kV0"]);
  const items4 = [closure_5(retryAfterAt(5762).Text, obj2)];
  const obj3 = { size: "sm", variant: "secondary", text: null, onPress: null, disabled: null };
  const intl2 = retryAfterAt(1113).intl;
  obj3.text = intl2.string(retryAfterAt(1113).t["7NqTJn"]);
  obj3.onPress = visible.onRetry;
  obj3.disabled = syncExternalStore;
  items4[1] = closure_5(retryAfterAt(5776).Button, obj3);
  obj.children = items4;
  return closure_6(View, obj);
}
