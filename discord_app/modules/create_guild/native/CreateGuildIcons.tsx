// === Module 14232: CreateGuildIcons ===

// Module 14232 (CreateGuildIcons)
import _modDef13848 from "module_13848" /* 13848 */;
import _modDef13849 from "module_13849" /* 13849 */;
import _modDef13850 from "module_13850" /* 13850 */;
import _modDef13851 from "module_13851" /* 13851 */;
import _modDef13852 from "module_13852" /* 13852 */;
import _modDef13853 from "module_13853" /* 13853 */;
import _modDef13854 from "module_13854" /* 13854 */;
import PencilIllocon from "PencilIllocon" /* 14233 */;
import ControllerIllocon from "ControllerIllocon" /* 14236 */;
import HeartIllocon from "HeartIllocon" /* 14240 */;
import AppleIllocon from "AppleIllocon" /* 14244 */;
import BookIllocon from "BookIllocon" /* 14248 */;
import PaintIllocon from "PaintIllocon" /* 14252 */;
import LeafIllocon from "LeafIllocon" /* 14256 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13848, GAMING: _modDef13852, FRIENDS: _modDef13850, STUDY: _modDef13851, CLUBS: _modDef13853, CREATORS: _modDef13854, LOCAL_COMMUNITY: _modDef13849, SCHOOL_CLUB: _modDef13853 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };