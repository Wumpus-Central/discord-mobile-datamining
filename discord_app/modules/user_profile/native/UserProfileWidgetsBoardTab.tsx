// === Module 16352: UserProfileWidgetsBoardTab ===

// Module 16352 (UserProfileWidgetsBoardTab)
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 9076 */;
import UserProfileWidgetsBoardDefault from "UserProfileWidgetsBoard" /* 15395 */;
import MobileWidgetEditingExperiment from "MobileWidgetEditingExperiment" /* 15442 */;
import useDisplayableBoardWidgets from "useDisplayableBoardWidgets" /* 15478 */;
import ConjureServerWidgetUpsell from "ConjureServerWidgetUpsell" /* 16353 */;
import UserProfileWidgetsEmptyStateDefault from "UserProfileWidgetsEmptyState" /* 16366 */;
import UserProfileWidgetsBoardEditNoticeDefault from "UserProfileWidgetsBoardEditNotice" /* 16383 */;
import ConjureCustomWidgetAddOptionDefault from "ConjureCustomWidgetAddOption" /* 16384 */;
import noop from "module_19" /* 19 */;

const ConjureServerWidgetUpsellDefault = ConjureServerWidgetUpsell;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetsBoardTab.tsx");

export default function UserProfileWidgetsBoardTab(isVisible) {
  ({ userId, cardStyle, isCurrentUser } = isVisible);
  const tmp3 = UserProfileSharedStylesDefault();
  const isMobileWidgetEditingEnabled = MobileWidgetEditingExperiment.useIsMobileWidgetEditingEnabled("UserProfileWidgetsBoardTab");
  const obj3 = { style: tmp3.profileContent, children: null };
  let tmp9 = isCurrentUser;
  if (isCurrentUser) {
    const obj4 = { userId, cardStyle };
    tmp9 = React4(ConjureServerWidgetUpsell.ConjureCopyWidgetUpsell, obj4, userId);
  }
  items = [tmp9, , ];
  if (isCurrentUser) {
    if (isMobileWidgetEditingEnabled) {
      if (!tmp6) {
        let tmp11 = React4;
        let tmp7Result = React4(UserProfileWidgetsEmptyStateDefault, {});
      }
      items[1] = tmp7Result;
      if (isCurrentUser) {
        const obj5 = { userId, cardStyle };
        const _HermesInternal = HermesInternal;
        isCurrentUser = tmp11(ConjureServerWidgetUpsellDefault, obj5, "server-" + userId);
        const tmpResult = ConjureServerWidgetUpsellDefault;
      }
      items[2] = isCurrentUser;
      obj3.children = items;
      return timestampProducer(View, obj3);
    }
  }
  let tmp14 = isCurrentUser;
  if (isCurrentUser) {
    tmp14 = !isMobileWidgetEditingEnabled;
  }
  if (tmp14) {
    tmp14 = React4(UserProfileWidgetsBoardEditNoticeDefault, {});
  }
  const items1 = [tmp14, , ];
  let tmp16 = isCurrentUser;
  if (isCurrentUser) {
    tmp16 = React4(ConjureCustomWidgetAddOptionDefault, {});
  }
  const obj6 = { children: null };
  items1[1] = tmp16;
  items1[2] = React4(UserProfileWidgetsBoardDefault, { userId, isVisible: isVisible.isVisible, cardStyle });
  obj6.children = items1;
  tmp7Result = timestampProducer(hasOwnProperty, obj6);
  tmp11 = React4;
  tmp6 = useDisplayableBoardWidgets.useDisplayableBoardWidgets(userId).length > 0;
};