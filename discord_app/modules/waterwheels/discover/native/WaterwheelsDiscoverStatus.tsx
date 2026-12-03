// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverStatus.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import DiscoverFeedSkeletonDefault from "DiscoverFeedSkeleton.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_24,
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
};
obj2.copy = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.centered = { textAlign: "center" };
let obj4 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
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

export default function WaterwheelsDiscoverStatus(onRetry) {
  ({ status, retryAfterAt } = onRetry);
  const tmp = closure_7();
  items = [retryAfterAt];
  [][0] = retryAfterAt;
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
  if ("loading" === status) {
    let tmp10Result = hasOwnProperty(DiscoverFeedSkeletonDefault, {});
  } else {
    const obj2 = { style: tmp.container, accessibilityLiveRegion: "polite", children: null };
    const obj3 = { style: tmp.copy, children: null };
    const obj4 = { variant: "heading-sm/semibold", color: "text-strong", style: tmp.centered, children: null };
    const intl3 = util.intl;
    const tmp17 = _modDef2711;
    if ("empty" === status) {
      let vtx6nV = tmp17.gv4HTM;
      let tmp4 = importDefault;
    } else {
      vtx6nV = tmp17.vtx6nV;
      tmp4 = importDefault;
    }
    obj4.children = intl3.string(vtx6nV);
    const items1 = [hasOwnProperty(Text_Text.Heading, obj4)];
    let tmp12Result = null;
    if ("empty" === status) {
      const obj = { variant: "body-sm/normal", color: "text-subtle", style: tmp.centered, children: null };
      const intl = util.intl;
      obj.children = intl.string(tmp4(2711)["9KIqrW"]);
      tmp12Result = hasOwnProperty(Text_Text.Text, obj);
    }
    items1[1] = tmp12Result;
    obj3.children = items1;
    const items2 = [timestampProducer(View, obj3)];
    const obj5 = { size: "sm", variant: "secondary", text: null, onPress: null, disabled: null };
    const intl2 = util.intl;
    obj5.text = intl2.string(tmp4(2711).DClDU4);
    obj5.onPress = onRetry.onRetry;
    obj5.disabled = tmp3;
    items2[1] = hasOwnProperty(components_Button_Button.Button, obj5);
    obj2.children = items2;
    tmp10Result = timestampProducer(View, obj2);
  }
  return tmp10Result;
}
export function WaterwheelsDiscoverRefreshError(retryAfterAt) {
  retryAfterAt = retryAfterAt.retryAfterAt;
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
  const obj = { style: tmp.banner, accessibilityLiveRegion: "polite", children: null };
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
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.bannerText, children: null };
  const intl = util.intl;
  obj2.children = intl.string(_modDef2711["4O8kV0"]);
  const items2 = [hasOwnProperty(Text_Text.Text, obj2)];
  const obj3 = { size: "sm", variant: "secondary", text: null, onPress: null, disabled: null };
  const intl2 = util.intl;
  obj3.text = intl2.string(_modDef2711.DClDU4);
  obj3.onPress = retryAfterAt.onRetry;
  obj3.disabled = syncExternalStore;
  items2[1] = hasOwnProperty(components_Button_Button.Button, obj3);
  obj.children = items2;
  return timestampProducer(View, obj);
}
