// === Module 9409: getAppChannelApplicationUnsupportedText ===

// Module 9409 (getAppChannelApplicationUnsupportedText)
import util from "util" /* 1114 */;
import _modDef4595 from "module_4595" /* 4595 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import GuildEmbeddedApplicationUnsupportedReason from "GuildEmbeddedApplicationUnsupportedReason" /* 9410 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/getAppChannelApplicationUnsupportedText.tsx");

export default function getAppChannelApplicationUnsupportedText(supported, arg1) {
  if (!supported.supported) {
    const reason = supported.reason;
    if (GuildEmbeddedApplicationUnsupportedReason.GuildEmbeddedApplicationUnsupportedReason.REQUIRES_BOT === reason) {
      const intl3 = util.intl;
      return intl3.string(util.t.V4y5nG);
    } else if (GuildEmbeddedApplicationUnsupportedReason.GuildEmbeddedApplicationUnsupportedReason.SURFACE_NOT_SUPPORTED === reason) {
      const intl2 = util.intl;
      if (arg1 === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
        let v13FYwI = _modDef4595["13FYwI"];
      } else {
        v13FYwI = util.t["iUWcU/"];
      }
      return intl2.string(v13FYwI);
    } else {
      const intl = util.intl;
      return intl.string(util.t.GZa4J0);
    }
  }
};