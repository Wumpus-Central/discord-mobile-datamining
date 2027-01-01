// === Module 11160: conjurePendingViewPlacement ===

// Module 11160 (conjurePendingViewPlacement)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/conjurePendingViewPlacement.tsx");

export function resolveConjureEffectivePendingPlacement(views, pending, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  set = undefined;
  if (null != pending) {
    return pending;
  } else {
    if (!flag) {
      if (null != views) {
        if (null != views.requestedAppLauncher) {
          if (0 !== views.views.length) {
            const _Set = Set;
            const views1 = views.views;
            set = new Set(views1.map((id) => id.id));
            const appChannels = views.mounts.appChannels;
            if (views.requestedAppLauncher) {
              const id = views.views[0].id;
              let activity = null;
              if (null != views.mounts.activity) {
                activity = null;
                if (set.has(views.mounts.activity)) {
                  activity = views.mounts.activity;
                }
              }
              let voiceChannel = null;
              if (null != views.mounts.voiceChannel) {
                voiceChannel = null;
                if (set.has(views.mounts.voiceChannel)) {
                  voiceChannel = views.mounts.voiceChannel;
                }
              }
              if (activity == null) {
                const views3 = views.views;
                const found = views3.find((suggestedSurfaces) => {
                  suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
                  return suggestedSurfaces.includes("activity");
                });
                let id1;
                if (found != null) {
                  id1 = found.id;
                }
                activity = id1;
              }
              if (activity == null) {
                activity = id;
              }
              const obj2 = { activity, voiceChannel: null };
              if (voiceChannel == null) {
                const views4 = views.views;
                const found1 = views4.find((suggestedSurfaces) => {
                  suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
                  return suggestedSurfaces.includes("voice_channel");
                });
                let id2;
                if (found1 != null) {
                  id2 = found1.id;
                }
                voiceChannel = id2;
              }
              if (voiceChannel == null) {
                voiceChannel = id;
              }
              obj2.voiceChannel = voiceChannel;
              return obj2;
            } else {
              let tmp2 = arr6.length > 0;
              if (views.placed) {
                if (!tmp2) {
                  const newViewChannels = views.newViewChannels;
                  let num2;
                  if (newViewChannels != null) {
                    num2 = newViewChannels.length;
                  }
                  if (num2 == null) {
                    num2 = 0;
                  }
                  tmp2 = num2 > 0;
                }
                let someResult = tmp2;
              } else {
                someResult = tmp2;
                if (!tmp2) {
                  const newViewChannels1 = views.newViewChannels;
                  let num;
                  if (newViewChannels1 != null) {
                    num = newViewChannels1.length;
                  }
                  if (num == null) {
                    num = 0;
                  }
                  someResult = num > 0;
                }
                if (!someResult) {
                  views = views.views;
                  someResult = views.some((suggestedSurfaces) => {
                    suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
                    return suggestedSurfaces.includes("app_channel");
                  });
                }
                if (!someResult) {
                  const views2 = views.views;
                  someResult = views2.every((suggestedSurfaces) => 0 === suggestedSurfaces.suggestedSurfaces.length);
                }
              }
              let obj3 = null;
              if (someResult) {
                obj3 = { activity: null, voiceChannel: null };
              }
              return obj3;
            }
          }
        }
      }
    }
    return null;
  }
}
export function conjurePendingViewPlacementDiffers(views, conjureEffectivePendingPlacement, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = null != views && null != conjureEffectivePendingPlacement;
  if (tmp) {
    let tmp2 = conjureEffectivePendingPlacement.activity !== views.mounts.activity;
    if (!tmp2) {
      let tmp3 = !flag;
      if (!flag) {
        tmp3 = conjureEffectivePendingPlacement.voiceChannel !== views.mounts.voiceChannel;
      }
      tmp2 = tmp3;
    }
    tmp = tmp2;
  }
  return tmp;
}