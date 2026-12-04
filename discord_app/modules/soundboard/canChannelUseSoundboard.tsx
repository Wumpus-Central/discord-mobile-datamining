// discord_app/modules/soundboard/canChannelUseSoundboard.tsx
import ChannelStore from "../../stores/ChannelStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";

const require = globalThis.__r;

const require = fn;
const Constants = fn(1071);
({ ChannelTypesSets: hasOwnProperty, Permissions: closure_6 } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/soundboard/canChannelUseSoundboard.tsx");

export default function canChannelUseSoundboard(type) {
  if (null == type) {
    return false;
  } else {
    const CALLABLE = constants.CALLABLE;
    if (CALLABLE.has(type.type)) {
      return true;
    } else {
      const canResult = PermissionStore.can(constants2.USE_SOUNDBOARD, type);
      const canResult1 = PermissionStore.can(constants2.SPEAK, type);
      return type.isGuildVoiceOrThread() && canResult && PermissionStore.can(constants2.SPEAK, type);
    }
  }
}
export function canSelectedVoiceChannelUseSoundboard() {
  const channel = ChannelStore.getChannel(SelectedChannelStore.getVoiceChannelId());
  let flag = false;
  if (null != channel) {
    const CALLABLE = constants.CALLABLE;
    flag = true;
    if (!CALLABLE.has(channel.type)) {
      const canResult = PermissionStore.can(constants2.USE_SOUNDBOARD, channel);
      const canResult1 = PermissionStore.can(constants2.SPEAK, channel);
      flag = channel.isGuildVoiceOrThread() && canResult && PermissionStore.can(constants2.SPEAK, channel);
      const tmp6 = channel.isGuildVoiceOrThread() && canResult && PermissionStore.can(constants2.SPEAK, channel);
    }
  }
  return flag;
}
export function useCanChannelUseSoundboard(stateFromStores2) {
  _require = stateFromStores2;
  items = [PermissionStore];
  const items1 = [stateFromStores2];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let flag = false;
      if (null != stateFromStores2) {
        const CALLABLE = constants.CALLABLE;
        flag = true;
        if (!CALLABLE.has(stateFromStores2.type)) {
          const canResult = PermissionStore.can(constants2.USE_SOUNDBOARD, stateFromStores2);
          const canResult1 = PermissionStore.can(constants2.SPEAK, stateFromStores2);
          flag =
            stateFromStores2.isGuildVoiceOrThread() &&
            canResult &&
            PermissionStore.can(constants2.SPEAK, stateFromStores2);
          const tmp6 =
            stateFromStores2.isGuildVoiceOrThread() &&
            canResult &&
            PermissionStore.can(constants2.SPEAK, stateFromStores2);
        }
      }
      return flag;
    },
    items1,
  );
}
