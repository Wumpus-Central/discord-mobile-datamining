// discord_app/modules/user_profile/hooks/useIsWidgetLimitReached.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import useUserProfileWidgetsDefault from "useUserProfileWidgets.tsx";
import WidgetUtils from "../WidgetUtils.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useIsWidgetLimitReached.tsx");

export default function useIsWidgetLimitReached() {
  items = [AuthenticationStore];
  const stateFromStores = initialize.useStateFromStores(items, () => id.getId());
  const tmp2 = useUserProfileWidgetsDefault(stateFromStores);
  return WidgetUtils.isWidgetLimitReached(tmp2);
}
