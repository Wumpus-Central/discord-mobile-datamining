// === Module 13468: CreateGuildIcons ===

// Module 13468 (CreateGuildIcons)
import _modDef13029 from "module_13029" /* 13029 */;
import _modDef13030 from "module_13030" /* 13030 */;
import _modDef13031 from "module_13031" /* 13031 */;
import _modDef13032 from "module_13032" /* 13032 */;
import _modDef13033 from "module_13033" /* 13033 */;
import _modDef13034 from "module_13034" /* 13034 */;
import _modDef13035 from "module_13035" /* 13035 */;
import PencilIllocon from "PencilIllocon" /* 13469 */;
import ControllerIllocon from "ControllerIllocon" /* 13472 */;
import HeartIllocon from "HeartIllocon" /* 13476 */;
import AppleIllocon from "AppleIllocon" /* 13480 */;
import BookIllocon from "BookIllocon" /* 13484 */;
import PaintIllocon from "PaintIllocon" /* 13488 */;
import LeafIllocon from "LeafIllocon" /* 13492 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13029, GAMING: _modDef13033, FRIENDS: _modDef13031, STUDY: _modDef13032, CLUBS: _modDef13034, CREATORS: _modDef13035, LOCAL_COMMUNITY: _modDef13030, SCHOOL_CLUB: _modDef13034 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };