// === Module 13832: CreateGuildIcons ===

// Module 13832 (CreateGuildIcons)
import _modDef13445 from "module_13445" /* 13445 */;
import _modDef13446 from "module_13446" /* 13446 */;
import _modDef13447 from "module_13447" /* 13447 */;
import _modDef13448 from "module_13448" /* 13448 */;
import _modDef13449 from "module_13449" /* 13449 */;
import _modDef13450 from "module_13450" /* 13450 */;
import _modDef13451 from "module_13451" /* 13451 */;
import PencilIllocon from "PencilIllocon" /* 13833 */;
import ControllerIllocon from "ControllerIllocon" /* 13836 */;
import HeartIllocon from "HeartIllocon" /* 13840 */;
import AppleIllocon from "AppleIllocon" /* 13844 */;
import BookIllocon from "BookIllocon" /* 13848 */;
import PaintIllocon from "PaintIllocon" /* 13852 */;
import LeafIllocon from "LeafIllocon" /* 13856 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13445, GAMING: _modDef13449, FRIENDS: _modDef13447, STUDY: _modDef13448, CLUBS: _modDef13450, CREATORS: _modDef13451, LOCAL_COMMUNITY: _modDef13446, SCHOOL_CLUB: _modDef13450 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };