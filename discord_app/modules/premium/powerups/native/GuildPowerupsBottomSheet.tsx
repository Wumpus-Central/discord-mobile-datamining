// discord_app/modules/premium/powerups/native/GuildPowerupsBottomSheet.tsx
import _mod17 from "../../../../../_runtime/metro/00017__.js";
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2909 from "../GuildPowerups.messages.js";
import GameServerHostingRive from "../../../../../discord_common/js/packages/design/components/Rive/native/generated/GameServerHostingRive.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import CircleInformationIcon from "../../../../design/components/Icon/native/redesign/generated/CircleInformationIcon.tsx";
import Sheet_BottomSheet from "../../../../design/components/Sheet/native/BottomSheet.native.tsx";
import useAnalyticsLocations from "../../../app_analytics/useAnalyticsLocations.tsx";
import Powerups from "../../../../../discord_common/js/shared/shared-constants/Powerups.tsx";
import GameServerConstants from "../../../game_server/GameServerConstants.tsx";
import GuildSettingsServerTagUtils from "../../../guild_settings/GuildSettingsServerTagUtils.tsx";
import useHasAllocateBoostPermissionDefault from "../hooks/useHasAllocateBoostPermission.tsx";
import usePowerupActiveStatusDefault from "../hooks/usePowerupActiveStatus.tsx";
import useGuildPowerupRollbackEnabledDefault from "../hooks/useGuildPowerupRollbackEnabled.tsx";
import useCalculatePowerupCardStatus from "../utils/useCalculatePowerupCardStatus.tsx";
import useGetGuildPowerupBannerImageDefault from "../hooks/useGetGuildPowerupBannerImage.tsx";
import GuildPowerupsBoostGemDefault from "GuildPowerupsBoostGem.tsx";
import GuildPowerupsImageDefault from "GuildPowerupsImage.tsx";
import GuildPowerupsCardFooter from "GuildPowerupsCardFooter.tsx";
import useGuildPowerupLevelPerksDefault from "../hooks/useGuildPowerupLevelPerks.tsx";
import GuildBoostingMarketingUtils from "../../../guild_boosting/native/GuildBoostingMarketingUtils.tsx";
import useGuildPowerupCardFooterConfigDefault from "../hooks/useGuildPowerupCardFooterConfig.tsx";
import useCanGuildPowerupBeToggledDefault from "../hooks/useCanGuildPowerupBeToggled.tsx";
import useGuildPowerupOnActivateDefault from "hooks/useGuildPowerupOnActivate.tsx";
import useGuildPowerupOnShowDeactivateDefault from "hooks/useGuildPowerupOnShowDeactivate.tsx";
import GuildPowerupAnalytics from "../analytics/GuildPowerupAnalytics.tsx";
import GuildPowerupsDisabledWarningDefault from "GuildPowerupsDisabledWarning.tsx";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GuildPowerupsConstants from "../constants/GuildPowerupsConstants.tsx";
import jsxProd from "../../../../../_runtime/react/00021_jsxProd.js";
import createStyles from "../../../../design/components/Styles/native/createStyles.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const useAnalyticsLocationsDefault = useAnalyticsLocations;

function GuildPowerupsBottomSheetHeader(arg0) {
  ({ guildId, powerup } = arg0);
  const tmp = closure_11();
  const tmp4 = usePowerupActiveStatusDefault(guildId, powerup);
  const tmp5 = useGuildPowerupRollbackEnabledDefault(guildId, powerup, "GuildPowerupsBottomSheet");
  const calculatePowerupCardStatus = useCalculatePowerupCardStatus.useCalculatePowerupCardStatus(powerup, tmp4, tmp5);
  let str = useGetGuildPowerupBannerImageDefault(powerup, true);
  if (str == null) {
    str = "";
  }
  items = [AccessibilityStore];
  let str2;
  const stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  if (powerup.skuId === closure_7) {
    str2 = "+";
  }
  if (powerup.type === constants.LEVEL) {
    const obj2 = { style: tmp.gemContainer };
    let tmp15 = React5(GuildPowerupsBoostGemDefault, obj2);
    let tmp14 = React5;
  } else if (tmp10 === closure_7) {
    const obj3 = { style: tmp.image, children: null };
    const obj4 = { stateMachine: "SM_Auto", dataBinding: null };
    const obj5 = { reducedMotion: stateFromStores };
    obj4.dataBinding = obj5;
    obj3.children = React5(GameServerHostingRive.GameServerHostingRive, obj4);
    tmp15 = React5(View, obj3);
    tmp14 = React5;
  } else {
    const obj6 = { imageUrl: str, style: tmp.image, isAnimated: true };
    tmp14 = React5;
    tmp15 = React5(GuildPowerupsImageDefault, obj6);
  }
  const obj7 = { children: null };
  const items1 = [tmp15];
  const obj8 = { style: tmp.headerContainer, children: null };
  const items2 = [
    tmp14(Text_Text.Text, { variant: "heading-xl/semibold", accessibilityRole: "header", children: powerup.title }),
    tmp14(GuildPowerupsCardFooter.GuildPowerupsCardFooter, {
      cost: powerup.cost,
      costDecorator: str2,
      status: calculatePowerupCardStatus,
      style: tmp.statusContainer,
    }),
  ];
  obj8.children = items2;
  items1[1] = React6(View, obj8);
  obj7.children = items1;
  return React6(View, obj7);
}
function GuildPowerupsBottomSheetLevelBody(powerup) {
  const tmp = closure_11();
  closure_0 = tmp;
  const arr = useGuildPowerupLevelPerksDefault(powerup.powerup);
  return closure_8(View, {
    style: tmp.levelContainer,
    children: useGuildPowerupLevelPerksDefault(powerup.powerup).map((children, index) => {
      const obj2 = { style: closure_0.perkContainer, children: null };
      const iconForPerk = GuildBoostingMarketingUtils.getIconForPerk(children.perkIcon);
      items = [
        React5(Text_Text.Text, {
          style: closure_0.perkText,
          variant: "body-md/medium",
          children: children.description,
        }),
        React5(iconForPerk, { style: closure_0.perkIcon }),
      ];
      obj2.children = items;
      return React6(View, obj2, "perk-" + index + "-" + children.perkIcon);
    }),
  });
}
function GuildPowerupsBottomSheetBody(powerup) {
  powerup = powerup.powerup;
  const tmp = closure_11();
  const type = powerup.type;
  if (constants.PERK === type) {
    const obj2 = { style: tmp.description, variant: "body-md/medium", children: powerup.description };
    items = [React5(Text_Text.Text, obj2)];
    let tmp5Result = null != powerup.deactivationCooldownPeriodDays;
    if (tmp5Result) {
      tmp5Result = powerup.deactivationCooldownPeriodDays > 0;
    }
    if (tmp5Result) {
      const obj3 = { style: tmp.cooldownInfo, children: null };
      const obj4 = { size: "xs", color: nativeDefault.colors.TEXT_MUTED };
      const items1 = [React5(CircleInformationIcon.CircleInformationIcon, obj4)];
      const obj5 = { variant: "body-sm/medium", color: "text-muted", children: null };
      const intl = util.intl;
      const obj6 = { cooldownDays: powerup.deactivationCooldownPeriodDays };
      obj5.children = intl.formatToPlainString(_modDef2909.GMhQcE, obj6);
      items1[1] = React5(Text_Text.Text, obj5);
      obj3.children = items1;
      tmp5Result = React6(View, obj3);
    }
    const obj7 = { children: null };
    items[1] = tmp5Result;
    obj7.children = items;
    return React6(refs, obj7);
  } else if (tmp2.LEVEL === type) {
    const obj = { powerup };
    return React5(GuildPowerupsBottomSheetLevelBody, obj);
  }
}
function GuildPowerupsBottomSheetFooter(arg0) {
  ({ guildId, powerup } = arg0);
  isPowerupActive = undefined;
  c1 = undefined;
  closure_2 = undefined;
  const tmp = closure_11();
  const tmp4 = useHasAllocateBoostPermissionDefault(guildId);
  ({ showToggleButton, showConfigureButton, isPowerupActive } = useGuildPowerupCardFooterConfigDefault(
    guildId,
    powerup,
  ));
  if (showConfigureButton) {
    let result = powerup.skuId !== Powerups.GUILD_POWERUP_TAG_SKU_ID;
    if (!result) {
      result = GuildSettingsServerTagUtils.canUseMobileServerTagSettings(guildId);
      const tmp6Result = GuildSettingsServerTagUtils;
    }
    showConfigureButton = result;
  }
  const tmp5 = useGuildPowerupCardFooterConfigDefault(guildId, powerup);
  ({ disabled, reason } = useCanGuildPowerupBeToggledDefault(guildId, powerup, isPowerupActive));
  const tmp8 = useCanGuildPowerupBeToggledDefault(guildId, powerup, isPowerupActive);
  ({ onActivate: c1, isLoading } = useGuildPowerupOnActivateDefault(guildId, powerup));
  closure_2 = useGuildPowerupOnShowDeactivateDefault(guildId, powerup);
  if (tmp4) {
    let tmp14 = !showConfigureButton;
    const hasItem = set.has(powerup.skuId);
    if (!showConfigureButton) {
      tmp14 = isPowerupActive;
    }
    if (tmp14) {
      tmp14 = powerup.type === constants.PERK;
    }
    if (tmp14) {
      tmp14 = hasItem;
    }
    if (!tmp14) {
      tmp14 = powerup.skuId === closure_7;
    }
    const obj = { style: tmp.footerContainer, children: null };
    if (tmp14) {
      const obj2 = { style: tmp.description, variant: "body-md/semibold", children: null };
      const intl = util.intl;
      obj2.children = intl.string(_modDef2909["jo5++h"]);
      tmp14 = React5(Text_Text.Text, obj2);
    }
    items = [tmp14, , ,];
    let tmp21 = disabled;
    if (disabled) {
      tmp21 = null != reason;
    }
    if (tmp21) {
      const obj3 = { text: reason };
      tmp21 = React5(GuildPowerupsDisabledWarningDefault, obj3);
    }
    items[1] = tmp21;
    if (showConfigureButton) {
      const obj4 = { variant: "primary", text: null, onPress: null };
      const intl2 = util.intl;
      obj4.text = intl2.string(_modDef2909.g5Ds69);
      obj4.onPress = tmp10;
      showConfigureButton = React5(components_Button_Button.Button, obj4);
    }
    items[2] = showConfigureButton;
    if (showToggleButton) {
      showToggleButton = powerup.skuId !== closure_7;
    }
    if (!showToggleButton) {
      items[3] = showToggleButton;
      obj.children = items;
      return React6(View, obj);
    } else {
      let str = "primary";
      if (isPowerupActive) {
        str = "secondary";
      }
      const obj5 = { variant: str, text: null, loading: null, disabled: null, onPress: null };
      const intl3 = util.intl;
      const string = intl3.string;
      let TZsu1U = _modDef2909;
      if (isPowerupActive) {
        TZsu1U = TZsu1U.TZsu1U;
        let stringResult = string(TZsu1U);
      } else {
        stringResult = string(TZsu1U.gSxlHf);
      }
      obj5.text = stringResult;
      obj5.loading = isLoading;
      obj5.disabled = disabled;
      obj5.onPress = function onPress() {
        if (isPowerupActive) {
          if (closure_2 != null) {
            tmp4();
          }
        } else if (c1 != null) {
          tmp();
        }
      };
      React5(components_Button_Button.Button, obj5);
    }
  } else {
    return null;
  }
  const tmp9 = useGuildPowerupOnActivateDefault(guildId, powerup);
}
const View = _mod17.View;
({ GuildPowerupType: hasOwnProperty, GUILD_POWERUP_CONFIGURABLE_SKUS_DESKTOP: closure_6 } = GuildPowerupsConstants);
let closure_7 = GameServerConstants.GAME_SERVER_POWERUP_SKU_ID;
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
let obj = {
  container: { padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 },
  headerContainer: null,
  statusContainer: null,
  levelContainer: null,
  perkContainer: null,
  perkIcon: null,
  perkText: null,
  footerContainer: null,
  image: null,
  description: null,
  cooldownInfo: null,
  gemContainer: null,
};
let obj2 = { padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj.headerContainer = { marginTop: nativeDefault.space.PX_24, alignItems: "center" };
let obj3 = { marginTop: nativeDefault.space.PX_24, alignItems: "center" };
obj.statusContainer = { justifyContent: "center", gap: nativeDefault.space.PX_8 };
let obj4 = { justifyContent: "center", gap: nativeDefault.space.PX_8 };
obj.levelContainer = { flexDirection: "column", gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 };
obj.perkContainer = { flexDirection: "row", alignItems: "center", justifyContent: "space-between" };
obj.perkIcon = { width: 20, height: 20 };
let obj5 = { flexDirection: "column", gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 };
obj.perkText = { marginStart: nativeDefault.space.PX_8 };
let obj6 = { marginStart: nativeDefault.space.PX_8 };
obj.footerContainer = { gap: nativeDefault.space.PX_12, marginTop: nativeDefault.space.PX_8 };
obj.image = { width: "100%", height: 160 };
let obj7 = { gap: nativeDefault.space.PX_12, marginTop: nativeDefault.space.PX_8 };
obj.description = { marginHorizontal: nativeDefault.space.PX_24, textAlign: "center" };
let obj8 = { marginHorizontal: nativeDefault.space.PX_24, textAlign: "center" };
obj.cooldownInfo = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_4,
  marginTop: nativeDefault.space.PX_8,
};
const obj9 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_4,
  marginTop: nativeDefault.space.PX_8,
};
obj.gemContainer = { marginTop: nativeDefault.space.PX_16 };
let closure_11 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/premium/powerups/native/GuildPowerupsBottomSheet.tsx");

export default function GuildPowerupsBottomSheet(arg0) {
  ({ guildId, powerup, sourceAnalyticsLocation } = arg0);
  const tmp = closure_11();
  const logPowerupModalOpened = GuildPowerupAnalytics.useLogPowerupModalOpened(
    guildId,
    powerup,
    GuildPowerupAnalytics.ModalType.DETAIL,
    sourceAnalyticsLocation,
  );
  if (null != sourceAnalyticsLocation) {
    items = [sourceAnalyticsLocation];
    let items1 = items;
  } else {
    items1 = [];
  }
  const obj2 = { value: useAnalyticsLocationsDefault(items1).analyticsLocations, children: null };
  const obj3 = { startExpanded: true, children: null };
  const obj4 = { style: tmp.container, children: null };
  const items2 = [
    React5(GuildPowerupsBottomSheetHeader, { guildId, powerup }),
    React5(GuildPowerupsBottomSheetBody, { guildId, powerup }),
    React5(GuildPowerupsBottomSheetFooter, { guildId, powerup }),
  ];
  obj4.children = items2;
  obj3.children = React6(View, obj4);
  obj2.children = React5(Sheet_BottomSheet.BottomSheet, obj3);
  return React5(useAnalyticsLocations.AnalyticsLocationProvider, obj2);
}
