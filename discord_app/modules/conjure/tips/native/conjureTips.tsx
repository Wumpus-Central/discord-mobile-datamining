// === Module 19530: conjureTips ===

// Module 19530 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19531 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19538 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19539 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;