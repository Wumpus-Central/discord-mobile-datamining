// === Module 19660: conjureTips ===

// Module 19660 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19661 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19668 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19669 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;