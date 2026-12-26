// discord_app/modules/voice_panel/native/utils/useStableParticipant.tsx
import discord_common_shallowEqualDefault from "../../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import NicknameUtils from "../../../../utils/NicknameUtils.tsx";
import useAvatarDecoration from "../../../collectibles/avatar_decorations/useAvatarDecoration.tsx";
import participantHasVideoDefault from "../../../video_calls/participantHasVideo.tsx";
import ChannelRTCStore from "../../../calls/ChannelRTCStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
function areStableParticipantsEqual(arg0, arg1) {
  let tmp = arg0 === arg1;
  if (!tmp) {
    let tmp3 = null != arg0 && null != arg1;
    if (tmp3) {
      tmp3 = discord_common_shallowEqualDefault(arg0, arg1);
    }
    tmp = tmp3;
  }
  return tmp;
}
const ParticipantTypes = fn(5592).ParticipantTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/utils/useStableParticipant.tsx");

export default function useStableParticipant(id, channelId, guildId) {
  _require = id;
  closure_1 = channelId;
  dependencyMap = guildId;
  items = [ChannelRTCStore, UserStore, AuthenticationStore, MediaEngineStore];
  const items1 = [id, channelId, guildId];
  return require("initialize").useStateFromStores(
    items,
    () => {
      if (null != id) {
        const participant = ChannelRTCStore.getParticipant(closure_1, id);
        if (null == participant) {
          const user = UserStore.getUser(id);
          if (null != user) {
            const obj3 = {
              type: ParticipantTypes.USER,
              id,
              user,
              selfVideo: false,
              canRenderVideo: false,
              userNick: null,
              userAvatarDecoration: null,
              streamId: "String",
              ringing: null,
              hasVideo:
                "(function DoubleTapToReactActionSheetTsx1(){let[sizeValue,left,rotationValue,top,positionValue,opacityValue]=this.__closure;return{position:'absolute',transform:[{scale:sizeValue.get()},{rotate:(left===true?-1:1)*rotationValue.get()+\"deg\"}],top:top===true?-positionValue.get():positionValue.get(),left:left===true?-positionValue.get()*1.5:positionValue.get()*1.5,opacity:opacityValue.get()};})",
              isSelf:
                "(function DoubleTapToReactActionSheetTsx2(){let[interpolate,sharedSaveValue]=this.__closure;return{transform:[{scale:interpolate(sharedSaveValue.get(),[0,1],[1,1.3])},{translateY:interpolate(sharedSaveValue.get(),[0,1],[0,-20])}]};})",
            };
            id = AuthenticationStore.getId();
            obj3.userNick = NicknameUtils.getName(closure_2, closure_1, user);
            obj3.userAvatarDecoration = useAvatarDecoration.getAvatarDecoration(user, closure_2);
            obj3.isSelf = user.id === id;
            return obj3;
          }
        } else {
          const tmp15 = participantHasVideoDefault(participant);
          const type = participant.type;
          if (ParticipantTypes.ACTIVITY === type) {
            const obj4 = { type: participant.type, id, applicationId: participant.applicationId };
            return obj4;
          } else {
            if (ParticipantTypes.STREAM !== type) {
              if (ParticipantTypes.HIDDEN_STREAM !== type) {
                if (ParticipantTypes.USER === type) {
                  const obj = {
                    type: participant.type,
                    id,
                    user: null,
                    selfVideo: null,
                    userNick: null,
                    userAvatarDecoration: null,
                    streamId: null,
                    ringing: null,
                    hasVideo: null,
                    canRenderVideo: null,
                    isSelf: null,
                  };
                  ({ user: obj.user, voiceState } = participant);
                  let flag;
                  const id1 = AuthenticationStore.getId();
                  if (voiceState != null) {
                    flag = voiceState.selfVideo;
                  }
                  if (flag == null) {
                    flag = false;
                  }
                  obj.selfVideo = flag;
                  ({ userNick: obj.userNick, userAvatarDecoration: obj.userAvatarDecoration, streamId } = participant);
                  obj.streamId = streamId;
                  obj.ringing = participant.ringing;
                  obj.hasVideo = tmp15;
                  let tmp7 = tmp15;
                  if (tmp15) {
                    tmp7 = !MediaEngineStore.isLocalVideoDisabled(participant.user.id);
                  }
                  obj.canRenderVideo = tmp7;
                  obj.isSelf = participant.user.id === id1;
                  return obj;
                }
              }
            }
            const obj9 = {
              type: participant.type,
              id,
              user: null,
              userNick: null,
              streamId: null,
              streamGuildId: null,
              hasVideo: null,
              isSelf: null,
            };
            ({ user: obj2.user, userNick: obj2.userNick, streamId: streamId2 } = participant);
            const id2 = AuthenticationStore.getId();
            obj9.streamId = streamId2;
            guildId = participant.stream.guildId;
            obj9.streamGuildId = guildId;
            obj9.hasVideo = tmp15;
            obj9.isSelf = participant.user.id === id2;
            return obj9;
          }
        }
      }
    },
    items1,
    areStableParticipantsEqual,
  );
}
export function isStableStreamParticipant(c0) {
  let type;
  if (_require != null) {
    type = _require.type;
  }
  let tmp3 = type === ParticipantTypes.STREAM;
  if (!tmp3) {
    let type1;
    if (_require != null) {
      type1 = _require.type;
    }
    tmp3 = type1 === tmp2.HIDDEN_STREAM;
  }
  return Boolean(tmp3);
}
export function isStableUserParticipant(type) {
  type = undefined;
  if (type != null) {
    type = type.type;
  }
  return Boolean(type === ParticipantTypes.USER);
}
export function isStableActivityParticipant(participant) {
  let type;
  if (participant != null) {
    type = participant.type;
  }
  return Boolean(type === ParticipantTypes.ACTIVITY);
}
export function isStableParticipantWithUser(participant) {
  let type;
  if (participant != null) {
    type = participant.type;
  }
  let tmp3 = type === ParticipantTypes.STREAM;
  if (!tmp3) {
    let type1;
    if (participant != null) {
      type1 = participant.type;
    }
    tmp3 = type1 === ParticipantTypes.HIDDEN_STREAM;
  }
  let BooleanResult = Boolean(tmp3);
  if (!BooleanResult) {
    let type2;
    if (participant != null) {
      type2 = participant.type;
    }
    BooleanResult = Boolean(type2 === ParticipantTypes.USER);
  }
  return BooleanResult;
}
export function stableParticipantHasVideo(arg0) {
  let streamId = arg0;
  let type;
  if (arg0 != null) {
    type = streamId.type;
  }
  const BooleanResult = Boolean(type === ParticipantTypes.ACTIVITY);
  if (BooleanResult) {
    return !BooleanResult;
  } else {
    let type1;
    if (streamId != null) {
      type1 = streamId.type;
    }
    let tmp5 = type1 === ParticipantTypes.STREAM;
    if (!tmp5) {
      let type2;
      if (streamId != null) {
        type2 = streamId.type;
      }
      tmp5 = type2 === ParticipantTypes.HIDDEN_STREAM;
    }
    if (Boolean(tmp5)) {
      streamId = streamId.streamId;
      let selfVideo = null != streamId;
    } else {
      selfVideo = streamId.selfVideo;
    }
  }
}
