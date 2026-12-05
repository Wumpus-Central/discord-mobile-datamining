// === Module 13594: CreateGuildIcons ===

// Module 13594 (CreateGuildIcons)
import _modDef13156 from "module_13156" /* 13156 */;
import _modDef13157 from "module_13157" /* 13157 */;
import _modDef13158 from "module_13158" /* 13158 */;
import _modDef13159 from "module_13159" /* 13159 */;
import _modDef13160 from "module_13160" /* 13160 */;
import _modDef13161 from "module_13161" /* 13161 */;
import _modDef13162 from "module_13162" /* 13162 */;
import PencilIllocon from "PencilIllocon" /* 13595 */;
import ControllerIllocon from "ControllerIllocon" /* 13598 */;
import HeartIllocon from "HeartIllocon" /* 13602 */;
import AppleIllocon from "AppleIllocon" /* 13606 */;
import BookIllocon from "BookIllocon" /* 13610 */;
import PaintIllocon from "PaintIllocon" /* 13614 */;
import LeafIllocon from "LeafIllocon" /* 13618 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13156, GAMING: _modDef13160, FRIENDS: _modDef13158, STUDY: _modDef13159, CLUBS: _modDef13161, CREATORS: _modDef13162, LOCAL_COMMUNITY: _modDef13157, SCHOOL_CLUB: _modDef13161 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };