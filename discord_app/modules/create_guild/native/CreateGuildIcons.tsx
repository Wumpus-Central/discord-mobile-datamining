// === Module 13990: CreateGuildIcons ===

// Module 13990 (CreateGuildIcons)
import _modDef13606 from "module_13606" /* 13606 */;
import _modDef13607 from "module_13607" /* 13607 */;
import _modDef13608 from "module_13608" /* 13608 */;
import _modDef13609 from "module_13609" /* 13609 */;
import _modDef13610 from "module_13610" /* 13610 */;
import _modDef13611 from "module_13611" /* 13611 */;
import _modDef13612 from "module_13612" /* 13612 */;
import PencilIllocon from "PencilIllocon" /* 13991 */;
import ControllerIllocon from "ControllerIllocon" /* 13994 */;
import HeartIllocon from "HeartIllocon" /* 13998 */;
import AppleIllocon from "AppleIllocon" /* 14002 */;
import BookIllocon from "BookIllocon" /* 14006 */;
import PaintIllocon from "PaintIllocon" /* 14010 */;
import LeafIllocon from "LeafIllocon" /* 14014 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13606, GAMING: _modDef13610, FRIENDS: _modDef13608, STUDY: _modDef13609, CLUBS: _modDef13611, CREATORS: _modDef13612, LOCAL_COMMUNITY: _modDef13607, SCHOOL_CLUB: _modDef13611 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };