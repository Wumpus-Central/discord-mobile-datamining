// === Module 13751: CreateGuildIcons ===

// Module 13751 (CreateGuildIcons)
import _modDef13315 from "module_13315" /* 13315 */;
import _modDef13316 from "module_13316" /* 13316 */;
import _modDef13317 from "module_13317" /* 13317 */;
import _modDef13318 from "module_13318" /* 13318 */;
import _modDef13319 from "module_13319" /* 13319 */;
import _modDef13320 from "module_13320" /* 13320 */;
import _modDef13321 from "module_13321" /* 13321 */;
import PencilIllocon from "PencilIllocon" /* 13752 */;
import ControllerIllocon from "ControllerIllocon" /* 13755 */;
import HeartIllocon from "HeartIllocon" /* 13759 */;
import AppleIllocon from "AppleIllocon" /* 13763 */;
import BookIllocon from "BookIllocon" /* 13767 */;
import PaintIllocon from "PaintIllocon" /* 13771 */;
import LeafIllocon from "LeafIllocon" /* 13775 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13315, GAMING: _modDef13319, FRIENDS: _modDef13317, STUDY: _modDef13318, CLUBS: _modDef13320, CREATORS: _modDef13321, LOCAL_COMMUNITY: _modDef13316, SCHOOL_CLUB: _modDef13320 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };