// discord_app/modules/soundboard/useSoundboardNewSounds.tsx
import dismissible_content from "../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUnsafeUtils from "../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import UserSettingsProtoStore from "../user_settings/UserSettingsProtoStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import SoundboardStore from "SoundboardStore.tsx";
import SnowflakeUtils from "../../utils/SnowflakeUtils.tsx";

const require = globalThis.__r;

require = fn;
function getNewSoundsCutoff(guildId) {
  const guild = GuildStore.getGuild(guildId);
  let joinedAt;
  if (guild != null) {
    joinedAt = guild.joinedAt;
  }
  if (null == joinedAt) {
    return null;
  } else {
    const fromTimestampResult = SnowflakeUtils.fromTimestamp(joinedAt.getTime());
    let tmp3 = closure_10;
    if (null != fromTimestampResult) {
      tmp3 = closure_10;
      if (1 === tmp11Result.compare(fromTimestampResult, closure_10)) {
        tmp3 = fromTimestampResult;
      }
      tmp11Result = SnowflakeUtils;
    }
    const guildDismissedContentState = UserSettingsProtoStore.getGuildDismissedContentState(guildId);
    let prop;
    if (guildDismissedContentState != null) {
      const tmp8 = guildDismissedContentState[dismissible_content.DismissibleContent.SOUNDBOARD_NEW_SOUNDS_BADGE];
      if (tmp8 != null) {
        prop = tmp8.lastDismissedObjectId;
      }
    }
    let tmp9 = null;
    if (null != prop) {
      tmp9 = null;
      if ("0" !== prop) {
        tmp9 = prop;
      }
    }
    let tmp10 = tmp3;
    if (null != tmp9) {
      tmp10 = tmp3;
      if (1 === tmp11Result2.compare(tmp9, tmp3)) {
        tmp10 = tmp9;
      }
      tmp11Result2 = SnowflakeUtils;
    }
    return tmp10;
  }
}
function getNewSoundsCutoffSnapshot() {
  const guildIds = GuildStore.getGuildIds();
  return new Map(
    guildIds.map((item) => {
      items = [item, getNewSoundsCutoff(item)];
      return items;
    }),
  );
}
const ContentDismissActionType = fn(5090).ContentDismissActionType;
const parsed = Date.parse("2026-11-01T00:00:00Z");
let closure_10 = SnowflakeUtils.fromTimestamp(parsed);
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/useSoundboardNewSounds.tsx");

export default function useSoundboardNewSounds() {
  items = [UserStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const first = _slicedToArray(noop.useState(getNewSoundsCutoffSnapshot), 1)[0];
  let obj = stateFromStores(504);
  dependencyMap = noop.useRef(new Set());
  let obj2 = {
    isNewSound: null,
    markGuildSeen: noop.useCallback((guildId) => {
      const current = ref.current;
      if (!current.has(guildId)) {
        let soundsForGuild = SoundboardStore.getSoundsForGuild(guildId);
        if (soundsForGuild == null) {
          soundsForGuild = [];
        }
        let tmp4 = (function getNewestSoundId(soundsForGuild) {
          let soundId = null;
          const iter = soundsForGuild[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let tmp3 = nextResult;
            let tmp5 = null != soundId;
            if (tmp5) {
              let obj = first(ref[7]);
              tmp5 = 1 !== obj.compare(tmp3.soundId, soundId);
            }
            if (!tmp5) {
              soundId = tmp3.soundId;
            }
            continue;
          }
          return soundId;
        })(soundsForGuild);
        const guildDismissedContentState = UserSettingsProtoStore.getGuildDismissedContentState(guildId);
        let prop;
        if (guildDismissedContentState != null) {
          let tmp10 = guildDismissedContentState[dismissible_content.DismissibleContent.SOUNDBOARD_NEW_SOUNDS_BADGE];
          if (tmp10 != null) {
            prop = tmp10.lastDismissedObjectId;
          }
        }
        let tmp11 = null;
        if (null != prop) {
          tmp11 = null;
          if ("0" !== prop) {
            tmp11 = prop;
          }
        }
        let tmp12 = null == tmp4;
        if (!tmp12) {
          let tmp13 = null != tmp11;
          if (tmp13) {
            tmp13 = 1 !== SnowflakeUtils.compare(tmp4, tmp11);
          }
          tmp12 = tmp13;
        }
        if (!tmp12) {
          const current2 = ref.current;
          current2.add(guildId);
          const obj2 = DismissibleContentUnsafeUtils;
          const obj3 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION, guildId };
          const result = obj2.UNSAFE_markSnowflakeBoundGuildDismissibleContentAsDismissed(
            dismissible_content.DismissibleContent.SOUNDBOARD_NEW_SOUNDS_BADGE,
            tmp4,
            guildId,
            obj3,
          );
        }
      }
    }, []),
  };
  const items1 = [stateFromStores, first];
  obj2.isNewSound = noop.useCallback((guildId) => {
    value = first.get(guildId.guildId);
    if (value == null) {
      value = null;
    }
    let tmp3 = null == value;
    if (!tmp3) {
      tmp3 = !guildId.available;
    }
    if (!tmp3) {
      tmp3 = guildId.userId === stateFromStores;
    }
    let tmp4 = !tmp3;
    if (!tmp3) {
      tmp4 = 1 === SnowflakeUtils.compare(guildId.soundId, value);
    }
    return tmp4;
  }, items1);
  return obj2;
}
export function useGuildHasNewSounds(stateFromStores) {
  _require = stateFromStores;
  items = [UserStore, SoundboardStore];
  return require("initialize").useStateFromStores(items, () => {
    if (null == closure_0) {
      return false;
    } else {
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      closure_1 = getNewSoundsCutoff(closure_0);
      let soundsForGuild = SoundboardStore.getSoundsForGuild(closure_0);
      if (soundsForGuild == null) {
        soundsForGuild = [];
      }
      return soundsForGuild.some((available) => {
        let tmp3 = null == closure_1;
        if (!tmp3) {
          tmp3 = !available.available;
        }
        if (!tmp3) {
          tmp3 = available.userId === id;
        }
        let tmp4 = !tmp3;
        if (!tmp3) {
          tmp4 = 1 === SnowflakeUtils.compare(available.soundId, closure_1);
        }
        return tmp4;
      });
    }
  });
}
