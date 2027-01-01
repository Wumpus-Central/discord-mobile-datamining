// discord_app/modules/conjure/contextual_composer/native/ConjureContextualComposerShowcase.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AvatarUtils from "../../../../utils/AvatarUtils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import CheckmarkSmallIcon from "../../../../design/components/Icon/native/redesign/generated/CheckmarkSmallIcon.tsx";
import ConjurePlanBotPreviewDefault from "../../plan/native/ConjurePlanBotPreview.tsx";
import ConjurePlanAutomodExamplesDefault from "../../plan/native/ConjurePlanAutomodExamples.tsx";
import _modDef11391 from "../../../../../_runtime/metro/11391__.js";
import _modDef11392 from "../../../../../_runtime/metro/11392__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function BotPreviewMockup() {
  let obj = {
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    pointerEvents: "none",
    children: null,
  };
  const memo = noop.useMemo(() => {
    const obj = { kind: "command", user: null, bot: null };
    const intl = require("util").intl;
    obj.user = intl.string(_modDef4499.OLzv4R);
    const intl2 = require("util").intl;
    obj.bot = intl2.string(_modDef4499.W7Fy0K);
    items = [obj];
    const obj2 = { kind: "event", user: "", bot: null };
    const intl3 = require("util").intl;
    obj2.bot = intl3.string(_modDef4499["4tifyk"]);
    items[1] = obj2;
    return items;
  }, []);
  obj.children = timestampProducer(ConjurePlanBotPreviewDefault, { projectId: "", exchanges: memo });
  return timestampProducer(View, obj);
}
function AutoModPreviewMockup() {
  let obj = {
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    pointerEvents: "none",
    children: null,
  };
  const memo = noop.useMemo(() => {
    const obj = { rule_name: null, examples: null };
    const intl = require("util").intl;
    obj.rule_name = intl.string(_modDef4499.xFLhLc);
    const obj2 = { outcome: "block", content: null, reason: null };
    const intl2 = require("util").intl;
    obj2.content = intl2.string(_modDef4499.rs67Cj);
    const intl3 = require("util").intl;
    obj2.reason = intl3.string(_modDef4499.A6lnlJ);
    items = [obj2];
    const obj3 = { outcome: "allow", content: null, reason: null };
    const intl4 = require("util").intl;
    obj3.content = intl4.string(_modDef4499["9qbVLT"]);
    const intl5 = require("util").intl;
    obj3.reason = intl5.string(_modDef4499.ljS39A);
    items[1] = obj3;
    obj.examples = items;
    return obj;
  }, []);
  obj.children = timestampProducer(ConjurePlanAutomodExamplesDefault, { automod: memo });
  return timestampProducer(View, obj);
}
function SurfaceMockup(surface) {
  surface = surface.surface;
  const tmp = closure_11();
  _require = tmp;
  if ("profile_widget" === surface) {
    let obj2 = {
      style: tmp.profileWidget,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    let obj3 = { style: tmp.spreadRow, children: null };
    let obj4 = { style: tmp.inlineRow, children: null };
    const obj5 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE, accessible: false };
    items = [closure_6(require("GameControllerIcon").GameControllerIcon, obj5)];
    const obj6 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, children: null };
    const intl20 = require("util").intl;
    obj6.children = intl20.string(_modDef4499["9OqYbA"]);
    items[1] = closure_6(require("Text/Text").Text, obj6);
    obj4.children = items;
    items1 = [closure_7(View, obj4)];
    const obj7 = { style: tmp.pill, children: null };
    const obj8 = { style: tmp.liveDot };
    items2 = [closure_6(View, obj8)];
    const obj9 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: null };
    const intl21 = require("util").intl;
    obj9.children = intl21.string(_modDef4499["6FA0Ci"]);
    items2[1] = closure_6(require("Text/Text").Text, obj9);
    obj7.children = items2;
    items1[1] = closure_7(View, obj7);
    obj3.children = items1;
    const items3 = [closure_7(View, obj3), , , ,];
    const obj10 = { style: tmp.profileHero, children: null };
    const obj11 = { style: tmp.profileHeroCopy, children: null };
    const obj12 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: null };
    const intl22 = require("util").intl;
    obj12.children = intl22.string(_modDef4499["3XX5Im"]);
    const items4 = [closure_6(require("Text/Text").Text, obj12)];
    const obj13 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: null };
    const intl23 = require("util").intl;
    obj13.children = intl23.string(_modDef4499["nXM+iR"]);
    items4[1] = closure_6(require("Text/Text").Text, obj13);
    obj11.children = items4;
    const items5 = [closure_7(View, obj11)];
    const obj14 = { style: tmp.profileCover, children: null };
    const obj15 = { size: "md", color: nativeDefault.colors.ICON_FEEDBACK_WARNING, accessible: false };
    obj14.children = closure_6(require("CrownIcon").CrownIcon, obj15);
    items5[1] = closure_6(View, obj14);
    obj10.children = items5;
    items3[1] = closure_7(View, obj10);
    const obj16 = { style: tmp.divider };
    items3[2] = closure_6(View, obj16);
    const obj17 = { style: tmp.profileRow, children: null };
    const obj18 = { style: tmp.gameItem, children: null };
    const obj19 = { style: null, children: null };
    const items6 = [,];
    ({ gameThumb: arr33[0], gameThumbCritical: arr33[1] } = tmp);
    obj19.style = items6;
    const obj20 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL, accessible: false };
    obj19.children = closure_6(require("TrophyIcon").TrophyIcon, obj20);
    const items7 = [closure_6(View, obj19)];
    const obj21 = { style: tmp.flexText, children: null };
    const obj22 = { variant: "body-xs/medium", color: "text-strong", lineClamp: 1, children: null };
    const intl24 = require("util").intl;
    obj22.children = intl24.string(_modDef4499.M3UVwN);
    const items8 = [closure_6(require("Text/Text").Text, obj22)];
    const obj23 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, children: null };
    const intl25 = require("util").intl;
    obj23.children = intl25.string(_modDef4499.T9K5VP);
    items8[1] = closure_6(require("Text/Text").Text, obj23);
    obj21.children = items8;
    items7[1] = closure_7(View, obj21);
    obj18.children = items7;
    const items9 = [closure_7(View, obj18)];
    const obj24 = { style: tmp.gameItem, children: null };
    const obj25 = { style: null, children: null };
    const items10 = [,];
    ({ gameThumb: arr37[0], gameThumbWarning: arr37[1] } = tmp);
    obj25.style = items10;
    const obj26 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_WARNING, accessible: false };
    obj25.children = closure_6(require("ShieldIcon").ShieldIcon, obj26);
    const items11 = [closure_6(View, obj25)];
    const obj27 = { style: tmp.flexText, children: null };
    const obj28 = { variant: "body-xs/medium", color: "text-strong", lineClamp: 1, children: null };
    const intl26 = require("util").intl;
    obj28.children = intl26.string(_modDef4499["mI9/U2"]);
    const items12 = [closure_6(require("Text/Text").Text, obj28)];
    const obj29 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, children: null };
    const intl27 = require("util").intl;
    obj29.children = intl27.string(_modDef4499.gCIfeC);
    items12[1] = closure_6(require("Text/Text").Text, obj29);
    obj27.children = items12;
    items11[1] = closure_7(View, obj27);
    obj24.children = items11;
    items9[1] = closure_7(View, obj24);
    obj17.children = items9;
    items3[3] = closure_7(View, obj17);
    const obj30 = { style: tmp.profileRow, children: null };
    const obj31 = { style: tmp.gameItem, children: null };
    const obj32 = { style: null, children: null };
    const items13 = [,];
    ({ gameThumb: arr40[0], gameThumbInfo: arr40[1] } = tmp);
    obj32.style = items13;
    const obj33 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_INFO, accessible: false };
    obj32.children = closure_6(require("CompassIcon").CompassIcon, obj33);
    const items14 = [closure_6(View, obj32)];
    const obj34 = { style: tmp.flexText, children: null };
    const obj35 = { variant: "body-xs/medium", color: "text-strong", lineClamp: 1, children: null };
    const intl28 = require("util").intl;
    obj35.children = intl28.string(_modDef4499.O5Z3og);
    const items15 = [closure_6(require("Text/Text").Text, obj35)];
    const obj36 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, children: null };
    const intl29 = require("util").intl;
    obj36.children = intl29.string(_modDef4499.kdgxwM);
    items15[1] = closure_6(require("Text/Text").Text, obj36);
    obj34.children = items15;
    items14[1] = closure_7(View, obj34);
    obj31.children = items14;
    const items16 = [closure_7(View, obj31)];
    const obj37 = { style: tmp.gameItem, children: null };
    const obj38 = { style: null, children: null };
    const items17 = [,];
    ({ gameThumb: arr44[0], gameThumbPositive: arr44[1] } = tmp);
    obj38.style = items17;
    const obj39 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE, accessible: false };
    obj38.children = closure_6(require("HeartIcon").HeartIcon, obj39);
    const items18 = [closure_6(View, obj38)];
    const obj40 = { style: tmp.flexText, children: null };
    const obj41 = { variant: "body-xs/medium", color: "text-strong", lineClamp: 1, children: null };
    const intl30 = require("util").intl;
    obj41.children = intl30.string(_modDef4499.WdRpzS);
    const items19 = [closure_6(require("Text/Text").Text, obj41)];
    const obj42 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, children: null };
    const intl31 = require("util").intl;
    obj42.children = intl31.string(_modDef4499["1Sfx+V"]);
    items19[1] = closure_6(require("Text/Text").Text, obj42);
    obj40.children = items19;
    items18[1] = closure_7(View, obj40);
    obj37.children = items18;
    items16[1] = closure_7(View, obj37);
    obj30.children = items16;
    items3[4] = closure_7(View, obj30);
    obj2.children = items3;
    return closure_7(View, obj2);
  } else {
    if ("app" !== surface) {
      if ("server" !== surface) {
        if ("bot" === surface) {
          return closure_6(BotPreviewMockup, {});
        } else if ("voice_channel" === surface) {
          const obj43 = {
            style: tmp.voiceScene,
            accessible: false,
            accessibilityElementsHidden: true,
            importantForAccessibility: "no-hide-descendants",
            children: null,
          };
          const obj44 = { source: _modDef11391, style: StyleSheet.absoluteFill, resizeMode: "cover" };
          const items20 = [closure_6(FastImageDefault, obj44), ,];
          const obj45 = { style: tmp.voiceRoomHud, children: null };
          const obj46 = { style: tmp.voiceHudPill, children: null };
          const obj47 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE, accessible: false };
          const items21 = [closure_6(require("VoiceNormalIcon").VoiceNormalIcon, obj47)];
          const obj48 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: null };
          const intl11 = require("util").intl;
          obj48.children = intl11.string(_modDef4499.rwJmw7);
          items21[1] = closure_6(require("Text/Text").Text, obj48);
          obj46.children = items21;
          obj45.children = closure_7(View, obj46);
          items20[1] = closure_6(View, obj45);
          items20[2] = items1.map((speaking) => {
            const obj = { style: null, children: null };
            items = [closure_0.voiceSeat, closure_0[speaking.seatStyle]];
            obj.style = items;
            items1 = [closure_0.voiceAvatar];
            const obj2 = { style: items1, children: null };
            items1[1] = speaking.speaking && closure_0.voiceAvatarSpeaking;
            const obj3 = { source: null, style: null };
            const tmp4 = speaking.speaking && closure_0.voiceAvatarSpeaking;
            const tmp5 = FastImageDefault;
            const obj4 = AvatarUtils;
            obj3.source = obj4.makeSource(AvatarUtils.getDefaultAvatarURL(undefined, String(speaking.avatarIdx)));
            obj3.style = closure_0.avatarVoice;
            obj2.children = timestampProducer(tmp5, obj3);
            obj.children = timestampProducer(View, obj2);
            return timestampProducer(View, obj, speaking.id);
          });
          obj43.children = items20;
          return closure_7(View, obj43);
        } else if ("overlay" === surface) {
          const obj49 = {
            style: tmp.overlayScene,
            accessible: false,
            accessibilityElementsHidden: true,
            importantForAccessibility: "no-hide-descendants",
            children: null,
          };
          const obj50 = { source: _modDef11392, style: StyleSheet.absoluteFill, resizeMode: "cover" };
          const items22 = [closure_6(FastImageDefault, obj50), ,];
          const obj51 = { style: tmp.overlayScrim };
          items22[1] = closure_6(View, obj51);
          const obj52 = { style: tmp.overlayHudCard, children: null };
          const obj53 = { style: tmp.spreadRow, children: null };
          const obj54 = { style: tmp.inlineRow, children: null };
          const obj55 = { size: "xs", color: nativeDefault.colors.ICON_BRAND, accessible: false };
          const items23 = [closure_6(require("GameControllerIcon").GameControllerIcon, obj55)];
          const obj56 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: null };
          const intl7 = require("util").intl;
          obj56.children = intl7.string(_modDef4499["5W4UKF"]);
          items23[1] = closure_6(require("Text/Text").Text, obj56);
          obj54.children = items23;
          const items24 = [closure_7(View, obj54)];
          const obj59 = { style: tmp.pill, children: null };
          const obj60 = { style: tmp.liveDot };
          const items25 = [closure_6(View, obj60)];
          const obj61 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          const intl8 = require("util").intl;
          obj61.children = intl8.string(_modDef4499.i4Rwkj);
          items25[1] = closure_6(require("Text/Text").Text, obj61);
          obj59.children = items25;
          items24[1] = closure_7(View, obj59);
          obj53.children = items24;
          const items26 = [closure_7(View, obj53), ,];
          const obj62 = { variant: "body-sm/semibold", color: "text-strong", lineClamp: 1, children: null };
          const intl9 = require("util").intl;
          obj62.children = intl9.string(_modDef4499.gMSF00);
          items26[1] = closure_6(require("Text/Text").Text, obj62);
          const obj63 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 2, children: null };
          const intl10 = require("util").intl;
          obj63.children = intl10.string(_modDef4499.SLmIP0);
          items26[2] = closure_6(require("Text/Text").Text, obj63);
          obj52.children = items26;
          items22[2] = closure_7(View, obj52);
          obj49.children = items22;
          return closure_7(View, obj49);
        } else if ("automod" === surface) {
          return closure_6(AutoModPreviewMockup, {});
        } else if ("personal" === surface) {
          let obj = {
            style: tmp.scene,
            accessible: false,
            accessibilityElementsHidden: true,
            importantForAccessibility: "no-hide-descendants",
            children: null,
          };
          const obj64 = { style: tmp.appHeader, children: null };
          const obj65 = { style: tmp.inlineRow, children: null };
          const obj68 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE, accessible: false };
          const items27 = [closure_6(require("LockIcon").LockIcon, obj68)];
          const obj69 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: null };
          const intl = require("util").intl;
          obj69.children = intl.string(_modDef4499.OS896p);
          items27[1] = closure_6(require("Text/Text").Text, obj69);
          obj65.children = items27;
          const items28 = [closure_7(View, obj65)];
          const obj70 = { style: tmp.pill, children: null };
          const obj71 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          const intl2 = require("util").intl;
          obj71.children = intl2.string(_modDef4499.lHV4at);
          obj70.children = closure_6(require("Text/Text").Text, obj71);
          items28[1] = closure_6(View, obj70);
          obj64.children = items28;
          const items29 = [closure_7(View, obj64)];
          const obj72 = { style: tmp.personalBody, children: null };
          const obj73 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          const intl3 = require("util").intl;
          obj73.children = intl3.string(_modDef4499.IHxow9);
          const items30 = [closure_6(require("Text/Text").Text, obj73), ,];
          const obj74 = {
            style: tmp.streakDots,
            children: items2.map((item, index) => {
              let streakDotDone = item;
              const style = [closure_0.streakDot];
              if (item) {
                streakDotDone = closure_0.streakDotDone;
              }
              style[1] = streakDotDone;
              return timestampProducer(View, { style }, index);
            }),
          };
          items30[1] = closure_6(View, obj74);
          const obj75 = { style: tmp.checklist, children: null };
          const obj76 = { style: tmp.checkRow, children: null };
          const obj77 = { style: tmp.checkboxChecked, children: null };
          const obj78 = { size: "xxs", color: nativeDefault.colors.ICON_OVERLAY_LIGHT, accessible: false };
          obj77.children = closure_6(require("CheckmarkSmallIcon").CheckmarkSmallIcon, obj78);
          const items31 = [closure_6(View, obj77)];
          const obj79 = {
            variant: "body-xs/normal",
            color: "text-subtle",
            lineClamp: 1,
            style: tmp.flexText,
            children: null,
          };
          const intl4 = require("util").intl;
          obj79.children = intl4.string(_modDef4499.xvnead);
          items31[1] = closure_6(require("Text/Text").Text, obj79);
          obj76.children = items31;
          const items32 = [closure_7(View, obj76), ,];
          const obj80 = { style: tmp.checkRow, children: null };
          const obj81 = { style: tmp.checkboxChecked, children: null };
          const obj82 = { size: "xxs", color: nativeDefault.colors.ICON_OVERLAY_LIGHT, accessible: false };
          obj81.children = closure_6(require("CheckmarkSmallIcon").CheckmarkSmallIcon, obj82);
          const items33 = [closure_6(View, obj81)];
          const obj83 = {
            variant: "body-xs/normal",
            color: "text-subtle",
            lineClamp: 1,
            style: tmp.flexText,
            children: null,
          };
          const intl5 = require("util").intl;
          obj83.children = intl5.string(_modDef4499.mZpHXp);
          items33[1] = closure_6(require("Text/Text").Text, obj83);
          obj80.children = items33;
          items32[1] = closure_7(View, obj80);
          const obj84 = { style: tmp.checkRow, children: null };
          const obj85 = { style: tmp.checkboxEmpty };
          const items34 = [closure_6(View, obj85)];
          const obj86 = {
            variant: "body-xs/medium",
            color: "text-strong",
            lineClamp: 1,
            style: tmp.flexText,
            children: null,
          };
          const intl6 = require("util").intl;
          obj86.children = intl6.string(_modDef4499.OLwGws);
          items34[1] = closure_6(require("Text/Text").Text, obj86);
          obj84.children = items34;
          items32[2] = closure_7(View, obj84);
          obj75.children = items32;
          items30[2] = closure_7(View, obj75);
          obj72.children = items30;
          items29[1] = closure_7(View, obj72);
          obj.children = items29;
          return closure_7(View, obj);
        }
      }
    }
    const obj87 = {
      style: tmp.scene,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj88 = { style: tmp.appHeader, children: null };
    const obj89 = { style: tmp.inlineRow, children: null };
    const obj90 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE, accessible: false };
    const items35 = [closure_6(require("AppsIcon").AppsIcon, obj90)];
    const obj91 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: null };
    const intl12 = require("util").intl;
    obj91.children = intl12.string(_modDef4499.a3oCRp);
    items35[1] = closure_6(require("Text/Text").Text, obj91);
    obj89.children = items35;
    const items36 = [closure_7(View, obj89)];
    const obj92 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: null };
    const intl13 = require("util").intl;
    obj92.children = intl13.string(_modDef4499.SeKZ5u);
    items36[1] = closure_6(require("Text/Text").Text, obj92);
    obj88.children = items36;
    const items37 = [closure_7(View, obj88)];
    const obj93 = { style: tmp.appBody, children: null };
    const obj94 = {
      style: tmp.calendarWeek,
      children: items.map((children) => {
        items = [closure_0.calendarDay];
        let calendarDayActive = children.active;
        if (calendarDayActive) {
          calendarDayActive = closure_0.calendarDayActive;
        }
        const obj = { style: items, children: null };
        items[1] = calendarDayActive;
        items1 = [
          timestampProducer(Text_Text.Text, {
            variant: "body-xs/normal",
            color: "text-muted",
            children: children.label,
          }),
          ,
        ];
        let str = "text-subtle";
        if (children.active) {
          str = "text-strong";
        }
        items1[1] = timestampProducer(Text_Text.Text, {
          variant: "body-xs/semibold",
          color: str,
          children: children.date,
        });
        items1[2] = timestampProducer(View, { style: children.dot ? closure_0.eventDot : closure_0.eventDotSpacer });
        obj.children = items1;
        return metroImportDefault(View, obj, children.date);
      }),
    };
    const items38 = [closure_6(View, obj94)];
    const obj95 = { style: tmp.eventList, children: null };
    const obj96 = { style: tmp.eventRow, children: null };
    const obj97 = { style: tmp.flexText, children: null };
    const obj98 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, children: null };
    const intl14 = require("util").intl;
    obj98.children = intl14.string(_modDef4499.BNS3zG);
    const items39 = [closure_6(require("Text/Text").Text, obj98)];
    const obj99 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: null };
    const intl15 = require("util").intl;
    obj99.children = intl15.string(_modDef4499.Z4xzQt);
    items39[1] = closure_6(require("Text/Text").Text, obj99);
    obj97.children = items39;
    const items40 = [closure_7(View, obj97)];
    const obj100 = { style: tmp.avatarStack, children: null };
    const obj101 = { source: null, style: null };
    const tmp37 = FastImageDefault;
    const obj57 = require("AvatarUtils");
    obj101.source = obj57.makeSource(require("AvatarUtils").getDefaultAvatarURL(undefined, "0"));
    obj101.style = tmp.avatarSmall;
    const items41 = [closure_6(tmp37, obj101)];
    const obj102 = { variant: "body-xs/normal", color: "text-subtle", children: null };
    const intl16 = require("util").intl;
    obj102.children = intl16.string(_modDef4499["UjuY5+"]);
    items41[1] = closure_6(require("Text/Text").Text, obj102);
    obj100.children = items41;
    items40[1] = closure_7(View, obj100);
    obj96.children = items40;
    const items42 = [closure_7(View, obj96)];
    const obj103 = { style: tmp.eventRow, children: null };
    const obj104 = { style: tmp.flexText, children: null };
    const obj105 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, children: null };
    const intl17 = require("util").intl;
    obj105.children = intl17.string(_modDef4499.jCh3RN);
    const items43 = [closure_6(require("Text/Text").Text, obj105)];
    const obj106 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: null };
    const intl18 = require("util").intl;
    obj106.children = intl18.string(_modDef4499.Huh5NL);
    items43[1] = closure_6(require("Text/Text").Text, obj106);
    obj104.children = items43;
    const items44 = [closure_7(View, obj104)];
    const obj107 = { style: tmp.avatarStack, children: null };
    const obj108 = { source: null, style: null };
    const obj58 = require("AvatarUtils");
    const tmp38 = FastImageDefault;
    const obj66 = require("AvatarUtils");
    obj108.source = obj66.makeSource(require("AvatarUtils").getDefaultAvatarURL(undefined, "2"));
    obj108.style = tmp.avatarSmall;
    const items45 = [closure_6(tmp38, obj108)];
    const obj109 = { variant: "body-xs/normal", color: "text-subtle", children: null };
    const intl19 = require("util").intl;
    obj109.children = intl19.string(_modDef4499["1vMGCb"]);
    items45[1] = closure_6(require("Text/Text").Text, obj109);
    obj107.children = items45;
    items44[1] = closure_7(View, obj107);
    obj103.children = items44;
    items42[1] = closure_7(View, obj103);
    obj95.children = items42;
    items38[1] = closure_7(View, obj95);
    obj93.children = items38;
    items37[1] = closure_7(View, obj93);
    obj87.children = items37;
    return closure_7(View, obj87);
  }
}
get_ActivityIndicator = fn(17);
const StyleSheet = get_ActivityIndicator.StyleSheet;
const View = get_ActivityIndicator.View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let items = [
  { label: "M", date: "11", active: false, dot: false },
  { label: "T", date: "12", active: false, dot: false },
  { label: "W", date: "13", active: false, dot: false },
  { label: "T", date: "14", active: false, dot: false },
  { label: "F", date: "15", active: true, dot: true },
  { label: "S", date: "16", active: false, dot: false },
  { label: "S", date: "17", active: false, dot: true },
];
let items1 = [
  { id: "desk", avatarIdx: 3, speaking: false, seatStyle: "voiceSeatDesk" },
  { id: "sofa-left", avatarIdx: 0, speaking: true, seatStyle: "voiceSeatSofaLeft" },
  { id: "sofa-right", avatarIdx: 1, speaking: false, seatStyle: "voiceSeatSofaRight" },
  { id: "chair", avatarIdx: 4, speaking: true, seatStyle: "voiceSeatChair" },
  { id: "ottoman", avatarIdx: 2, speaking: false, seatStyle: "voiceSeatOttoman" },
];
let items2 = [true, true, true, true, true, false, false];
const createStyles = fn(5398);
let obj2 = {
  card: {
    gap: nativeDefault.space.PX_16,
    padding: nativeDefault.space.PX_16,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.md,
  },
  scene: null,
  inlineRow: null,
  spreadRow: null,
  liveDot: null,
  pill: null,
  flexText: null,
  divider: null,
  avatarSmall: null,
  avatarVoice: null,
  profileWidget: null,
  profileHero: null,
  profileHeroCopy: null,
  profileCover: null,
  profileRow: null,
  gameItem: null,
  gameThumb: null,
  gameThumbCritical: null,
  gameThumbWarning: null,
  gameThumbInfo: null,
  gameThumbPositive: null,
  appHeader: null,
  appBody: null,
  calendarWeek: null,
  calendarDay: null,
  calendarDayActive: null,
  eventDot: null,
  eventDotSpacer: null,
  eventList: null,
  eventRow: null,
  avatarStack: null,
  voiceScene: null,
  voiceRoomHud: null,
  voiceHudPill: null,
  voiceSeat: null,
  voiceSeatDesk: null,
  voiceSeatSofaLeft: null,
  voiceSeatSofaRight: null,
  voiceSeatChair: null,
  voiceSeatOttoman: null,
  voiceAvatar: null,
  voiceAvatarSpeaking: null,
  overlayScene: null,
  overlayScrim: null,
  overlayHudCard: null,
  personalBody: null,
  streakDots: null,
  streakDot: null,
  streakDotDone: null,
  checklist: null,
  checkRow: null,
  checkboxChecked: null,
  checkboxEmpty: null,
  details: null,
  bullets: null,
  bullet: null,
  bulletIcon: null,
};
let obj3 = {
  gap: nativeDefault.space.PX_16,
  padding: nativeDefault.space.PX_16,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
obj2.scene = {
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
let obj4 = {
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
obj2.inlineRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flexShrink: 1 };
let obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flexShrink: 1 };
obj2.spreadRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
let size = {
  width: nativeDefault.space.PX_6,
  height: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_FEEDBACK_POSITIVE,
};
obj2.liveDot = size;
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.pill = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.round,
};
obj2.flexText = { flex: 1 };
let obj7 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.round,
};
obj2.divider = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
const size1 = {
  width: nativeDefault.space.PX_16,
  height: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.round,
};
obj2.avatarSmall = size1;
const size2 = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  borderRadius: nativeDefault.radii.round,
};
obj2.avatarVoice = size2;
let obj8 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.profileWidget = {
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
let obj9 = {
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
obj2.profileHero = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_12,
};
let obj10 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_12,
};
obj2.profileHeroCopy = { flex: 1, gap: nativeDefault.space.PX_4 };
const size3 = {
  width: nativeDefault.space.PX_48,
  height: nativeDefault.space.PX_48,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.sm,
};
obj2.profileCover = size3;
let obj11 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj2.profileRow = { flexDirection: "row", gap: nativeDefault.space.PX_10 };
let obj12 = { flexDirection: "row", gap: nativeDefault.space.PX_10 };
obj2.gameItem = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
const size4 = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  alignItems: "center",
  justifyContent: "center",
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.xs,
};
obj2.gameThumb = size4;
let obj13 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.gameThumbCritical = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
let obj14 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
obj2.gameThumbWarning = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
let obj15 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
obj2.gameThumbInfo = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO };
let obj16 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO };
obj2.gameThumbPositive = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE };
let obj17 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE };
obj2.appHeader = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_10,
  paddingHorizontal: nativeDefault.space.PX_12,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj18 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_10,
  paddingHorizontal: nativeDefault.space.PX_12,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.appBody = { gap: nativeDefault.space.PX_10, padding: nativeDefault.space.PX_12 };
let obj19 = { gap: nativeDefault.space.PX_10, padding: nativeDefault.space.PX_12 };
obj2.calendarWeek = { flexDirection: "row", gap: nativeDefault.space.PX_4 };
let obj20 = { flexDirection: "row", gap: nativeDefault.space.PX_4 };
obj2.calendarDay = {
  flex: 1,
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_6,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.xs,
};
let obj21 = {
  flex: 1,
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_6,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.xs,
};
obj2.calendarDayActive = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderColor: nativeDefault.colors.BORDER_STRONG,
};
const size5 = {
  width: nativeDefault.space.PX_4,
  height: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_BRAND,
};
obj2.eventDot = size5;
const size6 = { width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_4 };
obj2.eventDotSpacer = size6;
let obj22 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderColor: nativeDefault.colors.BORDER_STRONG,
};
obj2.eventList = { gap: nativeDefault.space.PX_6 };
let obj23 = { gap: nativeDefault.space.PX_6 };
obj2.eventRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.sm,
};
let obj24 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.sm,
};
obj2.avatarStack = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let obj25 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.voiceScene = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
const rect = { position: "absolute", top: nativeDefault.space.PX_8, left: nativeDefault.space.PX_8 };
obj2.voiceRoomHud = rect;
let obj26 = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
obj2.voiceHudPill = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.round,
};
let obj28 = { position: "absolute", transform: null };
let items3 = [{ translateX: -16 }, { translateY: -16 }];
obj28.transform = items3;
obj2.voiceSeat = obj28;
obj2.voiceSeatDesk = { left: "27%", top: "53%" };
obj2.voiceSeatSofaLeft = { left: "41%", top: "66%" };
obj2.voiceSeatSofaRight = { left: "61%", top: "68%" };
obj2.voiceSeatChair = { left: "12%", top: "78%" };
obj2.voiceSeatOttoman = { left: "80%", top: "81%" };
let obj27 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.round,
};
obj2.voiceAvatar = { borderRadius: nativeDefault.radii.round };
let obj29 = { borderRadius: nativeDefault.radii.round };
obj2.voiceAvatarSpeaking = { borderWidth: 2.5, borderColor: nativeDefault.colors.BORDER_FEEDBACK_POSITIVE };
let obj30 = { borderWidth: 2.5, borderColor: nativeDefault.colors.BORDER_FEEDBACK_POSITIVE };
obj2.overlayScene = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
let obj32 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj32.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM;
obj2.overlayScrim = obj32;
const rect1 = {
  position: "absolute",
  top: nativeDefault.space.PX_12,
  right: nativeDefault.space.PX_12,
  width: nativeDefault.space.PX_192,
  gap: nativeDefault.space.PX_6,
  padding: nativeDefault.space.PX_10,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_STRONG,
  borderRadius: nativeDefault.radii.sm,
};
obj2.overlayHudCard = rect1;
let obj31 = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
};
obj2.personalBody = { gap: nativeDefault.space.PX_10, padding: nativeDefault.space.PX_12 };
let obj33 = { gap: nativeDefault.space.PX_10, padding: nativeDefault.space.PX_12 };
obj2.streakDots = { flexDirection: "row", gap: nativeDefault.space.PX_6 };
let obj34 = { flexDirection: "row", gap: nativeDefault.space.PX_6 };
obj2.streakDot = {
  flex: 1,
  height: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let obj35 = {
  flex: 1,
  height: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.streakDotDone = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE };
let obj36 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE };
obj2.checklist = { gap: nativeDefault.space.PX_6 };
let obj37 = { gap: nativeDefault.space.PX_6 };
obj2.checkRow = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.sm,
};
const size7 = {
  width: nativeDefault.space.PX_16,
  height: nativeDefault.space.PX_16,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE,
  borderRadius: nativeDefault.radii.xs,
};
obj2.checkboxChecked = size7;
const size8 = {
  width: nativeDefault.space.PX_16,
  height: nativeDefault.space.PX_16,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_STRONG,
  borderRadius: nativeDefault.radii.xs,
};
obj2.checkboxEmpty = size8;
let obj38 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.sm,
};
obj2.details = { gap: nativeDefault.space.PX_10 };
let obj39 = { gap: nativeDefault.space.PX_10 };
obj2.bullets = { gap: nativeDefault.space.PX_8 };
let obj40 = { gap: nativeDefault.space.PX_8 };
obj2.bullet = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8 };
const size9 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.bulletIcon = size9;
let closure_11 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/conjure/contextual_composer/native/ConjureContextualComposerShowcase.tsx",
);

export default function ConjureContextualComposerShowcase(surface) {
  surface = surface.surface;
  const tmp = closure_11();
  _require = tmp;
  let obj2 = { style: tmp.card, children: null };
  const conjureContextualComposerConfig = require("conjureContextualComposerConfig").getConjureContextualComposerConfig(
    surface,
  );
  items = [closure_6(SurfaceMockup, { surface })];
  const obj3 = { style: tmp.details, children: null };
  let obj4 = { variant: "body-xs/semibold", color: "text-subtle", accessibilityRole: "header", children: null };
  let intl = require("util").intl;
  obj4.children = intl.string(_modDef4499.pZc225);
  items1 = [closure_6(require("Text/Text").Text, obj4)];
  const obj5 = { style: tmp.bullets, children: null };
  const bullets = conjureContextualComposerConfig.bullets;
  obj5.children = bullets.map((item, index) => {
    const obj = { style: closure_0.bullet, children: null };
    const obj2 = {
      style: closure_0.bulletIcon,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: timestampProducer(CheckmarkSmallIcon.CheckmarkSmallIcon, {
        size: "xs",
        color: nativeDefault.colors.TEXT_BRAND,
        accessible: false,
      }),
    };
    items = [timestampProducer(View, obj2)];
    const obj4 = { variant: "body-sm/normal", color: "text-default", style: closure_0.flexText, children: null };
    const intl = util.intl;
    obj4.children = intl.string(item);
    items[1] = timestampProducer(Text_Text.Text, obj4);
    obj.children = items;
    return metroImportDefault(View, obj, index);
  });
  items1[1] = closure_6(View, obj5);
  obj3.children = items1;
  items[1] = closure_7(View, obj3);
  obj2.children = items;
  return closure_7(View, obj2);
}
