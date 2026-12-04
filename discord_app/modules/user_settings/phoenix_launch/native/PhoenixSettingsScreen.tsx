// discord_app/modules/user_settings/phoenix_launch/native/PhoenixSettingsScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import PremiumFeaturesCards from "../../premium/native/PremiumFeaturesCards.tsx";
import openPremiumModalDefault from "../../../premium/native/openPremiumModal.tsx";
import switchToPhoenix from "switchToPhoenix.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

const require = globalThis.__r;
const switchToPhoenixDefault = switchToPhoenix;

require = fn;
function openNitroUpgrade() {
  const obj = {
    analyticsLocation: { section: AnalyticsSections.SETTINGS_PHOENIX },
    analyticsLocations: null,
    premiumFeatureCardOrder: null,
  };
  items = [AnalyticsLocationDefault.USER_SETTINGS];
  obj.analyticsLocations = items;
  obj.premiumFeatureCardOrder = PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING;
  openPremiumModalDefault(obj);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const AnalyticsSections = fn(1071).AnalyticsSections;
const PremiumTypes = fn(1391).PremiumTypes;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5218);
let obj2 = {
  container: { flex: 1 },
  content: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24 },
  badge: { alignSelf: "flex-start" },
  heading: { maxWidth: 281 },
};
let closure_13 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixSettingsScreen.tsx");

export default function PhoenixSettingsScreen() {
  const tmp = closure_13();
  _require = tmp;
  bottom = bottom(1633)().bottom;
  items = [tmp.content, bottom];
  const memo = noop.useMemo(() => {
    items = [closure_0.content, { paddingBottom: bottom + nativeDefault.space.PX_16 }];
    return items;
  }, items);
  const requiresNitro = bottom(17681).useConfig(
    { location: "PhoenixSettingsScreen" },
    { autoTrackExposure: false },
  ).requiresNitro;
  let obj2 = bottom(17681);
  const items1 = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items1, () =>
    closure_0(dependencyMap[21]).isPremium(currentUser.getCurrentUser(), TIER_2.TIER_2),
  );
  let obj3 = require("initialize");
  const shouldLaunchPhoenix = require("PhoenixLaunchState").useShouldLaunchPhoenix();
  let obj4 = require("PhoenixLaunchState");
  const isPhoenixRolloutForced = require("PhoenixLaunchState").useIsPhoenixRolloutForced();
  const obj5 = require("PhoenixLaunchState");
  [tmp10, dependencyMap] = noop.useState(false);
  _require = callback(function* (arg0) {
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
        return { value: "JSON", done: null };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp3;
            v2(true);
            c4 = 1;
            v2 = 2;
            c5 = 1;
            const obj4 = { value: closure_0(), done: false };
            return obj4;
          }
        } else if (1 === tmp7) {
          c4 = 0;
          v2(false);
          throw closure_3;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          v2(false);
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c4 = 0;
          v2(false);
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp22) {
        closure_3 = tmp22;
        if (tmp4 === c4) {
          c5 = tmp2;
          throw tmp22;
        } else {
          v2 = tmp;
        }
      }
    }
  });
  callback = noop.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, []);
  let tmp12 = !requiresNitro;
  if (requiresNitro) {
    tmp12 = stateFromStores;
  }
  const items2 = [callback];
  const items3 = [callback];
  const callback1 = noop.useCallback(() => callback(switchToPhoenixDefault), items2);
  const obj6 = { title: null, body: null, note: null, action: null };
  const callback2 = noop.useCallback(() => callback(switchToPhoenix.cancelSwitchToPhoenix), items3);
  const intl = tmp5(1113).intl;
  const string = intl.string;
  const tmp2Result = bottom(4850);
  if (tmp12) {
    obj6.title = string(tmp2Result["zq7l/x"]);
    const intl4 = tmp5(1113).intl;
    const tmp5Result = tmp5(1381);
    const tmp2Result2 = tmp2(4850);
    obj6.note = intl4.string(tmp5(1381).isAndroid() ? tmp2Result2.IJohaD : tmp2Result2.sDKQNC);
    if (shouldLaunchPhoenix) {
      const obj7 = { variant: "secondary", text: null, loading: null, onPress: null };
      const intl6 = tmp5(1113).intl;
      obj7.text = intl6.string(tmp2(4850).TUZMAM);
      obj7.loading = tmp10;
      obj7.onPress = callback2;
      let obj8 = obj7;
    } else {
      obj8 = { variant: "primary", text: null, loading: null, onPress: null };
      const intl5 = tmp5(1113).intl;
      obj8.text = intl5.string(tmp2(4850).vVxb4Y);
      obj8.loading = tmp10;
      obj8.onPress = callback1;
    }
    obj6.action = closure_11(tmp5(5750).Button, obj8);
    const isAndroidResult = tmp5(1381).isAndroid();
  } else {
    obj6.title = string(tmp2Result.y9iUhJ);
    const intl2 = tmp5(1113).intl;
    obj6.body = intl2.string(tmp2(4850)["4AA4MK"]);
    const obj9 = { variant: "expressive", icon: tmp2(8569), text: null, onPress: null };
    const intl3 = tmp5(1113).intl;
    obj9.text = intl3.string(tmp2(4850).SdwcaZ);
    obj9.onPress = openNitroUpgrade;
    obj6.action = closure_11(tmp5(5750).Button, obj9);
    ({ body, note } = obj6);
    const obj10 = { style: tmp.container, contentContainerStyle: memo, children: null };
    ({ title, action } = obj6);
    const obj11 = { spacing: tmp2(575).space.PX_16, children: null };
    const obj12 = { style: tmp.badge, children: null };
    const obj13 = { type: null, variant: "primary", icon: null };
    const obj14 = { text: null };
    const intl7 = tmp5(1113).intl;
    obj14.text = intl7.string(tmp2(4850)["V9mMV+"]);
    obj13.type = obj14;
    obj13.icon = tmp5(17511).BeakerIcon;
    obj12.children = closure_11(tmp5(6840).Badge, obj13);
    const items4 = [closure_11(closure_7, obj12), ,];
    const obj15 = { spacing: tmp2(575).space.PX_8, children: null };
    const obj16 = { variant: "display-sm", style: tmp.heading, children: title };
    const items5 = [closure_11(tmp5(5736).Heading, obj16), ,];
    const obj17 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const intl8 = tmp5(1113).intl;
    obj17.children = intl8.string(tmp2(4850).yfoIbN);
    items5[1] = closure_11(tmp5(5736).Text, obj17);
    let tmp16Result = null;
    if (null != body) {
      const obj18 = { variant: "body-sm/medium", color: "text-subtle", children: body };
      tmp16Result = closure_11(tmp5(5736).Text, obj18);
    }
    items5[2] = tmp16Result;
    obj15.children = items5;
    items4[1] = closure_12(tmp5(5735).Stack, obj15);
    const obj19 = { spacing: tmp2(575).space.PX_12, children: null };
    let tmp29 = null;
    if (!isPhoenixRolloutForced) {
      tmp29 = action;
    }
    const items6 = [tmp29];
    let tmp16Result2 = null;
    if (null != note) {
      const obj20 = { variant: "body-xs/normal", color: "text-subtle", children: note };
      tmp16Result2 = closure_11(tmp5(5736).Text, obj20);
    }
    items6[1] = tmp16Result2;
    obj19.children = items6;
    items4[2] = closure_12(tmp5(5735).Stack, obj19);
    obj11.children = items4;
    obj10.children = closure_12(tmp5(5735).Stack, obj11);
    return closure_11(closure_6, obj10);
  }
  const tmp9 = _slicedToArray(noop.useState(false), 2);
}
