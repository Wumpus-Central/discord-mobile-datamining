// === Module 14154: CreateGuildIcons ===

// Module 14154 (CreateGuildIcons)
import _modDef13770 from "module_13770" /* 13770 */;
import _modDef13771 from "module_13771" /* 13771 */;
import _modDef13772 from "module_13772" /* 13772 */;
import _modDef13773 from "module_13773" /* 13773 */;
import _modDef13774 from "module_13774" /* 13774 */;
import _modDef13775 from "module_13775" /* 13775 */;
import _modDef13776 from "module_13776" /* 13776 */;
import PencilIllocon from "PencilIllocon" /* 14155 */;
import ControllerIllocon from "ControllerIllocon" /* 14158 */;
import HeartIllocon from "HeartIllocon" /* 14162 */;
import AppleIllocon from "AppleIllocon" /* 14166 */;
import BookIllocon from "BookIllocon" /* 14170 */;
import PaintIllocon from "PaintIllocon" /* 14174 */;
import LeafIllocon from "LeafIllocon" /* 14178 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13770, GAMING: _modDef13774, FRIENDS: _modDef13772, STUDY: _modDef13773, CLUBS: _modDef13775, CREATORS: _modDef13776, LOCAL_COMMUNITY: _modDef13771, SCHOOL_CLUB: _modDef13775 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };