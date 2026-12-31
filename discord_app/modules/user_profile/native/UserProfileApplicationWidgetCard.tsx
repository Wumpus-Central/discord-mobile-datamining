// discord_app/modules/user_profile/native/UserProfileApplicationWidgetCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import ContextMenu from "../../../design/components/ContextMenu/native/ContextMenu.native.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import ApplicationWidgetLayoutName from "../../../../discord_common/js/shared/shared-constants/ApplicationWidgetLayoutName.tsx";
import MagicWandIcon from "../../../design/components/Icon/native/redesign/generated/MagicWandIcon.tsx";
import FlagIcon from "../../../design/components/Icon/native/redesign/generated/FlagIcon.tsx";
import UserProfileApplicationWidgetTopHeroLayoutDefault from "../../application_widget/native/UserProfileApplicationWidgetTopHeroLayout.tsx";
import UserProfileApplicationWidgetTopContainedLayoutDefault from "../../application_widget/native/UserProfileApplicationWidgetTopContainedLayout.tsx";
import UserProfileApplicationWidgetTopConjureHeroLayoutDefault from "../../application_widget/native/UserProfileApplicationWidgetTopConjureHeroLayout.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import LocaleStore from "../../user_settings/LocaleStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
function renderTopLayout(arg0) {
  ({ layoutName, header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction, showSkeletons } =
    arg0);
  if (null == topConfig) {
    return null;
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_HERO === layoutName) {
    const obj2 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
    return React5(UserProfileApplicationWidgetTopHeroLayoutDefault, obj2);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONTAINED === layoutName) {
    const obj3 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
    return React5(UserProfileApplicationWidgetTopContainedLayoutDefault, obj3);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO === layoutName) {
    let tmp3 = null;
    if (!compact) {
      const obj = {
        header,
        topConfig,
        resolveFieldValue,
        numberFormat,
        disableInteraction,
        showSkeletons: tmp,
        widgetName: tmp2,
      };
      tmp3 = React5(UserProfileApplicationWidgetTopConjureHeroLayoutDefault, obj);
    }
    return tmp3;
  } else {
    return null;
  }
  tmp = undefined !== showSkeletons && showSkeletons;
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
let closure_11 = { top: 8, bottom: 8, left: 8, right: 8 };
const createStyles = fn(5398);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    editingHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: nativeDefault.space.PX_8,
      zIndex: 1,
    },
    refresh: null,
    divider: null,
    conjureHeader: null,
    conjureHeaderTitle: null,
    conjureDivider: null,
    previewCard: null,
    previewBody: null,
    ownerState: null,
    authorization: null,
    authorizationCopy: null,
    authorizationButton: null,
    stillSyncing: null,
    syncingCopy: null,
  };
  const obj2 = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
    zIndex: 1,
  };
  obj.refresh = {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    gap: nativeDefault.space.PX_4,
    marginTop: nativeDefault.space.PX_12,
  };
  const obj3 = {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    gap: nativeDefault.space.PX_4,
    marginTop: nativeDefault.space.PX_12,
  };
  obj.divider = {
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
    marginBottom: nativeDefault.space.PX_24,
  };
  const obj4 = {
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
    marginBottom: nativeDefault.space.PX_24,
  };
  obj.conjureHeader = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
    paddingBottom: nativeDefault.space.PX_12,
    marginBottom: nativeDefault.space.PX_16,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_MUTED,
  };
  obj.conjureHeaderTitle = { flex: 1, minWidth: 0 };
  const obj5 = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
    paddingBottom: nativeDefault.space.PX_12,
    marginBottom: nativeDefault.space.PX_16,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_MUTED,
  };
  obj.conjureDivider = {
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_MUTED,
    marginVertical: nativeDefault.space.PX_16,
  };
  const obj6 = {
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.BORDER_MUTED,
    marginVertical: nativeDefault.space.PX_16,
  };
  obj.previewCard = {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
    overflow: "hidden",
  };
  obj.previewBody = { opacity: 0.6 };
  const obj7 = {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
    overflow: "hidden",
  };
  obj.ownerState = { gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 };
  const obj8 = { gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_16 };
  obj.authorization = {
    marginTop: nativeDefault.space.PX_16,
    padding: nativeDefault.space.PX_12,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    borderWidth: 1,
    borderRadius: nativeDefault.radii.md,
  };
  const obj9 = {
    marginTop: nativeDefault.space.PX_16,
    padding: nativeDefault.space.PX_12,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    borderWidth: 1,
    borderRadius: nativeDefault.radii.md,
  };
  obj.authorizationCopy = {
    flexBasis: 2 * nativeDefault.space.PX_160 * arg0,
    flexGrow: 100,
    flexShrink: 1,
    gap: nativeDefault.space.PX_4,
  };
  const obj10 = {
    flexBasis: 2 * nativeDefault.space.PX_160 * arg0,
    flexGrow: 100,
    flexShrink: 1,
    gap: nativeDefault.space.PX_4,
  };
  obj.authorizationButton = { flexBasis: nativeDefault.space.PX_96 * arg0, flexGrow: 1, flexShrink: 1 };
  const obj11 = { flexBasis: nativeDefault.space.PX_96 * arg0, flexGrow: 1, flexShrink: 1 };
  obj.stillSyncing = {
    padding: nativeDefault.space.PX_8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_4,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.md,
  };
  obj.syncingCopy = { flexShrink: 1, textAlign: "center" };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileApplicationWidgetCard.tsx");

export default function UserProfileApplicationWidgetCard(userId) {
  userId = userId.userId;
  const widget = userId.widget;
  ({ cardStyle, rendererProps, isEditing } = userId);
  if (isEditing === undefined) {
    isEditing = false;
  }
  ({ previewHeader, footer } = userId);
  hasAlreadyLinked = undefined;
  c6 = undefined;
  token = undefined;
  let analyticsLocations;
  let trackUserProfileAction;
  closure_10 = undefined;
  closure_11 = undefined;
  const tmp2 = isEditing;
  const tmp3 = closure_12(userId(isEditing[15]).useFontScale());
  let obj = userId(isEditing[15]);
  items = [c6];
  const stateFromStores = userId(isEditing[16]).useStateFromStores(items, () => _undefined.locale);
  let items1 = [stateFromStores];
  const memo = stateFromStores.useMemo(
    () => resolvedValuesFromUserApplicationIdentityProfile.createCompactNumberFormat(stateFromStores),
    items1,
  );
  let obj2 = userId(isEditing[16]);
  let obj3 = stateFromStores;
  let items2 = [token];
  const stateFromStores1 = userId(isEditing[16]).useStateFromStores(
    items2,
    () => AuthenticationStore.getId() === userId,
  );
  const obj4 = userId(isEditing[16]);
  const getOrFetchApplication = userId(isEditing[18]).useGetOrFetchApplication(widget.applicationId);
  let str;
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  let canonicalGameId;
  if (getOrFetchApplication != null) {
    canonicalGameId = getOrFetchApplication.getCanonicalGameId();
  }
  const obj5 = userId(isEditing[18]);
  const data = userId(tmp2[19]).useGame(canonicalGameId).data;
  let id;
  const tmpResult = userId(tmp2[19]);
  if (data != null) {
    id = data.id;
  }
  const tmp9 = widget(tmp2[20]);
  const obj6 = {
    location: "UserProfileApplicationWidgetCard",
    applicationId: id,
    source: userId(tmp2[21]).GameProfileSources.UserProfileApplicationWidget,
    sourceUserId: userId,
    trackEntryPointImpression: true,
    stackingBehavior: "stack",
  };
  let tmp12 = rendererProps;
  if (rendererProps == null) {
    tmp12 = tmp8(tmp2[22])(userId, widget.applicationId);
  }
  ({ surfaceConfigs, isLoading, hasIdentity, resolutionContext, showPlaceholders } = tmp12);
  const tmp13 = widget(tmp2[23])(getOrFetchApplication);
  ({ fetched, canStartAuthorization, hasAlreadyLinked } = tmp13);
  ({ startAuthorization: c6, token } = tmp13);
  const tmp9Result = tmp9({
    location: "UserProfileApplicationWidgetCard",
    applicationId: id,
    source: userId(tmp2[21]).GameProfileSources.UserProfileApplicationWidget,
    sourceUserId: userId,
    trackEntryPointImpression: true,
    stackingBehavior: "stack",
  });
  analyticsLocations = widget(tmp2[24])(tmp8(tmp2[25]).USER_PROFILE_APPLICATION_WIDGET).analyticsLocations;
  const tmp8Result = widget(tmp2[24]);
  trackUserProfileAction = userId(tmp2[26]).useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmpResult7 = userId(tmp2[26]);
  const tmp15 = widget(tmp2[27])(widget.applicationId, stateFromStores1);
  closure_10 = tmp17;
  ({ pending, refresh } = widget(tmp2[28])(widget.applicationId));
  const obj7 = {
    applicationId: widget.applicationId,
    projectId: null,
    shouldFetch: null,
    entryPoint: "profile_widget",
    location: "UserProfileApplicationWidgetCard",
  };
  let conjureProjectId;
  const tmp16 = widget(tmp2[28])(widget.applicationId);
  if (getOrFetchApplication != null) {
    conjureProjectId = getOrFetchApplication.conjureProjectId;
  }
  obj7.projectId = conjureProjectId;
  let tmp20 = !tmp17;
  if (null == previewHeader) {
    tmp20 = !isEditing;
  }
  if (tmp20) {
    let conjureProjectId1;
    if (getOrFetchApplication != null) {
      conjureProjectId1 = getOrFetchApplication.conjureProjectId;
    }
    tmp20 = null != conjureProjectId1;
  }
  obj7.shouldFetch = tmp20;
  const tmp8Result1Result = widget(tmp2[29])(obj7);
  closure_11 = tmp8Result1Result;
  const items3 = [tmp8Result1Result, stateFromStores1, isEditing, null != previewHeader, userId, widget];
  const memo1 = obj3.useMemo(() => {
    if (!closure_10) {
      if (!isEditing) {
        if (null != hitSlop) {
          const obj2 = { label: hitSlop.label, IconComponent: MagicWandIcon.MagicWandIcon, action: hitSlop.onEdit };
          items = [obj2];
          const items1 = [items];
          if (!stateFromStores1) {
            let obj = { label: null, variant: "destructive", IconComponent: null, action: null };
            let intl = util.intl;
            obj.label = intl.string(util.t.D4GvHE);
            obj.IconComponent = FlagIcon.FlagIcon;
            obj.action = function action() {
              return userId(isEditing[33]).showReportModalForUserWidget(closure_1_0, widget);
            };
            const items2 = [obj];
            items1.push(items2);
          }
          const obj3 = {
            items: items1,
            children(ref) {
              const obj = { ref: ref.ref };
              const merged = Object.assign(Object.assign(ref, Object.assign({ ref: 0 })));
              obj.hitSlop = hitSlop;
              obj.accessibilityRole = "button";
              const intl = userId(1114).intl;
              obj.accessibilityLabel = intl.string(userId(1114).t.xpSHSk);
              obj.children = analyticsLocations(userId(8087).MoreHorizontalIcon, {
                size: "sm",
                color: widget(575).colors.TEXT_MUTED,
              });
              return analyticsLocations(stateFromStores1, obj);
            },
          };
          return React5(ContextMenu.ContextMenu, obj3);
        }
      }
    }
    return null;
  }, items3);
  const tmp8Result3 = widget(tmp2[29]);
  const tmp24 = surfaceConfigs[userId(undefined, tmp2[36]).ApplicationWidgetConfigSurface.WIDGET_TOP];
  let tmp28 = null != token;
  const tmp25 = surfaceConfigs[userId(undefined, tmp2[36]).ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (tmp28) {
    const _Array = Array;
    let someResult = Array.from(tmp(tmp2[38]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES).some((item) => {
      const scopes = token.scopes;
      return scopes.includes(item);
    });
    if (!someResult) {
      let scopes = token.scopes;
      someResult = scopes.includes(tmp(tmp2[38]).OAuth2Scopes.SDK_SOCIAL_LAYER);
    }
    if (!someResult) {
      const scopes2 = token.scopes;
      someResult = scopes2.includes(tmp(tmp2[38]).OAuth2Scopes.SDK_SOCIAL_LAYER_PRESENCE);
    }
    tmp28 = someResult;
    const arr = Array.from(tmp(tmp2[38]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES);
  }
  if (null == rendererProps) {
    if (stateFromStores1) {
      if (!isEditing) {
        if (!isLoading) {
          if (!hasIdentity) {
            if (fetched) {
              if (canStartAuthorization) {
                if (!tmp28) {
                  return null;
                }
              }
            }
          }
        }
      }
    }
  }
  let tmp31 = fetched;
  if (fetched) {
    tmp31 = canStartAuthorization;
  }
  if (tmp31) {
    tmp31 = hasAlreadyLinked;
  }
  if (tmp31) {
    tmp31 = !tmp28;
  }
  const tmp27 = analyticsLocations(widget(tmp2[37]), { application: getOrFetchApplication });
  const result = userId(tmp2[17]).bindResolveFieldValue(resolutionContext);
  const tmp26Result = analyticsLocations(widget(tmp2[39]), { title: str, leadingIcon: tmp27, onPress: tmp9Result });
  let tmp26Result6 = memo1;
  if (isEditing) {
    const obj8 = { widget };
    tmp26Result6 = tmp26(tmp8(tmp2[40]), obj8);
  }
  let tmp35 = tmp26Result;
  if (null != tmp26Result6) {
    const obj9 = { style: tmp3.editingHeader, children: null };
    const items4 = [tmp26Result, tmp26Result6];
    obj9.children = items4;
    tmp35 = trackUserProfileAction(hasAlreadyLinked, obj9);
  }
  const tmpResult8 = userId(tmp2[17]);
  const hasConjureLayoutResult = userId(tmp2[17]).hasConjureLayout(surfaceConfigs);
  let tmp39 = hasConjureLayoutResult;
  if (hasConjureLayoutResult) {
    let result1 = true === showPlaceholders;
    if (!result1) {
      result1 = tmp(tmp2[17]).shouldShowConjureSkeletons(surfaceConfigs, result, hasIdentity);
      const tmpResult10 = tmp(tmp2[17]);
    }
    tmp39 = result1;
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  let layout1;
  if (tmp41 != null) {
    layout1 = tmp41.layout;
  }
  const obj10 = {
    layoutName: layout1,
    header: null,
    topConfig: null,
    resolveFieldValue: null,
    numberFormat: null,
    disableInteraction: null,
    showSkeletons: null,
    widgetName: null,
  };
  let tmp45 = null;
  if (!hasConjureLayoutResult) {
    tmp45 = tmp35;
  }
  obj10.header = tmp45;
  obj10.topConfig = tmp41;
  obj10.resolveFieldValue = result;
  obj10.numberFormat = memo;
  obj10.disableInteraction = null != previewHeader;
  obj10.showSkeletons = tmp39;
  obj10.widgetName = str;
  const tmp43Result = renderTopLayout(obj10);
  if (tmp42 != null) {
    const layout = tmp42.layout;
  }
  let tmp26Result7 = null;
  if (null != tmp42) {
    if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_STATS === layout) {
      const obj11 = { bottomConfig: tmp42, resolveFieldValue: result, numberFormat: memo };
      tmp26Result7 = tmp26(tmp8(tmp2[11]), obj11);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_PROGRESS === layout) {
      const obj12 = { bottomConfig: tmp42, resolveFieldValue: result };
      tmp26Result7 = tmp26(tmp8(tmp2[12]), obj12);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_COLLECTION === layout) {
      const obj13 = { bottomConfig: tmp42, resolveFieldValue: result };
      tmp26Result7 = tmp26(tmp8(tmp2[13]), obj13);
    } else {
      if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID !== layout) {
        if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST !== layout) {
          tmp26Result7 = null;
        }
      }
      const obj14 = {
        bottomConfig: tmp42,
        resolveFieldValue: result,
        numberFormat: memo,
        disableInteraction: tmp17,
        showSkeletons: tmp47,
        widgetName: str,
      };
      tmp26Result7 = tmp26(tmp8(tmp2[14]), obj14);
    }
  }
  let tmp49 = null == tmp43Result;
  if (hasConjureLayoutResult) {
    if (tmp49) {
      tmp49 = null == tmp26Result7;
    }
    let tmp50 = tmp49;
  } else {
    tmp50 = tmp49;
    if (!tmp49) {
      tmp50 = null == tmp26Result7;
    }
  }
  if (tmp50) {
    return null;
  } else {
    let tmp51Result = null;
    if (hasConjureLayoutResult) {
      tmp51Result = null;
      if ("" !== str) {
        const obj15 = { style: tmp3.conjureHeader, children: null };
        const obj16 = {
          variant: "body-sm/medium",
          color: "text-subtle",
          lineClamp: 1,
          style: tmp3.conjureHeaderTitle,
          children: str,
        };
        const items5 = [tmp26(tmp(tmp2[41]).Text, obj16)];
        let tmp55 = null;
        if (!tmp17) {
          tmp55 = tmp26Result6;
        }
        items5[1] = tmp55;
        obj15.children = items5;
        tmp51Result = tmp51(hasAlreadyLinked, obj15);
      }
    }
    const items6 = [tmp51Result, tmp43Result, ,];
    let tmp56 = null;
    if (null != tmp43Result) {
      tmp56 = null;
      if (null != tmp26Result7) {
        const obj17 = { style: hasConjureLayoutResult ? tmp3.conjureDivider : tmp3.divider };
        tmp26(hasAlreadyLinked, obj17);
      }
    }
    const obj18 = { children: null };
    items6[2] = tmp56;
    items6[3] = tmp26Result7;
    obj18.children = items6;
    const tmp51Result5 = trackUserProfileAction(closure_10, obj18);
    let tmp60 = cardStyle;
    if (tmp17) {
      const items7 = [cardStyle, tmp3.previewCard];
      tmp60 = items7;
    }
    const obj19 = { style: tmp60, children: null };
    const items8 = [previewHeader, , , ,];
    let tmp26Result9 = tmp51Result5;
    if (tmp17) {
      const obj20 = { style: tmp3.previewBody, pointerEvents: "none", children: tmp51Result5 };
      tmp26Result9 = tmp26(hasAlreadyLinked, obj20);
    }
    items8[1] = tmp26Result9;
    let tmp63 = null;
    if (stateFromStores1) {
      tmp63 = null;
      if (null == rendererProps) {
        if (isEditing) {
          const obj21 = { style: tmp3.authorization, children: null };
          const obj22 = { style: tmp3.authorizationCopy, children: null };
          const intl2 = tmp(tmp2[31]).intl;
          const t = tmp(tmp2[31]).t;
          const obj23 = {
            variant: "heading-xs/medium",
            color: "text-default",
            children: intl2.string(tmp31 ? t["9WarGY"] : t.UDPRLO),
          };
          const items9 = [tmp26(tmp(tmp2[41]).Text, obj23)];
          const intl3 = tmp(tmp2[31]).intl;
          const t2 = tmp(tmp2[31]).t;
          const obj24 = {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: intl3.string(tmp31 ? t2.qgxnKe : t2["OW/2al"]),
          };
          items9[1] = tmp26(tmp(tmp2[41]).Text, obj24);
          obj22.children = items9;
          const items10 = [tmp51(hasAlreadyLinked, obj22)];
          let obj25 = { style: tmp3.authorizationButton, children: null };
          const intl4 = tmp(tmp2[31]).intl;
          let t3 = tmp(tmp2[31]).t;
          const obj26 = {
            size: "sm",
            text: intl4.string(tmp31 ? t3.vD60Pv : t3.S0W8Z5),
            onPress: function handleConnect() {
              let str = "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT";
              if (hasAlreadyLinked) {
                str = "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT";
              }
              trackUserProfileAction({ action: str, applicationId: widget.applicationId });
              _undefined({ analyticsLocations });
              const obj = { action: str, applicationId: widget.applicationId };
              const obj2 = { analyticsLocations };
            },
          };
          t3 = tmp26(tmp(tmp2[43]).Button, obj26);
          obj25.children = t3;
          obj25 = tmp26(tmp68, obj25);
          items10[1] = obj25;
          obj21.children = items10;
          tmp51(hasAlreadyLinked, obj21);
        }
        if (!isLoading) {
          if (!hasIdentity) {
            const obj27 = { style: null, children: null };
            const items11 = [,];
            ({ ownerState: arr10[0], stillSyncing: arr10[1] } = tmp3);
            obj27.style = items11;
            const obj28 = { size: "xs", color: tmp8(tmp2[6]).colors.TEXT_MUTED };
            const items12 = [tmp26(tmp(tmp2[44]).HourglassIcon, obj28)];
            let obj29 = { variant: "body-sm/medium", color: "text-muted", style: tmp3.syncingCopy, children: null };
            let intl = tmp(tmp2[31]).intl;
            if (null != canonicalGameId) {
              let z5K4Uv = tmp(tmp2[31]).t.z5K4Uv;
            } else {
              z5K4Uv = tmp(tmp2[31]).t["dHt+Mt"];
            }
            obj29.children = intl.string(z5K4Uv);
            obj29 = tmp26(tmp(tmp2[41]).Text, obj29);
            items12[1] = obj29;
            obj27.children = items12;
            tmp51(hasAlreadyLinked, obj27);
          }
        }
      }
    }
    items8[2] = tmp63;
    let tmp51Result8 = null;
    if (true === tmp15) {
      tmp51Result8 = null;
      if (null == rendererProps) {
        const obj30 = {
          accessibilityRole: "button",
          accessibilityLabel: null,
          hitSlop: 8,
          disabled: null,
          onPress: null,
          style: null,
          children: null,
        };
        const intl5 = tmp(tmp2[31]).intl;
        obj30.accessibilityLabel = intl5.string(tmp(tmp2[31]).t.wzzjk9);
        obj30.disabled = pending;
        obj30.onPress = refresh;
        obj30.style = tmp3.refresh;
        const obj31 = { size: "xs", color: tmp8(tmp2[6]).colors.TEXT_MUTED };
        const items13 = [tmp26(tmp(tmp2[46]).RetryIcon, obj31)];
        const obj32 = { variant: "body-xs/medium", color: "text-muted", children: null };
        const intl6 = tmp(tmp2[31]).intl;
        obj32.children = intl6.string(tmp(tmp2[31]).t.wzzjk9);
        items13[1] = tmp26(tmp(tmp2[41]).Text, obj32);
        obj30.children = items13;
        tmp51Result8 = tmp51(tmp(tmp2[45]).PressableOpacity, obj30);
      }
    }
    items8[3] = tmp51Result8;
    if (footer == null) {
      let conjureProjectId2;
      if (getOrFetchApplication != null) {
        conjureProjectId2 = getOrFetchApplication.conjureProjectId;
      }
      let tmp26Result10 = null;
      if (null != conjureProjectId2) {
        tmp26Result10 = null;
        if (!stateFromStores1) {
          tmp26Result10 = null;
          if (!isEditing) {
            tmp26Result10 = null;
            if (!tmp17) {
              const obj33 = { userId, application: getOrFetchApplication };
              tmp26Result10 = tmp26(tmp8(tmp2[47]), obj33);
            }
          }
        }
      }
      footer = tmp26Result10;
    }
    items8[4] = footer;
    obj19.children = items8;
    return trackUserProfileAction(tmp8(tmp2[42]), obj19);
  }
  tmp47 = undefined !== tmp39 && tmp39;
  const tmpResult9 = userId(tmp2[17]);
}
export { renderTopLayout };
