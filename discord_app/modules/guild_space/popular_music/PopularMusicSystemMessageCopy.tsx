// === Module 8535: PopularMusicSystemMessageCopy ===

// Module 8535 (PopularMusicSystemMessageCopy)
import _modDef2742 from "module_2742" /* 2742 */;
import PopularMusicSystemMessageTypes from "PopularMusicSystemMessageTypes" /* 8534 */;
import size from "module_2" /* 2 */;

function getMusicSystemMessageFor(trackTitle, name, BlHpAk) {
  let str = trackTitle.trackTitle;
  if (str == null) {
    str = "";
  }
  const obj = { trackTitle: str, artistName: null, username: null };
  let str2 = trackTitle.artistName;
  if (str2 == null) {
    str2 = "";
  }
  obj.artistName = str2;
  let str3 = name;
  if (name == null) {
    str3 = "";
  }
  obj.username = str3;
  const event = trackTitle.event;
  if (PopularMusicSystemMessageTypes.GuildSpaceMusicEvent.TOP_SONG_CHANGED === event) {
    if (null != trackTitle.trackTitle) {
      let Cf11AE = _modDef2742.vqPR3w;
    } else {
      Cf11AE = _modDef2742.Cf11AE;
    }
    const obj2 = { message: Cf11AE, values: obj };
    return obj2;
  } else if (PopularMusicSystemMessageTypes.GuildSpaceMusicEvent.TOP_ARTIST_CHANGED === event) {
    if (null != trackTitle.artistName) {
      let ygm9YB = _modDef2742.ZbrKrk;
    } else {
      ygm9YB = _modDef2742.ygm9YB;
    }
    const obj3 = { message: ygm9YB, values: obj };
    return obj3;
  } else if (PopularMusicSystemMessageTypes.GuildSpaceMusicEvent.TOP_LISTENER_CHANGED === event) {
    if (null == name) {
      let OlxQF3 = _modDef2742.OlxQF3;
    } else {
      OlxQF3 = BlHpAk;
    }
    const obj4 = { message: OlxQF3, values: obj };
    return obj4;
  } else {
    return null;
  }
}
const result = size.fileFinishedImporting("modules/guild_space/popular_music/PopularMusicSystemMessageCopy.tsx");

export function getMusicSystemMessage(result, name) {
  return getMusicSystemMessageFor(result, name, _modDef2742["k41/aX"]);
}
export function getMobileMusicSystemMessage(result, name) {
  return getMusicSystemMessageFor(result, name, _modDef2742.BlHpAk);
}