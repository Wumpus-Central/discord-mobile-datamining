// === Module 21011: getGameOrganizationServerErrorMessage ===

// Module 21011 (getGameOrganizationServerErrorMessage)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5980 */;
import size from "module_2" /* 2 */;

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
};