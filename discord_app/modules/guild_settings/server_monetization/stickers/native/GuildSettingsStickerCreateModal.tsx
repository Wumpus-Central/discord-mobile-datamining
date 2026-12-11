// === Module 20599: GuildSettingsStickerCreateModal ===

// Module 20599 (GuildSettingsStickerCreateModal)
import util from "util" /* 1113 */;
import Link from "Link" /* 1507 */;
import GuildSettingsStickerCreateDefault from "GuildSettingsStickerCreate" /* 20600 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/GuildSettingsStickerCreateModal.tsx");

export default function GuildSettingsStickerCreateModal(arg0) {
  ({ guildId: require, stickerId } = arg0);
  dependencyMap = undefined;
  c3 = undefined;
  ({ onGoBack: c2, ref: c3 } = stickerId(10673)());
  const tmp2 = stickerId(10673)();
  const isFocused = Link.useIsFocused();
  stickerId(5753)(() => {
    onFinish(true);
    return true;
  }, isFocused);
  const tmp6 = c3;
  const intl = util.intl;
  if (null != stickerId) {
    let tdhW5b = util.t.tdhW5b;
  } else {
    tdhW5b = util.t["3DzNjU"];
  }
  const tmp7 = stickerId(10676);
  return tmp6(tmp7, {
    screenKey: "guild-settings-sticker-create",
    title: intl.string(tdhW5b),
    render() {
      return jsx(GuildSettingsStickerCreateDefault, { ref, guildId, stickerId, onFinish });
    }
  });
};