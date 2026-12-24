// === Module 9414: getAppChannelApplicationUnsupportedText ===

// Module 9414 (getAppChannelApplicationUnsupportedText)
import util from "util" /* 1114 */;
import _modDef4597 from "module_4597" /* 4597 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import GuildEmbeddedApplicationUnsupportedReason from "GuildEmbeddedApplicationUnsupportedReason" /* 9415 */;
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
        let v13FYwI = _modDef4597["13FYwI"];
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