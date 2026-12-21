// === Module 14035: CreateGuildIcons ===

// Module 14035 (CreateGuildIcons)
import _modDef13651 from "module_13651" /* 13651 */;
import _modDef13652 from "module_13652" /* 13652 */;
import _modDef13653 from "module_13653" /* 13653 */;
import _modDef13654 from "module_13654" /* 13654 */;
import _modDef13655 from "module_13655" /* 13655 */;
import _modDef13656 from "module_13656" /* 13656 */;
import _modDef13657 from "module_13657" /* 13657 */;
import PencilIllocon from "PencilIllocon" /* 14036 */;
import ControllerIllocon from "ControllerIllocon" /* 14039 */;
import HeartIllocon from "HeartIllocon" /* 14043 */;
import AppleIllocon from "AppleIllocon" /* 14047 */;
import BookIllocon from "BookIllocon" /* 14051 */;
import PaintIllocon from "PaintIllocon" /* 14055 */;
import LeafIllocon from "LeafIllocon" /* 14059 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13651, GAMING: _modDef13655, FRIENDS: _modDef13653, STUDY: _modDef13654, CLUBS: _modDef13656, CREATORS: _modDef13657, LOCAL_COMMUNITY: _modDef13652, SCHOOL_CLUB: _modDef13656 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };