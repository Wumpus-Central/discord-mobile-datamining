// discord_app/modules/quests/native/QuestHome.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import useNavigation from "../../../design/components/Navigator/native/useNavigation.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import QuestTypes from "../QuestTypes.tsx";
import AdCreativeType from "../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import openUserSettings from "../../user_settings/core/native/openUserSettings.tsx";
import QuestActionCreators from "../QuestActionCreators.tsx";
import QuestDataUtils from "../utils/QuestDataUtils.tsx";
import BountiesModalActionCreatorsDefault from "BountiesModal/BountiesModalActionCreators.tsx";
import BountiesModalTypes from "BountiesModal/BountiesModalTypes.tsx";
import QuestHomeEmptyStateDefault from "QuestHomeEmptyState.tsx";
import QuestHomeBountiesDefault from "QuestHomeBounties.tsx";
import OrbsArcadeQuestHomeSectionDefault from "../../orbs_arcade/native/OrbsArcadeQuestHomeSection.tsx";
import QuestCard from "QuestCard.tsx";
import QuestHomeOpenTriggerPoint2 from "../../experiments/trigger_points/QuestHomeOpenTriggerPoint.tsx";
import QuestHomeRoundtripTrackerDefault from "../QuestHomeRoundtripTracker.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import QuestHomeNavigationStore from "../QuestHomeNavigationStore.tsx";
import QuestStore from "../QuestStore.tsx";
import QuestUtmStore from "../QuestUtmStore.tsx";

require = fn;
function EmptyStateNoQuestsAvailable() {
  const navigation = useNavigation.useNavigation();
  items = [navigation];
  const callback = noop.useCallback(() => navigation.goBack(), items);
  const obj2 = { action: null };
  const obj3 = { variant: "secondary", text: null, onPress: null };
  const intl = util.intl;
  obj3.text = intl.string(util.t["/g10LC"]);
  obj3.onPress = callback;
  obj2.action = colors(components_Button_Button.Button, obj3);
  return colors(QuestHomeEmptyStateDefault, obj2);
}
function EmptyStateFiltered(onClearFilters) {
  const obj = { action: null, title: null, subtitle: null };
  const obj2 = { variant: "secondary", text: null, onPress: null };
  const intl = util.intl;
  obj2.text = intl.string(util.t.urZl31);
  obj2.onPress = onClearFilters.onClearFilters;
  obj.action = colors(components_Button_Button.Button, obj2);
  const intl2 = util.intl;
  obj.title = intl2.string(util.t.PBfFnx);
  const intl3 = util.intl;
  obj.subtitle = intl3.string(util.t.nwdKFC);
  return colors(QuestHomeEmptyStateDefault, obj);
}
function HeaderPreviewButton() {
  const callback = noop.useCallback(() => {
    ModalActionCreatorsDefault.popAll();
    openUserSettings.openUserSettings({ screen: QUEST_PREVIEW_TOOL_2.QUEST_PREVIEW_TOOL_2 });
  }, []);
  const tmp = closure_17();
  let tmp5 = null;
  if (obj.useShouldShowPreviewToolTab()) {
    const obj2 = { style: tmp.previewButton, children: null };
    const obj3 = { grow: true, onPress: callback, variant: "primary", text: null };
    const intl = util.intl;
    obj3.text = intl.string(util.t.tx5Ax5);
    obj2.children = colors(components_Button_Button.Button, obj3);
    tmp5 = colors(hasOwnProperty, obj2);
  }
  return tmp5;
}
function HeaderWithBounties(arg0) {
  ({ orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel } = arg0);
  return colors(QuestHomeBountiesDefault, { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel });
}
function QuestsSectionHeader(onLayout) {
  const obj = { style: null, onLayout: onLayout.onLayout, children: null };
  items = [,];
  ({ sectionHeader: arr[0], sectionHeaderWithTag: arr[1] } = closure_17());
  obj.style = items;
  const obj2 = { variant: "body-lg/semibold", color: "text-strong", children: null };
  const intl = util.intl;
  obj2.children = intl.string(util.t.JALI2K);
  obj.children = colors(Text_Text.Text, obj2);
  return colors(hasOwnProperty, obj);
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, ActivityIndicator: closure_6, StyleSheet } = get_ActivityIndicator);
const QuestHomeSection = fn(9929).QuestHomeSection;
const QuestsExperimentLocations = fn(6271).QuestsExperimentLocations;
const Constants = fn(1071);
({ AnalyticEvents: map1, UserSettingsSections: closure_14 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  container: { flex: 1 },
  loadingContainer: null,
  sectionHeader: null,
  previewButton: null,
  sectionHeaderWithTag: null,
};
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.justifyContent = "center";
obj3.alignItems = "center";
obj.loadingContainer = obj3;
obj.sectionHeader = { marginBottom: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 };
let obj4 = { marginBottom: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16 };
obj.previewButton = {
  marginBottom: nativeDefault.space.PX_16,
  paddingHorizontal: nativeDefault.space.PX_16,
  backgroundColor: "transparent",
};
let obj5 = {
  marginBottom: nativeDefault.space.PX_16,
  paddingHorizontal: nativeDefault.space.PX_16,
  backgroundColor: "transparent",
};
obj.sectionHeaderWithTag = { gap: nativeDefault.space.PX_4 };
let closure_17 = createStyles.createStyles(obj);
let closure_23 = noop.memo(function MeasuredHeader(onLayout) {
  const obj = { onLayout: onLayout.onLayout, children: null };
  ({
    shouldShowBounties,
    shouldShowOrbsArcade,
    onQuestsSectionHeaderLayout,
    onOrbsArcadeSectionLayout,
    orbShopProducts,
    obtainableOrbRewards,
    showOrbShopPlaceholderCarousel,
  } = onLayout);
  items = [colors(HeaderPreviewButton, {}), , ,];
  let tmp3Result = null;
  if (shouldShowBounties) {
    const obj2 = { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel };
    tmp3Result = colors(HeaderWithBounties, obj2);
  }
  items[1] = tmp3Result;
  let tmp3Result2 = null;
  if (shouldShowOrbsArcade) {
    const obj3 = { location: QuestsExperimentLocations.QUEST_HOME_MOBILE, onLayout: onOrbsArcadeSectionLayout };
    tmp3Result2 = colors(OrbsArcadeQuestHomeSectionDefault, obj3);
  }
  items[2] = tmp3Result2;
  items[3] = colors(QuestsSectionHeader, { onLayout: onQuestsSectionHeaderLayout });
  obj.children = items;
  return closure_1_16(hasOwnProperty, obj);
});
let closure_24 = noop.memo(function QuestHomeRewardCard(quest) {
  quest = quest.quest;
  const rewardVisibilityRef = quest.rewardVisibilityRef;
  items = [rewardVisibilityRef];
  const items1 = [quest.id, rewardVisibilityRef];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    let listeners = rewardVisibilityRef.current.listeners;
    listeners.add(arg0);
    return () => {
      const listeners = rewardVisibilityRef.current.listeners;
      listeners.delete(closure_0);
    };
  }, items);
  const syncExternalStore = noop.useSyncExternalStore(
    callback,
    noop.useCallback(() => {
      const questIds = rewardVisibilityRef.current.questIds;
      return questIds.has(quest.id);
    }, items1),
  );
  return colors(QuestCard.QuestCard, {
    quest,
    questContentPosition: quest.questContentPosition,
    containerPadding: 0,
    isRewardVisible: syncExternalStore,
    sourceQuestContent: QuestTypes.QuestContent.QUEST_HOME_MOBILE,
  });
});
let obj6 = { gap: nativeDefault.space.PX_4 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestHome.tsx");

export default noop.memo(function QuestHome(filters) {
  ({ containerStyle, isNavigationComplete, scrollToQuestId } = filters);
  filters = filters.filters;
  const sortMethod = filters.sortMethod;
  let excludedQuests;
  let ref;
  let previewAdCreativeIds;
  let isLoading;
  let questHomeBounties;
  let enabled4;
  let products;
  let obtainableOrbRewards;
  let showPlaceholderCarousel;
  const isEligibleForQuests = scrollToQuestId(sortMethod[29]).getIsEligibleForQuests();
  let tmp4 = previewAdCreativeIds();
  let obj = scrollToQuestId(sortMethod[29]);
  let tmp5 = filters;
  items = [filters, sortMethod];
  const filteredQuests = scrollToQuestId(sortMethod[23]).useFilteredQuests(
    scrollToQuestId(sortMethod[23]).QuestTabs.ALL,
    excludedQuests.useMemo(() => ({ filters, sortMethod }), items),
  );
  excludedQuests = filteredQuests.excludedQuests;
  let isFetchingCurrentQuests = filteredQuests.isFetchingCurrentQuests;
  const hasFetched = filteredQuests.hasFetched;
  const arr3 = filters(sortMethod[31])(filteredQuests.quests);
  let obj2 = scrollToQuestId(sortMethod[23]);
  const items1 = [ref];
  const stateFromStoresArray = scrollToQuestId(sortMethod[12]).useStateFromStoresArray(items1, () => {
    const quests = ref.quests;
    const found = Array.from(quests.values()).filter((item) => !scrollToQuestId(sortMethod[32]).isQuestExpired(item));
    const mapped = found.map((id) => id.id);
    return mapped.sort();
  }, []);
  const items2 = [stateFromStoresArray];
  const effect = excludedQuests.useEffect(() => {
    if (stateFromStoresArray.length > 0) {
      QuestActionCreators.markAdContentSeen(AdCreativeType.AdCreativeType.QUEST, tmp);
    }
  }, items2);
  excludedQuests.useRef(null);
  const items3 = [scrollToQuestId, arr3, excludedQuests];
  const memo = excludedQuests.useMemo(() => {
    if (null == scrollToQuestId) {
      return null;
    } else {
      const result = QuestDataUtils.findQuestOrReplacement(tmp, arr3, excludedQuests);
      scrollToQuestId = result;
      let findIndexResult = null;
      if (null != result) {
        findIndexResult = arr3.findIndex((id) => id.id === result.id);
      }
      return findIndexResult;
    }
  }, items3);
  const items4 = [scrollToQuestId, arr3, excludedQuests, hasFetched, isFetchingCurrentQuests];
  const effect1 = excludedQuests.useEffect(() => {
    let tmp2 = null != scrollToQuestId;
    if (tmp2) {
      tmp2 = "" !== scrollToQuestId;
    }
    if (tmp2) {
      tmp2 = hasFetched;
    }
    if (tmp2) {
      tmp2 = !isFetchingCurrentQuests;
    }
    if (tmp2) {
      let tmp8 = null == QuestDataUtils.findQuestOrReplacement(scrollToQuestId, arr3, excludedQuests);
      if (tmp8) {
        tmp8 = ref.current !== scrollToQuestId;
      }
      if (tmp8) {
        const obj3 = { text: null, variant: "critical", duration: 5000 };
        const intl = util.intl;
        obj3.text = intl.string(util.t.sIyHuY);
        ToastActionCreatorsDefault.open("QUEST_HOME_MOBILE_DEEP_LINK_QUEST_NOT_FOUND", obj3);
        const obj5 = { quest_id: scrollToQuestId };
        AnalyticsUtilsDefault.track(constants.QUEST_HOME_MOBILE_DEEP_LINK_MISSING_QUEST, obj5);
        ref.current = scrollToQuestId;
      }
    }
  }, items4);
  closure_129_0 = memo;
  closure_129_1 = tmp11;
  let obj4 = scrollToQuestId(sortMethod[12]);
  const items5 = [arr3];
  const stateFromStores = scrollToQuestId(sortMethod[12]).useStateFromStores(items5, () => arr3.useReducedMotion);
  closure_129_2 = stateFromStores;
  ref = excludedQuests.useRef(null);
  closure_129_3 = ref;
  const ref1 = excludedQuests.useRef({ parent: { scrollY: 0 }, children: {} });
  closure_129_4 = ref1;
  const callback = excludedQuests.useCallback((arg0) => {
    const keys = Object.keys(excludedQuests.current.children);
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let tmp4 = null != arg0;
      if (tmp4) {
        tmp4 = tmp3 !== arg0;
      }
      if (!tmp4) {
        let tmp8 = excludedQuests.current.children[tmp3];
        if (tmp8 != null) {
          let calculateVisibility = tmp8.calculateVisibility;
          if (calculateVisibility != null) {
            let calculateVisibilityResult = calculateVisibility();
          }
        }
      }
      continue;
    }
  }, []);
  closure_129_5 = callback;
  const items6 = [callback];
  const items7 = [callback];
  const callback1 = excludedQuests.useCallback((nativeEvent) => {
    excludedQuests.current.parent.scrollY = nativeEvent.nativeEvent.contentOffset.y;
    isFetchingCurrentQuests();
  }, items6);
  const callback2 = excludedQuests.useCallback((nativeEvent) => {
    excludedQuests.current.parent.layout = nativeEvent.nativeEvent.layout;
    isFetchingCurrentQuests();
  }, items7);
  const tmp18 = isEligibleForQuests(excludedQuests.useState(false), 2);
  const first = tmp18[0];
  closure_129_6 = first;
  closure_129_7 = tmp18[1];
  const items8 = [callback];
  const callback3 = excludedQuests.useCallback(() => {
    arr3(true);
  }, []);
  const callback4 = excludedQuests.useCallback((nativeEvent, arg1) => {
    const obj = {};
    const merged = Object.assign(excludedQuests.current.children[arg1]);
    obj.layout = nativeEvent.nativeEvent.layout;
    excludedQuests.current.children[arg1] = obj;
    isFetchingCurrentQuests(arg1);
  }, items8);
  const items9 = [stateFromStores];
  const callback5 = excludedQuests.useCallback((index) => {
    let num = arg1;
    if (arg1 === undefined) {
      num = 0;
    }
    if (null != isEligibleForQuests.current) {
      const current = tmp.current;
      const obj = { index, animated: !sortMethod, viewOffset: -num + nativeDefault.space.PX_8 };
      current.scrollToIndex(obj);
    }
  }, items9);
  closure_129_8 = callback5;
  const items10 = [callback];
  const callback6 = excludedQuests.useCallback((nativeEvent) => {
    excludedQuests.current.parent.firstItemOffset = nativeEvent.nativeEvent.layout.height;
    isFetchingCurrentQuests();
  }, items10);
  const items11 = [first, stateFromStores, memo, callback5];
  const effect2 = excludedQuests.useEffect(() => {
    let tmp2 = null != scrollToQuestId;
    if (tmp2) {
      tmp2 = -1 !== scrollToQuestId;
    }
    if (tmp2) {
      tmp2 = hasFetched;
    }
    if (tmp2) {
      stateFromStoresArray(scrollToQuestId);
      QuestHomeNavigationStore.setState({ scrollToQuestId: null });
    }
  }, items11);
  closure_129_9 = excludedQuests.useRef(0);
  const callback7 = excludedQuests.useCallback((nativeEvent) => {
    closure_9.current = nativeEvent.nativeEvent.layout.y;
  }, []);
  closure_129_10 = excludedQuests.useRef(null);
  const callback8 = excludedQuests.useCallback((nativeEvent) => {
    ref.current = nativeEvent.nativeEvent.layout.y;
  }, []);
  const callback9 = excludedQuests.useCallback(() => {
    ref.current = null;
  }, []);
  const items12 = [first, arr3.length > 0, stateFromStores, callback5];
  const effect3 = excludedQuests.useEffect(() => {
    if (hasFetched) {
      let obj = { equalityFn: null, fireImmediately: true };
      const _Object = Object;
      obj.equalityFn = Object.is;
      return QuestHomeNavigationStore.subscribe(
        (scrollToSection) => scrollToSection.scrollToSection,
        (arg0) => {
          if (null != arg0) {
            stateFromStoresArray.setState({ scrollToSection: null });
            if (null != ref.current) {
              let num = ref2.current.parent.firstItemOffset;
              if (num == null) {
                num = 0;
              }
              if (arg0 === ref3.ORBS_ARCADE) {
                if (null != ref4.current) {
                  closure_1_8(0, num - tmp8.current);
                }
              } else if (filters) {
                closure_1_8(0, num - ref3.current);
              } else {
                const current = tmp13.current;
                const obj = { animated: !sortMethod };
                current.scrollToEnd(obj);
              }
            }
          }
        },
        obj,
      );
    }
  }, items12);
  const tmp29 = callback4((getUtmCurrentContext) => getUtmCurrentContext.getUtmCurrentContext());
  const obj6 = { name: null, type: null, properties: null };
  let obj5 = scrollToQuestId(sortMethod[12]);
  obj6.name = scrollToQuestId(sortMethod[39]).ImpressionNames.QUEST_HOME;
  obj6.type = scrollToQuestId(sortMethod[39]).ImpressionTypes.VIEW;
  const tmp30 = filters(sortMethod[38]);
  obj6.properties = {
    utm_source_current: tmp29.utmSourceCurrent,
    utm_medium_current: tmp29.utmMediumCurrent,
    utm_campaign_current: tmp29.utmCampaignCurrent,
    utm_content_current: tmp29.utmContentCurrent,
    tab: scrollToQuestId(sortMethod[23]).QuestTabs.ALL,
  };
  tmp30(obj6);
  const items13 = [isEligibleForQuests];
  const effect4 = excludedQuests.useEffect(() => {
    if (isEligibleForQuests) {
      const QuestHomeOpenTriggerPoint = QuestHomeOpenTriggerPoint2.QuestHomeOpenTriggerPoint;
      QuestHomeOpenTriggerPoint.trigger();
    }
  }, items13);
  const items14 = [filters, sortMethod, hasFetched, ref];
  const effect5 = excludedQuests.useEffect(() => {
    let tmp2 = null != ref.current;
    if (tmp2) {
      tmp2 = hasFetched;
    }
    if (tmp2) {
      const current = ref.current;
      current.scrollToOffset({ offset: 0, animated: false });
    }
  }, items14);
  const obj7 = {
    utm_source_current: tmp29.utmSourceCurrent,
    utm_medium_current: tmp29.utmMediumCurrent,
    utm_campaign_current: tmp29.utmCampaignCurrent,
    utm_content_current: tmp29.utmContentCurrent,
    tab: scrollToQuestId(sortMethod[23]).QuestTabs.ALL,
  };
  const questHomeSortingFilteringAnalytics = scrollToQuestId(sortMethod[23]).useQuestHomeSortingFilteringAnalytics({
    selectedSortMethod: sortMethod,
    selectedFilters: filters,
    numQuestsVisible: arr3.length,
  });
  const obj8 = scrollToQuestId(sortMethod[23]);
  const obj9 = { selectedSortMethod: sortMethod, selectedFilters: filters, numQuestsVisible: arr3.length };
  const enabled = scrollToQuestId(sortMethod[41]).useVirtualCurrencyMobileEnabled().enabled;
  const QuestHomeBountiesFeatureGateExperiment = scrollToQuestId(sortMethod[42]).QuestHomeBountiesFeatureGateExperiment;
  const OrbsHoldoutExperiment = scrollToQuestId(sortMethod[43]).OrbsHoldoutExperiment;
  const enabled2 = OrbsHoldoutExperiment.useConfig({ location: callback6.QUEST_HOME_MOBILE }).enabled;
  const OrbsArcadeExperiment = scrollToQuestId(sortMethod[44]).OrbsArcadeExperiment;
  let enabled3 = OrbsArcadeExperiment.useConfig({ location: callback6.QUEST_HOME_MOBILE }).enabled;
  const obj10 = scrollToQuestId(sortMethod[41]);
  const obj11 = { location: callback6.QUEST_HOME_MOBILE };
  const obj12 = { location: callback6.QUEST_HOME_MOBILE };
  const obj13 = { location: callback6.QUEST_HOME_MOBILE };
  const params = scrollToQuestId(sortMethod[45]).useRoute().params;
  previewAdCreativeIds = undefined;
  if (params != null) {
    previewAdCreativeIds = params.previewAdCreativeIds;
  }
  const obj14 = scrollToQuestId(sortMethod[45]);
  const fetchQuestHomeBounties = scrollToQuestId(sortMethod[23]).useFetchQuestHomeBounties({ previewAdCreativeIds });
  isLoading = fetchQuestHomeBounties.isLoading;
  questHomeBounties = fetchQuestHomeBounties.questHomeBounties;
  const items15 = [previewAdCreativeIds, isLoading, questHomeBounties];
  const effect6 = obj3.useEffect(() => {
    if (null != previewAdCreativeIds) {
      if (0 !== previewAdCreativeIds.length) {
        if (!isLoading) {
          const found = questHomeBounties.find((id) => previewAdCreativeIds.includes(id.id));
          if (null != found) {
            const obj2 = {
              bountyId: found.id,
              sourceQuestContent: QuestTypes.QuestContent.VIDEO_MODAL_MOBILE,
              variant: BountiesModalTypes.BountiesModalVariant.VERTICAL_SCROLL,
            };
            BountiesModalActionCreatorsDefault.showModal(obj2);
          }
        }
      }
    }
  }, items15);
  enabled4 = enabled;
  if (enabled) {
    enabled4 = QuestHomeBountiesFeatureGateExperiment.useConfig(obj11).enabled;
  }
  if (enabled4) {
    enabled4 = !enabled2;
  }
  if (enabled4) {
    enabled4 = tmp(tmp2[47]).shouldShowBountiesGivenFilters(filters);
    const tmpResult5 = tmp(tmp2[47]);
  }
  const tmpResult = scrollToQuestId(sortMethod[23]);
  const questHomeOrbShopCarouselData = scrollToQuestId(sortMethod[48]).useQuestHomeOrbShopCarouselData({
    enabled: enabled4,
  });
  products = questHomeOrbShopCarouselData.products;
  obtainableOrbRewards = questHomeOrbShopCarouselData.obtainableOrbRewards;
  showPlaceholderCarousel = questHomeOrbShopCarouselData.showPlaceholderCarousel;
  if (enabled3) {
    enabled3 = enabled;
  }
  if (enabled3) {
    enabled3 = !enabled2;
  }
  if (enabled3) {
    enabled3 = 0 === filters.length;
  }
  const items16 = [enabled3, callback9];
  const effect7 = obj3.useEffect(() => {
    if (!enabled3) {
      callback9();
    }
  }, items16);
  let tmp40 = enabled4;
  if (enabled4) {
    tmp40 = !isLoading;
  }
  if (tmp40) {
    tmp40 = questHomeBounties.length > 0;
  }
  closure_130_0 = tmp40;
  const tmpResult6 = scrollToQuestId(sortMethod[48]);
  const navigation = scrollToQuestId(sortMethod[13]).useNavigation();
  closure_130_1 = navigation;
  closure_130_2 = obj3.useRef(false);
  closure_130_3 = obj3.useRef(false);
  closure_130_4 = obj3.useRef(false);
  const items17 = [tmp40];
  const effect8 = obj3.useEffect(() => {
    if (scrollToQuestId) {
      sortMethod.current = true;
    }
  }, items17);
  const effect9 = obj3.useEffect(() => {
    function handleBountiesModalPush(key) {
      if (key.key === scrollToQuestId(sortMethod[14]).BOUNTIES_MODAL_KEY) {
        isEligibleForQuests.current = true;
      }
    }
    const subscription = filters(sortMethod[15]).subscribe("MODAL_PUSH", handleBountiesModalPush);
    return () => {
      DispatcherDefault.unsubscribe("MODAL_PUSH", handleBountiesModalPush);
    };
  }, []);
  const effect10 = obj3.useEffect(() => {
    function handleClaimSuccess() {
      excludedQuests.current = true;
    }
    const subscription = filters(sortMethod[15]).subscribe("BOUNTIES_CLAIM_REWARD_SUCCESS", handleClaimSuccess);
    return () => {
      DispatcherDefault.unsubscribe("BOUNTIES_CLAIM_REWARD_SUCCESS", handleClaimSuccess);
    };
  }, []);
  const items18 = [navigation];
  const effect11 = obj3.useEffect(
    () =>
      filters.addListener("beforeRemove", () => {
        if (ref.current) {
          if (ref3.current) {
            scrollToQuestId(sortMethod[16]).fireSurveyAction(
              scrollToQuestId(sortMethod[17]).SurveyActionTypes.BOUNTY_SESSION_COMPLETED,
            );
            const obj = scrollToQuestId(sortMethod[16]);
          } else {
            const fireSurveyAction = scrollToQuestId(sortMethod[16]).fireSurveyAction;
            const SurveyActionTypes = scrollToQuestId(sortMethod[17]).SurveyActionTypes;
            if (ref2.current) {
              fireSurveyAction(SurveyActionTypes.BOUNTY_ABANDONED);
            } else {
              fireSurveyAction(SurveyActionTypes.BOUNTY_IMMEDIATE_DISMISSAL);
            }
            const tmp5 = scrollToQuestId(sortMethod[16]);
          }
        }
      }),
    items18,
  );
  const items19 = [
    enabled4,
    enabled3,
    callback6,
    callback7,
    callback8,
    products,
    obtainableOrbRewards,
    showPlaceholderCarousel,
  ];
  const obj15 = { questIds: null, listeners: null };
  const callback10 = obj3.useCallback(
    () =>
      colors(closure_23, {
        shouldShowBounties: enabled4,
        shouldShowOrbsArcade: enabled3,
        onLayout: callback6,
        onQuestsSectionHeaderLayout: callback7,
        onOrbsArcadeSectionLayout: callback8,
        orbShopProducts: products,
        obtainableOrbRewards,
        showOrbShopPlaceholderCarousel: showPlaceholderCarousel,
      }),
    items19,
  );
  const tmpResult7 = scrollToQuestId(sortMethod[13]);
  obj15.questIds = new Set();
  set = new Set();
  obj15.listeners = new Set();
  excludedQuests.useRef(obj15);
  const memo1 = obj3.useMemo(() => ({ itemVisiblePercentThreshold: 1, minimumViewTime: 0 }), []);
  const callback11 = obj3.useCallback((viewableItems) => {
    viewableItems = viewableItems.viewableItems;
    set = new Set(viewableItems.map((item) => item.item.id));
    const questIds = ref2.current.questIds;
    if (questIds.size !== set.size) {
      ref2.current.questIds = set;
      const listeners = ref2.current.listeners;
      for (const item10031 of listeners) {
        let item10031Result = item10031();
        continue;
      }
    } else {
      items = [];
      HermesBuiltin.arraySpread(tmp2, 0);
    }
  }, []);
  let mapped = arr3.map((id) => id.id);
  const items20 = [mapped.join(","), ref];
  const effect12 = obj3.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      const result = current.recomputeViewableItems();
    }
  }, items20);
  const items21 = [ref1];
  const items22 = [arr3, callback4];
  const callback12 = obj3.useCallback((item) => {
    item = item.item;
    const index = item.index;
    return callback9(scrollToQuestId(sortMethod[49]).QuestContentImpressionTrackerNative, {
      questOrQuests: item,
      questContent: scrollToQuestId(sortMethod[28]).QuestContent.QUEST_HOME_MOBILE,
      questContentPosition: index,
      trackGuildAndChannelMetadata: false,
      visibilityRef: ref1,
      skipRemountKey: true,
      sourceQuestContent: scrollToQuestId(sortMethod[28]).QuestContent.QUEST_HOME_MOBILE,
      children() {
        return colors(closure_24, { quest: item, questContentPosition: index, rewardVisibilityRef });
      },
    });
  }, items21);
  let tmp54 = !isNavigationComplete;
  const callback13 = obj3.useCallback((arg0) => {
    const index = arg0;
    const obj = {};
    const merged = Object.assign(arg0);
    obj.onLayout = function onLayout(arg0) {
      if (null != arr3[index.index]) {
        callback4(arg0, tmp.id);
      }
      index.onLayout(arg0);
    };
    return callback9(isFetchingCurrentQuests, obj);
  }, items22);
  if (isNavigationComplete) {
    let tmp55 = enabled4;
    if (enabled4) {
      tmp55 = isLoading;
    }
    tmp54 = tmp55;
  }
  if (!tmp54) {
    if (isFetchingCurrentQuests) {
      isFetchingCurrentQuests = 0 === arr3.length;
    }
    tmp54 = isFetchingCurrentQuests;
  }
  isFetchingCurrentQuests = tmp54;
  excludedQuests.useRef(enabled4);
  const items23 = [enabled4];
  const effect13 = obj3.useEffect(() => {
    closure_27.current = enabled4;
  }, items23);
  const items24 = [isEligibleForQuests];
  const effect14 = obj3.useEffect(() => {
    if (isEligibleForQuests) {
      const obj2 = { includesBounties: ref3.current };
      QuestHomeRoundtripTrackerDefault.startTracking(obj2);
      return () => {
        filters(sortMethod[50]).clearTracking();
      };
    }
  }, items24);
  const items25 = [isEligibleForQuests, tmp54];
  const effect15 = obj3.useEffect(() => {
    let tmp = isEligibleForQuests;
    if (isEligibleForQuests) {
      tmp = !isFetchingCurrentQuests;
    }
    if (tmp) {
      const obj2 = { includesBounties: ref3.current };
      QuestHomeRoundtripTrackerDefault.stopTracking(obj2);
    }
  }, items25);
  scrollToQuestId(sortMethod[23]);
  if (!isEligibleForQuests) {
    return null;
  } else if (tmp54) {
    const obj16 = { style: null, children: null };
    const items26 = [tmp4.loadingContainer, containerStyle];
    obj16.style = items26;
    tmp4 = hasFetched;
    obj16.children = callback9(hasFetched, { animating: true });
    let tmp71Result = callback9(isFetchingCurrentQuests, obj16);
  } else if (0 === arr3.length) {
    const obj17 = { style: null, children: null };
    const items27 = [tmp4.container, containerStyle];
    obj17.style = items27;
    if (0 === filters.length) {
      let tmp62Result = tmp62(isLoading, {});
    } else {
      const obj18 = { onClearFilters: filters.onClearFilters };
      tmp62Result = tmp62(questHomeBounties, obj18);
    }
    obj17.children = tmp62Result;
    callback9(isFetchingCurrentQuests, obj17);
  } else {
    const obj19 = {
      ref,
      contentContainerStyle: null,
      style: null,
      accessibilityLabel: null,
      data: null,
      renderItem: null,
      viewabilityConfig: null,
      onViewableItemsChanged: null,
      showsHorizontalScrollIndicator: false,
      ListHeaderComponent: null,
      CellRendererComponent: null,
      onLayout: null,
      onScroll: null,
      onLoad: null,
      scrollEventThrottle: 16,
    };
    if (!enabled4) {
      let num = tmp5(tmp2[11]).space.PX_16;
    } else {
      num = 0;
    }
    const obj20 = { paddingTop: num, paddingBottom: filters(sortMethod[30])().bottom };
    obj19.contentContainerStyle = obj20;
    const items28 = [tmp4.container, containerStyle];
    obj19.style = items28;
    let intl = tmp(tmp2[20]).intl;
    obj19.accessibilityLabel = intl.string(tmp(tmp2[20]).t.JALI2K);
    obj19.data = arr3;
    obj19.renderItem = callback12;
    obj19.viewabilityConfig = memo1;
    obj19.onViewableItemsChanged = callback11;
    obj19.ListHeaderComponent = callback10;
    obj19.CellRendererComponent = callback13;
    obj19.onLayout = callback2;
    obj19.onScroll = callback1;
    obj19.onLoad = callback3;
    tmp71Result = callback9(tmp(tmp2[51]).FlashList, obj19);
  }
});
