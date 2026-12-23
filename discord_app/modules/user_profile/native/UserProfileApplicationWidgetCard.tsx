// discord_app/modules/user_profile/native/UserProfileApplicationWidgetCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import ApplicationWidgetLayoutName from "../../../../discord_common/js/shared/shared-constants/ApplicationWidgetLayoutName.tsx";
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
    return metroImportDefault(UserProfileApplicationWidgetTopHeroLayoutDefault, obj2);
  } else if (ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONTAINED === layoutName) {
    const obj3 = { header, topConfig, resolveFieldValue, numberFormat, compact, disableInteraction };
    return metroImportDefault(UserProfileApplicationWidgetTopContainedLayoutDefault, obj3);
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
      tmp3 = metroImportDefault(UserProfileApplicationWidgetTopConjureHeroLayoutDefault, obj);
    }
    return tmp3;
  } else {
    return null;
  }
  tmp = undefined !== showSkeletons && showSkeletons;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let closure_10 = createStyles.createStyles((arg0) => {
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
  const previewHeader = userId.previewHeader;
  let stateFromStores;
  hasAlreadyLinked = undefined;
  c4 = undefined;
  token = undefined;
  let analyticsLocations;
  let trackUserProfileAction;
  const tmp2 = stateFromStores;
  const tmp3 = closure_10(userId(stateFromStores[15]).useFontScale());
  let obj = userId(stateFromStores[15]);
  items = [token];
  stateFromStores = userId(stateFromStores[16]).useStateFromStores(items, () => token.locale);
  const items1 = [stateFromStores];
  const memo = hasAlreadyLinked.useMemo(
    () => resolvedValuesFromUserApplicationIdentityProfile.createCompactNumberFormat(stateFromStores),
    items1,
  );
  let obj2 = userId(stateFromStores[16]);
  const items2 = [analyticsLocations];
  const stateFromStores1 = userId(stateFromStores[16]).useStateFromStores(
    items2,
    () => AuthenticationStore.getId() === userId,
  );
  const obj3 = userId(stateFromStores[16]);
  const getOrFetchApplication = userId(stateFromStores[18]).useGetOrFetchApplication(widget.applicationId);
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
  const obj4 = userId(stateFromStores[18]);
  const data = userId(tmp2[19]).useGame(canonicalGameId).data;
  let id;
  const tmpResult = userId(tmp2[19]);
  if (data != null) {
    id = data.id;
  }
  const tmp9 = widget(tmp2[20]);
  const obj5 = {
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
  ({ startAuthorization: c4, token } = tmp13);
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
  ({ pending, refresh } = widget(tmp2[28])(widget.applicationId));
  const tmp16 = widget(tmp2[28])(widget.applicationId);
  const tmp17 = surfaceConfigs[userId(undefined, tmp2[29]).ApplicationWidgetConfigSurface.WIDGET_TOP];
  let tmp21 = null != token;
  const tmp18 = surfaceConfigs[userId(undefined, tmp2[29]).ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (tmp21) {
    const _Array = Array;
    let someResult = Array.from(tmp(tmp2[31]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES).some((item) => {
      const scopes = token.scopes;
      return scopes.includes(item);
    });
    if (!someResult) {
      let scopes = token.scopes;
      someResult = scopes.includes(tmp(tmp2[31]).OAuth2Scopes.SDK_SOCIAL_LAYER);
    }
    if (!someResult) {
      const scopes2 = token.scopes;
      someResult = scopes2.includes(tmp(tmp2[31]).OAuth2Scopes.SDK_SOCIAL_LAYER_PRESENCE);
    }
    tmp21 = someResult;
    const arr = Array.from(tmp(tmp2[31]).OAuth2ScopesSets.APPLICATION_IDENTITIES_SCOPES);
  }
  if (null == rendererProps) {
    if (stateFromStores1) {
      if (!isEditing) {
        if (!isLoading) {
          if (!hasIdentity) {
            if (fetched) {
              if (canStartAuthorization) {
                if (!tmp21) {
                  return null;
                }
              }
            }
          }
        }
      }
    }
  }
  let tmp24 = fetched;
  if (fetched) {
    tmp24 = canStartAuthorization;
  }
  if (tmp24) {
    tmp24 = hasAlreadyLinked;
  }
  if (tmp24) {
    tmp24 = !tmp21;
  }
  const tmp20 = trackUserProfileAction(widget(tmp2[30]), { application: getOrFetchApplication });
  const result = userId(tmp2[17]).bindResolveFieldValue(resolutionContext);
  const tmp19Result = trackUserProfileAction(widget(tmp2[32]), { title: str, leadingIcon: tmp20, onPress: tmp9Result });
  let tmp27 = tmp19Result;
  if (isEditing) {
    const obj6 = { style: tmp3.editingHeader, children: null };
    const items3 = [tmp19Result];
    const obj7 = { widget };
    items3[1] = tmp19(tmp8(tmp2[33]), obj7);
    obj6.children = items3;
    tmp27 = closure_8(c4, obj6);
  }
  const tmpResult8 = userId(tmp2[17]);
  const hasConjureLayoutResult = userId(tmp2[17]).hasConjureLayout(surfaceConfigs);
  let tmp32 = hasConjureLayoutResult;
  if (hasConjureLayoutResult) {
    let result1 = true === showPlaceholders;
    if (!result1) {
      result1 = tmp(tmp2[17]).shouldShowConjureSkeletons(surfaceConfigs, result, hasIdentity);
      const tmpResult10 = tmp(tmp2[17]);
    }
    tmp32 = result1;
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  if (hasConjureLayoutResult) {
    tmp(tmp2[17]);
  }
  let layout1;
  if (tmp34 != null) {
    layout1 = tmp34.layout;
  }
  const obj8 = {
    layoutName: layout1,
    header: null,
    topConfig: null,
    resolveFieldValue: null,
    numberFormat: null,
    disableInteraction: null,
    showSkeletons: null,
    widgetName: null,
  };
  let tmp38 = null;
  if (!hasConjureLayoutResult) {
    tmp38 = tmp27;
  }
  obj8.header = tmp38;
  obj8.topConfig = tmp34;
  obj8.resolveFieldValue = result;
  obj8.numberFormat = memo;
  obj8.disableInteraction = null != previewHeader;
  obj8.showSkeletons = tmp32;
  obj8.widgetName = str;
  const tmp36Result = renderTopLayout(obj8);
  if (tmp35 != null) {
    const layout = tmp35.layout;
  }
  let tmp19Result5 = null;
  if (null != tmp35) {
    if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_STATS === layout) {
      const obj9 = { bottomConfig: tmp35, resolveFieldValue: result, numberFormat: memo };
      tmp19Result5 = tmp19(tmp8(tmp2[11]), obj9);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_PROGRESS === layout) {
      const obj10 = { bottomConfig: tmp35, resolveFieldValue: result };
      tmp19Result5 = tmp19(tmp8(tmp2[12]), obj10);
    } else if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_COLLECTION === layout) {
      const obj11 = { bottomConfig: tmp35, resolveFieldValue: result };
      tmp19Result5 = tmp19(tmp8(tmp2[13]), obj11);
    } else {
      if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID !== layout) {
        if (tmp(tmp2[7]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST !== layout) {
          tmp19Result5 = null;
        }
      }
      const obj12 = {
        bottomConfig: tmp35,
        resolveFieldValue: result,
        numberFormat: memo,
        disableInteraction: tmp30,
        showSkeletons: tmp40,
        widgetName: str,
      };
      tmp19Result5 = tmp19(tmp8(tmp2[14]), obj12);
    }
  }
  let tmp42 = null == tmp36Result;
  if (hasConjureLayoutResult) {
    if (tmp42) {
      tmp42 = null == tmp19Result5;
    }
    let tmp43 = tmp42;
  } else {
    tmp43 = tmp42;
    if (!tmp42) {
      tmp43 = null == tmp19Result5;
    }
  }
  if (tmp43) {
    return null;
  } else {
    let tmp44Result = null;
    if (hasConjureLayoutResult) {
      tmp44Result = null;
      if ("" !== str) {
        const obj13 = { style: tmp3.conjureHeader, children: null };
        const obj14 = {
          variant: "body-sm/medium",
          color: "text-subtle",
          lineClamp: 1,
          style: tmp3.conjureHeaderTitle,
          children: str,
        };
        const items4 = [tmp19(tmp(tmp2[34]).Text, obj14)];
        let tmp19Result6 = null;
        if (!tmp30) {
          tmp19Result6 = null;
          if (isEditing) {
            const obj15 = { widget };
            tmp19Result6 = tmp19(tmp8(tmp2[33]), obj15);
          }
        }
        items4[1] = tmp19Result6;
        obj13.children = items4;
        tmp44Result = closure_8(c4, obj13);
      }
    }
    const items5 = [tmp44Result, tmp36Result, ,];
    let tmp48 = null;
    if (null != tmp36Result) {
      tmp48 = null;
      if (null != tmp19Result5) {
        const obj16 = { style: hasConjureLayoutResult ? tmp3.conjureDivider : tmp3.divider };
        tmp19(c4, obj16);
      }
    }
    const obj17 = { children: null };
    items5[2] = tmp48;
    items5[3] = tmp19Result5;
    obj17.children = items5;
    const tmp44Result5 = closure_8(closure_9, obj17);
    let tmp52 = cardStyle;
    if (tmp30) {
      const items6 = [cardStyle, tmp3.previewCard];
      tmp52 = items6;
    }
    const obj18 = { style: tmp52, children: null };
    const items7 = [previewHeader, , , ,];
    let tmp19Result8 = tmp44Result5;
    if (tmp30) {
      const obj19 = { style: tmp3.previewBody, pointerEvents: "none", children: tmp44Result5 };
      tmp19Result8 = tmp19(c4, obj19);
    }
    items7[1] = tmp19Result8;
    let tmp55 = null;
    if (stateFromStores1) {
      tmp55 = null;
      if (null == rendererProps) {
        if (isEditing) {
          const obj20 = { style: tmp3.authorization, children: null };
          const obj21 = { style: tmp3.authorizationCopy, children: null };
          const intl2 = tmp(tmp2[36]).intl;
          const t = tmp(tmp2[36]).t;
          const obj22 = {
            variant: "heading-xs/medium",
            color: "text-default",
            children: intl2.string(tmp24 ? t["9WarGY"] : t.UDPRLO),
          };
          const items8 = [tmp19(tmp(tmp2[34]).Text, obj22)];
          const intl3 = tmp(tmp2[36]).intl;
          const t2 = tmp(tmp2[36]).t;
          const obj23 = {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: intl3.string(tmp24 ? t2.qgxnKe : t2["OW/2al"]),
          };
          items8[1] = tmp19(tmp(tmp2[34]).Text, obj23);
          obj21.children = items8;
          const items9 = [closure_8(c4, obj21)];
          let obj24 = { style: tmp3.authorizationButton, children: null };
          const intl4 = tmp(tmp2[36]).intl;
          let t3 = tmp(tmp2[36]).t;
          const obj25 = {
            size: "sm",
            text: intl4.string(tmp24 ? t3.vD60Pv : t3.S0W8Z5),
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
          t3 = tmp19(tmp(tmp2[37]).Button, obj25);
          obj24.children = t3;
          obj24 = tmp19(tmp60, obj24);
          items9[1] = obj24;
          obj20.children = items9;
          closure_8(c4, obj20);
        }
        if (!isLoading) {
          if (!hasIdentity) {
            const obj26 = { style: null, children: null };
            const items10 = [,];
            ({ ownerState: arr8[0], stillSyncing: arr8[1] } = tmp3);
            obj26.style = items10;
            const obj27 = { size: "xs", color: tmp8(tmp2[6]).colors.TEXT_MUTED };
            const items11 = [tmp19(tmp(tmp2[38]).HourglassIcon, obj27)];
            let obj28 = { variant: "body-sm/medium", color: "text-muted", style: tmp3.syncingCopy, children: null };
            const intl = tmp(tmp2[36]).intl;
            if (null != canonicalGameId) {
              let z5K4Uv = tmp(tmp2[36]).t.z5K4Uv;
            } else {
              z5K4Uv = tmp(tmp2[36]).t["dHt+Mt"];
            }
            obj28.children = intl.string(z5K4Uv);
            obj28 = tmp19(tmp(tmp2[34]).Text, obj28);
            items11[1] = obj28;
            obj26.children = items11;
            closure_8(c4, obj26);
          }
        }
      }
    }
    items7[2] = tmp55;
    let tmp44Result8 = null;
    if (true === tmp15) {
      tmp44Result8 = null;
      if (null == rendererProps) {
        const obj29 = {
          accessibilityRole: "button",
          accessibilityLabel: null,
          hitSlop: 8,
          disabled: null,
          onPress: null,
          style: null,
          children: null,
        };
        const intl5 = tmp(tmp2[36]).intl;
        obj29.accessibilityLabel = intl5.string(tmp(tmp2[36]).t.wzzjk9);
        obj29.disabled = pending;
        obj29.onPress = refresh;
        obj29.style = tmp3.refresh;
        const obj30 = { size: "xs", color: tmp8(tmp2[6]).colors.TEXT_MUTED };
        const items12 = [tmp19(tmp(tmp2[40]).RetryIcon, obj30)];
        const obj31 = { variant: "body-xs/medium", color: "text-muted", children: null };
        const intl6 = tmp(tmp2[36]).intl;
        obj31.children = intl6.string(tmp(tmp2[36]).t.wzzjk9);
        items12[1] = tmp19(tmp(tmp2[34]).Text, obj31);
        obj29.children = items12;
        tmp44Result8 = closure_8(tmp(tmp2[39]).PressableOpacity, obj29);
      }
    }
    items7[3] = tmp44Result8;
    items7[4] = userId.footer;
    obj18.children = items7;
    return closure_8(tmp8(tmp2[35]), obj18);
  }
  tmp40 = undefined !== tmp32 && tmp32;
  const tmpResult9 = userId(tmp2[17]);
}
export { renderTopLayout };
