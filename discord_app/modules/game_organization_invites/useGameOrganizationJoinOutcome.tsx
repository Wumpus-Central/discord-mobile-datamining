// discord_app/modules/game_organization_invites/useGameOrganizationJoinOutcome.tsx
import transitionToGuild from "../routing/transitionToGuild.native.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import GuildStore from "../../stores/GuildStore.tsx";

const require = globalThis.__r;

require = fn;
const GameOrganizationInviteConstants = fn(11582);
({
  GameOrganizationInviteAcceptFailureReason: closure_6,
  GameOrganizationInviteAcceptStatus: metroImportDefault,
  GameOrganizationLinkedGuildJoinStatus: closure_8,
} = GameOrganizationInviteConstants);
const GameOrganizationJoinOutcomeRowStatus = { SUCCESS: "SUCCESS", PENDING: "PENDING", ERROR: "ERROR" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/useGameOrganizationJoinOutcome.tsx");

export default function useGameOrganizationJoinOutcome(arg0, guildJoinStatus, action) {
  _require = action;
  let v316Vsz = guildId;
  let formatToPlainStringResult2 = stateFromStores;
  let flag;
  const tmp3 = guildId(stateFromStores[6])(arg0);
  let id;
  if (tmp3 != null) {
    id = tmp3.application.id;
  }
  const tmp4 = guildId(stateFromStores[7]);
  let id1;
  const tmp4Result = guildId(stateFromStores[7])(id);
  if (tmp3 != null) {
    id1 = tmp3.application.id;
  }
  guildId = undefined;
  const v316VszResult = v316Vsz(formatToPlainStringResult2[8]);
  if (tmp3 != null) {
    guildId = tmp3.guildId;
  }
  let intl = _require;
  let obj = require("initialize");
  items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    let tmp2 = null != guildId;
    if (tmp2) {
      tmp2 = null != GuildStore.getGuild(tmp);
    }
    return tmp2;
  });
  const tmp12 = _slicedToArray(flag2.useState(false), 2);
  _slicedToArray = tmp12[1];
  let guildJoinStatus1;
  if (guildJoinStatus != null) {
    guildJoinStatus1 = guildJoinStatus.guildJoinStatus;
  }
  if (guildJoinStatus1 == null) {
    guildJoinStatus1 = null;
  }
  let ALREADY_MEMBER = guildJoinStatus1;
  if (stateFromStores) {
    if (null == guildJoinStatus1) {
      ALREADY_MEMBER = constants3.ALREADY_MEMBER;
    } else {
      ALREADY_MEMBER = guildJoinStatus1;
    }
  }
  let tmp16 = null != guildJoinStatus && !stateFromStores && !tmp12[0];
  if (tmp16) {
    flag2 = false;
    if (guildJoinStatus.joinStatus === constants2.JOINED) {
      if (constants3.NEW_MEMBER !== ALREADY_MEMBER) {
        if (constants3.ALREADY_MEMBER !== ALREADY_MEMBER) {
          flag2 = false;
        }
      }
      flag2 = true;
    }
    tmp16 = flag2;
  }
  flag2 = tmp16;
  const items1 = [tmp16];
  const effect = flag2.useEffect(() => {
    if (flag2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_3(true), 5000);
      return () => clearTimeout(closure_0);
    }
  }, items1);
  if (null == guildJoinStatus) {
    return null;
  } else {
    const obj3 = {};
    const merged = Object.assign(guildJoinStatus);
    obj3.guildJoinStatus = ALREADY_MEMBER;
    const displayNoun = tmp4Result.displayNoun;
    let str;
    if (tmp3 != null) {
      str = tmp3.organization.name;
    }
    if (str == null) {
      str = "";
    }
    let str2;
    if (tmp3 != null) {
      str2 = tmp3.linkedGuild.name;
    }
    if (str2 == null) {
      str2 = "";
    }
    let str3 = "";
    if (null != tmp3) {
      str3 = intl(formatToPlainStringResult2[10]).getGameOrganizationGameName(tmp3.application, tmpResultResult);
      const intlResult = intl(formatToPlainStringResult2[10]);
    }
    const character = guildJoinStatus.character;
    let name;
    if (character != null) {
      name = character.name;
    }
    if (name == null) {
      name = null;
    }
    if (stateFromStores) {
      let tmp24 = function handleGoToServer() {
        let tmp2 = null != guildId;
        if (tmp2) {
          tmp2 = stateFromStores;
        }
        if (tmp2) {
          action();
          transitionToGuild.transitionToGuild(guildId);
        }
      };
    } else {
      tmp24 = null;
    }
    ({ failureReason, guildJoinStatus } = obj3);
    if (obj3.joinStatus === constants2.JOINED) {
      let obj4 = { text: null, action: null };
      const intl9 = intl(formatToPlainStringResult2[4]).intl;
      obj4.text = intl9.string(intl(formatToPlainStringResult2[4]).t.i4jeWR);
      obj4.action = action;
      let tmp29 = obj4;
      if (null != tmp24) {
        const obj5 = { text: null, action: null };
        const intl10 = intl(formatToPlainStringResult2[4]).intl;
        obj5.text = intl10.string(v316Vsz(formatToPlainStringResult2[5]).H1wMHV);
        obj5.action = tmp24;
        tmp29 = obj5;
      }
      const obj6 = { key: "organization", status: obj.SUCCESS, title: null, subtitle: null };
      const intl11 = intl(formatToPlainStringResult2[4]).intl;
      const obj7 = { orgName: str, displayNoun };
      obj6.title = intl11.formatToPlainString(v316Vsz(formatToPlainStringResult2[5]).qJafqt, obj7);
      let formatToPlainStringResult = null;
      if (null != name) {
        const intl12 = intl(formatToPlainStringResult2[4]).intl;
        const obj8 = { characterName: name };
        formatToPlainStringResult = intl12.formatToPlainString(v316Vsz(formatToPlainStringResult2[5]).mvLVyz, obj8);
      }
      obj6.subtitle = formatToPlainStringResult;
      const obj9 = { title: null, rows: null, cta: null };
      const intl13 = intl(formatToPlainStringResult2[4]).intl;
      obj9.title = intl13.string(v316Vsz(formatToPlainStringResult2[5]).i3axsB);
      const items2 = [obj6];
      const intl14 = intl(formatToPlainStringResult2[4]).intl;
      const obj10 = { guildName: str2 };
      const formatToPlainStringResult1 = intl14.formatToPlainString(
        v316Vsz(formatToPlainStringResult2[5]).YoJwLe,
        obj10,
      );
      if (constants3.NEW_MEMBER !== guildJoinStatus) {
        if (constants3.ALREADY_MEMBER !== guildJoinStatus) {
          if (constants3.PENDING_VERIFICATION === guildJoinStatus) {
            let obj11 = { key: "server", status: tmp30.PENDING, title: formatToPlainStringResult1, subtitle: null };
            const intl16 = intl(formatToPlainStringResult2[4]).intl;
            obj11.subtitle = intl16.string(v316Vsz(formatToPlainStringResult2[5]).MgcCQT);
            let obj12 = obj11;
          } else if (constants3.APPLICATION === guildJoinStatus) {
            obj11 = { key: "server", status: tmp30.PENDING, title: formatToPlainStringResult1, subtitle: null };
            const intl15 = intl(formatToPlainStringResult2[4]).intl;
            obj11.subtitle = intl15.string(v316Vsz(formatToPlainStringResult2[5])["mZ/VKS"]);
            obj12 = obj11;
          } else {
            const FAILED = constants3.FAILED;
            obj12 = { key: "server", status: tmp30.ERROR, title: null, subtitle: null };
            const intl21 = intl(formatToPlainStringResult2[4]).intl;
            const obj13 = { guildName: str2 };
            obj12.title = intl21.formatToPlainString(v316Vsz(formatToPlainStringResult2[5])["4XMetY"], obj13);
            const intl22 = intl(formatToPlainStringResult2[4]).intl;
            const obj14 = { guildName: str2 };
            obj11 = intl22.formatToPlainString(v316Vsz(formatToPlainStringResult2[5]).FQoZBu, obj14);
            obj12.subtitle = obj11;
          }
        }
        items2[1] = obj12;
        obj9.rows = items2;
        flag = false;
        if (constants2.JOINED === constants2.JOINED) {
          if (constants3.NEW_MEMBER !== guildJoinStatus) {
            if (constants3.ALREADY_MEMBER !== guildJoinStatus) {
              flag = false;
            }
          }
          flag = true;
        }
        if (flag) {
          obj4 = tmp29;
        }
        obj9.cta = obj4;
        let obj24 = obj9;
      }
      obj11 = { key: "server", status: obj.SUCCESS, title: null, subtitle: null };
      const intl17 = intl(formatToPlainStringResult2[4]).intl;
      const obj15 = { guildName: str2 };
      obj11.title = intl17.formatToPlainString(v316Vsz(formatToPlainStringResult2[5])["Y2DU/l"], obj15);
      intl = intl(formatToPlainStringResult2[4]).intl;
      v316Vsz = v316Vsz(formatToPlainStringResult2[5])["316Vsz"];
      const obj16 = { displayNoun };
      formatToPlainStringResult2 = intl.formatToPlainString(v316Vsz, obj16);
      obj11.subtitle = formatToPlainStringResult2;
      obj12 = obj11;
    } else {
      obj11 = { text: null, action: null };
      const intl18 = intl(formatToPlainStringResult2[4]).intl;
      obj11.text = intl18.string(intl(formatToPlainStringResult2[4]).t.cpT0Cq);
      obj11.action = action;
      let tmp26 = obj11;
      if (null != tmp24) {
        const obj17 = { text: null, action: null };
        const intl2 = intl(formatToPlainStringResult2[4]).intl;
        obj17.text = intl2.string(v316Vsz(formatToPlainStringResult2[5]).H1wMHV);
        obj17.action = tmp24;
        tmp26 = obj17;
      }
      if (constants.ALREADY_JOINED === failureReason) {
        const obj18 = { title: null, subtitle: null, cta: null };
        const intl7 = intl(formatToPlainStringResult2[4]).intl;
        const obj19 = { displayNoun };
        obj18.title = intl7.formatToPlainString(v316Vsz(formatToPlainStringResult2[5])["1PMPYk"], obj19);
        const intl8 = intl(formatToPlainStringResult2[4]).intl;
        if (null != tmp24) {
          let Y9O92D = v316Vsz(formatToPlainStringResult2[5]).Y9O92D;
        } else {
          Y9O92D = v316Vsz(formatToPlainStringResult2[5])["6jk81f"];
        }
        const obj20 = { displayNoun, guildName: str2 };
        obj11 = intl8.formatToPlainString(Y9O92D, obj20);
        obj18.subtitle = obj11;
        obj18.cta = tmp26;
        obj24 = obj18;
      } else {
        if (constants.IN_ANOTHER_ORGANIZATION === failureReason) {
          const obj21 = { title: null, subtitle: null, cta: null };
          const intl5 = intl(formatToPlainStringResult2[4]).intl;
          const obj22 = { displayNoun };
          obj21.title = intl5.formatToPlainString(v316Vsz(formatToPlainStringResult2[5]).vSlR1j, obj22);
          const intl6 = intl(formatToPlainStringResult2[4]).intl;
          const obj23 = { displayNoun, gameName: str3 };
          obj21.subtitle = intl6.formatToPlainString(v316Vsz(formatToPlainStringResult2[5]).kvDHqp, obj23);
          obj21.cta = obj11;
          obj24 = obj21;
        } else if (constants.GUILD_FULL !== failureReason) {
          const OTHER = constants.OTHER;
          obj24 = { title: null, subtitle: null, cta: null };
          const intl19 = intl(formatToPlainStringResult2[4]).intl;
          obj24.title = intl19.string(v316Vsz(formatToPlainStringResult2[5]).sXbaMb);
          const intl20 = intl(formatToPlainStringResult2[4]).intl;
          const obj25 = { displayNoun };
          obj24.subtitle = intl20.formatToPlainString(v316Vsz(formatToPlainStringResult2[5]).OGYgMi, obj25);
          obj24.cta = obj11;
        }
        const obj26 = { title: null, subtitle: null, cta: null };
        const intl3 = intl(formatToPlainStringResult2[4]).intl;
        const obj27 = { displayNoun };
        obj26.title = intl3.formatToPlainString(v316Vsz(formatToPlainStringResult2[5])["/7Gy4g"], obj27);
        const intl4 = intl(formatToPlainStringResult2[4]).intl;
        obj26.subtitle = intl4.string(v316Vsz(formatToPlainStringResult2[5])["8TGo9L"]);
        obj26.cta = obj11;
        obj24 = obj26;
      }
    }
    const obj28 = {};
    const merged1 = Object.assign(obj24);
    obj28.isWaitingForGuild = tmp16;
  }
  tmpResultResult = v316Vsz(formatToPlainStringResult2[8])(id1);
}
export { GameOrganizationJoinOutcomeRowStatus };
