// discord_app/modules/people/getSteamFriendRequestNote.tsx
import util from "../../intl/index.native.tsx";
import _modDef5046 from "SteamFriendRequestNote.messages.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";

require = fn;
const Constants = fn(1071);
({ PlatformTypes: closure_4, RelationshipTypes: hasOwnProperty } = Constants);
const MAX_NOTE_LENGTH = fn(8095).MAX_NOTE_LENGTH;
const size = fn(2);
const result = size.fileFinishedImporting("modules/people/getSteamFriendRequestNote.tsx");

export default function getSteamFriendRequestNote(arg0) {
  ({ location: _location, steamAccountId, relationshipType, type, accounts } = arg0);
  if (null != steamAccountId) {
    if ("add_friend_steam_modal" === _location) {
      if (null == type) {
        if (relationshipType === constants.NONE) {
          const found = accounts.filter((type) => type.type === constants.STEAM && !type.revoked);
          if (1 === found.length) {
            const first = _slicedToArray(found, 1)[0];
            if (first.id === steamAccountId) {
              if (typeof first.name === "string") {
                if (0 !== str3.trim().length) {
                  const trimmed = first.name.replace(/\s+/g, " ").trim();
                  const intl = util.intl;
                  const obj = { name: trimmed };
                  const formatToPlainStringResult = intl.formatToPlainString(_modDef5046.WP1h68, obj);
                  let tmp3;
                  if (formatToPlainStringResult.length <= MAX_NOTE_LENGTH) {
                    tmp3 = formatToPlainStringResult;
                  }
                  return tmp3;
                }
                str3 = first.name;
              }
            }
          }
        }
      }
    }
  }
}
