// === Module 13729: CreateGuildIcons ===

// Module 13729 (CreateGuildIcons)
import _modDef13294 from "module_13294" /* 13294 */;
import _modDef13295 from "module_13295" /* 13295 */;
import _modDef13296 from "module_13296" /* 13296 */;
import _modDef13297 from "module_13297" /* 13297 */;
import _modDef13298 from "module_13298" /* 13298 */;
import _modDef13299 from "module_13299" /* 13299 */;
import _modDef13300 from "module_13300" /* 13300 */;
import PencilIllocon from "PencilIllocon" /* 13730 */;
import ControllerIllocon from "ControllerIllocon" /* 13733 */;
import HeartIllocon from "HeartIllocon" /* 13737 */;
import AppleIllocon from "AppleIllocon" /* 13741 */;
import BookIllocon from "BookIllocon" /* 13745 */;
import PaintIllocon from "PaintIllocon" /* 13749 */;
import LeafIllocon from "LeafIllocon" /* 13753 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13294, GAMING: _modDef13298, FRIENDS: _modDef13296, STUDY: _modDef13297, CLUBS: _modDef13299, CREATORS: _modDef13300, LOCAL_COMMUNITY: _modDef13295, SCHOOL_CLUB: _modDef13299 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };