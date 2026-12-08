// discord_app/modules/premium/roadblocks/native/views/PremiumFeatureUpsell.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import ConstantsIOS from "../../../../../ConstantsIOS.tsx";
import native from "../../../../../design/void/native.tsx";
import AnalyticsUtilsDefault from "../../../../../utils/AnalyticsUtils.tsx";
import PremiumUtils from "../../../../../utils/PremiumUtils.tsx";
import LinearGradientDefault from "../../../../../../_runtime/05738_LinearGradient.js";
import NitroWheelIcon from "../../../../../design/components/Icon/native/redesign/generated/NitroWheelIcon.tsx";
import openPremiumUpsellActionSheetDefault from "../utils/openPremiumUpsellActionSheet.tsx";
import EntitlementFeatureNames from "../../../../../../discord_common/js/shared/shared-constants/EntitlementFeatureNames.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import RTCConnectionStore from "../../../../../stores/RTCConnectionStore.tsx";

require = fn;
function PremiumFeatureUpsellPill(featureName) {
  featureName = featureName.featureName;
  ({ analyticsLocation: importDefault, showShadow } = featureName);
  if (showShadow === undefined) {
    showShadow = true;
  }
  let useTier0UpsellContent;
  let loading;
  let obj = featureName(useTier0UpsellContent[12]);
  const premiumUpsellConfig = obj.usePremiumUpsellConfig(
    featureName(useTier0UpsellContent[13]).getUpsellType(featureName),
  );
  useTier0UpsellContent = premiumUpsellConfig.useTier0UpsellContent;
  const tmp4 = closure_14(useTier0UpsellContent);
  closure_3 = tmp4;
  let obj2 = featureName(useTier0UpsellContent[13]);
  const result = featureName(useTier0UpsellContent[13]).isExpressionPickerUpsellFeature(featureName);
  c4 = result;
  let tmp6 = useTier0UpsellContent;
  if (useTier0UpsellContent) {
    tmp6 = featureName === tmp(tmp2[7]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE;
  }
  const obj3 = featureName(useTier0UpsellContent[13]);
  const tmp9 = useTier0UpsellContent ? closure_8.TIER_0 : closure_8.TIER_2;
  const fn = () => {
    let tmp3 = featureName === EntitlementFeatureNames.EntitlementFeatureNames.STICKERS_EVERYWHERE;
    if (tmp3) {
      tmp3 = null != _location;
    }
    if (tmp3) {
      const obj2 = { location: _location };
      AnalyticsUtilsDefault.track(AnalyticEvents.PREMIUM_PROMOTION_OPENED, obj2);
    }
    openPremiumUpsellActionSheetDefault(featureName);
  };
  const isEclairRaisedForViewer = featureName(useTier0UpsellContent[14]).useIsEclairRaisedForViewer(
    "PremiumFeatureUpsell",
    { showEclairUploadLimit: tmp6 },
  );
  let tmpResult = featureName(useTier0UpsellContent[14]);
  const premiumTypeDisplayName = featureName(useTier0UpsellContent[8]).getPremiumTypeDisplayName(tmp9);
  if (featureName(useTier0UpsellContent[7]).EntitlementFeatureNames.SOUNDBOARD_EVERYWHERE === featureName) {
    const intl5 = tmp(tmp2[9]).intl;
    const obj4 = { nitroTierName: premiumTypeDisplayName, onClick: fn };
    let formatResult = intl5.format(tmp(tmp2[9]).t["tw/SSq"], obj4);
  } else if (tmp(tmp2[7]).EntitlementFeatureNames.EMOJIS_EVERYWHERE === featureName) {
    const intl4 = tmp(tmp2[9]).intl;
    const obj5 = { nitroTierName: premiumTypeDisplayName, onClick: fn };
    formatResult = intl4.format(tmp(tmp2[9]).t.gMVjeS, obj5);
  } else if (tmp(tmp2[7]).EntitlementFeatureNames.STICKERS_EVERYWHERE === featureName) {
    const intl3 = tmp(tmp2[9]).intl;
    const obj6 = { nitroTierName: premiumTypeDisplayName, onClick: fn };
    formatResult = intl3.format(tmp(tmp2[9]).t.eontIh, obj6);
  } else if (tmp(tmp2[7]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE === featureName) {
    const intl2 = tmp(tmp2[9]).intl;
    const obj7 = { maxFileSize: null, nitroTierName: null, onClick: null };
    const obj8 = { isEclairUploadLimitRaised: isEclairRaisedForViewer };
    obj7.maxFileSize = tmp(tmp2[8]).getMaxFileSizeForPremiumType(tmp9, obj8);
    obj7.nitroTierName = premiumTypeDisplayName;
    obj7.onClick = fn;
    formatResult = intl2.format(tmp(tmp2[9]).t.zzyLEK, obj7);
    const tmpResult5 = tmp(tmp2[8]);
  } else if (tmp(tmp2[7]).EntitlementFeatureNames.STREAM_HIGH_QUALITY === featureName) {
    const intl = tmp(tmp2[9]).intl;
    const obj9 = { nitroTierName: premiumTypeDisplayName, onClick: fn };
    formatResult = intl.format(tmp(tmp2[9]).t.lyxfbj, obj9);
  } else if (tmp(tmp2[7]).EntitlementFeatureNames.APP_ICONS === featureName) {
    const intl7 = tmp(tmp2[9]).intl;
    const obj10 = { onClick: fn };
    formatResult = intl7.format(tmp(tmp2[9]).t.x2dQxN, obj10);
  }
  const tmpResult4 = featureName(useTier0UpsellContent[8]);
  const tmp13 = require("usePremiumFeatureUpsellGetNitro");
  const tmp13Result = tmp13(
    useTier0UpsellContent,
    premiumUpsellConfig.onViewAllPerks,
    featureName(useTier0UpsellContent[13]).getAnalyticsPage(featureName),
  );
  loading = tmp13Result.loading;
  items = [tmp4.container, ,];
  if (showShadow) {
    showShadow = tmp4.containerShadow;
  }
  const obj11 = { style: items, children: null };
  items[1] = showShadow;
  items[2] = featureName.style;
  const obj12 = { style: tmp4.labelContainer, children: null };
  if (result) {
    let items1 = [tmp17];
    const obj13 = { style: tmp4.text, variant: "body-sm/medium", children: formatResult };
    items1[1] = closure_12(tmp(tmp2[21]).Text, obj13);
    obj12.children = items1;
    const items2 = [closure_13(tmp16, obj12)];
    const obj14 = {
      disabled: loading,
      shrink: true,
      style: tmp4.button,
      size: tmp(tmp2[18]).ButtonSizes.XSMALL,
      onPress: tmp13Result.onPress,
      text: null,
      color: null,
      renderIcon: null,
      renderLinearGradient: null,
    };
    const intl6 = tmp(tmp2[9]).intl;
    const string = intl6.string;
    const t = tmp(tmp2[9]).t;
    if (useTier0UpsellContent) {
      let stringResult = string(t.cM8bbx);
    } else {
      stringResult = string(t["8x0jKT"]);
    }
    obj14.text = stringResult;
    obj14.color = tmp(tmp2[18]).ButtonColors.GREEN;
    obj14.renderIcon = function renderIcon() {
      if (c4) {
        const obj2 = { size: "xxs", color: nativeDefault.colors.WHITE, style: null };
        items = [closure_3.nitroWheelIcon];
        let nitroWheelDisabled2 = loading;
        if (loading) {
          nitroWheelDisabled2 = closure_3.nitroWheelDisabled;
        }
        items[1] = nitroWheelDisabled2;
        obj2.style = items;
        let tmpResult = application_id(NitroWheelIcon.NitroWheelIcon, obj2);
      } else {
        const items1 = [closure_3.nitroWheelButton];
        let nitroWheelDisabled = loading;
        if (loading) {
          nitroWheelDisabled = closure_3.nitroWheelDisabled;
        }
        const obj = { style: null };
        items1[1] = nitroWheelDisabled;
        obj.style = items1;
        tmpResult = application_id(native.NitroWheel, obj);
      }
      return tmpResult;
    };
    obj14.renderLinearGradient = function renderLinearGradient() {
      const obj = {
        style: closure_3.gradient,
        start: ConstantsIOS.HorizontalGradient.START,
        end: ConstantsIOS.HorizontalGradient.END,
        colors: useTier0UpsellContent ? Gradients.PREMIUM_TIER_0 : Gradients.PREMIUM_TIER_2_TRI_COLOR,
      };
      return application_id(LinearGradientDefault, obj);
    };
    items2[1] = closure_12(tmp(tmp2[18]).ShinyButton, obj14);
    obj11.children = items2;
    return closure_13(tmp16, obj11);
  } else {
    const obj15 = {
      source: importDefault(useTier0UpsellContent ? tmp2[19] : tmp2[20]),
      style: tmp4.nitroWheel,
      disableColor: true,
    };
    closure_12(tmp(tmp2[18]).Icon, obj15);
  }
  const tmpResult6 = featureName(useTier0UpsellContent[13]);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const PremiumConstants = fn(1391);
({
  PremiumSubscriptionSKUs: metroImportDefault,
  PremiumTypes: closure_8,
  PremiumUpsellTypes: closure_9,
} = PremiumConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const Gradients = fn(5992).Gradients;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5189);
let closure_14 = createStyles.createStyles((arg0) => {
  const obj = {
    container: {
      flexDirection: "row",
      backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
      borderRadius: nativeDefault.radii.round,
      padding: nativeDefault.space.PX_12,
      justifyContent: "space-between",
    },
    containerShadow: null,
    nitroWheel: null,
    labelContainer: null,
    text: null,
    nitroWheelButton: null,
    nitroWheelIcon: null,
    nitroWheelDisabled: null,
    button: null,
    gradient: null,
  };
  const obj3 = {};
  const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  const unsafe_rawColors = nativeDefault.unsafe_rawColors;
  obj3.shadowColor = arg0
    ? unsafe_rawColors.PREMIUM_TIER_0_BLUE_FOR_GRADIENTS_2
    : unsafe_rawColors.PREMIUM_TIER_2_PURPLE_FOR_GRADIENTS_2;
  obj3.shadowOpacity = 0.6;
  obj.containerShadow = obj3;
  const size = { width: 20, height: 20, marginEnd: nativeDefault.space.PX_4 };
  obj.nitroWheel = size;
  const obj2 = {
    flexDirection: "row",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderRadius: nativeDefault.radii.round,
    padding: nativeDefault.space.PX_12,
    justifyContent: "space-between",
  };
  obj.labelContainer = {
    flexDirection: "row",
    flexShrink: 1,
    alignItems: "center",
    marginEnd: nativeDefault.space.PX_4,
  };
  obj.text = { flexShrink: 1, flexWrap: "wrap" };
  obj.nitroWheelButton = { marginStart: -2, width: 20, height: 20 };
  obj.nitroWheelIcon = { marginEnd: 4 };
  obj.nitroWheelDisabled = { opacity: 0.6 };
  const obj4 = { flexDirection: "row", flexShrink: 1, alignItems: "center", marginEnd: nativeDefault.space.PX_4 };
  obj.button = { alignSelf: "center", borderRadius: nativeDefault.radii.round };
  const merged1 = Object.assign(absoluteFillObject.absoluteFillObject);
  obj.gradient = {};
  return obj;
});
let items = [
  {
    code: "(function animationEnterExit_PremiumFeatureUpsellTsx2(visible,cleanUp){let[withSpring,springStandard,_worklet_11223997992530_init_data]=this.__closure;return{opacity:withSpring(visible,springStandard,'respect-motion-settings',function animationEnterExit_PremiumFeatureUpsellTsx2([_worklet_11223997992530_init_data,cleanUp]){const PremiumFeatureUpsellTsx1=function(finished){cleanUp===null||cleanUp===void 0||cleanUp(finished);};PremiumFeatureUpsellTsx1.__closure=[cleanUp];PremiumFeatureUpsellTsx1.__workletHash=11223997992530;PremiumFeatureUpsellTsx1.__initData=_worklet_11223997992530_init_data;return PremiumFeatureUpsellTsx1;}([_worklet_11223997992530_init_data,cleanUp]))};})",
  },
  fn(5722).withSpring,
  fn(5728).springStandard,
  {
    code: "(function PremiumFeatureUpsellTsx1(finished){let[cleanUp]=this.__closure;var _cleanUp;(_cleanUp=cleanUp)===null||_cleanUp===void 0||_cleanUp(finished);})",
  },
];
let closure_129_0;
let closure_129_1;
let closure_129_2;
[tmp5, tmp6, tmp7, tmp8] = items;
function animationEnterExit(arg0, arg1) {
  items = [dependencyMap, arg1];
  [tmp2, tmp3] = items;
  const obj = { opacity: null };
  class PremiumFeatureUpsellTsx1 {
    constructor(arg0) {
      if (closure_0 != null) {
        tmp2 = arg0;
        tmpResult = tmp(arg0);
      }
      return;
    }
  }
  const items1 = [tmp3];
  PremiumFeatureUpsellTsx1.__closure = items1;
  PremiumFeatureUpsellTsx1.__workletHash = 11223997992530;
  PremiumFeatureUpsellTsx1.__initData = tmp2;
  obj.opacity = require(arg0, importDefault, "respect-motion-settings", PremiumFeatureUpsellTsx1);
  return obj;
}
let items1 = [tmp6, tmp7, tmp8];
animationEnterExit.__closure = items1;
animationEnterExit.__workletHash = 6017266156816;
animationEnterExit.__initData = tmp5;
let size = fn(2);
let result = size.fileFinishedImporting("modules/premium/roadblocks/native/views/PremiumFeatureUpsell.tsx");

export default function PremiumFeatureUpsell(shouldShow) {
  let merged = Object.assign(shouldShow, Object.assign({ shouldShow: 0 }));
  let analyticsLocations;
  let _location;
  const ref = _location.useRef(false);
  analyticsLocations = ref(analyticsLocations[27])().analyticsLocations;
  _location = merged(analyticsLocations[28]).useAnalyticsContext().location;
  const tmp3 = ref(analyticsLocations[29])(shouldShow.shouldShow);
  closure_4 = tmp3;
  items = [ref, _location, analyticsLocations, tmp3, merged.featureName];
  const callback = _location.useCallback((arg0, style) => {
    const obj = { style, children: null };
    merged = Object.assign(arg0);
    obj.children = closure_1_12(PremiumFeatureUpsellPill, {});
    return closure_1_12(ref(analyticsLocations[30]).View, obj);
  }, []);
  const effect = _location.useEffect(() => {
    const current = ref.current;
    let tmp2 = !current;
    if (!current) {
      tmp2 = closure_4;
    }
    if (tmp2) {
      const featureName = merged.featureName;
      if (EntitlementFeatureNames.EntitlementFeatureNames.SOUNDBOARD_EVERYWHERE === featureName) {
        let STREAM_QUALITY_UPSELL = constants.SOUNDBOARD_EVERYWHERE_INLINE_UPSELL;
      } else if (EntitlementFeatureNames.EntitlementFeatureNames.EMOJIS_EVERYWHERE === featureName) {
        STREAM_QUALITY_UPSELL = constants.EMOJI_EVERYWHERE_INLINE_UPSELL;
      } else if (EntitlementFeatureNames.EntitlementFeatureNames.STICKERS_EVERYWHERE === featureName) {
        STREAM_QUALITY_UPSELL = constants.STICKERS_EVERYWHERE_INLINE_UPSELL;
      } else if (EntitlementFeatureNames.EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE === featureName) {
        STREAM_QUALITY_UPSELL = constants.LARGER_FILE_UPLOAD_INLINE_UPSELL;
      } else if (EntitlementFeatureNames.EntitlementFeatureNames.APP_ICONS === featureName) {
        STREAM_QUALITY_UPSELL = constants.APP_ICON_INLINE_UPSELL;
      } else if (EntitlementFeatureNames.EntitlementFeatureNames.STREAM_HIGH_QUALITY === featureName) {
        STREAM_QUALITY_UPSELL = constants.STREAM_QUALITY_UPSELL;
      }
      const obj2 = {
        type: STREAM_QUALITY_UPSELL,
        location: _location,
        location_stack: analyticsLocations,
        sku_id: null,
        voice_guild_id: null,
      };
      const obj = AnalyticsUtilsDefault;
      obj2.sku_id = PremiumUtils.castPremiumSubscriptionAsSkuId(TIER_2.TIER_2);
      let guildId = RTCConnectionStore.getGuildId();
      if (guildId == null) {
        guildId = null;
      }
      obj2.voice_guild_id = guildId;
      obj.track(AnalyticEvents.PREMIUM_UPSELL_VIEWED, obj2);
      ref.current = true;
      const tmp7Result = PremiumUtils;
    }
  }, items);
  let tmp8;
  let obj = merged(analyticsLocations[28]);
  if (tmp3) {
    tmp8 = merged;
  }
  return closure_12(ref(analyticsLocations[31]), {
    useReducedMotion: false,
    item: tmp8,
    entering: animationEnterExit,
    exiting: animationEnterExit,
    renderItem: callback,
  });
}
