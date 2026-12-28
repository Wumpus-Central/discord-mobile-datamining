// === Module 14164: CreateGuildIcons ===

// Module 14164 (CreateGuildIcons)
import _modDef13780 from "module_13780" /* 13780 */;
import _modDef13781 from "module_13781" /* 13781 */;
import _modDef13782 from "module_13782" /* 13782 */;
import _modDef13783 from "module_13783" /* 13783 */;
import _modDef13784 from "module_13784" /* 13784 */;
import _modDef13785 from "module_13785" /* 13785 */;
import _modDef13786 from "module_13786" /* 13786 */;
import PencilIllocon from "PencilIllocon" /* 14165 */;
import ControllerIllocon from "ControllerIllocon" /* 14168 */;
import HeartIllocon from "HeartIllocon" /* 14172 */;
import AppleIllocon from "AppleIllocon" /* 14176 */;
import BookIllocon from "BookIllocon" /* 14180 */;
import PaintIllocon from "PaintIllocon" /* 14184 */;
import LeafIllocon from "LeafIllocon" /* 14188 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13780, GAMING: _modDef13784, FRIENDS: _modDef13782, STUDY: _modDef13783, CLUBS: _modDef13785, CREATORS: _modDef13786, LOCAL_COMMUNITY: _modDef13781, SCHOOL_CLUB: _modDef13785 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };