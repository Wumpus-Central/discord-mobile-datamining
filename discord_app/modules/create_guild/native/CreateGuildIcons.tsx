// === Module 13712: CreateGuildIcons ===

// Module 13712 (CreateGuildIcons)
import _modDef13277 from "module_13277" /* 13277 */;
import _modDef13278 from "module_13278" /* 13278 */;
import _modDef13279 from "module_13279" /* 13279 */;
import _modDef13280 from "module_13280" /* 13280 */;
import _modDef13281 from "module_13281" /* 13281 */;
import _modDef13282 from "module_13282" /* 13282 */;
import _modDef13283 from "module_13283" /* 13283 */;
import PencilIllocon from "PencilIllocon" /* 13713 */;
import ControllerIllocon from "ControllerIllocon" /* 13716 */;
import HeartIllocon from "HeartIllocon" /* 13720 */;
import AppleIllocon from "AppleIllocon" /* 13724 */;
import BookIllocon from "BookIllocon" /* 13728 */;
import PaintIllocon from "PaintIllocon" /* 13732 */;
import LeafIllocon from "LeafIllocon" /* 13736 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13277, GAMING: _modDef13281, FRIENDS: _modDef13279, STUDY: _modDef13280, CLUBS: _modDef13282, CREATORS: _modDef13283, LOCAL_COMMUNITY: _modDef13278, SCHOOL_CLUB: _modDef13282 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };