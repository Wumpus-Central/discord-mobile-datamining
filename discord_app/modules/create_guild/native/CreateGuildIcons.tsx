// === Module 14350: CreateGuildIcons ===

// Module 14350 (CreateGuildIcons)
import _modDef13973 from "module_13973" /* 13973 */;
import _modDef13974 from "module_13974" /* 13974 */;
import _modDef13975 from "module_13975" /* 13975 */;
import _modDef13976 from "module_13976" /* 13976 */;
import _modDef13977 from "module_13977" /* 13977 */;
import _modDef13978 from "module_13978" /* 13978 */;
import _modDef13979 from "module_13979" /* 13979 */;
import PencilIllocon from "PencilIllocon" /* 14351 */;
import ControllerIllocon from "ControllerIllocon" /* 14354 */;
import HeartIllocon from "HeartIllocon" /* 14358 */;
import AppleIllocon from "AppleIllocon" /* 14362 */;
import BookIllocon from "BookIllocon" /* 14366 */;
import PaintIllocon from "PaintIllocon" /* 14370 */;
import LeafIllocon from "LeafIllocon" /* 14374 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13973, GAMING: _modDef13977, FRIENDS: _modDef13975, STUDY: _modDef13976, CLUBS: _modDef13978, CREATORS: _modDef13979, LOCAL_COMMUNITY: _modDef13974, SCHOOL_CLUB: _modDef13978 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };