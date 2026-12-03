// discord_app/modules/user_profile/utils/getUserProfileLink.tsx
import Constants from "../../../Constants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const Routes = Constants.Routes;
const result = size.fileFinishedImporting("modules/user_profile/utils/getUserProfileLink.tsx");

export default function getUserProfileLink(arg0) {
  return "" + location.protocol + "//" + location.host + Routes.USERS(arg0);
}
