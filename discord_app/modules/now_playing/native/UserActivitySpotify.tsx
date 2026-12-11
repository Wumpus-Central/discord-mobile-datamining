// discord_app/modules/now_playing/native/UserActivitySpotify.tsx
import native from "../../../design/void/native.tsx";
import HTTPUtils from "../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import ClientInfoUtilsAll from "../../../utils/native/ClientInfoUtils.tsx";
import _modDef8704 from "../../../../_runtime/metro/08704__.js";
import SpotifyUtils from "../../spotify/SpotifyUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function attributeInstall() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _attributeInstall() {
  const HTTP = HTTPUtils.HTTP;
  await HTTP.get({
    url: closure_2_7.INSTALL_ATTRIBUTION(ClientInfoUtilsAll.getConstants().Identifier),
    rejectWithError: true,
  });
  if (1 === tmp6) {
    c2 = 0;
    c0 = 3;
  } else if (arg0 === 1) {
    c0 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c2 = 0;
  }
  return value;
};
function openUrl() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_14 = async function _openUrl(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let fn = closure_2;
          if (closure_2 === undefined) {
            fn = function o() {
              return closure_1(closure_3[7]).openURL(c7.WEB_OPEN(closure_1_0, closure_1_1, "mobile"));
            };
          }
          closure_131_2 = fn;
          closure_131_3 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_131_3 = closure_132_7.PLAYER_OPEN(closure_131_0, closure_131_1, true, "mobile");
          c5 = 1;
          c6 = 3;
          c7 = 1;
          const obj5 = { value: closure_132_5.openURL(closure_131_3), done: false };
          return obj5;
        }
      } else if (2 === tmp7) {
        c5 = 0;
        c7 = 3;
        const obj6 = { value: closure_131_2(), done: true };
        return obj6;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        c7 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        c5 = 0;
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp22) {
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp22;
      } else {
        c6 = tmp;
      }
    }
  }
};
function openTrack() {
  const self = this;
  const apply = closure_16.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_16 = async function _openTrack(arg0) {
  let sync_id = arg0;
  c2 = 0;
  c1 = 0;
  c3 = 0;
  return (async (arg0) => {
    await openUrl(constants.TRACK, sync_id.sync_id);
    if (1 === tmp6) {
      c3 = 0;
      c1 = 3;
    } else if (arg0 === 1) {
      c1 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  })();
};
function openArtist() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_18 = async function _openArtist(arg0) {
  closure_4 = tmp3;
  closure_131_0 = closure_2;
  await SpotifyUtils.getSpotifyMetadataFromActivity(closure_0, closure_1);
  if (1 === tmp7) {
    c5 = 0;
    c7 = 3;
  } else if (2 === tmp7) {
    if (arg0 === 1) {
      c7 = 3;
      throw value;
    } else if (arg0 === 2) {
      c5 = 0;
      c7 = 3;
      return { value, done: true };
    } else {
      closure_131_1 = value.artist_ids[closure_131_0];
      c6 = 3;
      c7 = 1;
      return { value: closure_132_13(closure_132_8.ARTIST, closure_131_1), done: false };
    }
  } else if (arg0 === 1) {
    c7 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c5 = 0;
  }
  return value;
};
function openAlbum() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_20 = async function _openAlbum(arg0) {
  closure_3 = tmp3;
  await SpotifyUtils.getSpotifyMetadataFromActivity(closure_0, closure_1);
  if (1 === tmp7) {
    c4 = 0;
    c6 = 3;
  } else if (2 === tmp7) {
    if (arg0 === 1) {
      c6 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 0;
      c6 = 3;
      return { value, done: true };
    } else {
      const album_id = value.album_id;
      c5 = 3;
      c6 = 1;
      return { value: closure_131_13(closure_131_8.ALBUM, album_id), done: false };
    }
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c4 = 0;
  }
  return value;
};
get_ActivityIndicator = fn(17);
({ Linking: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const SpotifyConstants = fn(7778);
({ SpotifyEndpoints: metroImportDefault, SpotifyResourceTypes: closure_8 } = SpotifyConstants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const PureComponent = noop.PureComponent;
class SpotifyTrack extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handleOpenSpotifyTrack = function handleOpenSpotifyTrack() {
      openTrack(applyArgumentsResult.props.activity);
    };
    return applyArgumentsResult;
  }
}
SpotifyTrack.prototype["render"] = function render() {
  const self = this;
  const props = this.props;
  const onPress = props.onPress;
  return React6(native.LegacyText, {
    onPress() {
      if (onPress != null) {
        tmp();
      }
      const result = self.handleOpenSpotifyTrack();
    },
    suppressHighlighting: true,
    children: props.text,
  });
};
const PureComponent2 = noop.PureComponent;
class SpotifyArtists extends PureComponent2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handleOpenSpotifyArtist = function handleOpenSpotifyArtist(arg0) {
      const props = applyArgumentsResult.props;
      openArtist(props.activity, props.userId, arg0);
    };
    return applyArgumentsResult;
  }
}
const prototype = SpotifyArtists.prototype;
prototype["renderLink"] = function renderLink(children, index, arg2) {
  const self = this;
  closure_1 = index;
  const onPress = this.props.onPress;
  children = [,];
  children[0] = React6(native.LegacyText, {
    onPress() {
      if (onPress != null) {
        tmp();
      }
      const result = self.handleOpenSpotifyArtist(closure_1);
    },
    suppressHighlighting: true,
    children,
  });
  let str = ", ";
  if (arg2) {
    str = "";
  }
  children[1] = str;
  return refs(native.LegacyText, { children }, index);
};
prototype["render"] = function render() {
  const self = this;
  const parts = this.props.artists.split("; ");
  closure_0 = parts.length - 1;
  return React6(native.LegacyText, {
    children: parts.map((item, index) => self.renderLink(item, index, index === closure_0)),
  });
};
const PureComponent3 = noop.PureComponent;
class SpotifyAlbum extends PureComponent3 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handleOpenSpotifyAlbum = function handleOpenSpotifyAlbum() {
      const props = applyArgumentsResult.props;
      openAlbum(props.activity, props.userId);
    };
    return applyArgumentsResult;
  }
}
SpotifyAlbum.prototype["render"] = function render() {
  return React6(native.LegacyText, {
    onPress: this.handleOpenSpotifyAlbum,
    suppressHighlighting: true,
    children: this.props.text,
  });
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/now_playing/native/UserActivitySpotify.tsx");

export { attributeInstall };
export { openUrl };
export { openTrack };
export { openArtist };
export { openAlbum };
export function SpotifyPlayButton(activity) {
  activity = activity.activity;
  importDefault = async function _handlePress(dependencyMap) {
    if (dependencyMap === 2) {
      dependencyMap = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (dependencyMap === 1) {
        throw value;
      } else if (dependencyMap === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        dependencyMap = 2;
        if (0 === v3) {
          if (dependencyMap === 1) {
            dependencyMap = 3;
            throw value;
          } else if (dependencyMap === 2) {
            dependencyMap = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = tmp4;
            c2 = 1;
            v3 = 3;
            dependencyMap = 1;
            const obj5 = {
              value: closure_1_5.openURL(closure_1_7.PLAYER_OPEN(constants.TRACK, sync_id.sync_id)),
              done: false,
            };
            return obj5;
          }
        } else {
          if (1 === tmp8) {
            c2 = 2;
            attributeInstall();
            v3(dependencyMap[7]).openURL(closure_1_7.APP_STORE);
            c2 = 0;
            const obj2 = v3(dependencyMap[7]);
          } else {
            if (2 === tmp8) {
              c2 = 0;
            } else if (dependencyMap === 1) {
              dependencyMap = 3;
              throw value;
            } else if (dependencyMap !== 2) {
              c2 = 0;
            }
            c2 = 0;
            dependencyMap = 3;
            const obj = { value, done: true };
            return obj;
          }
          dependencyMap = 3;
        }
      } catch (tmp20) {
        if (tmp5 === c2) {
          dependencyMap = tmp3;
          throw tmp20;
        } else if (tmp2 === tmp21) {
          v3 = tmp2;
        } else {
          v3 = tmp;
        }
      }
    }
  };
  let obj = { style: activity.style, children: null };
  let obj2 = {
    icon: closure_9(activity(5776).Button.Icon, { source: _modDef8704 }),
    text: null,
    size: "sm",
    onPress: null,
    grow: true,
  };
  const intl = activity(1113).intl;
  obj2.text = intl.formatToPlainString(activity(1113).t.LEgD7t, { platform: activity.name });
  obj2.onPress = function handlePress() {
    const self = this;
    const apply = closure_1.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  obj.children = closure_9(activity(5776).Button, obj2);
  return closure_9(closure_6, obj);
}
export { SpotifyTrack };
export { SpotifyArtists };
export { SpotifyAlbum };
