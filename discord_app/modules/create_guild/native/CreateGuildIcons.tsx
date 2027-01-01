// === Module 14346: CreateGuildIcons ===

// Module 14346 (CreateGuildIcons)
import _modDef13966 from "module_13966" /* 13966 */;
import _modDef13967 from "module_13967" /* 13967 */;
import _modDef13968 from "module_13968" /* 13968 */;
import _modDef13969 from "module_13969" /* 13969 */;
import _modDef13970 from "module_13970" /* 13970 */;
import _modDef13971 from "module_13971" /* 13971 */;
import _modDef13972 from "module_13972" /* 13972 */;
import PencilIllocon from "PencilIllocon" /* 14347 */;
import ControllerIllocon from "ControllerIllocon" /* 14350 */;
import HeartIllocon from "HeartIllocon" /* 14354 */;
import AppleIllocon from "AppleIllocon" /* 14358 */;
import BookIllocon from "BookIllocon" /* 14362 */;
import PaintIllocon from "PaintIllocon" /* 14366 */;
import LeafIllocon from "LeafIllocon" /* 14370 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13966, GAMING: _modDef13970, FRIENDS: _modDef13968, STUDY: _modDef13969, CLUBS: _modDef13971, CREATORS: _modDef13972, LOCAL_COMMUNITY: _modDef13967, SCHOOL_CLUB: _modDef13971 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };