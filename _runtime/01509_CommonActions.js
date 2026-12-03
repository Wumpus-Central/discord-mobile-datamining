// _runtime/01509_CommonActions.js
import goBackAll from "01511_goBack.js";
import BaseRouter from "01512_BaseRouter.js";
import openDrawer from "01514_openDrawer.js";
import TabActions from "01515_TabActions.js";
import StackActions from "01518_StackActions.js";

const require = globalThis.__r;

for (const key10013 in require("metro/01510__.js")) {
  arg5[key10013] = require("metro/01510__.js")[key10013];
  continue;
}

export const CommonActions = goBackAll;
export const BaseRouter = BaseRouter.BaseRouter;
export const DrawerActions = openDrawer.DrawerActions;
export const DrawerRouter = openDrawer.DrawerRouter;
export const StackActions = StackActions.StackActions;
export const StackRouter = StackActions.StackRouter;
export const TabActions = TabActions.TabActions;
export const TabRouter = TabActions.TabRouter;
