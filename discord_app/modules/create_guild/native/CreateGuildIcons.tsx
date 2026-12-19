// === Module 13989: CreateGuildIcons ===

// Module 13989 (CreateGuildIcons)
import _modDef13605 from "module_13605" /* 13605 */;
import _modDef13606 from "module_13606" /* 13606 */;
import _modDef13607 from "module_13607" /* 13607 */;
import _modDef13608 from "module_13608" /* 13608 */;
import _modDef13609 from "module_13609" /* 13609 */;
import _modDef13610 from "module_13610" /* 13610 */;
import _modDef13611 from "module_13611" /* 13611 */;
import PencilIllocon from "PencilIllocon" /* 13990 */;
import ControllerIllocon from "ControllerIllocon" /* 13993 */;
import HeartIllocon from "HeartIllocon" /* 13997 */;
import AppleIllocon from "AppleIllocon" /* 14001 */;
import BookIllocon from "BookIllocon" /* 14005 */;
import PaintIllocon from "PaintIllocon" /* 14009 */;
import LeafIllocon from "LeafIllocon" /* 14013 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13605, GAMING: _modDef13609, FRIENDS: _modDef13607, STUDY: _modDef13608, CLUBS: _modDef13610, CREATORS: _modDef13611, LOCAL_COMMUNITY: _modDef13606, SCHOOL_CLUB: _modDef13610 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };