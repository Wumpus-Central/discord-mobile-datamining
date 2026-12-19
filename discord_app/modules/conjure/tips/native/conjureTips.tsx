// === Module 19522: conjureTips ===

// Module 19522 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19523 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19530 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19531 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;