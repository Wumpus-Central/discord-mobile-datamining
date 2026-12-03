// discord_app/modules/premium/tiered_tenure_badging/native/TieredTenureBadgePerkCard.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../../_runtime/02122_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import BadgeId from "../../../../../discord_common/js/shared/shared-constants/BadgeId.tsx";
import openBadgeDetailsSheet from "../../../badges/native/openBadgeDetailsSheet.tsx";
import TieredTenureBadgeActionSheet from "TieredTenureBadgeActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5151);
let closure_9 = createStyles.createStyles({
  badgeNameContainer: { flexDirection: "row" },
  tenureRequirements: { marginStart: 4 },
  image: { width: "100%", height: "100%" },
  imageContainer: { height: 238, paddingVertical: 32 },
  upcomingBadge: { opacity: 0.4 },
  title: { marginTop: 0 },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/native/TieredTenureBadgePerkCard.tsx");

export function TieredTenureBadgePerkCard() {
  isNitroHomeBadgeDirectoryEnabled = isNitroHomeBadgeDirectoryEnabled(
    stateFromStores[6],
  ).useIsNitroHomeBadgeDirectoryEnabled({ location: "TieredTenureBadgePerkCard" });
  let obj = isNitroHomeBadgeDirectoryEnabled(stateFromStores[6]);
  if (isNitroHomeBadgeDirectoryEnabled) {
    isNitroHomeBadgeDirectoryEnabled = obj2.useIsBadgeManagementEnabled({ location: "TieredTenureBadgePerkCard" });
  }
  obj2 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]);
  const tieredTenureBadgeData = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).useTieredTenureBadgeData();
  const tmpResult = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]);
  const premiumSince = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).usePremiumSince();
  const tmpResult6 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]);
  const timeUntilNextBadge = isNitroHomeBadgeDirectoryEnabled(stateFromStores[9]).useTimeUntilNextBadge();
  const tmp7 = closure_9();
  const tmpResult7 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[9]);
  items = [UserStore];
  stateFromStores = isNitroHomeBadgeDirectoryEnabled(stateFromStores[10]).useStateFromStores(items, () =>
    currentUser.getCurrentUser(),
  );
  const tmpResult8 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[10]);
  let id;
  if (tieredTenureBadgeData != null) {
    id = tieredTenureBadgeData.id;
  }
  const mobileTenureBadgeImages = isNitroHomeBadgeDirectoryEnabled(stateFromStores[11]).useMobileTenureBadgeImages(id);
  if (mobileTenureBadgeImages != null) {
    const large = mobileTenureBadgeImages.large;
  }
  const items1 = [stateFromStores, ,];
  let id1;
  if (tieredTenureBadgeData != null) {
    id1 = tieredTenureBadgeData.id;
  }
  items1[1] = id1;
  items1[2] = isNitroHomeBadgeDirectoryEnabled;
  if (null == tieredTenureBadgeData) {
    return null;
  } else {
    const intl9 = tmp(tmp2[19]).intl;
    let stringResult = intl9.string(tmp(tmp2[19]).t["jyYgZ+"]);
    if (tieredTenureBadgeData.status === tmp(tmp2[8]).TieredTenureBadgeStatus.UPCOMING) {
      const intl2 = tmp(tmp2[19]).intl;
      stringResult = intl2.string(tmp(tmp2[19]).t.O9TBwQ);
    } else if (tieredTenureBadgeData.status === tmp(tmp2[8]).TieredTenureBadgeStatus.WITHHELD) {
      const intl = tmp(tmp2[19]).intl;
      stringResult = intl.string(tmp(tmp2[19]).t.lHYDUu);
    }
    let formatResult = null;
    let tmp15 = large;
    if (null != premiumSince) {
      const status = tieredTenureBadgeData.status;
      if (tmp(tmp2[8]).TieredTenureBadgeStatus.EARNED !== status) {
        if (tmp(tmp2[8]).TieredTenureBadgeStatus.WITHHELD !== status) {
          formatResult = null;
          tmp15 = large;
          if (tmp(tmp2[8]).TieredTenureBadgeStatus.UPCOMING === status) {
            formatResult = null;
            tmp15 = large;
            if (null != timeUntilNextBadge) {
              const intl3 = tmp(tmp2[19]).intl;
              let obj3 = { timeFrame: null, date: null };
              const intl4 = tmp(tmp2[19]).intl;
              let obj4 = { days: timeUntilNextBadge.days };
              obj3.timeFrame = intl4.formatToPlainString(tmp(tmp2[19]).t["k2UNz+"], obj4);
              const _Date = Date;
              const date = new Date(premiumSince);
              obj3.date = date;
              formatResult = intl3.format(tmp(tmp2[19]).t.vwLvec, obj3);
              tmp15 = tieredTenureBadgeData(tmp2[20]);
            }
          }
        }
      }
      const intl5 = tmp(tmp2[19]).intl;
      let obj5 = { date: null };
      const _Date2 = Date;
      const date1 = new Date(premiumSince);
      obj5.date = date1;
      formatResult = intl5.format(tmp(tmp2[19]).t.Hu4jfi, obj5);
      tmp15 = large;
    }
    let obj6 = { style: tmp7.badgeNameContainer, children: null };
    const obj7 = { variant: "heading-sm/medium", color: "text-default", children: null };
    const intl6 = tmp(tmp2[19]).intl;
    obj7.children = intl6.string(tieredTenureBadgeData.nameUnformatted);
    const items2 = [closure_7(tmp(tmp2[21]).Text, obj7)];
    const obj8 = {
      variant: "heading-sm/medium",
      color: "text-muted",
      style: tmp7.tenureRequirements,
      children: tmp(tmp2[22]).getTenureBadgeRequirementString(
        tieredTenureBadgeData.id,
        tieredTenureBadgeData.tenureReqNumMonths,
      ),
    };
    items2[1] = closure_7(tmp(tmp2[21]).Text, obj8);
    obj6.children = items2;
    const items3 = [closure_8(View, obj6)];
    let tmp31Result = null != formatResult;
    if (tmp31Result) {
      const obj9 = { variant: "heading-xs/medium", color: "text-muted", children: formatResult };
      tmp31Result = closure_7(tmp(tmp2[21]).Text, obj9);
    }
    const obj10 = { children: null };
    items3[1] = tmp31Result;
    obj10.children = items3;
    const tmpResult10 = tmp(tmp2[22]);
    const obj11 = {
      title: null,
      titleStyle: null,
      bodyComponent: null,
      cta: null,
      buttonOnPress: null,
      headerComponent: null,
      pillText: null,
    };
    const tmp29Result = closure_8(View, obj10);
    const intl7 = tmp(tmp2[19]).intl;
    obj11.title = intl7.string(tmp(tmp2[19]).t.rnsqpa);
    obj11.titleStyle = tmp7.title;
    obj11.bodyComponent = tmp29Result;
    const intl8 = tmp(tmp2[19]).intl;
    obj11.cta = intl8.string(tmp(tmp2[19]).t.VsY8ZW);
    obj11.buttonOnPress = tmp12;
    const obj12 = { style: tmp7.imageContainer, children: null };
    const items4 = [tmp7.image];
    const tmp35 = tieredTenureBadgeData(tmp2[23]);
    let upcomingBadge = tieredTenureBadgeData.status === tmp(tmp2[8]).TieredTenureBadgeStatus.UPCOMING;
    if (!upcomingBadge) {
      upcomingBadge = tieredTenureBadgeData.status === tmp(tmp2[8]).TieredTenureBadgeStatus.WITHHELD;
    }
    if (upcomingBadge) {
      upcomingBadge = tmp7.upcomingBadge;
    }
    const obj13 = { resizeMode: "contain", style: null, source: null };
    items4[1] = upcomingBadge;
    obj13.style = items4;
    const obj14 = { uri: tmp15 };
    obj13.source = obj14;
    obj12.children = closure_7(tieredTenureBadgeData(tmp2[24]), obj13);
    obj11.headerComponent = closure_7(View, obj12);
    obj11.pillText = stringResult;
    return closure_7(tmp35, obj11);
  }
  const tmpResult9 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[11]);
}
