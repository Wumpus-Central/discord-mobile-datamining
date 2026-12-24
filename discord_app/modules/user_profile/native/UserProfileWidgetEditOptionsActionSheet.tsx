// discord_app/modules/user_profile/native/UserProfileWidgetEditOptionsActionSheet.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = fn;
let closure_5 = fn(8981).TrackUserProfileEditActions;
const widgetShowsGameDetails = fn(8030).widgetShowsGameDetails;
const jsx = fn(21).jsx;
const constants = { REORDER_GAMES: "reorder-games", COPY_APP_ID: "copy-app-id", REMOVE: "remove-widget" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetEditOptionsActionSheet.tsx");

export default function UserProfileWidgetEditOptionsActionSheet(widget) {
  widget = widget.widget;
  const returnFocusRef = widget.returnFocusRef;
  let widgetTitle;
  noop = undefined;
  widgetTitle = widget(widgetTitle[5]).getWidgetTitle(widget);
  noop = noop.useRef(true);
  const DeveloperMode = widget(widgetTitle[13]).DeveloperMode;
  let applicationId = null;
  if (DeveloperMode.useSetting()) {
    applicationId = null;
    if (widget instanceof tmp(tmp2[14]).ApplicationWidget) {
      applicationId = widget.applicationId;
    }
  }
  items = [returnFocusRef];
  const effect = noop.useEffect(
    () => () => {
      if (ref2.current) {
        const obj2 = { ref, delay: 100 };
        const result = widget(widgetTitle[15]).setAccessibilityFocus(obj2);
        const obj = widget(widgetTitle[15]);
      }
    },
    items,
  );
  let obj = widget(widgetTitle[5]);
  const tmp6 = null != applicationId;
  let isGameWidgetResult = widget(widgetTitle[9]).isGameWidget(widget);
  if (isGameWidgetResult) {
    isGameWidgetResult = tmp(tmp2[5]).widgetMaxGames(widget.type) > 1;
    const tmpResult3 = tmp(tmp2[5]);
  }
  const items1 = [];
  if (isGameWidgetResult) {
    let obj3 = { key: constants.REORDER_GAMES, label: null, IconComponent: null, variant: "default", disabled: null };
    let intl = tmp(tmp2[8]).intl;
    obj3.label = intl.string(tmp(tmp2[8]).t["0dOFq+"]);
    obj3.IconComponent = tmp(tmp2[10]).ArrowsUpDownIcon;
    obj3.disabled = tmp(tmp2[5]).getUniqueWidgetGames(widget).length < 2;
    items1.push(obj3);
    const tmpResult4 = tmp(tmp2[5]);
  }
  if (tmp6) {
    let obj4 = { key: constants.COPY_APP_ID, label: null, IconComponent: null, variant: "default" };
    const intl2 = tmp(tmp2[8]).intl;
    obj4.label = intl2.string(tmp(tmp2[8]).t["+NP/b2"]);
    obj4.IconComponent = tmp(tmp2[11]).IdIcon;
    items1.push(obj4);
  }
  let obj5 = { key: constants.REMOVE, label: null, IconComponent: null, variant: "danger" };
  const intl3 = tmp(tmp2[8]).intl;
  obj5.label = intl3.string(widget(widgetTitle[8]).t.Mm07Yc);
  obj5.IconComponent = widget(widgetTitle[12]).TrashIcon;
  items1.push(obj5);
  let obj6 = {
    header: jsx(widget(widgetTitle[25]).BottomSheetTitleHeader, { title: widgetTitle }),
    dismissAccessibilityLabel: null,
    children: null,
  };
  const intl4 = tmp(tmp2[8]).intl;
  obj6.dismissAccessibilityLabel = intl4.formatToPlainString(widget(widgetTitle[8]).t.X5Fk6g, {
    widgetName: widgetTitle,
  });
  const tmpResult = widget(widgetTitle[9]);
  obj6.children = jsx(widget(widgetTitle[26]).TableRowGroup, {
    hasIcons: true,
    children: items1.map((label) => {
      let obj = {
        label: label.label,
        variant: label.variant,
        disabled: label.disabled,
        icon: jsx(widget(widgetTitle[27]).TableRow.Icon, {
          IconComponent: label.IconComponent,
          variant: label.variant,
        }),
        onPress() {
          if (constants2.REORDER_GAMES === label.key) {
            if (obj.isGameWidget(widget)) {
              closure_3.current = false;
              closure_1_1(5834).hideActionSheet(label(15412).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
              let obj2 = closure_1_1(5834);
              const tmp11 = closure_1_6(widget.type);
              const openLazy = closure_1_1(5834).openLazy;
              const tmp4Result = label(2128);
              if (tmp11) {
                const obj3 = { widgetType: widget.type, returnFocusRef };
                openLazy(
                  tmp4Result(15414, dependencyMap.paths),
                  "UserProfileWidgetGameDetailsReorderActionSheet",
                  obj3,
                );
              } else {
                const obj4 = { widgetType: widget.type, returnFocusRef };
                openLazy(
                  tmp4Result(15443, dependencyMap.paths),
                  "UserProfileWidgetGameCoverGridReorderActionSheet",
                  obj4,
                );
              }
              const tmp12 = closure_1_1(5834);
            }
            obj = label(8029);
          } else if (constants2.COPY_APP_ID === key) {
            if (null != applicationId) {
              label(7868).copy(tmp2, label(6115).presentIdCopied);
              const obj8 = label(7868);
              closure_1_1(5834).hideActionSheet(label(15412).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
              const obj9 = closure_1_1(5834);
            }
          } else if (constants2.REMOVE === key) {
            closure_3.current = false;
            closure_1_1(5834).hideActionSheet(label(15412).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
            const obj5 = closure_1_1(5834);
            const obj7 = {
              widgetName: widgetTitle,
              onConfirm() {
                const result = profileEditAnalyticsOptions(11032).removeWidgetFromPending(profileEditAnalyticsOptions);
                const obj = profileEditAnalyticsOptions(11032);
                const obj2 = profileEditAnalyticsOptions(9096);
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
                return profileEditAnalyticsOptions(5918).setAccessibilityFocus({ ref, delay: 100 });
              },
            };
            label(14072).confirmRemoveWidget(obj7);
            const obj6 = label(14072);
          }
        },
      };
      return jsx(
        widget(widgetTitle[27]).TableRow,
        {
          label: label.label,
          variant: label.variant,
          disabled: label.disabled,
          icon: jsx(widget(widgetTitle[27]).TableRow.Icon, {
            IconComponent: label.IconComponent,
            variant: label.variant,
          }),
          onPress() {
            if (constants2.REORDER_GAMES === label.key) {
              if (obj.isGameWidget(widget)) {
                closure_3.current = false;
                closure_1_1(5834).hideActionSheet(label(15412).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
                let obj2 = closure_1_1(5834);
                const tmp11 = closure_1_6(widget.type);
                const openLazy = closure_1_1(5834).openLazy;
                const tmp4Result = label(2128);
                if (tmp11) {
                  const obj3 = { widgetType: widget.type, returnFocusRef };
                  openLazy(
                    tmp4Result(15414, dependencyMap.paths),
                    "UserProfileWidgetGameDetailsReorderActionSheet",
                    obj3,
                  );
                } else {
                  const obj4 = { widgetType: widget.type, returnFocusRef };
                  openLazy(
                    tmp4Result(15443, dependencyMap.paths),
                    "UserProfileWidgetGameCoverGridReorderActionSheet",
                    obj4,
                  );
                }
                const tmp12 = closure_1_1(5834);
              }
              obj = label(8029);
            } else if (constants2.COPY_APP_ID === key) {
              if (null != applicationId) {
                label(7868).copy(tmp2, label(6115).presentIdCopied);
                const obj8 = label(7868);
                closure_1_1(5834).hideActionSheet(label(15412).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
                const obj9 = closure_1_1(5834);
              }
            } else if (constants2.REMOVE === key) {
              closure_3.current = false;
              closure_1_1(5834).hideActionSheet(label(15412).USER_PROFILE_WIDGET_EDIT_OPTIONS_ACTION_SHEET_KEY);
              const obj5 = closure_1_1(5834);
              const obj7 = {
                widgetName: widgetTitle,
                onConfirm() {
                  const result =
                    profileEditAnalyticsOptions(11032).removeWidgetFromPending(profileEditAnalyticsOptions);
                  const obj = profileEditAnalyticsOptions(11032);
                  const obj2 = profileEditAnalyticsOptions(9096);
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
                  return profileEditAnalyticsOptions(5918).setAccessibilityFocus({ ref, delay: 100 });
                },
              };
              label(14072).confirmRemoveWidget(obj7);
              const obj6 = label(14072);
            }
          },
        },
        label.key,
      );
    }),
  });
  return jsx(widget(widgetTitle[24]).ActionSheet, {
    header: jsx(widget(widgetTitle[25]).BottomSheetTitleHeader, { title: widgetTitle }),
    dismissAccessibilityLabel: null,
    children: null,
  });
}
