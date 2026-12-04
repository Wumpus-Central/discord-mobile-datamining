// === Module 13534: CreateGuildIcons ===

// Module 13534 (CreateGuildIcons)
import _modDef13096 from "module_13096" /* 13096 */;
import _modDef13097 from "module_13097" /* 13097 */;
import _modDef13098 from "module_13098" /* 13098 */;
import _modDef13099 from "module_13099" /* 13099 */;
import _modDef13100 from "module_13100" /* 13100 */;
import _modDef13101 from "module_13101" /* 13101 */;
import _modDef13102 from "module_13102" /* 13102 */;
import PencilIllocon from "PencilIllocon" /* 13535 */;
import ControllerIllocon from "ControllerIllocon" /* 13538 */;
import HeartIllocon from "HeartIllocon" /* 13542 */;
import AppleIllocon from "AppleIllocon" /* 13546 */;
import BookIllocon from "BookIllocon" /* 13550 */;
import PaintIllocon from "PaintIllocon" /* 13554 */;
import LeafIllocon from "LeafIllocon" /* 13558 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13096, GAMING: _modDef13100, FRIENDS: _modDef13098, STUDY: _modDef13099, CLUBS: _modDef13101, CREATORS: _modDef13102, LOCAL_COMMUNITY: _modDef13097, SCHOOL_CLUB: _modDef13101 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };