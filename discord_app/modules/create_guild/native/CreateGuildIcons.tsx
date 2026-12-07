// === Module 13638: CreateGuildIcons ===

// Module 13638 (CreateGuildIcons)
import _modDef13199 from "module_13199" /* 13199 */;
import _modDef13200 from "module_13200" /* 13200 */;
import _modDef13201 from "module_13201" /* 13201 */;
import _modDef13202 from "module_13202" /* 13202 */;
import _modDef13203 from "module_13203" /* 13203 */;
import _modDef13204 from "module_13204" /* 13204 */;
import _modDef13205 from "module_13205" /* 13205 */;
import PencilIllocon from "PencilIllocon" /* 13639 */;
import ControllerIllocon from "ControllerIllocon" /* 13642 */;
import HeartIllocon from "HeartIllocon" /* 13646 */;
import AppleIllocon from "AppleIllocon" /* 13650 */;
import BookIllocon from "BookIllocon" /* 13654 */;
import PaintIllocon from "PaintIllocon" /* 13658 */;
import LeafIllocon from "LeafIllocon" /* 13662 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13199, GAMING: _modDef13203, FRIENDS: _modDef13201, STUDY: _modDef13202, CLUBS: _modDef13204, CREATORS: _modDef13205, LOCAL_COMMUNITY: _modDef13200, SCHOOL_CLUB: _modDef13204 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };