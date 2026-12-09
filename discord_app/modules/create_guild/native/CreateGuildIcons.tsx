// === Module 13672: CreateGuildIcons ===

// Module 13672 (CreateGuildIcons)
import _modDef13234 from "module_13234" /* 13234 */;
import _modDef13235 from "module_13235" /* 13235 */;
import _modDef13236 from "module_13236" /* 13236 */;
import _modDef13237 from "module_13237" /* 13237 */;
import _modDef13238 from "module_13238" /* 13238 */;
import _modDef13239 from "module_13239" /* 13239 */;
import _modDef13240 from "module_13240" /* 13240 */;
import PencilIllocon from "PencilIllocon" /* 13673 */;
import ControllerIllocon from "ControllerIllocon" /* 13676 */;
import HeartIllocon from "HeartIllocon" /* 13680 */;
import AppleIllocon from "AppleIllocon" /* 13684 */;
import BookIllocon from "BookIllocon" /* 13688 */;
import PaintIllocon from "PaintIllocon" /* 13692 */;
import LeafIllocon from "LeafIllocon" /* 13696 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13234, GAMING: _modDef13238, FRIENDS: _modDef13236, STUDY: _modDef13237, CLUBS: _modDef13239, CREATORS: _modDef13240, LOCAL_COMMUNITY: _modDef13235, SCHOOL_CLUB: _modDef13239 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };