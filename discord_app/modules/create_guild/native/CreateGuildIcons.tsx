// === Module 14333: CreateGuildIcons ===

// Module 14333 (CreateGuildIcons)
import _modDef13955 from "module_13955" /* 13955 */;
import _modDef13956 from "module_13956" /* 13956 */;
import _modDef13957 from "module_13957" /* 13957 */;
import _modDef13958 from "module_13958" /* 13958 */;
import _modDef13959 from "module_13959" /* 13959 */;
import _modDef13960 from "module_13960" /* 13960 */;
import _modDef13961 from "module_13961" /* 13961 */;
import PencilIllocon from "PencilIllocon" /* 14334 */;
import ControllerIllocon from "ControllerIllocon" /* 14337 */;
import HeartIllocon from "HeartIllocon" /* 14341 */;
import AppleIllocon from "AppleIllocon" /* 14345 */;
import BookIllocon from "BookIllocon" /* 14349 */;
import PaintIllocon from "PaintIllocon" /* 14353 */;
import LeafIllocon from "LeafIllocon" /* 14357 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13955, GAMING: _modDef13959, FRIENDS: _modDef13957, STUDY: _modDef13958, CLUBS: _modDef13960, CREATORS: _modDef13961, LOCAL_COMMUNITY: _modDef13956, SCHOOL_CLUB: _modDef13960 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };