// discord_app/modules/user_profile/native/UserProfileWidgetEditOptionsActionSheet.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = fn;
let closure_5 = fn(8982).TrackUserProfileEditActions;
const widgetShowsGameDetails = fn(8032).widgetShowsGameDetails;
const jsx = fn(21).jsx;
const constants = {
  EDIT_IN_CONJURE: "edit-in-conjure",
  REORDER_GAMES: "reorder-games",
  COPY_APP_ID: "copy-app-id",
  REMOVE: "remove-widget",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetEditOptionsActionSheet.tsx");

export default function UserProfileWidgetEditOptionsActionSheet(widget) {
  widget = widget.widget;
  const returnFocusRef = widget.returnFocusRef;
  let widgetTitle;
  noop = undefined;
  closure_5 = undefined;
  widgetTitle = widget(widgetTitle[5]).getWidgetTitle(widget);
  noop = noop.useRef(true);
  const DeveloperMode = widget(widgetTitle[14]).DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let applicationId = null;
  if (widget instanceof widget(widgetTitle[15]).ApplicationWidget) {
    applicationId = widget.applicationId;
  }
  let tmp6 = null;
  if (setting) {
    tmp6 = applicationId;
  }
  applicationId = tmp6;
  const tmp7 = returnFocusRef(widgetTitle[16])({
    applicationId,
    shouldFetch: null != applicationId,
    entryPoint: "profile_widget",
    location: "UserProfileWidgetEditOptionsActionSheet",
    onBeforeOpen() {
      closure_3.current = false;
    },
  });
  closure_5 = tmp7;
  items = [returnFocusRef];
  const effect = noop.useEffect(
    () => () => {
      if (ref2.current) {
        const obj2 = { ref, delay: 100 };
        const result = widget(widgetTitle[17]).setAccessibilityFocus(obj2);
        const obj = widget(widgetTitle[17]);
      }
    },
    items,
  );
  let label;
  if (tmp7 != null) {
    label = tmp7.label;
  }
  if (label == null) {
    label = null;
  }
  const items1 = [];
  if (null != label) {
    let obj4 = { key: constants.EDIT_IN_CONJURE, label, IconComponent: tmp(tmp2[9]).MagicWandIcon, variant: "default" };
    items1.push(obj4);
  }
  let obj = widget(widgetTitle[5]);
  let obj3 = {
    applicationId,
    shouldFetch: null != applicationId,
    entryPoint: "profile_widget",
    location: "UserProfileWidgetEditOptionsActionSheet",
    onBeforeOpen() {
      closure_3.current = false;
    },
  };
  const tmp9 = null != tmp6;
  let isGameWidgetResult = widget(widgetTitle[10]).isGameWidget(widget);
  if (isGameWidgetResult) {
    isGameWidgetResult = tmp(tmp2[5]).widgetMaxGames(widget.type) > 1;
    const tmpResult3 = tmp(tmp2[5]);
  }
  if (isGameWidgetResult) {
    const obj5 = { key: constants.REORDER_GAMES, label: null, IconComponent: null, variant: "default", disabled: null };
    let intl = tmp(tmp2[8]).intl;
    obj5.label = intl.string(tmp(tmp2[8]).t["0dOFq+"]);
    obj5.IconComponent = tmp(tmp2[11]).ArrowsUpDownIcon;
    obj5.disabled = tmp(tmp2[5]).getUniqueWidgetGames(widget).length < 2;
    items1.push(obj5);
    const tmpResult4 = tmp(tmp2[5]);
  }
  if (tmp9) {
    let obj6 = { key: constants.COPY_APP_ID, label: null, IconComponent: null, variant: "default" };
    const intl2 = tmp(tmp2[8]).intl;
    obj6.label = intl2.string(tmp(tmp2[8]).t["+NP/b2"]);
    obj6.IconComponent = tmp(tmp2[12]).IdIcon;
    items1.push(obj6);
  }
  let obj7 = { key: constants.REMOVE, label: null, IconComponent: null, variant: "danger" };
  const intl3 = tmp(tmp2[8]).intl;
  obj7.label = intl3.string(widget(widgetTitle[8]).t.Mm07Yc);
  obj7.IconComponent = widget(widgetTitle[13]).TrashIcon;
  items1.push(obj7);
  let obj8 = {
    header: jsx(widget(widgetTitle[27]).BottomSheetTitleHeader, { title: widgetTitle }),
    dismissAccessibilityLabel: null,
    children: null,
  };
  const intl4 = tmp(tmp2[8]).intl;
  obj8.dismissAccessibilityLabel = intl4.formatToPlainString(widget(widgetTitle[8]).t.X5Fk6g, {
    widgetName: widgetTitle,
  });
  const tmpResult = widget(widgetTitle[10]);
  obj8.children = jsx(widget(widgetTitle[28]).TableRowGroup, {
    hasIcons: true,
    children: items1.map((label) => {
      let obj = {
        label: label.label,
        variant: label.variant,
        disabled: label.disabled,
        icon: jsx(widget(widgetTitle[29]).TableRow.Icon, {
          IconComponent: label.IconComponent,
          variant: label.variant,
        }),
        onPress() {
          if (constants2.EDIT_IN_CONJURE === label.key) {
            if (constants != null) {
              constants.onEdit();
            }
          } else if (constants2.REORDER_GAMES === key) {
            if (obj.isGameWidget(widget)) {
              closure_3.current = false;
              closure_1_1(5835).hideActionSheet(label(15474).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
              let obj2 = closure_1_1(5835);
              const tmp11 = closure_1_6(widget.type);
              const openLazy = closure_1_1(5835).openLazy;
              const tmp4Result = label(2128);
              if (tmp11) {
                const obj3 = { widgetType: widget.type, returnFocusRef };
                openLazy(
                  tmp4Result(15476, dependencyMap.paths),
                  "UserProfileWidgetGameDetailsReorderActionSheet",
                  obj3,
                );
              } else {
                const obj4 = { widgetType: widget.type, returnFocusRef };
                openLazy(
                  tmp4Result(15505, dependencyMap.paths),
                  "UserProfileWidgetGameCoverGridReorderActionSheet",
                  obj4,
                );
              }
              const tmp12 = closure_1_1(5835);
            }
            obj = label(8031);
          } else if (constants2.COPY_APP_ID === key) {
            if (null != applicationId) {
              label(7869).copy(tmp2, label(6116).presentIdCopied);
              const obj9 = label(7869);
              closure_1_1(5835).hideActionSheet(label(15474).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
              const obj10 = closure_1_1(5835);
            }
          } else if (constants2.REMOVE === key) {
            closure_3.current = false;
            closure_1_1(5835).hideActionSheet(label(15474).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
            const obj6 = closure_1_1(5835);
            const obj8 = {
              widgetName: widgetTitle,
              onConfirm() {
                const result = profileEditAnalyticsOptions(11033).removeWidgetFromPending(profileEditAnalyticsOptions);
                const obj = profileEditAnalyticsOptions(11033);
                const obj2 = profileEditAnalyticsOptions(9097);
                const merged = Object.assign(profileEditAnalyticsOptions.getProfileEditAnalyticsOptions());
                const result1 = obj2.trackUserProfileEditAction({
                  userId: id.getId(),
                  action: constants.WIDGET_REMOVED,
                });
                const AccessibilityAnnouncer = profileEditAnalyticsOptions(5407).AccessibilityAnnouncer;
                const intl = profileEditAnalyticsOptions(1114).intl;
                AccessibilityAnnouncer.announce(intl.string(profileEditAnalyticsOptions(1114).t.zzsK7h));
              },
              onDismissWithoutRemoving() {
                return profileEditAnalyticsOptions(5919).setAccessibilityFocus({ ref, delay: 100 });
              },
            };
            label(14142).confirmRemoveWidget(obj8);
            const obj7 = label(14142);
          }
        },
      };
      return jsx(
        widget(widgetTitle[29]).TableRow,
        {
          label: label.label,
          variant: label.variant,
          disabled: label.disabled,
          icon: jsx(widget(widgetTitle[29]).TableRow.Icon, {
            IconComponent: label.IconComponent,
            variant: label.variant,
          }),
          onPress() {
            if (constants2.EDIT_IN_CONJURE === label.key) {
              if (constants != null) {
                constants.onEdit();
              }
            } else if (constants2.REORDER_GAMES === key) {
              if (obj.isGameWidget(widget)) {
                closure_3.current = false;
                closure_1_1(5835).hideActionSheet(label(15474).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
                let obj2 = closure_1_1(5835);
                const tmp11 = closure_1_6(widget.type);
                const openLazy = closure_1_1(5835).openLazy;
                const tmp4Result = label(2128);
                if (tmp11) {
                  const obj3 = { widgetType: widget.type, returnFocusRef };
                  openLazy(
                    tmp4Result(15476, dependencyMap.paths),
                    "UserProfileWidgetGameDetailsReorderActionSheet",
                    obj3,
                  );
                } else {
                  const obj4 = { widgetType: widget.type, returnFocusRef };
                  openLazy(
                    tmp4Result(15505, dependencyMap.paths),
                    "UserProfileWidgetGameCoverGridReorderActionSheet",
                    obj4,
                  );
                }
                const tmp12 = closure_1_1(5835);
              }
              obj = label(8031);
            } else if (constants2.COPY_APP_ID === key) {
              if (null != applicationId) {
                label(7869).copy(tmp2, label(6116).presentIdCopied);
                const obj9 = label(7869);
                closure_1_1(5835).hideActionSheet(label(15474).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
                const obj10 = closure_1_1(5835);
              }
            } else if (constants2.REMOVE === key) {
              closure_3.current = false;
              closure_1_1(5835).hideActionSheet(label(15474).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
              const obj6 = closure_1_1(5835);
              const obj8 = {
                widgetName: widgetTitle,
                onConfirm() {
                  const result =
                    profileEditAnalyticsOptions(11033).removeWidgetFromPending(profileEditAnalyticsOptions);
                  const obj = profileEditAnalyticsOptions(11033);
                  const obj2 = profileEditAnalyticsOptions(9097);
                  const merged = Object.assign(profileEditAnalyticsOptions.getProfileEditAnalyticsOptions());
                  const result1 = obj2.trackUserProfileEditAction({
                    userId: id.getId(),
                    action: constants.WIDGET_REMOVED,
                  });
                  const AccessibilityAnnouncer = profileEditAnalyticsOptions(5407).AccessibilityAnnouncer;
                  const intl = profileEditAnalyticsOptions(1114).intl;
                  AccessibilityAnnouncer.announce(intl.string(profileEditAnalyticsOptions(1114).t.zzsK7h));
                },
                onDismissWithoutRemoving() {
                  return profileEditAnalyticsOptions(5919).setAccessibilityFocus({ ref, delay: 100 });
                },
              };
              label(14142).confirmRemoveWidget(obj8);
              const obj7 = label(14142);
            }
          },
        },
        label.key,
      );
    }),
  });
  return jsx(widget(widgetTitle[26]).ActionSheet, {
    header: jsx(widget(widgetTitle[27]).BottomSheetTitleHeader, { title: widgetTitle }),
    dismissAccessibilityLabel: null,
    children: null,
  });
}
