// === Module 13745: CreateGuildIcons ===

// Module 13745 (CreateGuildIcons)
import _modDef13309 from "module_13309" /* 13309 */;
import _modDef13310 from "module_13310" /* 13310 */;
import _modDef13311 from "module_13311" /* 13311 */;
import _modDef13312 from "module_13312" /* 13312 */;
import _modDef13313 from "module_13313" /* 13313 */;
import _modDef13314 from "module_13314" /* 13314 */;
import _modDef13315 from "module_13315" /* 13315 */;
import PencilIllocon from "PencilIllocon" /* 13746 */;
import ControllerIllocon from "ControllerIllocon" /* 13749 */;
import HeartIllocon from "HeartIllocon" /* 13753 */;
import AppleIllocon from "AppleIllocon" /* 13757 */;
import BookIllocon from "BookIllocon" /* 13761 */;
import PaintIllocon from "PaintIllocon" /* 13765 */;
import LeafIllocon from "LeafIllocon" /* 13769 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13309, GAMING: _modDef13313, FRIENDS: _modDef13311, STUDY: _modDef13312, CLUBS: _modDef13314, CREATORS: _modDef13315, LOCAL_COMMUNITY: _modDef13310, SCHOOL_CLUB: _modDef13314 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };