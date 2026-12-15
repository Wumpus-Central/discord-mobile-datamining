// === Module 13823: CreateGuildIcons ===

// Module 13823 (CreateGuildIcons)
import _modDef13387 from "module_13387" /* 13387 */;
import _modDef13388 from "module_13388" /* 13388 */;
import _modDef13389 from "module_13389" /* 13389 */;
import _modDef13390 from "module_13390" /* 13390 */;
import _modDef13391 from "module_13391" /* 13391 */;
import _modDef13392 from "module_13392" /* 13392 */;
import _modDef13393 from "module_13393" /* 13393 */;
import PencilIllocon from "PencilIllocon" /* 13824 */;
import ControllerIllocon from "ControllerIllocon" /* 13827 */;
import HeartIllocon from "HeartIllocon" /* 13831 */;
import AppleIllocon from "AppleIllocon" /* 13835 */;
import BookIllocon from "BookIllocon" /* 13839 */;
import PaintIllocon from "PaintIllocon" /* 13843 */;
import LeafIllocon from "LeafIllocon" /* 13847 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13387, GAMING: _modDef13391, FRIENDS: _modDef13389, STUDY: _modDef13390, CLUBS: _modDef13392, CREATORS: _modDef13393, LOCAL_COMMUNITY: _modDef13388, SCHOOL_CLUB: _modDef13392 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };