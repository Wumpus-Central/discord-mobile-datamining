// discord_app/modules/waterwheels/interest/InterestPickerActionCreators.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/waterwheels/interest/InterestPickerActionCreators.tsx");

export function setInterestPickerPicks(items) {
  DispatcherDefault.dispatch({ type: "WATERWHEELS_INTEREST_PICKER_SET_PICKS", gameIds: items });
}
export function markInterestPickerSeen() {
  DispatcherDefault.dispatch({ type: "WATERWHEELS_INTEREST_PICKER_SEEN" });
}
export function setInterestPickerOpen(open) {
  DispatcherDefault.dispatch({ type: "WATERWHEELS_INTEREST_PICKER_OPEN_CHANGE", open });
}
