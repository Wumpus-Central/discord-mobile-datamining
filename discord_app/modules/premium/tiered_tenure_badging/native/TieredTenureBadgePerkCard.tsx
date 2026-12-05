// discord_app/modules/premium/tiered_tenure_badging/native/TieredTenureBadgePerkCard.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../../_runtime/02124_asyncRequireImpl.js";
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
const createStyles = fn(5186);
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
  const tieredTenureBadgeData = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).useTieredTenureBadgeData();
  let obj2 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]);
  const premiumSince = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]).usePremiumSince();
  let obj3 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[7]);
  const timeUntilNextBadge = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]).useTimeUntilNextBadge();
  const tmp7 = closure_9();
  let obj4 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[8]);
  items = [UserStore];
  stateFromStores = isNitroHomeBadgeDirectoryEnabled(stateFromStores[9]).useStateFromStores(items, () =>
    currentUser.getCurrentUser(),
  );
  let obj5 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[9]);
  let id;
  if (tieredTenureBadgeData != null) {
    id = tieredTenureBadgeData.id;
  }
  const mobileTenureBadgeImages = isNitroHomeBadgeDirectoryEnabled(stateFromStores[10]).useMobileTenureBadgeImages(id);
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
    const intl9 = tmp(tmp2[18]).intl;
    let stringResult = intl9.string(tmp(tmp2[18]).t["jyYgZ+"]);
    if (tieredTenureBadgeData.status === tmp(tmp2[7]).TieredTenureBadgeStatus.UPCOMING) {
      const intl2 = tmp(tmp2[18]).intl;
      stringResult = intl2.string(tmp(tmp2[18]).t.O9TBwQ);
    } else if (tieredTenureBadgeData.status === tmp(tmp2[7]).TieredTenureBadgeStatus.WITHHELD) {
      const intl = tmp(tmp2[18]).intl;
      stringResult = intl.string(tmp(tmp2[18]).t.lHYDUu);
    }
    let formatResult = null;
    let tmp15 = large;
    if (null != premiumSince) {
      const status = tieredTenureBadgeData.status;
      if (tmp(tmp2[7]).TieredTenureBadgeStatus.EARNED !== status) {
        if (tmp(tmp2[7]).TieredTenureBadgeStatus.WITHHELD !== status) {
          formatResult = null;
          tmp15 = large;
          if (tmp(tmp2[7]).TieredTenureBadgeStatus.UPCOMING === status) {
            formatResult = null;
            tmp15 = large;
            if (null != timeUntilNextBadge) {
              const intl3 = tmp(tmp2[18]).intl;
              const obj7 = { timeFrame: null, date: null };
              const intl4 = tmp(tmp2[18]).intl;
              const obj8 = { days: timeUntilNextBadge.days };
              obj7.timeFrame = intl4.formatToPlainString(tmp(tmp2[18]).t["k2UNz+"], obj8);
              const _Date = Date;
              const date = new Date(premiumSince);
              obj7.date = date;
              formatResult = intl3.format(tmp(tmp2[18]).t.vwLvec, obj7);
              tmp15 = tieredTenureBadgeData(tmp2[19]);
            }
          }
        }
      }
      const intl5 = tmp(tmp2[18]).intl;
      const obj9 = { date: null };
      const _Date2 = Date;
      const date1 = new Date(premiumSince);
      obj9.date = date1;
      formatResult = intl5.format(tmp(tmp2[18]).t.Hu4jfi, obj9);
      tmp15 = large;
    }
    const obj10 = { style: tmp7.badgeNameContainer, children: null };
    const obj11 = { variant: "heading-sm/medium", color: "text-default", children: null };
    const intl6 = tmp(tmp2[18]).intl;
    obj11.children = intl6.string(tieredTenureBadgeData.nameUnformatted);
    const items2 = [closure_7(tmp(tmp2[20]).Text, obj11)];
    const obj12 = {
      variant: "heading-sm/medium",
      color: "text-muted",
      style: tmp7.tenureRequirements,
      children: tmp(tmp2[21]).getTenureBadgeRequirementString(
        tieredTenureBadgeData.id,
        tieredTenureBadgeData.tenureReqNumMonths,
      ),
    };
    items2[1] = closure_7(tmp(tmp2[20]).Text, obj12);
    obj10.children = items2;
    const items3 = [closure_8(View, obj10)];
    let tmp31Result = null != formatResult;
    if (tmp31Result) {
      const obj13 = { variant: "heading-xs/medium", color: "text-muted", children: formatResult };
      tmp31Result = closure_7(tmp(tmp2[20]).Text, obj13);
    }
    const obj14 = { children: null };
    items3[1] = tmp31Result;
    obj14.children = items3;
    const tmpResult = tmp(tmp2[21]);
    const obj15 = {
      title: null,
      titleStyle: null,
      bodyComponent: null,
      cta: null,
      buttonOnPress: null,
      headerComponent: null,
      pillText: null,
    };
    const tmp29Result = closure_8(View, obj14);
    const intl7 = tmp(tmp2[18]).intl;
    obj15.title = intl7.string(tmp(tmp2[18]).t.rnsqpa);
    obj15.titleStyle = tmp7.title;
    obj15.bodyComponent = tmp29Result;
    const intl8 = tmp(tmp2[18]).intl;
    obj15.cta = intl8.string(tmp(tmp2[18]).t.VsY8ZW);
    obj15.buttonOnPress = tmp12;
    const obj16 = { style: tmp7.imageContainer, children: null };
    const items4 = [tmp7.image];
    const tmp35 = tieredTenureBadgeData(tmp2[22]);
    let upcomingBadge = tieredTenureBadgeData.status === tmp(tmp2[7]).TieredTenureBadgeStatus.UPCOMING;
    if (!upcomingBadge) {
      upcomingBadge = tieredTenureBadgeData.status === tmp(tmp2[7]).TieredTenureBadgeStatus.WITHHELD;
    }
    if (upcomingBadge) {
      upcomingBadge = tmp7.upcomingBadge;
    }
    const obj17 = { resizeMode: "contain", style: null, source: null };
    items4[1] = upcomingBadge;
    obj17.style = items4;
    const obj18 = { uri: tmp15 };
    obj17.source = obj18;
    obj16.children = closure_7(tieredTenureBadgeData(tmp2[23]), obj17);
    obj15.headerComponent = closure_7(View, obj16);
    obj15.pillText = stringResult;
    return closure_7(tmp35, obj15);
  }
  let obj6 = isNitroHomeBadgeDirectoryEnabled(stateFromStores[10]);
}
