// === Module 13472: CreateGuildIcons ===

// Module 13472 (CreateGuildIcons)
import _modDef13036 from "module_13036" /* 13036 */;
import _modDef13037 from "module_13037" /* 13037 */;
import _modDef13038 from "module_13038" /* 13038 */;
import _modDef13039 from "module_13039" /* 13039 */;
import _modDef13040 from "module_13040" /* 13040 */;
import _modDef13041 from "module_13041" /* 13041 */;
import _modDef13042 from "module_13042" /* 13042 */;
import PencilIllocon from "PencilIllocon" /* 13473 */;
import ControllerIllocon from "ControllerIllocon" /* 13476 */;
import HeartIllocon from "HeartIllocon" /* 13480 */;
import AppleIllocon from "AppleIllocon" /* 13484 */;
import BookIllocon from "BookIllocon" /* 13488 */;
import PaintIllocon from "PaintIllocon" /* 13492 */;
import LeafIllocon from "LeafIllocon" /* 13496 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13036, GAMING: _modDef13040, FRIENDS: _modDef13038, STUDY: _modDef13039, CLUBS: _modDef13041, CREATORS: _modDef13042, LOCAL_COMMUNITY: _modDef13037, SCHOOL_CLUB: _modDef13041 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };