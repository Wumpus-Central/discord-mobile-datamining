// discord_app/modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx
import native from "../../../../design/void/native.tsx";
import useConjureOtherActiveUsersDefault from "../useConjureOtherActiveUsers.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx");

export default function ConjureActiveUsersFacepile(guildId) {
  guildId = guildId.guildId;
  const arr = useConjureOtherActiveUsersDefault(guildId.projectId);
  if (0 === arr.length) {
    return null;
  } else {
    let substr = arr;
    if (arr.length > 3) {
      substr = arr.slice(0, 2);
    }
    const obj = {
      size: guildId(1189).AvatarSizes.XSMALL,
      names: arr.map((item) => guildId(dependencyMap[5]).getName(item)),
      totalCount: arr.length,
      children: substr.map((user) =>
        jsx(native.Avatar, { size: native.AvatarSizes.XSMALL, user, guildId, animate: false }, user.id),
      ),
    };
    return jsx(guildId(15997).AvatarPile, {
      size: guildId(1189).AvatarSizes.XSMALL,
      names: arr.map((item) => guildId(dependencyMap[5]).getName(item)),
      totalCount: arr.length,
      children: substr.map((user) =>
        jsx(native.Avatar, { size: native.AvatarSizes.XSMALL, user, guildId, animate: false }, user.id),
      ),
    });
  }
}
