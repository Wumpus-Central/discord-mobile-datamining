// discord_app/modules/mention_badge_colors/MentionBadgeKind.tsx
import size from "../../../_runtime/metro/00002__.js";

function getMentionBadgeKind(arg0) {
  closure_0 = arg0;
  let UNKNOWN = items.find((item) => {
    let num = closure_0[item];
    if (num == null) {
      num = 0;
    }
    return num > 0;
  });
  if (UNKNOWN == null) {
    UNKNOWN = obj.UNKNOWN;
  }
  return UNKNOWN;
}
const MentionBadgeKind = {
  DIRECT: "direct",
  ROLE: "role",
  EVERYONE: "everyone",
  UNKNOWN: "unknown",
  LOW_IMPORTANCE: "lowImportance",
};
const items = [, , ,];
({ DIRECT: arr[0], EVERYONE: arr[1], ROLE: arr[2], LOW_IMPORTANCE: arr[3] } = MentionBadgeKind);
const result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeKind.tsx");

export { MentionBadgeKind };
export { getMentionBadgeKind };
export function combineMentionBadgeKinds(arg0) {
  const obj = {};
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let num = obj[nextResult];
    if (num == null) {
      num = 0;
    }
    obj[nextResult] = num + 1;
    continue;
  }
  return getMentionBadgeKind(obj);
}
