// discord_app/modules/app_launcher/native/screens/application_view/activity/ActivityDetailContent.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../../../utils/AnalyticsUtils.tsx";
import Text_Text from "../../../../../../design/components/Text/native/Text.tsx";
import useAnalyticsLocationsDefault from "../../../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../../../app_analytics/AnalyticsLocation.tsx";
import AppLauncherContext from "../../../AppLauncherContext.tsx";
import AppLauncherTypes from "../../../../AppLauncherTypes.tsx";
import AppLauncherUtils from "../../../../utils/AppLauncherUtils.tsx";
import DeveloperActivityShelfActionCreatorsAll from "../../../../../activities/DeveloperActivityShelfActionCreators.tsx";
import useActivityShelfItem from "../../../../../activities/utils/useActivityShelfItem.tsx";
import roundToNearestPixelDefault from "../../../../../voice_panel/native/utils/roundToNearestPixel.tsx";
import asyncGeneratorStep from "../../../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../../_runtime/metro/00019__.js";
import DeveloperActivityShelfStore from "../../../../../activities/DeveloperActivityShelfStore.tsx";
import ApplicationRecord from "../../../../../../records/ApplicationRecord.tsx";

require = fn;
function Tag(arg0) {
  ({ tagName, icon, accessibilityLabel } = arg0);
  const tmp = closure_15();
  const obj = { style: tmp.tag, accessible: true, accessibilityLabel, children: null };
  items = [icon, closure_1_11(Text_Text.Text, { variant: "body-sm/normal", style: tmp.tagText, children: tagName })];
  obj.children = items;
  return application_id(View, obj);
}
function PrimaryEntryPointButton(applicationId) {
  applicationId = applicationId.applicationId;
  ({ context, primaryEntryPointCommand } = applicationId);
  const activityAction = applicationId.activityAction;
  let chatInputRef;
  let handleActivityItemSelected;
  ({ sectionName, disabled, onActivityItemSelected, entrypoint } = applicationId);
  const id = handleActivityItemSelected.useId();
  const requiredAppLauncherContext = applicationId(chatInputRef[11]).useRequiredAppLauncherContext();
  chatInputRef = requiredAppLauncherContext.chatInputRef;
  const keyboardCloseReasonRef = requiredAppLauncherContext.keyboardCloseReasonRef;
  items = [chatInputRef, keyboardCloseReasonRef];
  const callback = handleActivityItemSelected.useCallback(() => {
    keyboardCloseReasonRef.current = AppLauncherContext.AppLauncherKeyboardCloseReason.ACTIVITY;
    const current = chatInputRef.current;
    if (current != null) {
      current.closeCustomKeyboard();
    }
  }, items);
  const obj3 = { applicationId, context, launchingComponentId: id, onSubmissionComplete: null };
  let obj = handleActivityItemSelected;
  let obj2 = applicationId(chatInputRef[11]);
  let tmp7;
  if (activityAction !== applicationId(chatInputRef[13]).ActivityAction.LEAVE) {
    tmp7 = callback;
  }
  obj3.onSubmissionComplete = tmp7;
  const tmp6 = primaryEntryPointCommand(chatInputRef[12]);
  const tmp2Result = applicationId(chatInputRef[14]);
  handleActivityItemSelected = tmp2Result.useHandleActivityItemSelected({
    applicationId,
    context,
    sectionName,
    onActivityItemSelected,
    location: applicationId(chatInputRef[15]).ApplicationCommandTriggerLocations.APP_LAUNCHER_APPLICATION_VIEW,
    entrypoint,
    launchingComponentId: id,
  }).handleActivityItemSelected;
  const items1 = [primaryEntryPointCommand.displayName];
  let memo = obj.useMemo(
    () => AppLauncherUtils.formatPrimaryEntryPointCommandName(primaryEntryPointCommand.displayName),
    items1,
  );
  if (memo == null) {
    const intl = tmp2(tmp3[17]).intl;
    memo = intl.string(tmp2(tmp3[17]).t.zKX8Nu);
  }
  if (activityAction === applicationId(chatInputRef[13]).ActivityAction.JOIN) {
    const intl3 = tmp2(tmp3[17]).intl;
    memo = intl3.string(tmp2(tmp3[17]).t.d9PsMj);
    let str = "active";
  } else {
    str = "primary";
    if (activityAction === tmp2(tmp3[13]).ActivityAction.LEAVE) {
      const intl2 = tmp2(tmp3[17]).intl;
      memo = intl2.string(tmp2(tmp3[17]).t["Hi1/aQ"]);
      str = "destructive";
    }
  }
  const items2 = [handleActivityItemSelected, activityAction, callback, applicationId];
  let tmp10 = null;
  if ("channel" === context.type) {
    const obj5 = { size: "lg", loading: tmp6(obj3).submitting, variant: str, text: memo, disabled, onPress: tmp9 };
    tmp10 = closure_11(tmp2(tmp3[20]).Button, obj5);
  }
  return tmp10;
}
function TryItOutButton(applicationId) {
  applicationId = applicationId.applicationId;
  const analyticsLocations = applicationId.analyticsLocations;
  const tmp = _slicedToArray(noop.useState(false), 2);
  closure_2 = tmp[1];
  dependencyMap = noop.useRef(null);
  items = [applicationId, analyticsLocations];
  let str = "primary";
  const callback = noop.useCallback(
    asyncGeneratorStep(async () => {
      v2(1258).track(constants.APP_DETAIL_PAGE_ENTRY_POINT_COMMAND_BUTTON_CLICKED, {
        application_id: applicationId,
        button_action: tmp3(12312).EntryPointCommandButtonActions.OPEN_APP_DM,
      });
      const _setTimeout = setTimeout;
      closure_3.current = setTimeout(() => {
        closure_1_2(true);
      }, 250);
      await v2(12350).launch({ applicationId, analyticsLocations });
      if (1 === tmp7) {
        dependencyMap = 0;
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_128_3.current);
        closure_128_2(false);
        c4 = 3;
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 !== 2) {
        dependencyMap = 0;
      }
      return value;
    }),
    items,
  );
  if ("channel" === applicationId.context.type) {
    str = "secondary";
  }
  const obj = { size: "lg", loading: tmp[0], variant: str, text: null, onPress: null };
  const intl = applicationId(1113).intl;
  obj.text = intl.string(applicationId(1113).t.AUM8hY);
  obj.onPress = callback;
  return closure_11(applicationId(5840).Button, obj);
}
const View = fn(17).View;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
const PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5307);
let obj2 = {
  container: { flex: 1 },
  cardContainer: {
    backgroundColor: nativeDefault.colors.BACKGROUND_APP_LAUNCHER_CARD_DEFAULT,
    borderRadius: nativeDefault.radii.lg,
    overflow: "hidden",
    gap: nativeDefault.space.PX_16,
    paddingBottom: PX_12,
  },
  activityHeroDetailsLandscape: { flexDirection: "row" },
  heroMediaContainerLandscape: { width: "65%" },
  detailsContainerLandscape: { width: "35%" },
  details: { marginTop: 16, paddingHorizontal: PX_12, rowGap: 4 },
  tagList: null,
  tag: null,
  tagText: null,
  tagIcon: null,
  buttonContainer: null,
  activityUrlOverrideInputContainer: null,
  primaryEntryPointButtonDisabledCTA: null,
  tryItOutButtonContainerStyle: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_APP_LAUNCHER_CARD_DEFAULT,
  borderRadius: nativeDefault.radii.lg,
  overflow: "hidden",
  gap: nativeDefault.space.PX_16,
  paddingBottom: PX_12,
};
obj2.tagList = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  marginTop: nativeDefault.space.PX_8,
  columnGap: 4,
  rowGap: 6,
};
let obj4 = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  marginTop: nativeDefault.space.PX_8,
  columnGap: 4,
  rowGap: 6,
};
obj2.tag = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: 12,
  paddingVertical: 4,
};
obj2.tagText = { top: -1 };
obj2.tagIcon = { marginRight: 4 };
obj2.buttonContainer = { paddingTop: 16 };
obj2.activityUrlOverrideInputContainer = { marginTop: -4 };
let obj5 = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: 12,
  paddingVertical: 4,
};
obj2.primaryEntryPointButtonDisabledCTA = {
  marginTop: nativeDefault.space.PX_12,
  color: nativeDefault.colors.TEXT_MUTED,
  textAlign: "center",
};
obj2.tryItOutButtonContainerStyle = { marginTop: 8 };
let closure_15 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/app_launcher/native/screens/application_view/activity/ActivityDetailContent.tsx",
);

export default function ActivityDetailContent(application) {
  application = application.application;
  ({ context, entrypoint } = application);
  importDefault = undefined;
  ({ sectionName, onActivityItemSelected, hasCommands } = application);
  const tmp = closure_15();
  const width = application(12311).useRequiredAppLauncherContext().width;
  let obj = application(12311);
  const getPrimaryAppCommand = application(13191).useGetPrimaryAppCommand(context, application.id);
  const obj2 = application(13191);
  const analyticsLocations = useAnalyticsLocationsDefault(AnalyticsLocationDefault.APP_DETAIL).analyticsLocations;
  [tmp8, c1] = noop.useState(undefined);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined(roundToNearestPixelDefault(nativeEvent.nativeEvent.layout.width));
  }, []);
  const tmp7 = _slicedToArray(noop.useState(undefined), 2);
  const isScreenLandscape = application(10037).useIsScreenLandscape();
  let detailsContainerLandscape = entrypoint !== application(12312).AppLauncherEntrypoint.VOICE && isScreenLandscape;
  const obj3 = application(10037);
  items = [DeveloperActivityShelfStore];
  const stateFromStoresObject = application(504).useStateFromStoresObject(items, () => ({
    isDeveloperOfThisApp: DeveloperActivityShelfStore.inDevModeForApplication(application.id),
    activityUrlOverride: DeveloperActivityShelfStore.getActivityUrlOverride(),
    useActivityUrlOverride: DeveloperActivityShelfStore.getUseActivityUrlOverride(),
  }));
  ({ isDeveloperOfThisApp, activityUrlOverride, useActivityUrlOverride } = stateFromStoresObject);
  const tmp2Result = application(504);
  if (tmp2Result7.isRealApplication(application)) {
    let num = application instanceof ApplicationRecord ? application.maxParticipants : application.max_participants;
    if (num == null) {
      num = 0;
    }
    let tmp20Result = null;
    if (isDeveloperOfThisApp) {
      const obj4 = { marginTop: PX_12, marginBottom: null };
      let num2 = 0;
      if (!useActivityUrlOverride) {
        num2 = -PX_12;
      }
      const obj5 = { style: null, children: null };
      obj4.marginBottom = num2;
      obj5.style = obj4;
      const items1 = [closure_11(tmp2(6918).TableRowDivider, {}), ,];
      const obj6 = { label: null, value: null, onValueChange: null, end: true };
      let intl = tmp2(1113).intl;
      obj6.label = intl.string(tmp2(1113).t["3TSGuD"]);
      obj6.value = useActivityUrlOverride;
      obj6.onValueChange = DeveloperActivityShelfActionCreatorsAll.toggleUseActivityUrlOverride;
      items1[1] = closure_11(tmp2(7776).TableSwitchRow, obj6);
      let tmp22Result = null;
      if (useActivityUrlOverride) {
        const obj7 = { style: tmp.activityUrlOverrideInputContainer, children: null };
        const obj8 = { placeholder: null, value: null, onChange: null };
        const intl2 = tmp2(1113).intl;
        obj8.placeholder = intl2.string(tmp2(1113).t["4cDvUT"]);
        obj8.value = activityUrlOverride;
        obj8.onChange = DeveloperActivityShelfActionCreatorsAll.setActivityUrlOverride;
        obj7.children = closure_11(tmp2(7034).TextInput, obj8);
        tmp22Result = closure_11(View, obj7);
      }
      items1[2] = tmp22Result;
      obj5.children = items1;
      tmp20Result = closure_12(View, obj5);
    }
    const getOrFetchApplication = tmp2(7737).useGetOrFetchApplication(application.id);
    let bot;
    if (getOrFetchApplication != null) {
      bot = getOrFetchApplication.bot;
    }
    const tmp2Result8 = tmp2(7737);
    const obj9 = { context, applicationId: application.id };
    const activityAction = tmp2(13116).useActivityAction(obj9);
    const tmp2Result9 = tmp2(13116);
    const delayedSwapToActivityActionLeave = tmp2(13217).useDelayedSwapToActivityActionLeave(activityAction);
    const obj10 = { context, application, activityAction: delayedSwapToActivityActionLeave };
    const tmp2Result10 = tmp2(13217);
    ({ reason, disabled } = tmp5(13218)(obj10));
    const obj11 = { context, application, botUserId: null };
    let id;
    tmp5(13219);
    if (bot != null) {
      id = bot.id;
    }
    obj11.botUserId = id;
    if (null != getPrimaryAppCommand) {
      const obj12 = {
        applicationId: application.id,
        context,
        sectionName,
        primaryEntryPointCommand: getPrimaryAppCommand,
        disabled,
        onActivityItemSelected,
        entrypoint,
        activityAction: delayedSwapToActivityActionLeave,
      };
      const items2 = [closure_11(PrimaryEntryPointButton, obj12)];
      let tmp39Result = null;
      if (tmp32) {
        let id1;
        if (bot != null) {
          id1 = bot.id;
        }
        tmp39Result = null;
        if (null != id1) {
          const obj13 = { style: tmp.tryItOutButtonContainerStyle, children: null };
          const obj14 = { applicationId: application.id, analyticsLocations, context };
          obj13.children = closure_11(TryItOutButton, obj14);
          tmp39Result = closure_11(View, obj13);
        }
      }
      const obj15 = { children: null };
      items2[1] = tmp39Result;
      obj15.children = items2;
      const obj16 = { style: tmp.buttonContainer, children: null };
      const items3 = [closure_12(closure_13, obj15)];
      let tmp39Result2 = null != reason;
      if (tmp39Result2) {
        const obj17 = { variant: "body-sm/normal", style: tmp.primaryEntryPointButtonDisabledCTA, children: reason };
        tmp39Result2 = closure_11(tmp2(5826).Text, obj17);
      }
      items3[1] = tmp39Result2;
      obj16.children = items3;
      const tmp37Result = closure_12(View, obj16);
    } else {
      if (isDeveloperOfThisApp) {
        isDeveloperOfThisApp = !hasCommands;
      }
      if (isDeveloperOfThisApp) {
        isDeveloperOfThisApp = tmp2(12341).isActivityApp(application);
        const tmp2Result11 = tmp2(12341);
      }
      if (isDeveloperOfThisApp) {
        const obj18 = { style: tmp.buttonContainer, children: null };
        const obj19 = { type: "warning", message: null, role: "none" };
        const intl3 = tmp2(1113).intl;
        obj19.message = intl3.format(tmp2(1113).t["s/3hjE"], {});
        obj18.children = closure_11(tmp2(8169).InlineNotice, obj19);
        const tmp33 = closure_11(View, obj18);
      }
    }
    const obj20 = { value: analyticsLocations, children: null };
    const obj21 = { style: tmp.container, children: null };
    const obj22 = { style: tmp.cardContainer, children: null };
    let activityHeroDetailsLandscape = detailsContainerLandscape;
    if (detailsContainerLandscape) {
      activityHeroDetailsLandscape = tmp.activityHeroDetailsLandscape;
    }
    const obj23 = { style: activityHeroDetailsLandscape, children: null };
    let heroMediaContainerLandscape = detailsContainerLandscape;
    if (detailsContainerLandscape) {
      heroMediaContainerLandscape = tmp.heroMediaContainerLandscape;
    }
    const obj24 = { style: heroMediaContainerLandscape, onLayout: callback, children: null };
    const obj25 = { applicationId: application.id, width: null, contentWidth: null };
    let result = width;
    const tmp29 = tmp5(13218)(obj10);
    if (detailsContainerLandscape) {
      result = (65 * width) / 100;
    }
    obj25.width = result;
    obj25.contentWidth = tmp8;
    obj24.children = closure_11(tmp5(13153), obj25);
    const items4 = [closure_11(View, obj24)];
    const items5 = [tmp.details];
    if (detailsContainerLandscape) {
      detailsContainerLandscape = tmp.detailsContainerLandscape;
    }
    const obj26 = { style: null, children: null };
    items5[1] = detailsContainerLandscape;
    obj26.style = items5;
    const obj27 = { application };
    const items6 = [closure_11(tmp5(13221), obj27), , , ,];
    const obj28 = { style: tmp.tagList, children: null };
    const obj29 = { icon: null, tagName: null, accessibilityLabel: null };
    const obj30 = { style: tmp.tagIcon, size: "xs" };
    obj29.icon = closure_11(tmp2(6878).GroupIcon, obj30);
    const tmp5Result3 = tmp5(13153);
    let num5 = num;
    if (num == null) {
      num5 = 0;
    }
    obj29.tagName = tmp2(13223).getItemSubtitleForMaxPlayersShort(num5);
    const tmp2Result12 = tmp2(13223);
    if (num == null) {
      num = 0;
    }
    obj29.accessibilityLabel = tmp5(13223)(num);
    const items7 = [closure_11(Tag, obj29, "participants")];
    const tags = application.tags;
    let mapped;
    if (tags != null) {
      mapped = tags.map((tagName) => {
        const obj = { tagName, accessibilityLabel: null };
        const intl = application(1113).intl;
        obj.accessibilityLabel = intl.formatToPlainString(application(1113).t.tXXD6v, { tagName });
        return closure_1_11(Tag, obj, tagName);
      });
    }
    items7[1] = mapped;
    obj28.children = items7;
    items6[1] = closure_12(View, obj28);
    items6[2] = tmp37Result;
    items6[3] = tmp33;
    items6[4] = tmp20Result;
    obj26.children = items6;
    items4[1] = closure_12(View, obj26);
    obj23.children = items4;
    obj22.children = closure_12(View, obj23);
    obj21.children = closure_11(View, obj22);
    obj20.children = closure_11(View, obj21);
    return closure_11(tmp2(7731).AnalyticsLocationProvider, obj20);
  } else {
    const _Error = Error;
    const error = new Error("ActivityDetailContent was passed the Built-in App, which is not supported.");
    throw error;
  }
  tmp2Result7 = application(12341);
}
