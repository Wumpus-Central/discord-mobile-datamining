// === Module 14152: CreateGuildIcons ===

// Module 14152 (CreateGuildIcons)
import _modDef13768 from "module_13768" /* 13768 */;
import _modDef13769 from "module_13769" /* 13769 */;
import _modDef13770 from "module_13770" /* 13770 */;
import _modDef13771 from "module_13771" /* 13771 */;
import _modDef13772 from "module_13772" /* 13772 */;
import _modDef13773 from "module_13773" /* 13773 */;
import _modDef13774 from "module_13774" /* 13774 */;
import PencilIllocon from "PencilIllocon" /* 14153 */;
import ControllerIllocon from "ControllerIllocon" /* 14156 */;
import HeartIllocon from "HeartIllocon" /* 14160 */;
import AppleIllocon from "AppleIllocon" /* 14164 */;
import BookIllocon from "BookIllocon" /* 14168 */;
import PaintIllocon from "PaintIllocon" /* 14172 */;
import LeafIllocon from "LeafIllocon" /* 14176 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13768, GAMING: _modDef13772, FRIENDS: _modDef13770, STUDY: _modDef13771, CLUBS: _modDef13773, CREATORS: _modDef13774, LOCAL_COMMUNITY: _modDef13769, SCHOOL_CLUB: _modDef13773 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };