// === Module 14162: CreateGuildIcons ===

// Module 14162 (CreateGuildIcons)
import _modDef13778 from "module_13778" /* 13778 */;
import _modDef13779 from "module_13779" /* 13779 */;
import _modDef13780 from "module_13780" /* 13780 */;
import _modDef13781 from "module_13781" /* 13781 */;
import _modDef13782 from "module_13782" /* 13782 */;
import _modDef13783 from "module_13783" /* 13783 */;
import _modDef13784 from "module_13784" /* 13784 */;
import PencilIllocon from "PencilIllocon" /* 14163 */;
import ControllerIllocon from "ControllerIllocon" /* 14166 */;
import HeartIllocon from "HeartIllocon" /* 14170 */;
import AppleIllocon from "AppleIllocon" /* 14174 */;
import BookIllocon from "BookIllocon" /* 14178 */;
import PaintIllocon from "PaintIllocon" /* 14182 */;
import LeafIllocon from "LeafIllocon" /* 14186 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13778, GAMING: _modDef13782, FRIENDS: _modDef13780, STUDY: _modDef13781, CLUBS: _modDef13783, CREATORS: _modDef13784, LOCAL_COMMUNITY: _modDef13779, SCHOOL_CLUB: _modDef13783 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };