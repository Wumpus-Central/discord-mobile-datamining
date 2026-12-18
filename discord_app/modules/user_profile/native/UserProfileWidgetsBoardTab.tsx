// discord_app/modules/user_profile/native/UserProfileWidgetsBoardTab.tsx
import UserProfileSharedStylesDefault from "UserProfileSharedStyles.tsx";
import UserProfileWidgetsBoardDefault from "UserProfileWidgetsBoard.tsx";
import MobileWidgetEditingExperiment from "../experiments/MobileWidgetEditingExperiment.tsx";
import useDisplayableBoardWidgets from "useDisplayableBoardWidgets.tsx";
import ConjureServerWidgetUpsell from "../../conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx";
import UserProfileWidgetsEmptyStateDefault from "UserProfileWidgetsEmptyState.tsx";
import UserProfileWidgetsBoardEditNoticeDefault from "UserProfileWidgetsBoardEditNotice.tsx";
import ConjureCustomWidgetAddOptionDefault from "../../conjure/custom_widget/native/ConjureCustomWidgetAddOption.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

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
  const isMobileWidgetEditingEnabled =
    MobileWidgetEditingExperiment.useIsMobileWidgetEditingEnabled("UserProfileWidgetsBoardTab");
  const obj3 = { style: tmp3.profileContent, children: null };
  let tmp9 = isCurrentUser;
  if (isCurrentUser) {
    const obj4 = { userId, cardStyle };
    tmp9 = React4(ConjureServerWidgetUpsell.ConjureCopyWidgetUpsell, obj4, userId);
  }
  items = [tmp9, ,];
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
  const items1 = [tmp14, ,];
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
}
