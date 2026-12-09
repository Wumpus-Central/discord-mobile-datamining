// discord_app/design/void/Avatar/native/Avatar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import avatar_decorations_AvatarDecorationUtils from "../../../../modules/collectibles/avatar_decorations/native/AvatarDecorationUtils.tsx";
import ClipView from "../../../components/Icon/native/ClipView.tsx";
import CutoutableAvatarImage from "../../CutoutableAvatarImage/native/CutoutableAvatarImage.tsx";
import Status_StatusUtils from "../../Status/native/StatusUtils.tsx";
import getStatusContainerStyleDefault from "../../Status/native/getStatusContainerStyle.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function getStatusSize(NORMAL) {
  if (CutoutableAvatarImage.AvatarSizes.XXSMALL !== NORMAL) {
    if (CutoutableAvatarImage.AvatarSizes.XSMALL !== NORMAL) {
      if (CutoutableAvatarImage.AvatarSizes.XSMALL_20 !== NORMAL) {
        if (CutoutableAvatarImage.AvatarSizes.SMALL !== NORMAL) {
          if (CutoutableAvatarImage.AvatarSizes.REFRESH_MEDIUM_32 === NORMAL) {
            return metroImportDefault.REFRESH_MEDIUM_10;
          } else {
            if (CutoutableAvatarImage.AvatarSizes.NORMAL !== NORMAL) {
              if (CutoutableAvatarImage.AvatarSizes.TABS_22 !== NORMAL) {
                if (CutoutableAvatarImage.AvatarSizes.LARGE !== NORMAL) {
                  if (CutoutableAvatarImage.AvatarSizes.LARGE_48 !== NORMAL) {
                    if (CutoutableAvatarImage.AvatarSizes.XLARGE !== NORMAL) {
                      if (CutoutableAvatarImage.AvatarSizes.XLARGE_72 !== NORMAL) {
                        if (CutoutableAvatarImage.AvatarSizes.XXLARGE !== NORMAL) {
                          if (CutoutableAvatarImage.AvatarSizes.PROFILE !== NORMAL) {
                            if (CutoutableAvatarImage.AvatarSizes.YOUBAR_60 !== NORMAL) {
                              return null;
                            }
                          }
                        }
                      }
                    }
                    return metroImportDefault.LARGE;
                  }
                }
              }
            }
            return metroImportDefault.MEDIUM;
          }
        }
      }
    }
  }
  return metroImportDefault.SMALL;
}
const View = fn(17).View;
const StatusTypes = fn(1071).StatusTypes;
const StatusConstants = fn(1189);
({ STATUS_PADDING: closure_6, StatusSizes: metroImportDefault } = StatusConstants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5204);
let closure_10 = createStyles.createStyles((NORMAL) => {
  const obj = {
    status: { position: "absolute", right: -3, bottom: -3 },
    speaking: null,
    soundboard: null,
    stageSpeaking: null,
    voiceStatus: null,
    decoration: null,
    container: null,
  };
  const rect = {
    position: "absolute",
    right: -2,
    bottom: -2,
    backgroundColor: "transparent",
    borderWidth: 4,
    borderColor: nativeDefault.colors.STATUS_SPEAKING,
  };
  obj.speaking = rect;
  const rect1 = {
    position: "absolute",
    right: -2,
    bottom: -2,
    backgroundColor: "transparent",
    borderWidth: 4,
    borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED,
  };
  obj.soundboard = rect1;
  obj.stageSpeaking = { position: "absolute", right: -2, bottom: -2 };
  const size = {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: nativeDefault.unsafe_rawColors.RED_400,
    borderRadius: nativeDefault.radii.md,
    right: 0,
    bottom: 0,
  };
  obj.voiceStatus = size;
  const rect2 = { position: "absolute", top: null, left: null };
  const decorationSizeForAvatarSize = avatar_decorations_AvatarDecorationUtils.getDecorationSizeForAvatarSize(NORMAL);
  rect2.top = -(decorationSizeForAvatarSize - CutoutableAvatarImage.styles[NORMAL].width) / 2;
  const decorationSizeForAvatarSize1 = avatar_decorations_AvatarDecorationUtils.getDecorationSizeForAvatarSize(NORMAL);
  rect2.left = -(decorationSizeForAvatarSize1 - CutoutableAvatarImage.styles[NORMAL].width) / 2;
  obj.decoration = rect2;
  obj.container = { position: "relative" };
  return obj;
});
let size = fn(2);
let result = size.fileFinishedImporting("design/void/Avatar/native/Avatar.tsx");

export default noop.memo(function Avatar(isMobileOnline) {
  ({ channel, streaming } = isMobileOnline);
  if (streaming === undefined) {
    streaming = false;
  }
  let flag = isMobileOnline.isMobileOnline;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = isMobileOnline.isVROnline;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const status = isMobileOnline.status;
  let NORMAL = isMobileOnline.size;
  if (NORMAL === undefined) {
    NORMAL = flag(status[7]).AvatarSizes.NORMAL;
  }
  let flag3 = isMobileOnline.animate;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = isMobileOnline.speaking;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = isMobileOnline.playingSoundboard;
  if (flag5 === undefined) {
    flag5 = false;
  }
  ({ avatarDecoration, cutout } = isMobileOnline);
  const autoStatusCutout = isMobileOnline.autoStatusCutout;
  ({ isStageCall, mute, deaf, statusStyle, avatarStyle, style } = isMobileOnline);
  if (isStageCall === undefined) {
    isStageCall = false;
  }
  ({ source, user, needsOffscreenAlphaCompositing, guildId, disablePlaceholder } = isMobileOnline);
  if (needsOffscreenAlphaCompositing === undefined) {
    needsOffscreenAlphaCompositing = false;
  }
  ({ typing, accessible, accessibilityLabel } = isMobileOnline);
  if (typing === undefined) {
    typing = false;
  }
  let statusSizeOverride = isMobileOnline.statusSizeOverride;
  const tmp3 = closure_10(NORMAL);
  const decoration = tmp3;
  items = [cutout, autoStatusCutout, flag, flag2, NORMAL, status, typing, statusSizeOverride, tmp3];
  const memo = NORMAL.useMemo(() => {
    if (null != autoStatusCutout) {
      let diff1 = status;
      items = statusSizeOverride;
      if (null != diff1) {
        if (diff1 !== StatusTypes.UNKNOWN) {
          diff1 = CutoutableAvatarImage.AVATAR_SIZE_MAP[NORMAL];
          if (items == null) {
            items = getStatusSize(NORMAL);
          }
          if (items == null) {
            items = 0;
          }
          let result = items / 4;
          if (tmp5) {
            const statusTypingDimensions = Status_StatusUtils.getStatusTypingDimensions(items);
            ({ width: width3, height: height3 } = statusTypingDimensions);
            const sum = height3 + 2 * timestampProducer;
            const obj2 = { nativeCutouts: null };
            const size = { shape: null, x: null, y: null, width: null, height: null, cornerRadius: null };
            size.shape = ClipView.CutoutShape.RoundedRect;
            const diff = diff1 - width3 - timestampProducer;
            const tmp29Result = getStatusContainerStyleDefault(items, flag, flag2);
            size.x = diff + Status_StatusUtils.getAnimatedTypingTranslateX(tmp29Result.width);
            diff1 = diff1 - height3;
            size.y = diff1 - timestampProducer;
            size.width = width3 + 2 * timestampProducer;
            size.height = sum;
            result = sum / 2;
            size.cornerRadius = result;
            items = [size];
            obj2.nativeCutouts = items;
          } else {
            if (flag2) {
              const vRStatusContainerRect = Status_StatusUtils.getVRStatusContainerRect(items);
              ({ width: width2, height: height2 } = vRStatusContainerRect);
              const obj4 = { nativeCutouts: null };
              const size1 = {
                shape: ClipView.CutoutShape.RoundedRect,
                x: diff1 - width2 + result,
                y: null,
                width: null,
                height: null,
                cornerRadius: null,
              };
              result = diff1 - height2 + result;
              size1.y = result;
              size1.width = width2;
              size1.height = height2;
              size1.cornerRadius = vRStatusContainerRect.cornerRadius;
              const items1 = [size1];
              obj4.nativeCutouts = items1;
            } else if (!flag) {
              const sum1 = items / 2 + tmp4;
              const diff2 = diff1 - sum1 - 2 * result;
              const obj = { nativeCutouts: null };
              const point = { shape: ClipView.CutoutShape.Circle, x: diff2, y: diff2, size: 2 * sum1 };
              const items2 = [point];
              obj.nativeCutouts = items2;
            }
            const mobileStatusContainerRect = Status_StatusUtils.getMobileStatusContainerRect(items);
            ({ width, height } = mobileStatusContainerRect);
            const obj5 = { nativeCutouts: null };
            const size2 = {
              shape: ClipView.CutoutShape.RoundedRect,
              x: diff1 - width + result,
              y: diff1 - height + result,
              width,
              height,
              cornerRadius: mobileStatusContainerRect.cornerRadius,
            };
            const items3 = [size2];
            obj5.nativeCutouts = items3;
          }
        }
      }
    } else {
      const obj7 = {
        cutout,
        decorationCutout: avatar_decorations_AvatarDecorationUtils.getDecorationCutoutForAvatarCutout(
          cutout,
          -decoration.decoration.top,
        ),
      };
      return obj7;
    }
  }, items);
  let obj = {
    style: null,
    needsOffscreenAlphaCompositing: null,
    accessible: null,
    accessibilityLabel: null,
    children: null,
  };
  let StatusWithTyping = flag;
  ({ cutout: cutout2, decorationCutout } = memo);
  let items1 = [flag(status[7]).styles[NORMAL], tmp3.container, style];
  obj.style = items1;
  obj.needsOffscreenAlphaCompositing = needsOffscreenAlphaCompositing;
  obj.accessible = accessible;
  obj.accessibilityLabel = accessibilityLabel;
  if (!flag4) {
    if (!flag5) {
      let items2 = [null, , , ,];
      let obj2 = { disablePlaceholder, style: avatarStyle, cutout: cutout2 };
      if (null == source) {
        if (null == user) {
          if (null == channel) {
            items2[1] = null;
            let tmp34 = null;
            if (null != avatarDecoration) {
              let obj3 = { size: null, avatarDecoration: null, decorationStyle: null, animate: null, cutout: null };
              const tmp37 = flag2(tmp7[13]);
              obj3.size = StatusWithTyping(tmp7[11]).getDecorationSizeForAvatarSize(NORMAL);
              obj3.avatarDecoration = avatarDecoration;
              obj3.decorationStyle = tmp3.decoration;
              obj3.animate = flag3;
              obj3.cutout = decorationCutout;
              tmp34 = decoration(tmp37, obj3, avatarDecoration.asset);
              const StatusWithTypingResult = StatusWithTyping(tmp7[11]);
            }
            items2[2] = tmp34;
            let tmp38 = null;
            if (null != status) {
              tmp38 = null;
              if (status !== autoStatusCutout.UNKNOWN) {
                if (statusSizeOverride == null) {
                  statusSizeOverride = getStatusSize(NORMAL);
                }
                let merged1 = null;
                if (null != statusSizeOverride) {
                  let obj4 = {
                    size: statusSizeOverride,
                    isMobileOnline: flag,
                    isVROnline: flag2,
                    status,
                    streaming,
                    style: null,
                  };
                  let items3 = [tmp3.status, statusStyle];
                  obj4.style = items3;
                  merged1 = obj4;
                }
                if (null == merged1) {
                  tmp38 = null;
                } else {
                  if (!typing) {
                    let obj5 = {};
                    const merged = Object.assign(merged1);
                    let tmp49 = decoration(flag2(tmp7[14]), obj5);
                    const tmp45 = flag2(tmp7[14]);
                  }
                  StatusWithTyping = StatusWithTyping(tmp7[14]).StatusWithTyping;
                  let obj6 = {};
                  merged1 = Object.assign(merged1);
                  obj6.typing = typing;
                  user = user.id;
                  obj6.userId = user;
                  tmp49 = decoration(StatusWithTyping, obj6);
                }
              }
            }
            items2[3] = tmp38;
            if (deaf) {
              let obj7 = { style: null, children: null };
              const items4 = [,];
              ({ status: arr8[0], voiceStatus: arr8[1] } = tmp3);
              obj7.style = items4;
              const obj8 = {
                size: flag2(tmp7[15]).Sizes.REFRESH_SMALL_16,
                source: flag2(tmp7[16]),
                color: flag2(tmp7[6]).unsafe_rawColors.WHITE,
              };
              obj7.children = decoration(flag2(tmp7[15]), obj8);
              let tmp54 = decoration(cutout, obj7);
              const tmp60 = flag2(tmp7[15]);
            } else if (mute) {
              let obj9 = { style: null, children: null };
              const items5 = [,];
              ({ status: arr7[0], voiceStatus: arr7[1] } = tmp3);
              obj9.style = items5;
              const obj10 = {
                size: flag2(tmp7[15]).Sizes.REFRESH_SMALL_16,
                source: flag2(tmp7[17]),
                color: flag2(tmp7[6]).unsafe_rawColors.WHITE,
              };
              obj9.children = decoration(flag2(tmp7[15]), obj10);
              tmp54 = decoration(cutout, obj9);
              const tmp57 = flag2(tmp7[15]);
            }
            items2[4] = tmp54;
            obj.children = items2;
            return closure_9(cutout, obj);
          }
        }
      }
      if (null != source) {
        const obj11 = { source, size: NORMAL, animate: flag3 };
        obj2 = Object.assign(obj2);
        let tmp15 = decoration(flag2(tmp7[7]), obj11);
        const tmp30 = flag2(tmp7[7]);
      } else if (null != user) {
        let obj12 = { user, guildId, size: NORMAL, animate: flag3 };
        const merged2 = Object.assign(obj2);
        tmp15 = decoration(flag2(tmp7[7]), obj12);
        const tmp24 = flag2(tmp7[7]);
      } else if (null != channel) {
        const obj13 = { channel, size: NORMAL, animate: flag3 };
        const merged3 = Object.assign(obj2);
        tmp15 = decoration(flag2(tmp7[7]), obj13);
        const tmp18 = flag2(tmp7[7]);
      }
    }
  }
  let sum = StatusWithTyping(tmp7[7]).AVATAR_SIZE_MAP[NORMAL] + 4;
  const obj14 = { style: null };
  if (isStageCall) {
    const items6 = [tmp3.stageSpeaking];
    let size = { width: sum, height: sum, borderRadius: sum / 2 };
    items6[1] = size;
    obj14.style = items6;
    tmp10(flag2(tmp7[12]), obj14);
  } else {
    const items7 = [flag5 ? tmp3.soundboard : tmp3.speaking];
    let size1 = { width: sum, height: sum, borderRadius: sum / 2 };
    items7[1] = size1;
    obj14.style = items7;
    tmp10(cutout, obj14);
  }
});
export const AvatarSizes = fn(15471).AvatarSizes;
export { getStatusSize };
