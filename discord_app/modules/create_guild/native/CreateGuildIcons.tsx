// === Module 13714: CreateGuildIcons ===

// Module 13714 (CreateGuildIcons)
import _modDef13282 from "module_13282" /* 13282 */;
import _modDef13283 from "module_13283" /* 13283 */;
import _modDef13284 from "module_13284" /* 13284 */;
import _modDef13285 from "module_13285" /* 13285 */;
import _modDef13286 from "module_13286" /* 13286 */;
import _modDef13287 from "module_13287" /* 13287 */;
import _modDef13288 from "module_13288" /* 13288 */;
import PencilIllocon from "PencilIllocon" /* 13715 */;
import ControllerIllocon from "ControllerIllocon" /* 13718 */;
import HeartIllocon from "HeartIllocon" /* 13722 */;
import AppleIllocon from "AppleIllocon" /* 13726 */;
import BookIllocon from "BookIllocon" /* 13730 */;
import PaintIllocon from "PaintIllocon" /* 13734 */;
import LeafIllocon from "LeafIllocon" /* 13738 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13282, GAMING: _modDef13286, FRIENDS: _modDef13284, STUDY: _modDef13285, CLUBS: _modDef13287, CREATORS: _modDef13288, LOCAL_COMMUNITY: _modDef13283, SCHOOL_CLUB: _modDef13287 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };