// discord_app/modules/game_organizations/getGameOrganizationServerErrorMessage.tsx
import V6OrEarlierAPIError from "../../errors/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationServerErrorMessage.tsx");

export default function getGameOrganizationServerErrorMessage(code) {
  let anyErrorMessage = null;
  if (code instanceof V6OrEarlierAPIError.APIError) {
    anyErrorMessage = null;
    if (code.code > 0) {
      anyErrorMessage = code.getAnyErrorMessage();
    }
  }
  return anyErrorMessage;
}
