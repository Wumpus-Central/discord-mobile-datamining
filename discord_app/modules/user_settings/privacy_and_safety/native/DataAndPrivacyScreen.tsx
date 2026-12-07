// discord_app/modules/user_settings/privacy_and_safety/native/DataAndPrivacyScreen.tsx
import util from "../../../../intl/index.native.tsx";
import SecureFramesUtils from "../../../rtc/SecureFramesUtils.tsx";
import SettingBuilders from "../../../settings/native/renderer/SettingBuilders.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConsentStore from "../../../../stores/ConsentStore.tsx";

require = fn;
const MobileUserSettings = fn(8417).MobileUserSettings;
const Constants = fn(1071);
({ HelpdeskArticles: closure_6, UserSettingsSections: metroImportDefault } = Constants);
const jsxProd = fn(21);
({ jsx: closure_8, Fragment: closure_9, jsxs: closure_10 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/privacy_and_safety/native/DataAndPrivacyScreen.tsx");

export default function DataAndPrivacySettings() {
  stackNavigation = stackNavigation(1505).useStackNavigation();
  closure_129_0 = stackNavigation;
  let obj = stackNavigation(1505);
  const pinotDataPrivacySections = stackNavigation(17987).usePinotDataPrivacySections();
  let obj2 = stackNavigation(17987);
  let obj4 = { settings: null, subLabel: null };
  items = [MobileUserSettings.USE_DATA_TO_IMPROVE_DISCORD];
  obj4.settings = items;
  const isProfilePrivacyLocked = stackNavigation(16741).useIsProfilePrivacyLocked();
  let intl = stackNavigation(1113).intl;
  const obj5 = { helpdeskArticle: null };
  let obj3 = stackNavigation(16741);
  obj5.helpdeskArticle = items1(2194).getArticleURL(constants.DATA_PRIVACY_CONTROLS);
  obj4.subLabel = intl.format(stackNavigation(1113).t["igTSG/"], obj5);
  items1 = [obj4, , ,];
  const obj7 = { settings: null, subLabel: null };
  let items2 = [MobileUserSettings.USE_DATA_TO_CUSTOMIZE_DISCORD];
  obj7.settings = items2;
  let intl2 = stackNavigation(1113).intl;
  const obj8 = { helpdeskArticle: null };
  let obj6 = items1(2194);
  obj8.helpdeskArticle = items1(2194).getArticleURL(constants.DATA_USED_FOR_RECOMMENDED);
  obj7.subLabel = intl2.format(stackNavigation(1113).t["eQL/Mr"], obj8);
  items1[1] = obj7;
  const obj10 = { settings: null, subLabel: null };
  let items3 = [MobileUserSettings.USE_DATA_FOR_QUESTS];
  obj10.settings = items3;
  let intl3 = stackNavigation(1113).intl;
  const obj11 = { helpdeskArticle: null };
  const obj9 = items1(2194);
  obj11.helpdeskArticle = items1(2194).getArticleURL(constants.QUESTS_PRIVACY_CONTROLS);
  obj10.subLabel = intl3.format(stackNavigation(1113).t.cf9mvV, obj11);
  items1[2] = obj10;
  const obj13 = { settings: null, subLabel: null };
  const items4 = [MobileUserSettings.USE_DATA_FOR_QUESTS_3P];
  obj13.settings = items4;
  let intl4 = stackNavigation(1113).intl;
  const obj14 = { helpdeskArticle: null };
  const obj12 = items1(2194);
  obj14.helpdeskArticle = items1(2194).getArticleURL(constants.QUESTS_PRIVACY_CONTROLS);
  obj13.subLabel = intl4.format(stackNavigation(1113).t["2QFDU/"], obj14);
  items1[3] = obj13;
  HermesBuiltin.arraySpread(pinotDataPrivacySections, 4);
  const obj16 = { label: null, settings: null, subLabel: null };
  const intl5 = stackNavigation(1113).intl;
  obj16.label = intl5.string(stackNavigation(1113).t.BG7QsQ);
  const items5 = [MobileUserSettings.REQUEST_YOUR_DATA];
  obj16.settings = items5;
  const intl6 = stackNavigation(1113).intl;
  const obj17 = { helpdeskArticle: null };
  const obj15 = items1(2194);
  obj17.helpdeskArticle = items1(2194).getArticleURL(constants.GDPR_REQUEST_DATA);
  obj16.subLabel = intl6.format(stackNavigation(1113).t.P3kNfr, obj17);
  items1.push(obj16);
  let tmp10;
  if (isProfilePrivacyLocked) {
    tmp10 = closure_8(tmp(16739).ProfilePrivacyNotice, {});
  }
  const obj19 = { label: tmp10, settings: null, subLabel: null };
  const items6 = [MobileUserSettings.PROFILE_PRIVACY];
  obj19.settings = items6;
  const intl7 = tmp(1113).intl;
  obj19.subLabel = intl7.format(stackNavigation(1113).t.N1P5gE, {
    onClick() {
      return stackNavigation.navigate(constants2.CONTENT_AND_SOCIAL);
    },
  });
  items1.push(obj19);
  const obj21 = { settings: null };
  const items7 = [MobileUserSettings.NOTIFY_FRIENDS_ON_PROFILE_UPDATE];
  obj21.settings = items7;
  items1.push(obj21);
  const effect = noop.useEffect(() => {
    if (!fetchedConsents.fetchedConsents) {
      const consents = stackNavigation(16781).fetchConsents();
      const obj = stackNavigation(16781);
    }
    const harvestStatus = stackNavigation(16784).fetchHarvestStatus();
    const obj2 = stackNavigation(16784);
  }, []);
  const items8 = [stackNavigation, items1];
  const obj22 = { children: null };
  const memo = noop.useMemo(() => {
    const obj2 = { sections: null };
    items = [...items1];
    const obj3 = { label: null, settings: null, subLabel: null };
    const intl = util.intl;
    obj3.label = intl.string(util.t.Me5lVK);
    items1 = [,];
    ({ DATA_AND_PRIVACY_SECURE_FRAMES_PERSISTENT_CODES: arr2[0], ENCRYPTION_VERIFIED_DEVICES: arr2[1] } =
      MobileUserSettings);
    obj3.settings = items1;
    const intl2 = util.intl;
    const obj4 = { helpArticle: null };
    const obj = SettingBuilders;
    obj4.helpArticle = SecureFramesUtils.getSecureFramesHelpdeskArticle();
    obj3.subLabel = intl2.format(util.t["/6sFWa"], obj4);
    items[tmp] = obj3;
    const navigation = stackNavigation;
    const obj6 = { label: null, settings: null, subLabel: null };
    const intl3 = util.intl;
    obj6.label = intl3.string(util.t["+uHbqE"]);
    const items2 = [,];
    ({ SAFETY_TERMS_OF_SERVICE: arr3[0], SAFETY_PRIVACY_POLICY: arr3[1] } = MobileUserSettings);
    obj6.settings = items2;
    const intl4 = util.intl;
    obj6.subLabel = intl4.format(util.t.R5N31P, {
      onClick() {
        return navigation.navigate(constants.ACCOUNT);
      },
    });
    const items3 = [obj6];
    HermesBuiltin.arraySpread(items3, tmp + 1);
    obj2.sections = items;
    return obj.createList(obj2);
  }, items8);
  const obj23 = { screen: null };
  const obj18 = items1(2194);
  const obj20 = {
    onClick() {
      return stackNavigation.navigate(constants2.CONTENT_AND_SOCIAL);
    },
  };
  obj23.screen = stackNavigation(16737).SettingsScreen.DATA_AND_PRIVACY;
  const items9 = [closure_8(items1(16737), obj23), closure_8(items1(16607), { node: memo })];
  obj22.children = items9;
  return closure_10(closure_9, obj22);
}
