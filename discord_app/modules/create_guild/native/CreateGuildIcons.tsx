// === Module 13535: CreateGuildIcons ===

// Module 13535 (CreateGuildIcons)
import _modDef13097 from "module_13097" /* 13097 */;
import _modDef13098 from "module_13098" /* 13098 */;
import _modDef13099 from "module_13099" /* 13099 */;
import _modDef13100 from "module_13100" /* 13100 */;
import _modDef13101 from "module_13101" /* 13101 */;
import _modDef13102 from "module_13102" /* 13102 */;
import _modDef13103 from "module_13103" /* 13103 */;
import PencilIllocon from "PencilIllocon" /* 13536 */;
import ControllerIllocon from "ControllerIllocon" /* 13539 */;
import HeartIllocon from "HeartIllocon" /* 13543 */;
import AppleIllocon from "AppleIllocon" /* 13547 */;
import BookIllocon from "BookIllocon" /* 13551 */;
import PaintIllocon from "PaintIllocon" /* 13555 */;
import LeafIllocon from "LeafIllocon" /* 13559 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13097, GAMING: _modDef13101, FRIENDS: _modDef13099, STUDY: _modDef13100, CLUBS: _modDef13102, CREATORS: _modDef13103, LOCAL_COMMUNITY: _modDef13098, SCHOOL_CLUB: _modDef13102 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };