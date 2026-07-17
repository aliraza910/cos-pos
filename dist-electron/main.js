import yu, { app as qe, BrowserWindow as Xc, ipcMain as Ee, dialog as Yc, shell as vu } from "electron";
import me from "path";
import _e from "fs";
import _u from "@prisma/client";
import { fileURLToPath as $u } from "url";
import Qc from "util";
import Ks from "crypto";
import gu from "assert";
import wu from "events";
import Eu from "os";
import ri from "child_process";
function Su(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var vt = { exports: {} }, Rn, ni;
function bu() {
  return ni || (ni = 1, Rn = (e) => {
    const r = typeof e;
    return e !== null && (r === "object" || r === "function");
  }), Rn;
}
var On, si;
function Pu() {
  if (si) return On;
  si = 1;
  const e = bu(), r = /* @__PURE__ */ new Set([
    "__proto__",
    "prototype",
    "constructor"
  ]), h = (c) => !c.some((a) => r.has(a));
  function o(c) {
    const a = c.split("."), t = [];
    for (let s = 0; s < a.length; s++) {
      let n = a[s];
      for (; n[n.length - 1] === "\\" && a[s + 1] !== void 0; )
        n = n.slice(0, -1) + ".", n += a[++s];
      t.push(n);
    }
    return h(t) ? t : [];
  }
  return On = {
    get(c, a, t) {
      if (!e(c) || typeof a != "string")
        return t === void 0 ? c : t;
      const s = o(a);
      if (s.length !== 0) {
        for (let n = 0; n < s.length; n++)
          if (c = c[s[n]], c == null) {
            if (n !== s.length - 1)
              return t;
            break;
          }
        return c === void 0 ? t : c;
      }
    },
    set(c, a, t) {
      if (!e(c) || typeof a != "string")
        return c;
      const s = c, n = o(a);
      for (let u = 0; u < n.length; u++) {
        const i = n[u];
        e(c[i]) || (c[i] = {}), u === n.length - 1 && (c[i] = t), c = c[i];
      }
      return s;
    },
    delete(c, a) {
      if (!e(c) || typeof a != "string")
        return !1;
      const t = o(a);
      for (let s = 0; s < t.length; s++) {
        const n = t[s];
        if (s === t.length - 1)
          return delete c[n], !0;
        if (c = c[n], !e(c))
          return !1;
      }
    },
    has(c, a) {
      if (!e(c) || typeof a != "string")
        return !1;
      const t = o(a);
      if (t.length === 0)
        return !1;
      for (let s = 0; s < t.length; s++)
        if (e(c)) {
          if (!(t[s] in c))
            return !1;
          c = c[t[s]];
        } else
          return !1;
      return !0;
    }
  }, On;
}
var wt = { exports: {} }, Et = { exports: {} }, St = { exports: {} }, bt = { exports: {} }, ii;
function Ru() {
  if (ii) return bt.exports;
  ii = 1;
  const e = _e;
  return bt.exports = (r) => new Promise((h) => {
    e.access(r, (o) => {
      h(!o);
    });
  }), bt.exports.sync = (r) => {
    try {
      return e.accessSync(r), !0;
    } catch {
      return !1;
    }
  }, bt.exports;
}
var Pt = { exports: {} }, Rt = { exports: {} }, ai;
function Ou() {
  if (ai) return Rt.exports;
  ai = 1;
  const e = (r, ...h) => new Promise((o) => {
    o(r(...h));
  });
  return Rt.exports = e, Rt.exports.default = e, Rt.exports;
}
var oi;
function Nu() {
  if (oi) return Pt.exports;
  oi = 1;
  const e = Ou(), r = (h) => {
    if (!((Number.isInteger(h) || h === 1 / 0) && h > 0))
      return Promise.reject(new TypeError("Expected `concurrency` to be a number from 1 and up"));
    const o = [];
    let c = 0;
    const a = () => {
      c--, o.length > 0 && o.shift()();
    }, t = (u, i, ...p) => {
      c++;
      const y = e(u, ...p);
      i(y), y.then(a, a);
    }, s = (u, i, ...p) => {
      c < h ? t(u, i, ...p) : o.push(t.bind(null, u, i, ...p));
    }, n = (u, ...i) => new Promise((p) => s(u, p, ...i));
    return Object.defineProperties(n, {
      activeCount: {
        get: () => c
      },
      pendingCount: {
        get: () => o.length
      },
      clearQueue: {
        value: () => {
          o.length = 0;
        }
      }
    }), n;
  };
  return Pt.exports = r, Pt.exports.default = r, Pt.exports;
}
var Nn, ci;
function Iu() {
  if (ci) return Nn;
  ci = 1;
  const e = Nu();
  class r extends Error {
    constructor(a) {
      super(), this.value = a;
    }
  }
  const h = (c, a) => Promise.resolve(c).then(a), o = (c) => Promise.all(c).then((a) => a[1] === !0 && Promise.reject(new r(a[0])));
  return Nn = (c, a, t) => {
    t = Object.assign({
      concurrency: 1 / 0,
      preserveOrder: !0
    }, t);
    const s = e(t.concurrency), n = [...c].map((i) => [i, s(h, i, a)]), u = e(t.preserveOrder ? 1 : 1 / 0);
    return Promise.all(n.map((i) => u(o, i))).then(() => {
    }).catch((i) => i instanceof r ? i.value : Promise.reject(i));
  }, Nn;
}
var ui;
function Tu() {
  if (ui) return St.exports;
  ui = 1;
  const e = me, r = Ru(), h = Iu();
  return St.exports = (o, c) => (c = Object.assign({
    cwd: process.cwd()
  }, c), h(o, (a) => r(e.resolve(c.cwd, a)), c)), St.exports.sync = (o, c) => {
    c = Object.assign({
      cwd: process.cwd()
    }, c);
    for (const a of o)
      if (r.sync(e.resolve(c.cwd, a)))
        return a;
  }, St.exports;
}
var li;
function ju() {
  if (li) return Et.exports;
  li = 1;
  const e = me, r = Tu();
  return Et.exports = (h, o = {}) => {
    const c = e.resolve(o.cwd || ""), { root: a } = e.parse(c), t = [].concat(h);
    return new Promise((s) => {
      (function n(u) {
        r(t, { cwd: u }).then((i) => {
          i ? s(e.join(u, i)) : u === a ? s(null) : n(e.dirname(u));
        });
      })(c);
    });
  }, Et.exports.sync = (h, o = {}) => {
    let c = e.resolve(o.cwd || "");
    const { root: a } = e.parse(c), t = [].concat(h);
    for (; ; ) {
      const s = r.sync(t, { cwd: c });
      if (s)
        return e.join(c, s);
      if (c === a)
        return null;
      c = e.dirname(c);
    }
  }, Et.exports;
}
var fi;
function Au() {
  if (fi) return wt.exports;
  fi = 1;
  const e = ju();
  return wt.exports = async ({ cwd: r } = {}) => e("package.json", { cwd: r }), wt.exports.sync = ({ cwd: r } = {}) => e.sync("package.json", { cwd: r }), wt.exports;
}
var Ot = { exports: {} }, di;
function ku() {
  if (di) return Ot.exports;
  di = 1;
  const e = me, r = Eu, h = r.homedir(), o = r.tmpdir(), { env: c } = process, a = (u) => {
    const i = e.join(h, "Library");
    return {
      data: e.join(i, "Application Support", u),
      config: e.join(i, "Preferences", u),
      cache: e.join(i, "Caches", u),
      log: e.join(i, "Logs", u),
      temp: e.join(o, u)
    };
  }, t = (u) => {
    const i = c.APPDATA || e.join(h, "AppData", "Roaming"), p = c.LOCALAPPDATA || e.join(h, "AppData", "Local");
    return {
      // Data/config/cache/log are invented by me as Windows isn't opinionated about this
      data: e.join(p, u, "Data"),
      config: e.join(i, u, "Config"),
      cache: e.join(p, u, "Cache"),
      log: e.join(p, u, "Log"),
      temp: e.join(o, u)
    };
  }, s = (u) => {
    const i = e.basename(h);
    return {
      data: e.join(c.XDG_DATA_HOME || e.join(h, ".local", "share"), u),
      config: e.join(c.XDG_CONFIG_HOME || e.join(h, ".config"), u),
      cache: e.join(c.XDG_CACHE_HOME || e.join(h, ".cache"), u),
      // https://wiki.debian.org/XDGBaseDirectorySpecification#state
      log: e.join(c.XDG_STATE_HOME || e.join(h, ".local", "state"), u),
      temp: e.join(o, i, u)
    };
  }, n = (u, i) => {
    if (typeof u != "string")
      throw new TypeError(`Expected string, got ${typeof u}`);
    return i = Object.assign({ suffix: "nodejs" }, i), i.suffix && (u += `-${i.suffix}`), process.platform === "darwin" ? a(u) : process.platform === "win32" ? t(u) : s(u);
  };
  return Ot.exports = n, Ot.exports.default = n, Ot.exports;
}
var Oe = {}, fe = {}, hi;
function _t() {
  if (hi) return fe;
  hi = 1, Object.defineProperty(fe, "__esModule", { value: !0 }), fe.NOOP = fe.LIMIT_FILES_DESCRIPTORS = fe.LIMIT_BASENAME_LENGTH = fe.IS_USER_ROOT = fe.IS_POSIX = fe.DEFAULT_TIMEOUT_SYNC = fe.DEFAULT_TIMEOUT_ASYNC = fe.DEFAULT_WRITE_OPTIONS = fe.DEFAULT_READ_OPTIONS = fe.DEFAULT_FOLDER_MODE = fe.DEFAULT_FILE_MODE = fe.DEFAULT_ENCODING = void 0;
  const e = "utf8";
  fe.DEFAULT_ENCODING = e;
  const r = 438;
  fe.DEFAULT_FILE_MODE = r;
  const h = 511;
  fe.DEFAULT_FOLDER_MODE = h;
  const o = {};
  fe.DEFAULT_READ_OPTIONS = o;
  const c = {};
  fe.DEFAULT_WRITE_OPTIONS = c;
  const a = 5e3;
  fe.DEFAULT_TIMEOUT_ASYNC = a;
  const t = 100;
  fe.DEFAULT_TIMEOUT_SYNC = t;
  const s = !!process.getuid;
  fe.IS_POSIX = s;
  const n = process.getuid ? !process.getuid() : !1;
  fe.IS_USER_ROOT = n;
  const u = 128;
  fe.LIMIT_BASENAME_LENGTH = u;
  const i = 1e4;
  fe.LIMIT_FILES_DESCRIPTORS = i;
  const p = () => {
  };
  return fe.NOOP = p, fe;
}
var Nt = {}, We = {}, pi;
function qu() {
  if (pi) return We;
  pi = 1, Object.defineProperty(We, "__esModule", { value: !0 }), We.attemptifySync = We.attemptifyAsync = void 0;
  const e = _t(), r = (o, c = e.NOOP) => function() {
    return o.apply(void 0, arguments).catch(c);
  };
  We.attemptifyAsync = r;
  const h = (o, c = e.NOOP) => function() {
    try {
      return o.apply(void 0, arguments);
    } catch (a) {
      return c(a);
    }
  };
  return We.attemptifySync = h, We;
}
var It = {}, mi;
function Cu() {
  if (mi) return It;
  mi = 1, Object.defineProperty(It, "__esModule", { value: !0 });
  const e = _t(), r = {
    isChangeErrorOk: (h) => {
      const { code: o } = h;
      return o === "ENOSYS" || !e.IS_USER_ROOT && (o === "EINVAL" || o === "EPERM");
    },
    isRetriableError: (h) => {
      const { code: o } = h;
      return o === "EMFILE" || o === "ENFILE" || o === "EAGAIN" || o === "EBUSY" || o === "EACCESS" || o === "EACCS" || o === "EPERM";
    },
    onChangeError: (h) => {
      if (!r.isChangeErrorOk(h))
        throw h;
    }
  };
  return It.default = r, It;
}
var Je = {}, Tt = {}, yi;
function Du() {
  if (yi) return Tt;
  yi = 1, Object.defineProperty(Tt, "__esModule", { value: !0 });
  const r = {
    interval: 25,
    intervalId: void 0,
    limit: _t().LIMIT_FILES_DESCRIPTORS,
    queueActive: /* @__PURE__ */ new Set(),
    queueWaiting: /* @__PURE__ */ new Set(),
    init: () => {
      r.intervalId || (r.intervalId = setInterval(r.tick, r.interval));
    },
    reset: () => {
      r.intervalId && (clearInterval(r.intervalId), delete r.intervalId);
    },
    add: (h) => {
      r.queueWaiting.add(h), r.queueActive.size < r.limit / 2 ? r.tick() : r.init();
    },
    remove: (h) => {
      r.queueWaiting.delete(h), r.queueActive.delete(h);
    },
    schedule: () => new Promise((h) => {
      const o = () => r.remove(c), c = () => h(o);
      r.add(c);
    }),
    tick: () => {
      if (!(r.queueActive.size >= r.limit)) {
        if (!r.queueWaiting.size)
          return r.reset();
        for (const h of r.queueWaiting) {
          if (r.queueActive.size >= r.limit)
            break;
          r.queueWaiting.delete(h), r.queueActive.add(h), h();
        }
      }
    }
  };
  return Tt.default = r, Tt;
}
var vi;
function Mu() {
  if (vi) return Je;
  vi = 1, Object.defineProperty(Je, "__esModule", { value: !0 }), Je.retryifySync = Je.retryifyAsync = void 0;
  const e = Du(), r = (o, c) => function(a) {
    return function t() {
      return e.default.schedule().then((s) => o.apply(void 0, arguments).then((n) => (s(), n), (n) => {
        if (s(), Date.now() >= a)
          throw n;
        if (c(n)) {
          const u = Math.round(100 + 400 * Math.random());
          return new Promise((p) => setTimeout(p, u)).then(() => t.apply(void 0, arguments));
        }
        throw n;
      }));
    };
  };
  Je.retryifyAsync = r;
  const h = (o, c) => function(a) {
    return function t() {
      try {
        return o.apply(void 0, arguments);
      } catch (s) {
        if (Date.now() > a)
          throw s;
        if (c(s))
          return t.apply(void 0, arguments);
        throw s;
      }
    };
  };
  return Je.retryifySync = h, Je;
}
var _i;
function Zc() {
  if (_i) return Nt;
  _i = 1, Object.defineProperty(Nt, "__esModule", { value: !0 });
  const e = _e, r = Qc, h = qu(), o = Cu(), c = Mu(), a = {
    chmodAttempt: h.attemptifyAsync(r.promisify(e.chmod), o.default.onChangeError),
    chownAttempt: h.attemptifyAsync(r.promisify(e.chown), o.default.onChangeError),
    closeAttempt: h.attemptifyAsync(r.promisify(e.close)),
    fsyncAttempt: h.attemptifyAsync(r.promisify(e.fsync)),
    mkdirAttempt: h.attemptifyAsync(r.promisify(e.mkdir)),
    realpathAttempt: h.attemptifyAsync(r.promisify(e.realpath)),
    statAttempt: h.attemptifyAsync(r.promisify(e.stat)),
    unlinkAttempt: h.attemptifyAsync(r.promisify(e.unlink)),
    closeRetry: c.retryifyAsync(r.promisify(e.close), o.default.isRetriableError),
    fsyncRetry: c.retryifyAsync(r.promisify(e.fsync), o.default.isRetriableError),
    openRetry: c.retryifyAsync(r.promisify(e.open), o.default.isRetriableError),
    readFileRetry: c.retryifyAsync(r.promisify(e.readFile), o.default.isRetriableError),
    renameRetry: c.retryifyAsync(r.promisify(e.rename), o.default.isRetriableError),
    statRetry: c.retryifyAsync(r.promisify(e.stat), o.default.isRetriableError),
    writeRetry: c.retryifyAsync(r.promisify(e.write), o.default.isRetriableError),
    chmodSyncAttempt: h.attemptifySync(e.chmodSync, o.default.onChangeError),
    chownSyncAttempt: h.attemptifySync(e.chownSync, o.default.onChangeError),
    closeSyncAttempt: h.attemptifySync(e.closeSync),
    mkdirSyncAttempt: h.attemptifySync(e.mkdirSync),
    realpathSyncAttempt: h.attemptifySync(e.realpathSync),
    statSyncAttempt: h.attemptifySync(e.statSync),
    unlinkSyncAttempt: h.attemptifySync(e.unlinkSync),
    closeSyncRetry: c.retryifySync(e.closeSync, o.default.isRetriableError),
    fsyncSyncRetry: c.retryifySync(e.fsyncSync, o.default.isRetriableError),
    openSyncRetry: c.retryifySync(e.openSync, o.default.isRetriableError),
    readFileSyncRetry: c.retryifySync(e.readFileSync, o.default.isRetriableError),
    renameSyncRetry: c.retryifySync(e.renameSync, o.default.isRetriableError),
    statSyncRetry: c.retryifySync(e.statSync, o.default.isRetriableError),
    writeSyncRetry: c.retryifySync(e.writeSync, o.default.isRetriableError)
  };
  return Nt.default = a, Nt;
}
var jt = {}, $i;
function Lu() {
  if ($i) return jt;
  $i = 1, Object.defineProperty(jt, "__esModule", { value: !0 });
  const e = {
    isFunction: (r) => typeof r == "function",
    isString: (r) => typeof r == "string",
    isUndefined: (r) => typeof r > "u"
  };
  return jt.default = e, jt;
}
var At = {}, gi;
function Fu() {
  if (gi) return At;
  gi = 1, Object.defineProperty(At, "__esModule", { value: !0 });
  const e = {}, r = {
    next: (h) => {
      const o = e[h];
      if (!o)
        return;
      o.shift();
      const c = o[0];
      c ? c(() => r.next(h)) : delete e[h];
    },
    schedule: (h) => new Promise((o) => {
      let c = e[h];
      c || (c = e[h] = []), c.push(o), !(c.length > 1) && o(() => r.next(h));
    })
  };
  return At.default = r, At;
}
var kt = {}, wi;
function Vu() {
  if (wi) return kt;
  wi = 1, Object.defineProperty(kt, "__esModule", { value: !0 });
  const e = me, r = _t(), h = Zc(), o = {
    store: {},
    create: (c) => {
      const a = `000000${Math.floor(Math.random() * 16777215).toString(16)}`.slice(-6), t = Date.now().toString().slice(-10), s = "tmp-", n = `.${s}${t}${a}`;
      return `${c}${n}`;
    },
    get: (c, a, t = !0) => {
      const s = o.truncate(a(c));
      return s in o.store ? o.get(c, a, t) : (o.store[s] = t, [s, () => delete o.store[s]]);
    },
    purge: (c) => {
      o.store[c] && (delete o.store[c], h.default.unlinkAttempt(c));
    },
    purgeSync: (c) => {
      o.store[c] && (delete o.store[c], h.default.unlinkSyncAttempt(c));
    },
    purgeSyncAll: () => {
      for (const c in o.store)
        o.purgeSync(c);
    },
    truncate: (c) => {
      const a = e.basename(c);
      if (a.length <= r.LIMIT_BASENAME_LENGTH)
        return c;
      const t = /^(\.?)(.*?)((?:\.[^.]+)?(?:\.tmp-\d{10}[a-f0-9]{6})?)$/.exec(a);
      if (!t)
        return c;
      const s = a.length - r.LIMIT_BASENAME_LENGTH;
      return `${c.slice(0, -a.length)}${t[1]}${t[2].slice(0, -s)}${t[3]}`;
    }
  };
  return process.on("exit", o.purgeSyncAll), kt.default = o, kt;
}
var Ei;
function Uu() {
  if (Ei) return Oe;
  Ei = 1, Object.defineProperty(Oe, "__esModule", { value: !0 }), Oe.writeFileSync = Oe.writeFile = Oe.readFileSync = Oe.readFile = void 0;
  const e = me, r = _t(), h = Zc(), o = Lu(), c = Fu(), a = Vu();
  function t(p, y = r.DEFAULT_READ_OPTIONS) {
    var v;
    if (o.default.isString(y))
      return t(p, { encoding: y });
    const b = Date.now() + ((v = y.timeout) !== null && v !== void 0 ? v : r.DEFAULT_TIMEOUT_ASYNC);
    return h.default.readFileRetry(b)(p, y);
  }
  Oe.readFile = t;
  function s(p, y = r.DEFAULT_READ_OPTIONS) {
    var v;
    if (o.default.isString(y))
      return s(p, { encoding: y });
    const b = Date.now() + ((v = y.timeout) !== null && v !== void 0 ? v : r.DEFAULT_TIMEOUT_SYNC);
    return h.default.readFileSyncRetry(b)(p, y);
  }
  Oe.readFileSync = s;
  const n = (p, y, v, b) => {
    if (o.default.isFunction(v))
      return n(p, y, r.DEFAULT_WRITE_OPTIONS, v);
    const w = u(p, y, v);
    return b && w.then(b, b), w;
  };
  Oe.writeFile = n;
  const u = async (p, y, v = r.DEFAULT_WRITE_OPTIONS) => {
    var b;
    if (o.default.isString(v))
      return u(p, y, { encoding: v });
    const w = Date.now() + ((b = v.timeout) !== null && b !== void 0 ? b : r.DEFAULT_TIMEOUT_ASYNC);
    let _ = null, $ = null, d = null, E = null, R = null;
    try {
      v.schedule && (_ = await v.schedule(p)), $ = await c.default.schedule(p), p = await h.default.realpathAttempt(p) || p, [E, d] = a.default.get(p, v.tmpCreate || a.default.create, v.tmpPurge !== !1);
      const f = r.IS_POSIX && o.default.isUndefined(v.chown), m = o.default.isUndefined(v.mode);
      if (f || m) {
        const P = await h.default.statAttempt(p);
        P && (v = { ...v }, f && (v.chown = { uid: P.uid, gid: P.gid }), m && (v.mode = P.mode));
      }
      const S = e.dirname(p);
      await h.default.mkdirAttempt(S, {
        mode: r.DEFAULT_FOLDER_MODE,
        recursive: !0
      }), R = await h.default.openRetry(w)(E, "w", v.mode || r.DEFAULT_FILE_MODE), v.tmpCreated && v.tmpCreated(E), o.default.isString(y) ? await h.default.writeRetry(w)(R, y, 0, v.encoding || r.DEFAULT_ENCODING) : o.default.isUndefined(y) || await h.default.writeRetry(w)(R, y, 0, y.length, 0), v.fsync !== !1 && (v.fsyncWait !== !1 ? await h.default.fsyncRetry(w)(R) : h.default.fsyncAttempt(R)), await h.default.closeRetry(w)(R), R = null, v.chown && await h.default.chownAttempt(E, v.chown.uid, v.chown.gid), v.mode && await h.default.chmodAttempt(E, v.mode);
      try {
        await h.default.renameRetry(w)(E, p);
      } catch (P) {
        if (P.code !== "ENAMETOOLONG")
          throw P;
        await h.default.renameRetry(w)(E, a.default.truncate(p));
      }
      d(), E = null;
    } finally {
      R && await h.default.closeAttempt(R), E && a.default.purge(E), _ && _(), $ && $();
    }
  }, i = (p, y, v = r.DEFAULT_WRITE_OPTIONS) => {
    var b;
    if (o.default.isString(v))
      return i(p, y, { encoding: v });
    const w = Date.now() + ((b = v.timeout) !== null && b !== void 0 ? b : r.DEFAULT_TIMEOUT_SYNC);
    let _ = null, $ = null, d = null;
    try {
      p = h.default.realpathSyncAttempt(p) || p, [$, _] = a.default.get(p, v.tmpCreate || a.default.create, v.tmpPurge !== !1);
      const E = r.IS_POSIX && o.default.isUndefined(v.chown), R = o.default.isUndefined(v.mode);
      if (E || R) {
        const m = h.default.statSyncAttempt(p);
        m && (v = { ...v }, E && (v.chown = { uid: m.uid, gid: m.gid }), R && (v.mode = m.mode));
      }
      const f = e.dirname(p);
      h.default.mkdirSyncAttempt(f, {
        mode: r.DEFAULT_FOLDER_MODE,
        recursive: !0
      }), d = h.default.openSyncRetry(w)($, "w", v.mode || r.DEFAULT_FILE_MODE), v.tmpCreated && v.tmpCreated($), o.default.isString(y) ? h.default.writeSyncRetry(w)(d, y, 0, v.encoding || r.DEFAULT_ENCODING) : o.default.isUndefined(y) || h.default.writeSyncRetry(w)(d, y, 0, y.length, 0), v.fsync !== !1 && (v.fsyncWait !== !1 ? h.default.fsyncSyncRetry(w)(d) : h.default.fsyncAttempt(d)), h.default.closeSyncRetry(w)(d), d = null, v.chown && h.default.chownSyncAttempt($, v.chown.uid, v.chown.gid), v.mode && h.default.chmodSyncAttempt($, v.mode);
      try {
        h.default.renameSyncRetry(w)($, p);
      } catch (m) {
        if (m.code !== "ENAMETOOLONG")
          throw m;
        h.default.renameSyncRetry(w)($, a.default.truncate(p));
      }
      _(), $ = null;
    } finally {
      d && h.default.closeSyncAttempt(d), $ && a.default.purge($);
    }
  };
  return Oe.writeFileSync = i, Oe;
}
var qt = { exports: {} }, In = {}, Ce = {}, Xe = {}, Tn = {}, jn = {}, An = {}, Si;
function cn() {
  return Si || (Si = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
    class r {
    }
    e._CodeOrName = r, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
    class h extends r {
      constructor(d) {
        if (super(), !e.IDENTIFIER.test(d))
          throw new Error("CodeGen: name must be a valid identifier");
        this.str = d;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        return !1;
      }
      get names() {
        return { [this.str]: 1 };
      }
    }
    e.Name = h;
    class o extends r {
      constructor(d) {
        super(), this._items = typeof d == "string" ? [d] : d;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        if (this._items.length > 1)
          return !1;
        const d = this._items[0];
        return d === "" || d === '""';
      }
      get str() {
        var d;
        return (d = this._str) !== null && d !== void 0 ? d : this._str = this._items.reduce((E, R) => `${E}${R}`, "");
      }
      get names() {
        var d;
        return (d = this._names) !== null && d !== void 0 ? d : this._names = this._items.reduce((E, R) => (R instanceof h && (E[R.str] = (E[R.str] || 0) + 1), E), {});
      }
    }
    e._Code = o, e.nil = new o("");
    function c($, ...d) {
      const E = [$[0]];
      let R = 0;
      for (; R < d.length; )
        s(E, d[R]), E.push($[++R]);
      return new o(E);
    }
    e._ = c;
    const a = new o("+");
    function t($, ...d) {
      const E = [v($[0])];
      let R = 0;
      for (; R < d.length; )
        E.push(a), s(E, d[R]), E.push(a, v($[++R]));
      return n(E), new o(E);
    }
    e.str = t;
    function s($, d) {
      d instanceof o ? $.push(...d._items) : d instanceof h ? $.push(d) : $.push(p(d));
    }
    e.addCodeArg = s;
    function n($) {
      let d = 1;
      for (; d < $.length - 1; ) {
        if ($[d] === a) {
          const E = u($[d - 1], $[d + 1]);
          if (E !== void 0) {
            $.splice(d - 1, 3, E);
            continue;
          }
          $[d++] = "+";
        }
        d++;
      }
    }
    function u($, d) {
      if (d === '""')
        return $;
      if ($ === '""')
        return d;
      if (typeof $ == "string")
        return d instanceof h || $[$.length - 1] !== '"' ? void 0 : typeof d != "string" ? `${$.slice(0, -1)}${d}"` : d[0] === '"' ? $.slice(0, -1) + d.slice(1) : void 0;
      if (typeof d == "string" && d[0] === '"' && !($ instanceof h))
        return `"${$}${d.slice(1)}`;
    }
    function i($, d) {
      return d.emptyStr() ? $ : $.emptyStr() ? d : t`${$}${d}`;
    }
    e.strConcat = i;
    function p($) {
      return typeof $ == "number" || typeof $ == "boolean" || $ === null ? $ : v(Array.isArray($) ? $.join(",") : $);
    }
    function y($) {
      return new o(v($));
    }
    e.stringify = y;
    function v($) {
      return JSON.stringify($).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    }
    e.safeStringify = v;
    function b($) {
      return typeof $ == "string" && e.IDENTIFIER.test($) ? new o(`.${$}`) : c`[${$}]`;
    }
    e.getProperty = b;
    function w($) {
      if (typeof $ == "string" && e.IDENTIFIER.test($))
        return new o(`${$}`);
      throw new Error(`CodeGen: invalid export name: ${$}, use explicit $id name mapping`);
    }
    e.getEsmExportName = w;
    function _($) {
      return new o($.toString());
    }
    e.regexpCode = _;
  })(An)), An;
}
var kn = {}, bi;
function Pi() {
  return bi || (bi = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
    const r = /* @__PURE__ */ cn();
    class h extends Error {
      constructor(u) {
        super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
      }
    }
    var o;
    (function(n) {
      n[n.Started = 0] = "Started", n[n.Completed = 1] = "Completed";
    })(o || (e.UsedValueState = o = {})), e.varKinds = {
      const: new r.Name("const"),
      let: new r.Name("let"),
      var: new r.Name("var")
    };
    class c {
      constructor({ prefixes: u, parent: i } = {}) {
        this._names = {}, this._prefixes = u, this._parent = i;
      }
      toName(u) {
        return u instanceof r.Name ? u : this.name(u);
      }
      name(u) {
        return new r.Name(this._newName(u));
      }
      _newName(u) {
        const i = this._names[u] || this._nameGroup(u);
        return `${u}${i.index++}`;
      }
      _nameGroup(u) {
        var i, p;
        if (!((p = (i = this._parent) === null || i === void 0 ? void 0 : i._prefixes) === null || p === void 0) && p.has(u) || this._prefixes && !this._prefixes.has(u))
          throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
        return this._names[u] = { prefix: u, index: 0 };
      }
    }
    e.Scope = c;
    class a extends r.Name {
      constructor(u, i) {
        super(i), this.prefix = u;
      }
      setValue(u, { property: i, itemIndex: p }) {
        this.value = u, this.scopePath = (0, r._)`.${new r.Name(i)}[${p}]`;
      }
    }
    e.ValueScopeName = a;
    const t = (0, r._)`\n`;
    class s extends c {
      constructor(u) {
        super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? t : r.nil };
      }
      get() {
        return this._scope;
      }
      name(u) {
        return new a(u, this._newName(u));
      }
      value(u, i) {
        var p;
        if (i.ref === void 0)
          throw new Error("CodeGen: ref must be passed in value");
        const y = this.toName(u), { prefix: v } = y, b = (p = i.key) !== null && p !== void 0 ? p : i.ref;
        let w = this._values[v];
        if (w) {
          const d = w.get(b);
          if (d)
            return d;
        } else
          w = this._values[v] = /* @__PURE__ */ new Map();
        w.set(b, y);
        const _ = this._scope[v] || (this._scope[v] = []), $ = _.length;
        return _[$] = i.ref, y.setValue(i, { property: v, itemIndex: $ }), y;
      }
      getValue(u, i) {
        const p = this._values[u];
        if (p)
          return p.get(i);
      }
      scopeRefs(u, i = this._values) {
        return this._reduceValues(i, (p) => {
          if (p.scopePath === void 0)
            throw new Error(`CodeGen: name "${p}" has no value`);
          return (0, r._)`${u}${p.scopePath}`;
        });
      }
      scopeCode(u = this._values, i, p) {
        return this._reduceValues(u, (y) => {
          if (y.value === void 0)
            throw new Error(`CodeGen: name "${y}" has no value`);
          return y.value.code;
        }, i, p);
      }
      _reduceValues(u, i, p = {}, y) {
        let v = r.nil;
        for (const b in u) {
          const w = u[b];
          if (!w)
            continue;
          const _ = p[b] = p[b] || /* @__PURE__ */ new Map();
          w.forEach(($) => {
            if (_.has($))
              return;
            _.set($, o.Started);
            let d = i($);
            if (d) {
              const E = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
              v = (0, r._)`${v}${E} ${$} = ${d};${this.opts._n}`;
            } else if (d = y == null ? void 0 : y($))
              v = (0, r._)`${v}${d}${this.opts._n}`;
            else
              throw new h($);
            _.set($, o.Completed);
          });
        }
        return v;
      }
    }
    e.ValueScope = s;
  })(kn)), kn;
}
var Ri;
function ne() {
  return Ri || (Ri = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
    const r = /* @__PURE__ */ cn(), h = /* @__PURE__ */ Pi();
    var o = /* @__PURE__ */ cn();
    Object.defineProperty(e, "_", { enumerable: !0, get: function() {
      return o._;
    } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
      return o.str;
    } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
      return o.strConcat;
    } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
      return o.nil;
    } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
      return o.getProperty;
    } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
      return o.stringify;
    } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
      return o.regexpCode;
    } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
      return o.Name;
    } });
    var c = /* @__PURE__ */ Pi();
    Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
      return c.Scope;
    } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
      return c.ValueScope;
    } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
      return c.ValueScopeName;
    } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
      return c.varKinds;
    } }), e.operators = {
      GT: new r._Code(">"),
      GTE: new r._Code(">="),
      LT: new r._Code("<"),
      LTE: new r._Code("<="),
      EQ: new r._Code("==="),
      NEQ: new r._Code("!=="),
      NOT: new r._Code("!"),
      OR: new r._Code("||"),
      AND: new r._Code("&&"),
      ADD: new r._Code("+")
    };
    class a {
      optimizeNodes() {
        return this;
      }
      optimizeNames(l, g) {
        return this;
      }
    }
    class t extends a {
      constructor(l, g, T) {
        super(), this.varKind = l, this.name = g, this.rhs = T;
      }
      render({ es5: l, _n: g }) {
        const T = l ? h.varKinds.var : this.varKind, U = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
        return `${T} ${this.name}${U};` + g;
      }
      optimizeNames(l, g) {
        if (l[this.name.str])
          return this.rhs && (this.rhs = B(this.rhs, l, g)), this;
      }
      get names() {
        return this.rhs instanceof r._CodeOrName ? this.rhs.names : {};
      }
    }
    class s extends a {
      constructor(l, g, T) {
        super(), this.lhs = l, this.rhs = g, this.sideEffects = T;
      }
      render({ _n: l }) {
        return `${this.lhs} = ${this.rhs};` + l;
      }
      optimizeNames(l, g) {
        if (!(this.lhs instanceof r.Name && !l[this.lhs.str] && !this.sideEffects))
          return this.rhs = B(this.rhs, l, g), this;
      }
      get names() {
        const l = this.lhs instanceof r.Name ? {} : { ...this.lhs.names };
        return G(l, this.rhs);
      }
    }
    class n extends s {
      constructor(l, g, T, U) {
        super(l, T, U), this.op = g;
      }
      render({ _n: l }) {
        return `${this.lhs} ${this.op}= ${this.rhs};` + l;
      }
    }
    class u extends a {
      constructor(l) {
        super(), this.label = l, this.names = {};
      }
      render({ _n: l }) {
        return `${this.label}:` + l;
      }
    }
    class i extends a {
      constructor(l) {
        super(), this.label = l, this.names = {};
      }
      render({ _n: l }) {
        return `break${this.label ? ` ${this.label}` : ""};` + l;
      }
    }
    class p extends a {
      constructor(l) {
        super(), this.error = l;
      }
      render({ _n: l }) {
        return `throw ${this.error};` + l;
      }
      get names() {
        return this.error.names;
      }
    }
    class y extends a {
      constructor(l) {
        super(), this.code = l;
      }
      render({ _n: l }) {
        return `${this.code};` + l;
      }
      optimizeNodes() {
        return `${this.code}` ? this : void 0;
      }
      optimizeNames(l, g) {
        return this.code = B(this.code, l, g), this;
      }
      get names() {
        return this.code instanceof r._CodeOrName ? this.code.names : {};
      }
    }
    class v extends a {
      constructor(l = []) {
        super(), this.nodes = l;
      }
      render(l) {
        return this.nodes.reduce((g, T) => g + T.render(l), "");
      }
      optimizeNodes() {
        const { nodes: l } = this;
        let g = l.length;
        for (; g--; ) {
          const T = l[g].optimizeNodes();
          Array.isArray(T) ? l.splice(g, 1, ...T) : T ? l[g] = T : l.splice(g, 1);
        }
        return l.length > 0 ? this : void 0;
      }
      optimizeNames(l, g) {
        const { nodes: T } = this;
        let U = T.length;
        for (; U--; ) {
          const z = T[U];
          z.optimizeNames(l, g) || (X(l, z.names), T.splice(U, 1));
        }
        return T.length > 0 ? this : void 0;
      }
      get names() {
        return this.nodes.reduce((l, g) => F(l, g.names), {});
      }
    }
    class b extends v {
      render(l) {
        return "{" + l._n + super.render(l) + "}" + l._n;
      }
    }
    class w extends v {
    }
    class _ extends b {
    }
    _.kind = "else";
    class $ extends b {
      constructor(l, g) {
        super(g), this.condition = l;
      }
      render(l) {
        let g = `if(${this.condition})` + super.render(l);
        return this.else && (g += "else " + this.else.render(l)), g;
      }
      optimizeNodes() {
        super.optimizeNodes();
        const l = this.condition;
        if (l === !0)
          return this.nodes;
        let g = this.else;
        if (g) {
          const T = g.optimizeNodes();
          g = this.else = Array.isArray(T) ? new _(T) : T;
        }
        if (g)
          return l === !1 ? g instanceof $ ? g : g.nodes : this.nodes.length ? this : new $(Q(l), g instanceof $ ? [g] : g.nodes);
        if (!(l === !1 || !this.nodes.length))
          return this;
      }
      optimizeNames(l, g) {
        var T;
        if (this.else = (T = this.else) === null || T === void 0 ? void 0 : T.optimizeNames(l, g), !!(super.optimizeNames(l, g) || this.else))
          return this.condition = B(this.condition, l, g), this;
      }
      get names() {
        const l = super.names;
        return G(l, this.condition), this.else && F(l, this.else.names), l;
      }
    }
    $.kind = "if";
    class d extends b {
    }
    d.kind = "for";
    class E extends d {
      constructor(l) {
        super(), this.iteration = l;
      }
      render(l) {
        return `for(${this.iteration})` + super.render(l);
      }
      optimizeNames(l, g) {
        if (super.optimizeNames(l, g))
          return this.iteration = B(this.iteration, l, g), this;
      }
      get names() {
        return F(super.names, this.iteration.names);
      }
    }
    class R extends d {
      constructor(l, g, T, U) {
        super(), this.varKind = l, this.name = g, this.from = T, this.to = U;
      }
      render(l) {
        const g = l.es5 ? h.varKinds.var : this.varKind, { name: T, from: U, to: z } = this;
        return `for(${g} ${T}=${U}; ${T}<${z}; ${T}++)` + super.render(l);
      }
      get names() {
        const l = G(super.names, this.from);
        return G(l, this.to);
      }
    }
    class f extends d {
      constructor(l, g, T, U) {
        super(), this.loop = l, this.varKind = g, this.name = T, this.iterable = U;
      }
      render(l) {
        return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(l);
      }
      optimizeNames(l, g) {
        if (super.optimizeNames(l, g))
          return this.iterable = B(this.iterable, l, g), this;
      }
      get names() {
        return F(super.names, this.iterable.names);
      }
    }
    class m extends b {
      constructor(l, g, T) {
        super(), this.name = l, this.args = g, this.async = T;
      }
      render(l) {
        return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(l);
      }
    }
    m.kind = "func";
    class S extends v {
      render(l) {
        return "return " + super.render(l);
      }
    }
    S.kind = "return";
    class P extends b {
      render(l) {
        let g = "try" + super.render(l);
        return this.catch && (g += this.catch.render(l)), this.finally && (g += this.finally.render(l)), g;
      }
      optimizeNodes() {
        var l, g;
        return super.optimizeNodes(), (l = this.catch) === null || l === void 0 || l.optimizeNodes(), (g = this.finally) === null || g === void 0 || g.optimizeNodes(), this;
      }
      optimizeNames(l, g) {
        var T, U;
        return super.optimizeNames(l, g), (T = this.catch) === null || T === void 0 || T.optimizeNames(l, g), (U = this.finally) === null || U === void 0 || U.optimizeNames(l, g), this;
      }
      get names() {
        const l = super.names;
        return this.catch && F(l, this.catch.names), this.finally && F(l, this.finally.names), l;
      }
    }
    class A extends b {
      constructor(l) {
        super(), this.error = l;
      }
      render(l) {
        return `catch(${this.error})` + super.render(l);
      }
    }
    A.kind = "catch";
    class C extends b {
      render(l) {
        return "finally" + super.render(l);
      }
    }
    C.kind = "finally";
    class D {
      constructor(l, g = {}) {
        this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...g, _n: g.lines ? `
` : "" }, this._extScope = l, this._scope = new h.Scope({ parent: l }), this._nodes = [new w()];
      }
      toString() {
        return this._root.render(this.opts);
      }
      // returns unique name in the internal scope
      name(l) {
        return this._scope.name(l);
      }
      // reserves unique name in the external scope
      scopeName(l) {
        return this._extScope.name(l);
      }
      // reserves unique name in the external scope and assigns value to it
      scopeValue(l, g) {
        const T = this._extScope.value(l, g);
        return (this._values[T.prefix] || (this._values[T.prefix] = /* @__PURE__ */ new Set())).add(T), T;
      }
      getScopeValue(l, g) {
        return this._extScope.getValue(l, g);
      }
      // return code that assigns values in the external scope to the names that are used internally
      // (same names that were returned by gen.scopeName or gen.scopeValue)
      scopeRefs(l) {
        return this._extScope.scopeRefs(l, this._values);
      }
      scopeCode() {
        return this._extScope.scopeCode(this._values);
      }
      _def(l, g, T, U) {
        const z = this._scope.toName(g);
        return T !== void 0 && U && (this._constants[z.str] = T), this._leafNode(new t(l, z, T)), z;
      }
      // `const` declaration (`var` in es5 mode)
      const(l, g, T) {
        return this._def(h.varKinds.const, l, g, T);
      }
      // `let` declaration with optional assignment (`var` in es5 mode)
      let(l, g, T) {
        return this._def(h.varKinds.let, l, g, T);
      }
      // `var` declaration with optional assignment
      var(l, g, T) {
        return this._def(h.varKinds.var, l, g, T);
      }
      // assignment code
      assign(l, g, T) {
        return this._leafNode(new s(l, g, T));
      }
      // `+=` code
      add(l, g) {
        return this._leafNode(new n(l, e.operators.ADD, g));
      }
      // appends passed SafeExpr to code or executes Block
      code(l) {
        return typeof l == "function" ? l() : l !== r.nil && this._leafNode(new y(l)), this;
      }
      // returns code for object literal for the passed argument list of key-value pairs
      object(...l) {
        const g = ["{"];
        for (const [T, U] of l)
          g.length > 1 && g.push(","), g.push(T), (T !== U || this.opts.es5) && (g.push(":"), (0, r.addCodeArg)(g, U));
        return g.push("}"), new r._Code(g);
      }
      // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
      if(l, g, T) {
        if (this._blockNode(new $(l)), g && T)
          this.code(g).else().code(T).endIf();
        else if (g)
          this.code(g).endIf();
        else if (T)
          throw new Error('CodeGen: "else" body without "then" body');
        return this;
      }
      // `else if` clause - invalid without `if` or after `else` clauses
      elseIf(l) {
        return this._elseNode(new $(l));
      }
      // `else` clause - only valid after `if` or `else if` clauses
      else() {
        return this._elseNode(new _());
      }
      // end `if` statement (needed if gen.if was used only with condition)
      endIf() {
        return this._endBlockNode($, _);
      }
      _for(l, g) {
        return this._blockNode(l), g && this.code(g).endFor(), this;
      }
      // a generic `for` clause (or statement if `forBody` is passed)
      for(l, g) {
        return this._for(new E(l), g);
      }
      // `for` statement for a range of values
      forRange(l, g, T, U, z = this.opts.es5 ? h.varKinds.var : h.varKinds.let) {
        const J = this._scope.toName(l);
        return this._for(new R(z, J, g, T), () => U(J));
      }
      // `for-of` statement (in es5 mode replace with a normal for loop)
      forOf(l, g, T, U = h.varKinds.const) {
        const z = this._scope.toName(l);
        if (this.opts.es5) {
          const J = g instanceof r.Name ? g : this.var("_arr", g);
          return this.forRange("_i", 0, (0, r._)`${J}.length`, (Y) => {
            this.var(z, (0, r._)`${J}[${Y}]`), T(z);
          });
        }
        return this._for(new f("of", U, z, g), () => T(z));
      }
      // `for-in` statement.
      // With option `ownProperties` replaced with a `for-of` loop for object keys
      forIn(l, g, T, U = this.opts.es5 ? h.varKinds.var : h.varKinds.const) {
        if (this.opts.ownProperties)
          return this.forOf(l, (0, r._)`Object.keys(${g})`, T);
        const z = this._scope.toName(l);
        return this._for(new f("in", U, z, g), () => T(z));
      }
      // end `for` loop
      endFor() {
        return this._endBlockNode(d);
      }
      // `label` statement
      label(l) {
        return this._leafNode(new u(l));
      }
      // `break` statement
      break(l) {
        return this._leafNode(new i(l));
      }
      // `return` statement
      return(l) {
        const g = new S();
        if (this._blockNode(g), this.code(l), g.nodes.length !== 1)
          throw new Error('CodeGen: "return" should have one node');
        return this._endBlockNode(S);
      }
      // `try` statement
      try(l, g, T) {
        if (!g && !T)
          throw new Error('CodeGen: "try" without "catch" and "finally"');
        const U = new P();
        if (this._blockNode(U), this.code(l), g) {
          const z = this.name("e");
          this._currNode = U.catch = new A(z), g(z);
        }
        return T && (this._currNode = U.finally = new C(), this.code(T)), this._endBlockNode(A, C);
      }
      // `throw` statement
      throw(l) {
        return this._leafNode(new p(l));
      }
      // start self-balancing block
      block(l, g) {
        return this._blockStarts.push(this._nodes.length), l && this.code(l).endBlock(g), this;
      }
      // end the current self-balancing block
      endBlock(l) {
        const g = this._blockStarts.pop();
        if (g === void 0)
          throw new Error("CodeGen: not in self-balancing block");
        const T = this._nodes.length - g;
        if (T < 0 || l !== void 0 && T !== l)
          throw new Error(`CodeGen: wrong number of nodes: ${T} vs ${l} expected`);
        return this._nodes.length = g, this;
      }
      // `function` heading (or definition if funcBody is passed)
      func(l, g = r.nil, T, U) {
        return this._blockNode(new m(l, g, T)), U && this.code(U).endFunc(), this;
      }
      // end function definition
      endFunc() {
        return this._endBlockNode(m);
      }
      optimize(l = 1) {
        for (; l-- > 0; )
          this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
      }
      _leafNode(l) {
        return this._currNode.nodes.push(l), this;
      }
      _blockNode(l) {
        this._currNode.nodes.push(l), this._nodes.push(l);
      }
      _endBlockNode(l, g) {
        const T = this._currNode;
        if (T instanceof l || g && T instanceof g)
          return this._nodes.pop(), this;
        throw new Error(`CodeGen: not in block "${g ? `${l.kind}/${g.kind}` : l.kind}"`);
      }
      _elseNode(l) {
        const g = this._currNode;
        if (!(g instanceof $))
          throw new Error('CodeGen: "else" without "if"');
        return this._currNode = g.else = l, this;
      }
      get _root() {
        return this._nodes[0];
      }
      get _currNode() {
        const l = this._nodes;
        return l[l.length - 1];
      }
      set _currNode(l) {
        const g = this._nodes;
        g[g.length - 1] = l;
      }
    }
    e.CodeGen = D;
    function F(N, l) {
      for (const g in l)
        N[g] = (N[g] || 0) + (l[g] || 0);
      return N;
    }
    function G(N, l) {
      return l instanceof r._CodeOrName ? F(N, l.names) : N;
    }
    function B(N, l, g) {
      if (N instanceof r.Name)
        return T(N);
      if (!U(N))
        return N;
      return new r._Code(N._items.reduce((z, J) => (J instanceof r.Name && (J = T(J)), J instanceof r._Code ? z.push(...J._items) : z.push(J), z), []));
      function T(z) {
        const J = g[z.str];
        return J === void 0 || l[z.str] !== 1 ? z : (delete l[z.str], J);
      }
      function U(z) {
        return z instanceof r._Code && z._items.some((J) => J instanceof r.Name && l[J.str] === 1 && g[J.str] !== void 0);
      }
    }
    function X(N, l) {
      for (const g in l)
        N[g] = (N[g] || 0) - (l[g] || 0);
    }
    function Q(N) {
      return typeof N == "boolean" || typeof N == "number" || N === null ? !N : (0, r._)`!${q(N)}`;
    }
    e.not = Q;
    const x = O(e.operators.AND);
    function M(...N) {
      return N.reduce(x);
    }
    e.and = M;
    const K = O(e.operators.OR);
    function j(...N) {
      return N.reduce(K);
    }
    e.or = j;
    function O(N) {
      return (l, g) => l === r.nil ? g : g === r.nil ? l : (0, r._)`${q(l)} ${N} ${q(g)}`;
    }
    function q(N) {
      return N instanceof r.Name ? N : (0, r._)`(${N})`;
    }
  })(jn)), jn;
}
var ee = {}, Oi;
function ie() {
  if (Oi) return ee;
  Oi = 1, Object.defineProperty(ee, "__esModule", { value: !0 }), ee.checkStrictMode = ee.getErrorPath = ee.Type = ee.useFunc = ee.setEvaluated = ee.evaluatedPropsToName = ee.mergeEvaluated = ee.eachItem = ee.unescapeJsonPointer = ee.escapeJsonPointer = ee.escapeFragment = ee.unescapeFragment = ee.schemaRefOrVal = ee.schemaHasRulesButRef = ee.schemaHasRules = ee.checkUnknownRules = ee.alwaysValidSchema = ee.toHash = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ cn();
  function h(f) {
    const m = {};
    for (const S of f)
      m[S] = !0;
    return m;
  }
  ee.toHash = h;
  function o(f, m) {
    return typeof m == "boolean" ? m : Object.keys(m).length === 0 ? !0 : (c(f, m), !a(m, f.self.RULES.all));
  }
  ee.alwaysValidSchema = o;
  function c(f, m = f.schema) {
    const { opts: S, self: P } = f;
    if (!S.strictSchema || typeof m == "boolean")
      return;
    const A = P.RULES.keywords;
    for (const C in m)
      A[C] || R(f, `unknown keyword: "${C}"`);
  }
  ee.checkUnknownRules = c;
  function a(f, m) {
    if (typeof f == "boolean")
      return !f;
    for (const S in f)
      if (m[S])
        return !0;
    return !1;
  }
  ee.schemaHasRules = a;
  function t(f, m) {
    if (typeof f == "boolean")
      return !f;
    for (const S in f)
      if (S !== "$ref" && m.all[S])
        return !0;
    return !1;
  }
  ee.schemaHasRulesButRef = t;
  function s({ topSchemaRef: f, schemaPath: m }, S, P, A) {
    if (!A) {
      if (typeof S == "number" || typeof S == "boolean")
        return S;
      if (typeof S == "string")
        return (0, e._)`${S}`;
    }
    return (0, e._)`${f}${m}${(0, e.getProperty)(P)}`;
  }
  ee.schemaRefOrVal = s;
  function n(f) {
    return p(decodeURIComponent(f));
  }
  ee.unescapeFragment = n;
  function u(f) {
    return encodeURIComponent(i(f));
  }
  ee.escapeFragment = u;
  function i(f) {
    return typeof f == "number" ? `${f}` : f.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  ee.escapeJsonPointer = i;
  function p(f) {
    return f.replace(/~1/g, "/").replace(/~0/g, "~");
  }
  ee.unescapeJsonPointer = p;
  function y(f, m) {
    if (Array.isArray(f))
      for (const S of f)
        m(S);
    else
      m(f);
  }
  ee.eachItem = y;
  function v({ mergeNames: f, mergeToName: m, mergeValues: S, resultToName: P }) {
    return (A, C, D, F) => {
      const G = D === void 0 ? C : D instanceof e.Name ? (C instanceof e.Name ? f(A, C, D) : m(A, C, D), D) : C instanceof e.Name ? (m(A, D, C), C) : S(C, D);
      return F === e.Name && !(G instanceof e.Name) ? P(A, G) : G;
    };
  }
  ee.mergeEvaluated = {
    props: v({
      mergeNames: (f, m, S) => f.if((0, e._)`${S} !== true && ${m} !== undefined`, () => {
        f.if((0, e._)`${m} === true`, () => f.assign(S, !0), () => f.assign(S, (0, e._)`${S} || {}`).code((0, e._)`Object.assign(${S}, ${m})`));
      }),
      mergeToName: (f, m, S) => f.if((0, e._)`${S} !== true`, () => {
        m === !0 ? f.assign(S, !0) : (f.assign(S, (0, e._)`${S} || {}`), w(f, S, m));
      }),
      mergeValues: (f, m) => f === !0 ? !0 : { ...f, ...m },
      resultToName: b
    }),
    items: v({
      mergeNames: (f, m, S) => f.if((0, e._)`${S} !== true && ${m} !== undefined`, () => f.assign(S, (0, e._)`${m} === true ? true : ${S} > ${m} ? ${S} : ${m}`)),
      mergeToName: (f, m, S) => f.if((0, e._)`${S} !== true`, () => f.assign(S, m === !0 ? !0 : (0, e._)`${S} > ${m} ? ${S} : ${m}`)),
      mergeValues: (f, m) => f === !0 ? !0 : Math.max(f, m),
      resultToName: (f, m) => f.var("items", m)
    })
  };
  function b(f, m) {
    if (m === !0)
      return f.var("props", !0);
    const S = f.var("props", (0, e._)`{}`);
    return m !== void 0 && w(f, S, m), S;
  }
  ee.evaluatedPropsToName = b;
  function w(f, m, S) {
    Object.keys(S).forEach((P) => f.assign((0, e._)`${m}${(0, e.getProperty)(P)}`, !0));
  }
  ee.setEvaluated = w;
  const _ = {};
  function $(f, m) {
    return f.scopeValue("func", {
      ref: m,
      code: _[m.code] || (_[m.code] = new r._Code(m.code))
    });
  }
  ee.useFunc = $;
  var d;
  (function(f) {
    f[f.Num = 0] = "Num", f[f.Str = 1] = "Str";
  })(d || (ee.Type = d = {}));
  function E(f, m, S) {
    if (f instanceof e.Name) {
      const P = m === d.Num;
      return S ? P ? (0, e._)`"[" + ${f} + "]"` : (0, e._)`"['" + ${f} + "']"` : P ? (0, e._)`"/" + ${f}` : (0, e._)`"/" + ${f}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
    }
    return S ? (0, e.getProperty)(f).toString() : "/" + i(f);
  }
  ee.getErrorPath = E;
  function R(f, m, S = f.opts.strictSchema) {
    if (S) {
      if (m = `strict mode: ${m}`, S === !0)
        throw new Error(m);
      f.self.logger.warn(m);
    }
  }
  return ee.checkStrictMode = R, ee;
}
var Ct = {}, Ni;
function Ke() {
  if (Ni) return Ct;
  Ni = 1, Object.defineProperty(Ct, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = {
    // validation function arguments
    data: new e.Name("data"),
    // data passed to validation function
    // args passed from referencing schema
    valCxt: new e.Name("valCxt"),
    // validation/data context - should not be used directly, it is destructured to the names below
    instancePath: new e.Name("instancePath"),
    parentData: new e.Name("parentData"),
    parentDataProperty: new e.Name("parentDataProperty"),
    rootData: new e.Name("rootData"),
    // root data - same as the data passed to the first/top validation function
    dynamicAnchors: new e.Name("dynamicAnchors"),
    // used to support recursiveRef and dynamicRef
    // function scoped variables
    vErrors: new e.Name("vErrors"),
    // null or array of validation errors
    errors: new e.Name("errors"),
    // counter of validation errors
    this: new e.Name("this"),
    // "globals"
    self: new e.Name("self"),
    scope: new e.Name("scope"),
    // JTD serialize/parse name for JSON string and position
    json: new e.Name("json"),
    jsonPos: new e.Name("jsonPos"),
    jsonLen: new e.Name("jsonLen"),
    jsonPart: new e.Name("jsonPart")
  };
  return Ct.default = r, Ct;
}
var Ii;
function dn() {
  return Ii || (Ii = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
    const r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ ie(), o = /* @__PURE__ */ Ke();
    e.keywordError = {
      message: ({ keyword: _ }) => (0, r.str)`must pass "${_}" keyword validation`
    }, e.keyword$DataError = {
      message: ({ keyword: _, schemaType: $ }) => $ ? (0, r.str)`"${_}" keyword must be ${$} ($data)` : (0, r.str)`"${_}" keyword is invalid ($data)`
    };
    function c(_, $ = e.keywordError, d, E) {
      const { it: R } = _, { gen: f, compositeRule: m, allErrors: S } = R, P = p(_, $, d);
      E ?? (m || S) ? n(f, P) : u(R, (0, r._)`[${P}]`);
    }
    e.reportError = c;
    function a(_, $ = e.keywordError, d) {
      const { it: E } = _, { gen: R, compositeRule: f, allErrors: m } = E, S = p(_, $, d);
      n(R, S), f || m || u(E, o.default.vErrors);
    }
    e.reportExtraError = a;
    function t(_, $) {
      _.assign(o.default.errors, $), _.if((0, r._)`${o.default.vErrors} !== null`, () => _.if($, () => _.assign((0, r._)`${o.default.vErrors}.length`, $), () => _.assign(o.default.vErrors, null)));
    }
    e.resetErrorsCount = t;
    function s({ gen: _, keyword: $, schemaValue: d, data: E, errsCount: R, it: f }) {
      if (R === void 0)
        throw new Error("ajv implementation error");
      const m = _.name("err");
      _.forRange("i", R, o.default.errors, (S) => {
        _.const(m, (0, r._)`${o.default.vErrors}[${S}]`), _.if((0, r._)`${m}.instancePath === undefined`, () => _.assign((0, r._)`${m}.instancePath`, (0, r.strConcat)(o.default.instancePath, f.errorPath))), _.assign((0, r._)`${m}.schemaPath`, (0, r.str)`${f.errSchemaPath}/${$}`), f.opts.verbose && (_.assign((0, r._)`${m}.schema`, d), _.assign((0, r._)`${m}.data`, E));
      });
    }
    e.extendErrors = s;
    function n(_, $) {
      const d = _.const("err", $);
      _.if((0, r._)`${o.default.vErrors} === null`, () => _.assign(o.default.vErrors, (0, r._)`[${d}]`), (0, r._)`${o.default.vErrors}.push(${d})`), _.code((0, r._)`${o.default.errors}++`);
    }
    function u(_, $) {
      const { gen: d, validateName: E, schemaEnv: R } = _;
      R.$async ? d.throw((0, r._)`new ${_.ValidationError}(${$})`) : (d.assign((0, r._)`${E}.errors`, $), d.return(!1));
    }
    const i = {
      keyword: new r.Name("keyword"),
      schemaPath: new r.Name("schemaPath"),
      // also used in JTD errors
      params: new r.Name("params"),
      propertyName: new r.Name("propertyName"),
      message: new r.Name("message"),
      schema: new r.Name("schema"),
      parentSchema: new r.Name("parentSchema")
    };
    function p(_, $, d) {
      const { createErrors: E } = _.it;
      return E === !1 ? (0, r._)`{}` : y(_, $, d);
    }
    function y(_, $, d = {}) {
      const { gen: E, it: R } = _, f = [
        v(R, d),
        b(_, d)
      ];
      return w(_, $, f), E.object(...f);
    }
    function v({ errorPath: _ }, { instancePath: $ }) {
      const d = $ ? (0, r.str)`${_}${(0, h.getErrorPath)($, h.Type.Str)}` : _;
      return [o.default.instancePath, (0, r.strConcat)(o.default.instancePath, d)];
    }
    function b({ keyword: _, it: { errSchemaPath: $ } }, { schemaPath: d, parentSchema: E }) {
      let R = E ? $ : (0, r.str)`${$}/${_}`;
      return d && (R = (0, r.str)`${R}${(0, h.getErrorPath)(d, h.Type.Str)}`), [i.schemaPath, R];
    }
    function w(_, { params: $, message: d }, E) {
      const { keyword: R, data: f, schemaValue: m, it: S } = _, { opts: P, propertyName: A, topSchemaRef: C, schemaPath: D } = S;
      E.push([i.keyword, R], [i.params, typeof $ == "function" ? $(_) : $ || (0, r._)`{}`]), P.messages && E.push([i.message, typeof d == "function" ? d(_) : d]), P.verbose && E.push([i.schema, m], [i.parentSchema, (0, r._)`${C}${D}`], [o.default.data, f]), A && E.push([i.propertyName, A]);
    }
  })(Tn)), Tn;
}
var Ti;
function zu() {
  if (Ti) return Xe;
  Ti = 1, Object.defineProperty(Xe, "__esModule", { value: !0 }), Xe.boolOrEmptySchema = Xe.topBoolOrEmptySchema = void 0;
  const e = /* @__PURE__ */ dn(), r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ Ke(), o = {
    message: "boolean schema is false"
  };
  function c(s) {
    const { gen: n, schema: u, validateName: i } = s;
    u === !1 ? t(s, !1) : typeof u == "object" && u.$async === !0 ? n.return(h.default.data) : (n.assign((0, r._)`${i}.errors`, null), n.return(!0));
  }
  Xe.topBoolOrEmptySchema = c;
  function a(s, n) {
    const { gen: u, schema: i } = s;
    i === !1 ? (u.var(n, !1), t(s)) : u.var(n, !0);
  }
  Xe.boolOrEmptySchema = a;
  function t(s, n) {
    const { gen: u, data: i } = s, p = {
      gen: u,
      keyword: "false schema",
      data: i,
      schema: !1,
      schemaCode: !1,
      schemaValue: !1,
      params: {},
      it: s
    };
    (0, e.reportError)(p, o, void 0, n);
  }
  return Xe;
}
var ye = {}, Ye = {}, ji;
function eu() {
  if (ji) return Ye;
  ji = 1, Object.defineProperty(Ye, "__esModule", { value: !0 }), Ye.getRules = Ye.isJSONType = void 0;
  const e = ["string", "number", "integer", "boolean", "null", "object", "array"], r = new Set(e);
  function h(c) {
    return typeof c == "string" && r.has(c);
  }
  Ye.isJSONType = h;
  function o() {
    const c = {
      number: { type: "number", rules: [] },
      string: { type: "string", rules: [] },
      array: { type: "array", rules: [] },
      object: { type: "object", rules: [] }
    };
    return {
      types: { ...c, integer: !0, boolean: !0, null: !0 },
      rules: [{ rules: [] }, c.number, c.string, c.array, c.object],
      post: { rules: [] },
      all: {},
      keywords: {}
    };
  }
  return Ye.getRules = o, Ye;
}
var De = {}, Ai;
function tu() {
  if (Ai) return De;
  Ai = 1, Object.defineProperty(De, "__esModule", { value: !0 }), De.shouldUseRule = De.shouldUseGroup = De.schemaHasRulesForType = void 0;
  function e({ schema: o, self: c }, a) {
    const t = c.RULES.types[a];
    return t && t !== !0 && r(o, t);
  }
  De.schemaHasRulesForType = e;
  function r(o, c) {
    return c.rules.some((a) => h(o, a));
  }
  De.shouldUseGroup = r;
  function h(o, c) {
    var a;
    return o[c.keyword] !== void 0 || ((a = c.definition.implements) === null || a === void 0 ? void 0 : a.some((t) => o[t] !== void 0));
  }
  return De.shouldUseRule = h, De;
}
var ki;
function un() {
  if (ki) return ye;
  ki = 1, Object.defineProperty(ye, "__esModule", { value: !0 }), ye.reportTypeError = ye.checkDataTypes = ye.checkDataType = ye.coerceAndCheckDataType = ye.getJSONTypes = ye.getSchemaTypes = ye.DataType = void 0;
  const e = /* @__PURE__ */ eu(), r = /* @__PURE__ */ tu(), h = /* @__PURE__ */ dn(), o = /* @__PURE__ */ ne(), c = /* @__PURE__ */ ie();
  var a;
  (function(d) {
    d[d.Correct = 0] = "Correct", d[d.Wrong = 1] = "Wrong";
  })(a || (ye.DataType = a = {}));
  function t(d) {
    const E = s(d.type);
    if (E.includes("null")) {
      if (d.nullable === !1)
        throw new Error("type: null contradicts nullable: false");
    } else {
      if (!E.length && d.nullable !== void 0)
        throw new Error('"nullable" cannot be used without "type"');
      d.nullable === !0 && E.push("null");
    }
    return E;
  }
  ye.getSchemaTypes = t;
  function s(d) {
    const E = Array.isArray(d) ? d : d ? [d] : [];
    if (E.every(e.isJSONType))
      return E;
    throw new Error("type must be JSONType or JSONType[]: " + E.join(","));
  }
  ye.getJSONTypes = s;
  function n(d, E) {
    const { gen: R, data: f, opts: m } = d, S = i(E, m.coerceTypes), P = E.length > 0 && !(S.length === 0 && E.length === 1 && (0, r.schemaHasRulesForType)(d, E[0]));
    if (P) {
      const A = b(E, f, m.strictNumbers, a.Wrong);
      R.if(A, () => {
        S.length ? p(d, E, S) : _(d);
      });
    }
    return P;
  }
  ye.coerceAndCheckDataType = n;
  const u = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
  function i(d, E) {
    return E ? d.filter((R) => u.has(R) || E === "array" && R === "array") : [];
  }
  function p(d, E, R) {
    const { gen: f, data: m, opts: S } = d, P = f.let("dataType", (0, o._)`typeof ${m}`), A = f.let("coerced", (0, o._)`undefined`);
    S.coerceTypes === "array" && f.if((0, o._)`${P} == 'object' && Array.isArray(${m}) && ${m}.length == 1`, () => f.assign(m, (0, o._)`${m}[0]`).assign(P, (0, o._)`typeof ${m}`).if(b(E, m, S.strictNumbers), () => f.assign(A, m))), f.if((0, o._)`${A} !== undefined`);
    for (const D of R)
      (u.has(D) || D === "array" && S.coerceTypes === "array") && C(D);
    f.else(), _(d), f.endIf(), f.if((0, o._)`${A} !== undefined`, () => {
      f.assign(m, A), y(d, A);
    });
    function C(D) {
      switch (D) {
        case "string":
          f.elseIf((0, o._)`${P} == "number" || ${P} == "boolean"`).assign(A, (0, o._)`"" + ${m}`).elseIf((0, o._)`${m} === null`).assign(A, (0, o._)`""`);
          return;
        case "number":
          f.elseIf((0, o._)`${P} == "boolean" || ${m} === null
              || (${P} == "string" && ${m} && ${m} == +${m})`).assign(A, (0, o._)`+${m}`);
          return;
        case "integer":
          f.elseIf((0, o._)`${P} === "boolean" || ${m} === null
              || (${P} === "string" && ${m} && ${m} == +${m} && !(${m} % 1))`).assign(A, (0, o._)`+${m}`);
          return;
        case "boolean":
          f.elseIf((0, o._)`${m} === "false" || ${m} === 0 || ${m} === null`).assign(A, !1).elseIf((0, o._)`${m} === "true" || ${m} === 1`).assign(A, !0);
          return;
        case "null":
          f.elseIf((0, o._)`${m} === "" || ${m} === 0 || ${m} === false`), f.assign(A, null);
          return;
        case "array":
          f.elseIf((0, o._)`${P} === "string" || ${P} === "number"
              || ${P} === "boolean" || ${m} === null`).assign(A, (0, o._)`[${m}]`);
      }
    }
  }
  function y({ gen: d, parentData: E, parentDataProperty: R }, f) {
    d.if((0, o._)`${E} !== undefined`, () => d.assign((0, o._)`${E}[${R}]`, f));
  }
  function v(d, E, R, f = a.Correct) {
    const m = f === a.Correct ? o.operators.EQ : o.operators.NEQ;
    let S;
    switch (d) {
      case "null":
        return (0, o._)`${E} ${m} null`;
      case "array":
        S = (0, o._)`Array.isArray(${E})`;
        break;
      case "object":
        S = (0, o._)`${E} && typeof ${E} == "object" && !Array.isArray(${E})`;
        break;
      case "integer":
        S = P((0, o._)`!(${E} % 1) && !isNaN(${E})`);
        break;
      case "number":
        S = P();
        break;
      default:
        return (0, o._)`typeof ${E} ${m} ${d}`;
    }
    return f === a.Correct ? S : (0, o.not)(S);
    function P(A = o.nil) {
      return (0, o.and)((0, o._)`typeof ${E} == "number"`, A, R ? (0, o._)`isFinite(${E})` : o.nil);
    }
  }
  ye.checkDataType = v;
  function b(d, E, R, f) {
    if (d.length === 1)
      return v(d[0], E, R, f);
    let m;
    const S = (0, c.toHash)(d);
    if (S.array && S.object) {
      const P = (0, o._)`typeof ${E} != "object"`;
      m = S.null ? P : (0, o._)`!${E} || ${P}`, delete S.null, delete S.array, delete S.object;
    } else
      m = o.nil;
    S.number && delete S.integer;
    for (const P in S)
      m = (0, o.and)(m, v(P, E, R, f));
    return m;
  }
  ye.checkDataTypes = b;
  const w = {
    message: ({ schema: d }) => `must be ${d}`,
    params: ({ schema: d, schemaValue: E }) => typeof d == "string" ? (0, o._)`{type: ${d}}` : (0, o._)`{type: ${E}}`
  };
  function _(d) {
    const E = $(d);
    (0, h.reportError)(E, w);
  }
  ye.reportTypeError = _;
  function $(d) {
    const { gen: E, data: R, schema: f } = d, m = (0, c.schemaRefOrVal)(d, f, "type");
    return {
      gen: E,
      keyword: "type",
      data: R,
      schema: f.type,
      schemaCode: m,
      schemaValue: m,
      parentSchema: f,
      params: {},
      it: d
    };
  }
  return ye;
}
var ft = {}, qi;
function Ku() {
  if (qi) return ft;
  qi = 1, Object.defineProperty(ft, "__esModule", { value: !0 }), ft.assignDefaults = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie();
  function h(c, a) {
    const { properties: t, items: s } = c.schema;
    if (a === "object" && t)
      for (const n in t)
        o(c, n, t[n].default);
    else a === "array" && Array.isArray(s) && s.forEach((n, u) => o(c, u, n.default));
  }
  ft.assignDefaults = h;
  function o(c, a, t) {
    const { gen: s, compositeRule: n, data: u, opts: i } = c;
    if (t === void 0)
      return;
    const p = (0, e._)`${u}${(0, e.getProperty)(a)}`;
    if (n) {
      (0, r.checkStrictMode)(c, `default is ignored for: ${p}`);
      return;
    }
    let y = (0, e._)`${p} === undefined`;
    i.useDefaults === "empty" && (y = (0, e._)`${y} || ${p} === null || ${p} === ""`), s.if(y, (0, e._)`${p} = ${(0, e.stringify)(t)}`);
  }
  return ft;
}
var Ne = {}, ue = {}, Ci;
function Te() {
  if (Ci) return ue;
  Ci = 1, Object.defineProperty(ue, "__esModule", { value: !0 }), ue.validateUnion = ue.validateArray = ue.usePattern = ue.callValidateCode = ue.schemaProperties = ue.allSchemaProperties = ue.noPropertyInData = ue.propertyInData = ue.isOwnProperty = ue.hasPropFunc = ue.reportMissingProp = ue.checkMissingProp = ue.checkReportMissingProp = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ Ke(), o = /* @__PURE__ */ ie();
  function c(d, E) {
    const { gen: R, data: f, it: m } = d;
    R.if(i(R, f, E, m.opts.ownProperties), () => {
      d.setParams({ missingProperty: (0, e._)`${E}` }, !0), d.error();
    });
  }
  ue.checkReportMissingProp = c;
  function a({ gen: d, data: E, it: { opts: R } }, f, m) {
    return (0, e.or)(...f.map((S) => (0, e.and)(i(d, E, S, R.ownProperties), (0, e._)`${m} = ${S}`)));
  }
  ue.checkMissingProp = a;
  function t(d, E) {
    d.setParams({ missingProperty: E }, !0), d.error();
  }
  ue.reportMissingProp = t;
  function s(d) {
    return d.scopeValue("func", {
      // eslint-disable-next-line @typescript-eslint/unbound-method
      ref: Object.prototype.hasOwnProperty,
      code: (0, e._)`Object.prototype.hasOwnProperty`
    });
  }
  ue.hasPropFunc = s;
  function n(d, E, R) {
    return (0, e._)`${s(d)}.call(${E}, ${R})`;
  }
  ue.isOwnProperty = n;
  function u(d, E, R, f) {
    const m = (0, e._)`${E}${(0, e.getProperty)(R)} !== undefined`;
    return f ? (0, e._)`${m} && ${n(d, E, R)}` : m;
  }
  ue.propertyInData = u;
  function i(d, E, R, f) {
    const m = (0, e._)`${E}${(0, e.getProperty)(R)} === undefined`;
    return f ? (0, e.or)(m, (0, e.not)(n(d, E, R))) : m;
  }
  ue.noPropertyInData = i;
  function p(d) {
    return d ? Object.keys(d).filter((E) => E !== "__proto__") : [];
  }
  ue.allSchemaProperties = p;
  function y(d, E) {
    return p(E).filter((R) => !(0, r.alwaysValidSchema)(d, E[R]));
  }
  ue.schemaProperties = y;
  function v({ schemaCode: d, data: E, it: { gen: R, topSchemaRef: f, schemaPath: m, errorPath: S }, it: P }, A, C, D) {
    const F = D ? (0, e._)`${d}, ${E}, ${f}${m}` : E, G = [
      [h.default.instancePath, (0, e.strConcat)(h.default.instancePath, S)],
      [h.default.parentData, P.parentData],
      [h.default.parentDataProperty, P.parentDataProperty],
      [h.default.rootData, h.default.rootData]
    ];
    P.opts.dynamicRef && G.push([h.default.dynamicAnchors, h.default.dynamicAnchors]);
    const B = (0, e._)`${F}, ${R.object(...G)}`;
    return C !== e.nil ? (0, e._)`${A}.call(${C}, ${B})` : (0, e._)`${A}(${B})`;
  }
  ue.callValidateCode = v;
  const b = (0, e._)`new RegExp`;
  function w({ gen: d, it: { opts: E } }, R) {
    const f = E.unicodeRegExp ? "u" : "", { regExp: m } = E.code, S = m(R, f);
    return d.scopeValue("pattern", {
      key: S.toString(),
      ref: S,
      code: (0, e._)`${m.code === "new RegExp" ? b : (0, o.useFunc)(d, m)}(${R}, ${f})`
    });
  }
  ue.usePattern = w;
  function _(d) {
    const { gen: E, data: R, keyword: f, it: m } = d, S = E.name("valid");
    if (m.allErrors) {
      const A = E.let("valid", !0);
      return P(() => E.assign(A, !1)), A;
    }
    return E.var(S, !0), P(() => E.break()), S;
    function P(A) {
      const C = E.const("len", (0, e._)`${R}.length`);
      E.forRange("i", 0, C, (D) => {
        d.subschema({
          keyword: f,
          dataProp: D,
          dataPropType: r.Type.Num
        }, S), E.if((0, e.not)(S), A);
      });
    }
  }
  ue.validateArray = _;
  function $(d) {
    const { gen: E, schema: R, keyword: f, it: m } = d;
    if (!Array.isArray(R))
      throw new Error("ajv implementation error");
    if (R.some((C) => (0, r.alwaysValidSchema)(m, C)) && !m.opts.unevaluated)
      return;
    const P = E.let("valid", !1), A = E.name("_valid");
    E.block(() => R.forEach((C, D) => {
      const F = d.subschema({
        keyword: f,
        schemaProp: D,
        compositeRule: !0
      }, A);
      E.assign(P, (0, e._)`${P} || ${A}`), d.mergeValidEvaluated(F, A) || E.if((0, e.not)(P));
    })), d.result(P, () => d.reset(), () => d.error(!0));
  }
  return ue.validateUnion = $, ue;
}
var Di;
function Gu() {
  if (Di) return Ne;
  Di = 1, Object.defineProperty(Ne, "__esModule", { value: !0 }), Ne.validateKeywordUsage = Ne.validSchemaType = Ne.funcKeywordCode = Ne.macroKeywordCode = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ Ke(), h = /* @__PURE__ */ Te(), o = /* @__PURE__ */ dn();
  function c(y, v) {
    const { gen: b, keyword: w, schema: _, parentSchema: $, it: d } = y, E = v.macro.call(d.self, _, $, d), R = u(b, w, E);
    d.opts.validateSchema !== !1 && d.self.validateSchema(E, !0);
    const f = b.name("valid");
    y.subschema({
      schema: E,
      schemaPath: e.nil,
      errSchemaPath: `${d.errSchemaPath}/${w}`,
      topSchemaRef: R,
      compositeRule: !0
    }, f), y.pass(f, () => y.error(!0));
  }
  Ne.macroKeywordCode = c;
  function a(y, v) {
    var b;
    const { gen: w, keyword: _, schema: $, parentSchema: d, $data: E, it: R } = y;
    n(R, v);
    const f = !E && v.compile ? v.compile.call(R.self, $, d, R) : v.validate, m = u(w, _, f), S = w.let("valid");
    y.block$data(S, P), y.ok((b = v.valid) !== null && b !== void 0 ? b : S);
    function P() {
      if (v.errors === !1)
        D(), v.modifying && t(y), F(() => y.error());
      else {
        const G = v.async ? A() : C();
        v.modifying && t(y), F(() => s(y, G));
      }
    }
    function A() {
      const G = w.let("ruleErrs", null);
      return w.try(() => D((0, e._)`await `), (B) => w.assign(S, !1).if((0, e._)`${B} instanceof ${R.ValidationError}`, () => w.assign(G, (0, e._)`${B}.errors`), () => w.throw(B))), G;
    }
    function C() {
      const G = (0, e._)`${m}.errors`;
      return w.assign(G, null), D(e.nil), G;
    }
    function D(G = v.async ? (0, e._)`await ` : e.nil) {
      const B = R.opts.passContext ? r.default.this : r.default.self, X = !("compile" in v && !E || v.schema === !1);
      w.assign(S, (0, e._)`${G}${(0, h.callValidateCode)(y, m, B, X)}`, v.modifying);
    }
    function F(G) {
      var B;
      w.if((0, e.not)((B = v.valid) !== null && B !== void 0 ? B : S), G);
    }
  }
  Ne.funcKeywordCode = a;
  function t(y) {
    const { gen: v, data: b, it: w } = y;
    v.if(w.parentData, () => v.assign(b, (0, e._)`${w.parentData}[${w.parentDataProperty}]`));
  }
  function s(y, v) {
    const { gen: b } = y;
    b.if((0, e._)`Array.isArray(${v})`, () => {
      b.assign(r.default.vErrors, (0, e._)`${r.default.vErrors} === null ? ${v} : ${r.default.vErrors}.concat(${v})`).assign(r.default.errors, (0, e._)`${r.default.vErrors}.length`), (0, o.extendErrors)(y);
    }, () => y.error());
  }
  function n({ schemaEnv: y }, v) {
    if (v.async && !y.$async)
      throw new Error("async keyword in sync schema");
  }
  function u(y, v, b) {
    if (b === void 0)
      throw new Error(`keyword "${v}" failed to compile`);
    return y.scopeValue("keyword", typeof b == "function" ? { ref: b } : { ref: b, code: (0, e.stringify)(b) });
  }
  function i(y, v, b = !1) {
    return !v.length || v.some((w) => w === "array" ? Array.isArray(y) : w === "object" ? y && typeof y == "object" && !Array.isArray(y) : typeof y == w || b && typeof y > "u");
  }
  Ne.validSchemaType = i;
  function p({ schema: y, opts: v, self: b, errSchemaPath: w }, _, $) {
    if (Array.isArray(_.keyword) ? !_.keyword.includes($) : _.keyword !== $)
      throw new Error("ajv implementation error");
    const d = _.dependencies;
    if (d != null && d.some((E) => !Object.prototype.hasOwnProperty.call(y, E)))
      throw new Error(`parent schema must have dependencies of ${$}: ${d.join(",")}`);
    if (_.validateSchema && !_.validateSchema(y[$])) {
      const R = `keyword "${$}" value is invalid at path "${w}": ` + b.errorsText(_.validateSchema.errors);
      if (v.validateSchema === "log")
        b.logger.error(R);
      else
        throw new Error(R);
    }
  }
  return Ne.validateKeywordUsage = p, Ne;
}
var Me = {}, Mi;
function Hu() {
  if (Mi) return Me;
  Mi = 1, Object.defineProperty(Me, "__esModule", { value: !0 }), Me.extendSubschemaMode = Me.extendSubschemaData = Me.getSubschema = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie();
  function h(a, { keyword: t, schemaProp: s, schema: n, schemaPath: u, errSchemaPath: i, topSchemaRef: p }) {
    if (t !== void 0 && n !== void 0)
      throw new Error('both "keyword" and "schema" passed, only one allowed');
    if (t !== void 0) {
      const y = a.schema[t];
      return s === void 0 ? {
        schema: y,
        schemaPath: (0, e._)`${a.schemaPath}${(0, e.getProperty)(t)}`,
        errSchemaPath: `${a.errSchemaPath}/${t}`
      } : {
        schema: y[s],
        schemaPath: (0, e._)`${a.schemaPath}${(0, e.getProperty)(t)}${(0, e.getProperty)(s)}`,
        errSchemaPath: `${a.errSchemaPath}/${t}/${(0, r.escapeFragment)(s)}`
      };
    }
    if (n !== void 0) {
      if (u === void 0 || i === void 0 || p === void 0)
        throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
      return {
        schema: n,
        schemaPath: u,
        topSchemaRef: p,
        errSchemaPath: i
      };
    }
    throw new Error('either "keyword" or "schema" must be passed');
  }
  Me.getSubschema = h;
  function o(a, t, { dataProp: s, dataPropType: n, data: u, dataTypes: i, propertyName: p }) {
    if (u !== void 0 && s !== void 0)
      throw new Error('both "data" and "dataProp" passed, only one allowed');
    const { gen: y } = t;
    if (s !== void 0) {
      const { errorPath: b, dataPathArr: w, opts: _ } = t, $ = y.let("data", (0, e._)`${t.data}${(0, e.getProperty)(s)}`, !0);
      v($), a.errorPath = (0, e.str)`${b}${(0, r.getErrorPath)(s, n, _.jsPropertySyntax)}`, a.parentDataProperty = (0, e._)`${s}`, a.dataPathArr = [...w, a.parentDataProperty];
    }
    if (u !== void 0) {
      const b = u instanceof e.Name ? u : y.let("data", u, !0);
      v(b), p !== void 0 && (a.propertyName = p);
    }
    i && (a.dataTypes = i);
    function v(b) {
      a.data = b, a.dataLevel = t.dataLevel + 1, a.dataTypes = [], t.definedProperties = /* @__PURE__ */ new Set(), a.parentData = t.data, a.dataNames = [...t.dataNames, b];
    }
  }
  Me.extendSubschemaData = o;
  function c(a, { jtdDiscriminator: t, jtdMetadata: s, compositeRule: n, createErrors: u, allErrors: i }) {
    n !== void 0 && (a.compositeRule = n), u !== void 0 && (a.createErrors = u), i !== void 0 && (a.allErrors = i), a.jtdDiscriminator = t, a.jtdMetadata = s;
  }
  return Me.extendSubschemaMode = c, Me;
}
var ge = {}, qn, Li;
function hn() {
  return Li || (Li = 1, qn = function e(r, h) {
    if (r === h) return !0;
    if (r && h && typeof r == "object" && typeof h == "object") {
      if (r.constructor !== h.constructor) return !1;
      var o, c, a;
      if (Array.isArray(r)) {
        if (o = r.length, o != h.length) return !1;
        for (c = o; c-- !== 0; )
          if (!e(r[c], h[c])) return !1;
        return !0;
      }
      if (r.constructor === RegExp) return r.source === h.source && r.flags === h.flags;
      if (r.valueOf !== Object.prototype.valueOf) return r.valueOf() === h.valueOf();
      if (r.toString !== Object.prototype.toString) return r.toString() === h.toString();
      if (a = Object.keys(r), o = a.length, o !== Object.keys(h).length) return !1;
      for (c = o; c-- !== 0; )
        if (!Object.prototype.hasOwnProperty.call(h, a[c])) return !1;
      for (c = o; c-- !== 0; ) {
        var t = a[c];
        if (!e(r[t], h[t])) return !1;
      }
      return !0;
    }
    return r !== r && h !== h;
  }), qn;
}
var Cn = { exports: {} }, Fi;
function xu() {
  if (Fi) return Cn.exports;
  Fi = 1;
  var e = Cn.exports = function(o, c, a) {
    typeof c == "function" && (a = c, c = {}), a = c.cb || a;
    var t = typeof a == "function" ? a : a.pre || function() {
    }, s = a.post || function() {
    };
    r(c, t, s, o, "", o);
  };
  e.keywords = {
    additionalItems: !0,
    items: !0,
    contains: !0,
    additionalProperties: !0,
    propertyNames: !0,
    not: !0,
    if: !0,
    then: !0,
    else: !0
  }, e.arrayKeywords = {
    items: !0,
    allOf: !0,
    anyOf: !0,
    oneOf: !0
  }, e.propsKeywords = {
    $defs: !0,
    definitions: !0,
    properties: !0,
    patternProperties: !0,
    dependencies: !0
  }, e.skipKeywords = {
    default: !0,
    enum: !0,
    const: !0,
    required: !0,
    maximum: !0,
    minimum: !0,
    exclusiveMaximum: !0,
    exclusiveMinimum: !0,
    multipleOf: !0,
    maxLength: !0,
    minLength: !0,
    pattern: !0,
    format: !0,
    maxItems: !0,
    minItems: !0,
    uniqueItems: !0,
    maxProperties: !0,
    minProperties: !0
  };
  function r(o, c, a, t, s, n, u, i, p, y) {
    if (t && typeof t == "object" && !Array.isArray(t)) {
      c(t, s, n, u, i, p, y);
      for (var v in t) {
        var b = t[v];
        if (Array.isArray(b)) {
          if (v in e.arrayKeywords)
            for (var w = 0; w < b.length; w++)
              r(o, c, a, b[w], s + "/" + v + "/" + w, n, s, v, t, w);
        } else if (v in e.propsKeywords) {
          if (b && typeof b == "object")
            for (var _ in b)
              r(o, c, a, b[_], s + "/" + v + "/" + h(_), n, s, v, t, _);
        } else (v in e.keywords || o.allKeys && !(v in e.skipKeywords)) && r(o, c, a, b, s + "/" + v, n, s, v, t);
      }
      a(t, s, n, u, i, p, y);
    }
  }
  function h(o) {
    return o.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  return Cn.exports;
}
var Vi;
function pn() {
  if (Vi) return ge;
  Vi = 1, Object.defineProperty(ge, "__esModule", { value: !0 }), ge.getSchemaRefs = ge.resolveUrl = ge.normalizeId = ge._getFullPath = ge.getFullPath = ge.inlineRef = void 0;
  const e = /* @__PURE__ */ ie(), r = hn(), h = xu(), o = /* @__PURE__ */ new Set([
    "type",
    "format",
    "pattern",
    "maxLength",
    "minLength",
    "maxProperties",
    "minProperties",
    "maxItems",
    "minItems",
    "maximum",
    "minimum",
    "uniqueItems",
    "multipleOf",
    "required",
    "enum",
    "const"
  ]);
  function c(w, _ = !0) {
    return typeof w == "boolean" ? !0 : _ === !0 ? !t(w) : _ ? s(w) <= _ : !1;
  }
  ge.inlineRef = c;
  const a = /* @__PURE__ */ new Set([
    "$ref",
    "$recursiveRef",
    "$recursiveAnchor",
    "$dynamicRef",
    "$dynamicAnchor"
  ]);
  function t(w) {
    for (const _ in w) {
      if (a.has(_))
        return !0;
      const $ = w[_];
      if (Array.isArray($) && $.some(t) || typeof $ == "object" && t($))
        return !0;
    }
    return !1;
  }
  function s(w) {
    let _ = 0;
    for (const $ in w) {
      if ($ === "$ref")
        return 1 / 0;
      if (_++, !o.has($) && (typeof w[$] == "object" && (0, e.eachItem)(w[$], (d) => _ += s(d)), _ === 1 / 0))
        return 1 / 0;
    }
    return _;
  }
  function n(w, _ = "", $) {
    $ !== !1 && (_ = p(_));
    const d = w.parse(_);
    return u(w, d);
  }
  ge.getFullPath = n;
  function u(w, _) {
    return w.serialize(_).split("#")[0] + "#";
  }
  ge._getFullPath = u;
  const i = /#\/?$/;
  function p(w) {
    return w ? w.replace(i, "") : "";
  }
  ge.normalizeId = p;
  function y(w, _, $) {
    return $ = p($), w.resolve(_, $);
  }
  ge.resolveUrl = y;
  const v = /^[a-z_][-a-z0-9._]*$/i;
  function b(w, _) {
    if (typeof w == "boolean")
      return {};
    const { schemaId: $, uriResolver: d } = this.opts, E = p(w[$] || _), R = { "": E }, f = n(d, E, !1), m = {}, S = /* @__PURE__ */ new Set();
    return h(w, { allKeys: !0 }, (C, D, F, G) => {
      if (G === void 0)
        return;
      const B = f + D;
      let X = R[G];
      typeof C[$] == "string" && (X = Q.call(this, C[$])), x.call(this, C.$anchor), x.call(this, C.$dynamicAnchor), R[D] = X;
      function Q(M) {
        const K = this.opts.uriResolver.resolve;
        if (M = p(X ? K(X, M) : M), S.has(M))
          throw A(M);
        S.add(M);
        let j = this.refs[M];
        return typeof j == "string" && (j = this.refs[j]), typeof j == "object" ? P(C, j.schema, M) : M !== p(B) && (M[0] === "#" ? (P(C, m[M], M), m[M] = C) : this.refs[M] = B), M;
      }
      function x(M) {
        if (typeof M == "string") {
          if (!v.test(M))
            throw new Error(`invalid anchor "${M}"`);
          Q.call(this, `#${M}`);
        }
      }
    }), m;
    function P(C, D, F) {
      if (D !== void 0 && !r(C, D))
        throw A(F);
    }
    function A(C) {
      return new Error(`reference "${C}" resolves to more than one schema`);
    }
  }
  return ge.getSchemaRefs = b, ge;
}
var Ui;
function mn() {
  if (Ui) return Ce;
  Ui = 1, Object.defineProperty(Ce, "__esModule", { value: !0 }), Ce.getData = Ce.KeywordCxt = Ce.validateFunctionCode = void 0;
  const e = /* @__PURE__ */ zu(), r = /* @__PURE__ */ un(), h = /* @__PURE__ */ tu(), o = /* @__PURE__ */ un(), c = /* @__PURE__ */ Ku(), a = /* @__PURE__ */ Gu(), t = /* @__PURE__ */ Hu(), s = /* @__PURE__ */ ne(), n = /* @__PURE__ */ Ke(), u = /* @__PURE__ */ pn(), i = /* @__PURE__ */ ie(), p = /* @__PURE__ */ dn();
  function y(I) {
    if (f(I) && (S(I), R(I))) {
      _(I);
      return;
    }
    v(I, () => (0, e.topBoolOrEmptySchema)(I));
  }
  Ce.validateFunctionCode = y;
  function v({ gen: I, validateName: k, schema: L, schemaEnv: V, opts: H }, W) {
    H.code.es5 ? I.func(k, (0, s._)`${n.default.data}, ${n.default.valCxt}`, V.$async, () => {
      I.code((0, s._)`"use strict"; ${d(L, H)}`), w(I, H), I.code(W);
    }) : I.func(k, (0, s._)`${n.default.data}, ${b(H)}`, V.$async, () => I.code(d(L, H)).code(W));
  }
  function b(I) {
    return (0, s._)`{${n.default.instancePath}="", ${n.default.parentData}, ${n.default.parentDataProperty}, ${n.default.rootData}=${n.default.data}${I.dynamicRef ? (0, s._)`, ${n.default.dynamicAnchors}={}` : s.nil}}={}`;
  }
  function w(I, k) {
    I.if(n.default.valCxt, () => {
      I.var(n.default.instancePath, (0, s._)`${n.default.valCxt}.${n.default.instancePath}`), I.var(n.default.parentData, (0, s._)`${n.default.valCxt}.${n.default.parentData}`), I.var(n.default.parentDataProperty, (0, s._)`${n.default.valCxt}.${n.default.parentDataProperty}`), I.var(n.default.rootData, (0, s._)`${n.default.valCxt}.${n.default.rootData}`), k.dynamicRef && I.var(n.default.dynamicAnchors, (0, s._)`${n.default.valCxt}.${n.default.dynamicAnchors}`);
    }, () => {
      I.var(n.default.instancePath, (0, s._)`""`), I.var(n.default.parentData, (0, s._)`undefined`), I.var(n.default.parentDataProperty, (0, s._)`undefined`), I.var(n.default.rootData, n.default.data), k.dynamicRef && I.var(n.default.dynamicAnchors, (0, s._)`{}`);
    });
  }
  function _(I) {
    const { schema: k, opts: L, gen: V } = I;
    v(I, () => {
      L.$comment && k.$comment && G(I), C(I), V.let(n.default.vErrors, null), V.let(n.default.errors, 0), L.unevaluated && $(I), P(I), B(I);
    });
  }
  function $(I) {
    const { gen: k, validateName: L } = I;
    I.evaluated = k.const("evaluated", (0, s._)`${L}.evaluated`), k.if((0, s._)`${I.evaluated}.dynamicProps`, () => k.assign((0, s._)`${I.evaluated}.props`, (0, s._)`undefined`)), k.if((0, s._)`${I.evaluated}.dynamicItems`, () => k.assign((0, s._)`${I.evaluated}.items`, (0, s._)`undefined`));
  }
  function d(I, k) {
    const L = typeof I == "object" && I[k.schemaId];
    return L && (k.code.source || k.code.process) ? (0, s._)`/*# sourceURL=${L} */` : s.nil;
  }
  function E(I, k) {
    if (f(I) && (S(I), R(I))) {
      m(I, k);
      return;
    }
    (0, e.boolOrEmptySchema)(I, k);
  }
  function R({ schema: I, self: k }) {
    if (typeof I == "boolean")
      return !I;
    for (const L in I)
      if (k.RULES.all[L])
        return !0;
    return !1;
  }
  function f(I) {
    return typeof I.schema != "boolean";
  }
  function m(I, k) {
    const { schema: L, gen: V, opts: H } = I;
    H.$comment && L.$comment && G(I), D(I), F(I);
    const W = V.const("_errs", n.default.errors);
    P(I, W), V.var(k, (0, s._)`${W} === ${n.default.errors}`);
  }
  function S(I) {
    (0, i.checkUnknownRules)(I), A(I);
  }
  function P(I, k) {
    if (I.opts.jtd)
      return Q(I, [], !1, k);
    const L = (0, r.getSchemaTypes)(I.schema), V = (0, r.coerceAndCheckDataType)(I, L);
    Q(I, L, !V, k);
  }
  function A(I) {
    const { schema: k, errSchemaPath: L, opts: V, self: H } = I;
    k.$ref && V.ignoreKeywordsWithRef && (0, i.schemaHasRulesButRef)(k, H.RULES) && H.logger.warn(`$ref: keywords ignored in schema at path "${L}"`);
  }
  function C(I) {
    const { schema: k, opts: L } = I;
    k.default !== void 0 && L.useDefaults && L.strictSchema && (0, i.checkStrictMode)(I, "default is ignored in the schema root");
  }
  function D(I) {
    const k = I.schema[I.opts.schemaId];
    k && (I.baseId = (0, u.resolveUrl)(I.opts.uriResolver, I.baseId, k));
  }
  function F(I) {
    if (I.schema.$async && !I.schemaEnv.$async)
      throw new Error("async schema in sync schema");
  }
  function G({ gen: I, schemaEnv: k, schema: L, errSchemaPath: V, opts: H }) {
    const W = L.$comment;
    if (H.$comment === !0)
      I.code((0, s._)`${n.default.self}.logger.log(${W})`);
    else if (typeof H.$comment == "function") {
      const Z = (0, s.str)`${V}/$comment`, de = I.scopeValue("root", { ref: k.root });
      I.code((0, s._)`${n.default.self}.opts.$comment(${W}, ${Z}, ${de}.schema)`);
    }
  }
  function B(I) {
    const { gen: k, schemaEnv: L, validateName: V, ValidationError: H, opts: W } = I;
    L.$async ? k.if((0, s._)`${n.default.errors} === 0`, () => k.return(n.default.data), () => k.throw((0, s._)`new ${H}(${n.default.vErrors})`)) : (k.assign((0, s._)`${V}.errors`, n.default.vErrors), W.unevaluated && X(I), k.return((0, s._)`${n.default.errors} === 0`));
  }
  function X({ gen: I, evaluated: k, props: L, items: V }) {
    L instanceof s.Name && I.assign((0, s._)`${k}.props`, L), V instanceof s.Name && I.assign((0, s._)`${k}.items`, V);
  }
  function Q(I, k, L, V) {
    const { gen: H, schema: W, data: Z, allErrors: de, opts: oe, self: ce } = I, { RULES: se } = ce;
    if (W.$ref && (oe.ignoreKeywordsWithRef || !(0, i.schemaHasRulesButRef)(W, se))) {
      H.block(() => U(I, "$ref", se.all.$ref.definition));
      return;
    }
    oe.jtd || M(I, k), H.block(() => {
      for (const he of se.rules)
        Se(he);
      Se(se.post);
    });
    function Se(he) {
      (0, h.shouldUseGroup)(W, he) && (he.type ? (H.if((0, o.checkDataType)(he.type, Z, oe.strictNumbers)), x(I, he), k.length === 1 && k[0] === he.type && L && (H.else(), (0, o.reportTypeError)(I)), H.endIf()) : x(I, he), de || H.if((0, s._)`${n.default.errors} === ${V || 0}`));
    }
  }
  function x(I, k) {
    const { gen: L, schema: V, opts: { useDefaults: H } } = I;
    H && (0, c.assignDefaults)(I, k.type), L.block(() => {
      for (const W of k.rules)
        (0, h.shouldUseRule)(V, W) && U(I, W.keyword, W.definition, k.type);
    });
  }
  function M(I, k) {
    I.schemaEnv.meta || !I.opts.strictTypes || (K(I, k), I.opts.allowUnionTypes || j(I, k), O(I, I.dataTypes));
  }
  function K(I, k) {
    if (k.length) {
      if (!I.dataTypes.length) {
        I.dataTypes = k;
        return;
      }
      k.forEach((L) => {
        N(I.dataTypes, L) || g(I, `type "${L}" not allowed by context "${I.dataTypes.join(",")}"`);
      }), l(I, k);
    }
  }
  function j(I, k) {
    k.length > 1 && !(k.length === 2 && k.includes("null")) && g(I, "use allowUnionTypes to allow union type keyword");
  }
  function O(I, k) {
    const L = I.self.RULES.all;
    for (const V in L) {
      const H = L[V];
      if (typeof H == "object" && (0, h.shouldUseRule)(I.schema, H)) {
        const { type: W } = H.definition;
        W.length && !W.some((Z) => q(k, Z)) && g(I, `missing type "${W.join(",")}" for keyword "${V}"`);
      }
    }
  }
  function q(I, k) {
    return I.includes(k) || k === "number" && I.includes("integer");
  }
  function N(I, k) {
    return I.includes(k) || k === "integer" && I.includes("number");
  }
  function l(I, k) {
    const L = [];
    for (const V of I.dataTypes)
      N(k, V) ? L.push(V) : k.includes("integer") && V === "number" && L.push("integer");
    I.dataTypes = L;
  }
  function g(I, k) {
    const L = I.schemaEnv.baseId + I.errSchemaPath;
    k += ` at "${L}" (strictTypes)`, (0, i.checkStrictMode)(I, k, I.opts.strictTypes);
  }
  class T {
    constructor(k, L, V) {
      if ((0, a.validateKeywordUsage)(k, L, V), this.gen = k.gen, this.allErrors = k.allErrors, this.keyword = V, this.data = k.data, this.schema = k.schema[V], this.$data = L.$data && k.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, i.schemaRefOrVal)(k, this.schema, V, this.$data), this.schemaType = L.schemaType, this.parentSchema = k.schema, this.params = {}, this.it = k, this.def = L, this.$data)
        this.schemaCode = k.gen.const("vSchema", Y(this.$data, k));
      else if (this.schemaCode = this.schemaValue, !(0, a.validSchemaType)(this.schema, L.schemaType, L.allowUndefined))
        throw new Error(`${V} value must be ${JSON.stringify(L.schemaType)}`);
      ("code" in L ? L.trackErrors : L.errors !== !1) && (this.errsCount = k.gen.const("_errs", n.default.errors));
    }
    result(k, L, V) {
      this.failResult((0, s.not)(k), L, V);
    }
    failResult(k, L, V) {
      this.gen.if(k), V ? V() : this.error(), L ? (this.gen.else(), L(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    pass(k, L) {
      this.failResult((0, s.not)(k), void 0, L);
    }
    fail(k) {
      if (k === void 0) {
        this.error(), this.allErrors || this.gen.if(!1);
        return;
      }
      this.gen.if(k), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    fail$data(k) {
      if (!this.$data)
        return this.fail(k);
      const { schemaCode: L } = this;
      this.fail((0, s._)`${L} !== undefined && (${(0, s.or)(this.invalid$data(), k)})`);
    }
    error(k, L, V) {
      if (L) {
        this.setParams(L), this._error(k, V), this.setParams({});
        return;
      }
      this._error(k, V);
    }
    _error(k, L) {
      (k ? p.reportExtraError : p.reportError)(this, this.def.error, L);
    }
    $dataError() {
      (0, p.reportError)(this, this.def.$dataError || p.keyword$DataError);
    }
    reset() {
      if (this.errsCount === void 0)
        throw new Error('add "trackErrors" to keyword definition');
      (0, p.resetErrorsCount)(this.gen, this.errsCount);
    }
    ok(k) {
      this.allErrors || this.gen.if(k);
    }
    setParams(k, L) {
      L ? Object.assign(this.params, k) : this.params = k;
    }
    block$data(k, L, V = s.nil) {
      this.gen.block(() => {
        this.check$data(k, V), L();
      });
    }
    check$data(k = s.nil, L = s.nil) {
      if (!this.$data)
        return;
      const { gen: V, schemaCode: H, schemaType: W, def: Z } = this;
      V.if((0, s.or)((0, s._)`${H} === undefined`, L)), k !== s.nil && V.assign(k, !0), (W.length || Z.validateSchema) && (V.elseIf(this.invalid$data()), this.$dataError(), k !== s.nil && V.assign(k, !1)), V.else();
    }
    invalid$data() {
      const { gen: k, schemaCode: L, schemaType: V, def: H, it: W } = this;
      return (0, s.or)(Z(), de());
      function Z() {
        if (V.length) {
          if (!(L instanceof s.Name))
            throw new Error("ajv implementation error");
          const oe = Array.isArray(V) ? V : [V];
          return (0, s._)`${(0, o.checkDataTypes)(oe, L, W.opts.strictNumbers, o.DataType.Wrong)}`;
        }
        return s.nil;
      }
      function de() {
        if (H.validateSchema) {
          const oe = k.scopeValue("validate$data", { ref: H.validateSchema });
          return (0, s._)`!${oe}(${L})`;
        }
        return s.nil;
      }
    }
    subschema(k, L) {
      const V = (0, t.getSubschema)(this.it, k);
      (0, t.extendSubschemaData)(V, this.it, k), (0, t.extendSubschemaMode)(V, k);
      const H = { ...this.it, ...V, items: void 0, props: void 0 };
      return E(H, L), H;
    }
    mergeEvaluated(k, L) {
      const { it: V, gen: H } = this;
      V.opts.unevaluated && (V.props !== !0 && k.props !== void 0 && (V.props = i.mergeEvaluated.props(H, k.props, V.props, L)), V.items !== !0 && k.items !== void 0 && (V.items = i.mergeEvaluated.items(H, k.items, V.items, L)));
    }
    mergeValidEvaluated(k, L) {
      const { it: V, gen: H } = this;
      if (V.opts.unevaluated && (V.props !== !0 || V.items !== !0))
        return H.if(L, () => this.mergeEvaluated(k, s.Name)), !0;
    }
  }
  Ce.KeywordCxt = T;
  function U(I, k, L, V) {
    const H = new T(I, L, k);
    "code" in L ? L.code(H, V) : H.$data && L.validate ? (0, a.funcKeywordCode)(H, L) : "macro" in L ? (0, a.macroKeywordCode)(H, L) : (L.compile || L.validate) && (0, a.funcKeywordCode)(H, L);
  }
  const z = /^\/(?:[^~]|~0|~1)*$/, J = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function Y(I, { dataLevel: k, dataNames: L, dataPathArr: V }) {
    let H, W;
    if (I === "")
      return n.default.rootData;
    if (I[0] === "/") {
      if (!z.test(I))
        throw new Error(`Invalid JSON-pointer: ${I}`);
      H = I, W = n.default.rootData;
    } else {
      const ce = J.exec(I);
      if (!ce)
        throw new Error(`Invalid JSON-pointer: ${I}`);
      const se = +ce[1];
      if (H = ce[2], H === "#") {
        if (se >= k)
          throw new Error(oe("property/index", se));
        return V[k - se];
      }
      if (se > k)
        throw new Error(oe("data", se));
      if (W = L[k - se], !H)
        return W;
    }
    let Z = W;
    const de = H.split("/");
    for (const ce of de)
      ce && (W = (0, s._)`${W}${(0, s.getProperty)((0, i.unescapeJsonPointer)(ce))}`, Z = (0, s._)`${Z} && ${W}`);
    return Z;
    function oe(ce, se) {
      return `Cannot access ${ce} ${se} levels up, current level is ${k}`;
    }
  }
  return Ce.getData = Y, Ce;
}
var Dt = {}, zi;
function Gs() {
  if (zi) return Dt;
  zi = 1, Object.defineProperty(Dt, "__esModule", { value: !0 });
  class e extends Error {
    constructor(h) {
      super("validation failed"), this.errors = h, this.ajv = this.validation = !0;
    }
  }
  return Dt.default = e, Dt;
}
var Mt = {}, Ki;
function yn() {
  if (Ki) return Mt;
  Ki = 1, Object.defineProperty(Mt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ pn();
  class r extends Error {
    constructor(o, c, a, t) {
      super(t || `can't resolve reference ${a} from id ${c}`), this.missingRef = (0, e.resolveUrl)(o, c, a), this.missingSchema = (0, e.normalizeId)((0, e.getFullPath)(o, this.missingRef));
    }
  }
  return Mt.default = r, Mt;
}
var be = {}, Gi;
function Hs() {
  if (Gi) return be;
  Gi = 1, Object.defineProperty(be, "__esModule", { value: !0 }), be.resolveSchema = be.getCompilingSchema = be.resolveRef = be.compileSchema = be.SchemaEnv = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ Gs(), h = /* @__PURE__ */ Ke(), o = /* @__PURE__ */ pn(), c = /* @__PURE__ */ ie(), a = /* @__PURE__ */ mn();
  class t {
    constructor($) {
      var d;
      this.refs = {}, this.dynamicAnchors = {};
      let E;
      typeof $.schema == "object" && (E = $.schema), this.schema = $.schema, this.schemaId = $.schemaId, this.root = $.root || this, this.baseId = (d = $.baseId) !== null && d !== void 0 ? d : (0, o.normalizeId)(E == null ? void 0 : E[$.schemaId || "$id"]), this.schemaPath = $.schemaPath, this.localRefs = $.localRefs, this.meta = $.meta, this.$async = E == null ? void 0 : E.$async, this.refs = {};
    }
  }
  be.SchemaEnv = t;
  function s(_) {
    const $ = i.call(this, _);
    if ($)
      return $;
    const d = (0, o.getFullPath)(this.opts.uriResolver, _.root.baseId), { es5: E, lines: R } = this.opts.code, { ownProperties: f } = this.opts, m = new e.CodeGen(this.scope, { es5: E, lines: R, ownProperties: f });
    let S;
    _.$async && (S = m.scopeValue("Error", {
      ref: r.default,
      code: (0, e._)`require("ajv/dist/runtime/validation_error").default`
    }));
    const P = m.scopeName("validate");
    _.validateName = P;
    const A = {
      gen: m,
      allErrors: this.opts.allErrors,
      data: h.default.data,
      parentData: h.default.parentData,
      parentDataProperty: h.default.parentDataProperty,
      dataNames: [h.default.data],
      dataPathArr: [e.nil],
      // TODO can its length be used as dataLevel if nil is removed?
      dataLevel: 0,
      dataTypes: [],
      definedProperties: /* @__PURE__ */ new Set(),
      topSchemaRef: m.scopeValue("schema", this.opts.code.source === !0 ? { ref: _.schema, code: (0, e.stringify)(_.schema) } : { ref: _.schema }),
      validateName: P,
      ValidationError: S,
      schema: _.schema,
      schemaEnv: _,
      rootId: d,
      baseId: _.baseId || d,
      schemaPath: e.nil,
      errSchemaPath: _.schemaPath || (this.opts.jtd ? "" : "#"),
      errorPath: (0, e._)`""`,
      opts: this.opts,
      self: this
    };
    let C;
    try {
      this._compilations.add(_), (0, a.validateFunctionCode)(A), m.optimize(this.opts.code.optimize);
      const D = m.toString();
      C = `${m.scopeRefs(h.default.scope)}return ${D}`, this.opts.code.process && (C = this.opts.code.process(C, _));
      const G = new Function(`${h.default.self}`, `${h.default.scope}`, C)(this, this.scope.get());
      if (this.scope.value(P, { ref: G }), G.errors = null, G.schema = _.schema, G.schemaEnv = _, _.$async && (G.$async = !0), this.opts.code.source === !0 && (G.source = { validateName: P, validateCode: D, scopeValues: m._values }), this.opts.unevaluated) {
        const { props: B, items: X } = A;
        G.evaluated = {
          props: B instanceof e.Name ? void 0 : B,
          items: X instanceof e.Name ? void 0 : X,
          dynamicProps: B instanceof e.Name,
          dynamicItems: X instanceof e.Name
        }, G.source && (G.source.evaluated = (0, e.stringify)(G.evaluated));
      }
      return _.validate = G, _;
    } catch (D) {
      throw delete _.validate, delete _.validateName, C && this.logger.error("Error compiling schema, function code:", C), D;
    } finally {
      this._compilations.delete(_);
    }
  }
  be.compileSchema = s;
  function n(_, $, d) {
    var E;
    d = (0, o.resolveUrl)(this.opts.uriResolver, $, d);
    const R = _.refs[d];
    if (R)
      return R;
    let f = y.call(this, _, d);
    if (f === void 0) {
      const m = (E = _.localRefs) === null || E === void 0 ? void 0 : E[d], { schemaId: S } = this.opts;
      m && (f = new t({ schema: m, schemaId: S, root: _, baseId: $ }));
    }
    if (f !== void 0)
      return _.refs[d] = u.call(this, f);
  }
  be.resolveRef = n;
  function u(_) {
    return (0, o.inlineRef)(_.schema, this.opts.inlineRefs) ? _.schema : _.validate ? _ : s.call(this, _);
  }
  function i(_) {
    for (const $ of this._compilations)
      if (p($, _))
        return $;
  }
  be.getCompilingSchema = i;
  function p(_, $) {
    return _.schema === $.schema && _.root === $.root && _.baseId === $.baseId;
  }
  function y(_, $) {
    let d;
    for (; typeof (d = this.refs[$]) == "string"; )
      $ = d;
    return d || this.schemas[$] || v.call(this, _, $);
  }
  function v(_, $) {
    const d = this.opts.uriResolver.parse($), E = (0, o._getFullPath)(this.opts.uriResolver, d);
    let R = (0, o.getFullPath)(this.opts.uriResolver, _.baseId, void 0);
    if (Object.keys(_.schema).length > 0 && E === R)
      return w.call(this, d, _);
    const f = (0, o.normalizeId)(E), m = this.refs[f] || this.schemas[f];
    if (typeof m == "string") {
      const S = v.call(this, _, m);
      return typeof (S == null ? void 0 : S.schema) != "object" ? void 0 : w.call(this, d, S);
    }
    if (typeof (m == null ? void 0 : m.schema) == "object") {
      if (m.validate || s.call(this, m), f === (0, o.normalizeId)($)) {
        const { schema: S } = m, { schemaId: P } = this.opts, A = S[P];
        return A && (R = (0, o.resolveUrl)(this.opts.uriResolver, R, A)), new t({ schema: S, schemaId: P, root: _, baseId: R });
      }
      return w.call(this, d, m);
    }
  }
  be.resolveSchema = v;
  const b = /* @__PURE__ */ new Set([
    "properties",
    "patternProperties",
    "enum",
    "dependencies",
    "definitions"
  ]);
  function w(_, { baseId: $, schema: d, root: E }) {
    var R;
    if (((R = _.fragment) === null || R === void 0 ? void 0 : R[0]) !== "/")
      return;
    for (const S of _.fragment.slice(1).split("/")) {
      if (typeof d == "boolean")
        return;
      const P = d[(0, c.unescapeFragment)(S)];
      if (P === void 0)
        return;
      d = P;
      const A = typeof d == "object" && d[this.opts.schemaId];
      !b.has(S) && A && ($ = (0, o.resolveUrl)(this.opts.uriResolver, $, A));
    }
    let f;
    if (typeof d != "boolean" && d.$ref && !(0, c.schemaHasRulesButRef)(d, this.RULES)) {
      const S = (0, o.resolveUrl)(this.opts.uriResolver, $, d.$ref);
      f = v.call(this, E, S);
    }
    const { schemaId: m } = this.opts;
    if (f = f || new t({ schema: d, schemaId: m, root: E, baseId: $ }), f.schema !== f.root.schema)
      return f;
  }
  return be;
}
const Bu = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", Wu = "Meta-schema for $data reference (JSON AnySchema extension proposal)", Ju = "object", Xu = ["$data"], Yu = { $data: { type: "string", anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }] } }, Qu = !1, Zu = {
  $id: Bu,
  description: Wu,
  type: Ju,
  required: Xu,
  properties: Yu,
  additionalProperties: Qu
};
var Lt = {}, dt = { exports: {} }, Dn, Hi;
function ru() {
  if (Hi) return Dn;
  Hi = 1;
  const e = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu), r = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u), h = RegExp.prototype.test.bind(/^[\da-f]{2}$/iu), o = RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu), c = RegExp.prototype.test.bind(/^[\da-z\-._~!$&'()*+,;=:@/]$/iu);
  function a(f) {
    let m = "", S = 0, P = 0;
    for (P = 0; P < f.length; P++)
      if (S = f[P].charCodeAt(0), S !== 48) {
        if (!(S >= 48 && S <= 57 || S >= 65 && S <= 70 || S >= 97 && S <= 102))
          return "";
        m += f[P];
        break;
      }
    for (P += 1; P < f.length; P++) {
      if (S = f[P].charCodeAt(0), !(S >= 48 && S <= 57 || S >= 65 && S <= 70 || S >= 97 && S <= 102))
        return "";
      m += f[P];
    }
    return m;
  }
  const t = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
  function s(f) {
    return f.length = 0, !0;
  }
  function n(f, m, S) {
    if (f.length) {
      const P = a(f);
      if (P !== "")
        m.push(P);
      else
        return S.error = !0, !1;
      f.length = 0;
    }
    return !0;
  }
  function u(f) {
    let m = 0;
    const S = { error: !1, address: "", zone: "" }, P = [], A = [];
    let C = !1, D = !1, F = n;
    for (let G = 0; G < f.length; G++) {
      const B = f[G];
      if (!(B === "[" || B === "]"))
        if (B === ":") {
          if (C === !0 && (D = !0), !F(A, P, S))
            break;
          if (++m > 7) {
            S.error = !0;
            break;
          }
          G > 0 && f[G - 1] === ":" && (C = !0), P.push(":");
          continue;
        } else if (B === "%") {
          if (!F(A, P, S))
            break;
          F = s;
        } else {
          A.push(B);
          continue;
        }
    }
    return A.length && (F === s ? S.zone = A.join("") : D ? P.push(A.join("")) : P.push(a(A))), S.address = P.join(""), S;
  }
  function i(f) {
    if (p(f, ":") < 2)
      return { host: f, isIPV6: !1 };
    const m = u(f);
    if (m.error)
      return { host: f, isIPV6: !1 };
    {
      let S = m.address, P = m.address;
      return m.zone && (S += "%" + m.zone, P += "%25" + m.zone), { host: S, isIPV6: !0, escapedHost: P };
    }
  }
  function p(f, m) {
    let S = 0;
    for (let P = 0; P < f.length; P++)
      f[P] === m && S++;
    return S;
  }
  function y(f) {
    let m = f;
    const S = [];
    let P = -1, A = 0;
    for (; A = m.length; ) {
      if (A === 1) {
        if (m === ".")
          break;
        if (m === "/") {
          S.push("/");
          break;
        } else {
          S.push(m);
          break;
        }
      } else if (A === 2) {
        if (m[0] === ".") {
          if (m[1] === ".")
            break;
          if (m[1] === "/") {
            m = m.slice(2);
            continue;
          }
        } else if (m[0] === "/" && (m[1] === "." || m[1] === "/")) {
          S.push("/");
          break;
        }
      } else if (A === 3 && m === "/..") {
        S.length !== 0 && S.pop(), S.push("/");
        break;
      }
      if (m[0] === ".") {
        if (m[1] === ".") {
          if (m[2] === "/") {
            m = m.slice(3);
            continue;
          }
        } else if (m[1] === "/") {
          m = m.slice(2);
          continue;
        }
      } else if (m[0] === "/" && m[1] === ".") {
        if (m[2] === "/") {
          m = m.slice(2);
          continue;
        } else if (m[2] === "." && m[3] === "/") {
          m = m.slice(3), S.length !== 0 && S.pop();
          continue;
        }
      }
      if ((P = m.indexOf("/", 1)) === -1) {
        S.push(m);
        break;
      } else
        S.push(m.slice(0, P)), m = m.slice(P);
    }
    return S.join("");
  }
  const v = { "@": "%40", "/": "%2F", "?": "%3F", "#": "%23", ":": "%3A" }, b = /[@/?#:]/g, w = /[@/?#]/g;
  function _(f, m) {
    const S = m ? w : b;
    return S.lastIndex = 0, f.replace(S, (P) => v[P]);
  }
  function $(f, m = !1) {
    if (f.indexOf("%") === -1)
      return f;
    let S = "";
    for (let P = 0; P < f.length; P++) {
      if (f[P] === "%" && P + 2 < f.length) {
        const A = f.slice(P + 1, P + 3);
        if (h(A)) {
          const C = A.toUpperCase(), D = String.fromCharCode(parseInt(C, 16));
          m && o(D) ? S += D : S += "%" + C, P += 2;
          continue;
        }
      }
      S += f[P];
    }
    return S;
  }
  function d(f) {
    let m = "";
    for (let S = 0; S < f.length; S++) {
      if (f[S] === "%" && S + 2 < f.length) {
        const P = f.slice(S + 1, S + 3);
        if (h(P)) {
          const A = P.toUpperCase(), C = String.fromCharCode(parseInt(A, 16));
          C !== "." && o(C) ? m += C : m += "%" + A, S += 2;
          continue;
        }
      }
      c(f[S]) ? m += f[S] : m += escape(f[S]);
    }
    return m;
  }
  function E(f) {
    let m = "";
    for (let S = 0; S < f.length; S++) {
      if (f[S] === "%" && S + 2 < f.length) {
        const P = f.slice(S + 1, S + 3);
        if (h(P)) {
          m += "%" + P.toUpperCase(), S += 2;
          continue;
        }
      }
      m += escape(f[S]);
    }
    return m;
  }
  function R(f) {
    const m = [];
    if (f.userinfo !== void 0 && (m.push(f.userinfo), m.push("@")), f.host !== void 0) {
      let S = unescape(f.host);
      if (!r(S)) {
        const P = i(S);
        P.isIPV6 === !0 ? S = `[${P.escapedHost}]` : S = _(S, !1);
      }
      m.push(S);
    }
    return (typeof f.port == "number" || typeof f.port == "string") && (m.push(":"), m.push(String(f.port))), m.length ? m.join("") : void 0;
  }
  return Dn = {
    nonSimpleDomain: t,
    recomposeAuthority: R,
    reescapeHostDelimiters: _,
    normalizePercentEncoding: $,
    normalizePathEncoding: d,
    escapePreservingEscapes: E,
    removeDotSegments: y,
    isIPv4: r,
    isUUID: e,
    normalizeIPv6: i,
    stringArrayToHexStripped: a
  }, Dn;
}
var Mn, xi;
function el() {
  if (xi) return Mn;
  xi = 1;
  const { isUUID: e } = ru(), r = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu, h = (
    /** @type {const} */
    [
      "http",
      "https",
      "ws",
      "wss",
      "urn",
      "urn:uuid"
    ]
  );
  function o(f) {
    return h.indexOf(
      /** @type {*} */
      f
    ) !== -1;
  }
  function c(f) {
    return f.secure === !0 ? !0 : f.secure === !1 ? !1 : f.scheme ? f.scheme.length === 3 && (f.scheme[0] === "w" || f.scheme[0] === "W") && (f.scheme[1] === "s" || f.scheme[1] === "S") && (f.scheme[2] === "s" || f.scheme[2] === "S") : !1;
  }
  function a(f) {
    return f.host || (f.error = f.error || "HTTP URIs must have a host."), f;
  }
  function t(f) {
    const m = String(f.scheme).toLowerCase() === "https";
    return (f.port === (m ? 443 : 80) || f.port === "") && (f.port = void 0), f.path || (f.path = "/"), f;
  }
  function s(f) {
    return f.secure = c(f), f.resourceName = (f.path || "/") + (f.query ? "?" + f.query : ""), f.path = void 0, f.query = void 0, f;
  }
  function n(f) {
    if ((f.port === (c(f) ? 443 : 80) || f.port === "") && (f.port = void 0), typeof f.secure == "boolean" && (f.scheme = f.secure ? "wss" : "ws", f.secure = void 0), f.resourceName) {
      const [m, S] = f.resourceName.split("?");
      f.path = m && m !== "/" ? m : void 0, f.query = S, f.resourceName = void 0;
    }
    return f.fragment = void 0, f;
  }
  function u(f, m) {
    if (!f.path)
      return f.error = "URN can not be parsed", f;
    const S = f.path.match(r);
    if (S) {
      const P = m.scheme || f.scheme || "urn";
      f.nid = S[1].toLowerCase(), f.nss = S[2];
      const A = `${P}:${m.nid || f.nid}`, C = R(A);
      f.path = void 0, C && (f = C.parse(f, m));
    } else
      f.error = f.error || "URN can not be parsed.";
    return f;
  }
  function i(f, m) {
    if (f.nid === void 0)
      throw new Error("URN without nid cannot be serialized");
    const S = m.scheme || f.scheme || "urn", P = f.nid.toLowerCase(), A = `${S}:${m.nid || P}`, C = R(A);
    C && (f = C.serialize(f, m));
    const D = f, F = f.nss;
    return D.path = `${P || m.nid}:${F}`, m.skipEscape = !0, D;
  }
  function p(f, m) {
    const S = f;
    return S.uuid = S.nss, S.nss = void 0, !m.tolerant && (!S.uuid || !e(S.uuid)) && (S.error = S.error || "UUID is not valid."), S;
  }
  function y(f) {
    const m = f;
    return m.nss = (f.uuid || "").toLowerCase(), m;
  }
  const v = (
    /** @type {SchemeHandler} */
    {
      scheme: "http",
      domainHost: !0,
      parse: a,
      serialize: t
    }
  ), b = (
    /** @type {SchemeHandler} */
    {
      scheme: "https",
      domainHost: v.domainHost,
      parse: a,
      serialize: t
    }
  ), w = (
    /** @type {SchemeHandler} */
    {
      scheme: "ws",
      domainHost: !0,
      parse: s,
      serialize: n
    }
  ), _ = (
    /** @type {SchemeHandler} */
    {
      scheme: "wss",
      domainHost: w.domainHost,
      parse: w.parse,
      serialize: w.serialize
    }
  ), E = (
    /** @type {Record<SchemeName, SchemeHandler>} */
    {
      http: v,
      https: b,
      ws: w,
      wss: _,
      urn: (
        /** @type {SchemeHandler} */
        {
          scheme: "urn",
          parse: u,
          serialize: i,
          skipNormalize: !0
        }
      ),
      "urn:uuid": (
        /** @type {SchemeHandler} */
        {
          scheme: "urn:uuid",
          parse: p,
          serialize: y,
          skipNormalize: !0
        }
      )
    }
  );
  Object.setPrototypeOf(E, null);
  function R(f) {
    return f && (E[
      /** @type {SchemeName} */
      f
    ] || E[
      /** @type {SchemeName} */
      f.toLowerCase()
    ]) || void 0;
  }
  return Mn = {
    wsIsSecure: c,
    SCHEMES: E,
    isValidSchemeName: o,
    getSchemeHandler: R
  }, Mn;
}
var Bi;
function nu() {
  if (Bi) return dt.exports;
  Bi = 1;
  const { normalizeIPv6: e, removeDotSegments: r, recomposeAuthority: h, normalizePercentEncoding: o, normalizePathEncoding: c, escapePreservingEscapes: a, reescapeHostDelimiters: t, isIPv4: s, nonSimpleDomain: n } = ru(), { SCHEMES: u, getSchemeHandler: i } = el();
  function p(P, A) {
    return typeof P == "string" ? P = /** @type {T} */
    R(P, A) : typeof P == "object" && (P = /** @type {T} */
    E(w(P, A), A)), P;
  }
  function y(P, A, C) {
    const D = C ? Object.assign({ scheme: "null" }, C) : { scheme: "null" }, F = v(E(P, D), E(A, D), D, !0);
    return D.skipEscape = !0, w(F, D);
  }
  function v(P, A, C, D) {
    const F = {};
    return D || (P = E(w(P, C), C), A = E(w(A, C), C)), C = C || {}, !C.tolerant && A.scheme ? (F.scheme = A.scheme, F.userinfo = A.userinfo, F.host = A.host, F.port = A.port, F.path = r(A.path || ""), F.query = A.query) : (A.userinfo !== void 0 || A.host !== void 0 || A.port !== void 0 ? (F.userinfo = A.userinfo, F.host = A.host, F.port = A.port, F.path = r(A.path || ""), F.query = A.query) : (A.path ? (A.path[0] === "/" ? F.path = r(A.path) : ((P.userinfo !== void 0 || P.host !== void 0 || P.port !== void 0) && !P.path ? F.path = "/" + A.path : P.path ? F.path = P.path.slice(0, P.path.lastIndexOf("/") + 1) + A.path : F.path = A.path, F.path = r(F.path)), F.query = A.query) : (F.path = P.path, A.query !== void 0 ? F.query = A.query : F.query = P.query), F.userinfo = P.userinfo, F.host = P.host, F.port = P.port), F.scheme = P.scheme), F.fragment = A.fragment, F;
  }
  function b(P, A, C) {
    const D = m(P, C), F = m(A, C);
    return D !== void 0 && F !== void 0 && D.toLowerCase() === F.toLowerCase();
  }
  function w(P, A) {
    const C = {
      host: P.host,
      scheme: P.scheme,
      userinfo: P.userinfo,
      port: P.port,
      path: P.path,
      query: P.query,
      nid: P.nid,
      nss: P.nss,
      uuid: P.uuid,
      fragment: P.fragment,
      reference: P.reference,
      resourceName: P.resourceName,
      secure: P.secure,
      error: ""
    }, D = Object.assign({}, A), F = [], G = i(D.scheme || C.scheme);
    G && G.serialize && G.serialize(C, D), C.path !== void 0 && (D.skipEscape ? C.path = o(C.path) : (C.path = a(C.path), C.scheme !== void 0 && (C.path = C.path.split("%3A").join(":")))), D.reference !== "suffix" && C.scheme && F.push(C.scheme, ":");
    const B = h(C);
    if (B !== void 0 && (D.reference !== "suffix" && F.push("//"), F.push(B), C.path && C.path[0] !== "/" && F.push("/")), C.path !== void 0) {
      let X = C.path;
      !D.absolutePath && (!G || !G.absolutePath) && (X = r(X)), B === void 0 && X[0] === "/" && X[1] === "/" && (X = "/%2F" + X.slice(2)), F.push(X);
    }
    return C.query !== void 0 && F.push("?", C.query), C.fragment !== void 0 && F.push("#", C.fragment), F.join("");
  }
  const _ = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;
  function $(P, A) {
    if (A[2] !== void 0 && P.path && P.path[0] !== "/")
      return 'URI path must start with "/" when authority is present.';
    if (typeof P.port == "number" && (P.port < 0 || P.port > 65535))
      return "URI port is malformed.";
  }
  function d(P, A) {
    const C = Object.assign({}, A), D = {
      scheme: void 0,
      userinfo: void 0,
      host: "",
      port: void 0,
      path: "",
      query: void 0,
      fragment: void 0
    };
    let F = !1, G = !1;
    C.reference === "suffix" && (C.scheme ? P = C.scheme + ":" + P : P = "//" + P);
    const B = P.match(_);
    if (B) {
      D.scheme = B[1], D.userinfo = B[3], D.host = B[4], D.port = parseInt(B[5], 10), D.path = B[6] || "", D.query = B[7], D.fragment = B[8], isNaN(D.port) && (D.port = B[5]);
      const X = $(D, B);
      if (X !== void 0 && (D.error = D.error || X, F = !0), D.host)
        if (s(D.host) === !1) {
          const M = e(D.host);
          D.host = M.host.toLowerCase(), G = M.isIPV6;
        } else
          G = !0;
      D.scheme === void 0 && D.userinfo === void 0 && D.host === void 0 && D.port === void 0 && D.query === void 0 && !D.path ? D.reference = "same-document" : D.scheme === void 0 ? D.reference = "relative" : D.fragment === void 0 ? D.reference = "absolute" : D.reference = "uri", C.reference && C.reference !== "suffix" && C.reference !== D.reference && (D.error = D.error || "URI is not a " + C.reference + " reference.");
      const Q = i(C.scheme || D.scheme);
      if (!C.unicodeSupport && (!Q || !Q.unicodeSupport) && D.host && (C.domainHost || Q && Q.domainHost) && G === !1 && n(D.host))
        try {
          D.host = new URL("http://" + D.host).hostname;
        } catch (x) {
          D.error = D.error || "Host's domain name can not be converted to ASCII: " + x;
        }
      if ((!Q || Q && !Q.skipNormalize) && (P.indexOf("%") !== -1 && (D.scheme !== void 0 && (D.scheme = unescape(D.scheme)), D.host !== void 0 && (D.host = t(unescape(D.host), G))), D.path && (D.path = c(D.path)), D.fragment))
        try {
          D.fragment = encodeURI(decodeURIComponent(D.fragment));
        } catch {
          D.error = D.error || "URI malformed";
        }
      Q && Q.parse && Q.parse(D, C);
    } else
      D.error = D.error || "URI can not be parsed.";
    return { parsed: D, malformedAuthorityOrPort: F };
  }
  function E(P, A) {
    return d(P, A).parsed;
  }
  function R(P, A) {
    return f(P, A).normalized;
  }
  function f(P, A) {
    const { parsed: C, malformedAuthorityOrPort: D } = d(P, A);
    return {
      normalized: D ? P : w(C, A),
      malformedAuthorityOrPort: D
    };
  }
  function m(P, A) {
    if (typeof P == "string") {
      const { normalized: C, malformedAuthorityOrPort: D } = f(P, A);
      return D ? void 0 : C;
    }
    if (typeof P == "object")
      return w(P, A);
  }
  const S = {
    SCHEMES: u,
    normalize: p,
    resolve: y,
    resolveComponent: v,
    equal: b,
    serialize: w,
    parse: E
  };
  return dt.exports = S, dt.exports.default = S, dt.exports.fastUri = S, dt.exports;
}
var Wi;
function tl() {
  if (Wi) return Lt;
  Wi = 1, Object.defineProperty(Lt, "__esModule", { value: !0 });
  const e = nu();
  return e.code = 'require("ajv/dist/runtime/uri").default', Lt.default = e, Lt;
}
var Ji;
function rl() {
  return Ji || (Ji = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
    var r = /* @__PURE__ */ mn();
    Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
      return r.KeywordCxt;
    } });
    var h = /* @__PURE__ */ ne();
    Object.defineProperty(e, "_", { enumerable: !0, get: function() {
      return h._;
    } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
      return h.str;
    } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
      return h.stringify;
    } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
      return h.nil;
    } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
      return h.Name;
    } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
      return h.CodeGen;
    } });
    const o = /* @__PURE__ */ Gs(), c = /* @__PURE__ */ yn(), a = /* @__PURE__ */ eu(), t = /* @__PURE__ */ Hs(), s = /* @__PURE__ */ ne(), n = /* @__PURE__ */ pn(), u = /* @__PURE__ */ un(), i = /* @__PURE__ */ ie(), p = Zu, y = /* @__PURE__ */ tl(), v = (j, O) => new RegExp(j, O);
    v.code = "new RegExp";
    const b = ["removeAdditional", "useDefaults", "coerceTypes"], w = /* @__PURE__ */ new Set([
      "validate",
      "serialize",
      "parse",
      "wrapper",
      "root",
      "schema",
      "keyword",
      "pattern",
      "formats",
      "validate$data",
      "func",
      "obj",
      "Error"
    ]), _ = {
      errorDataPath: "",
      format: "`validateFormats: false` can be used instead.",
      nullable: '"nullable" keyword is supported by default.',
      jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
      extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
      missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
      processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
      sourceCode: "Use option `code: {source: true}`",
      strictDefaults: "It is default now, see option `strict`.",
      strictKeywords: "It is default now, see option `strict`.",
      uniqueItems: '"uniqueItems" keyword is always validated.',
      unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
      cache: "Map is used as cache, schema object as key.",
      serialize: "Map is used as cache, schema object as key.",
      ajvErrors: "It is default now."
    }, $ = {
      ignoreKeywordsWithRef: "",
      jsPropertySyntax: "",
      unicode: '"minLength"/"maxLength" account for unicode characters by default.'
    }, d = 200;
    function E(j) {
      var O, q, N, l, g, T, U, z, J, Y, I, k, L, V, H, W, Z, de, oe, ce, se, Se, he, He, xe;
      const Re = j.strict, Be = (O = j.code) === null || O === void 0 ? void 0 : O.optimize, ut = Be === !0 || Be === void 0 ? 1 : Be || 0, lt = (N = (q = j.code) === null || q === void 0 ? void 0 : q.regExp) !== null && N !== void 0 ? N : v, Pn = (l = j.uriResolver) !== null && l !== void 0 ? l : y.default;
      return {
        strictSchema: (T = (g = j.strictSchema) !== null && g !== void 0 ? g : Re) !== null && T !== void 0 ? T : !0,
        strictNumbers: (z = (U = j.strictNumbers) !== null && U !== void 0 ? U : Re) !== null && z !== void 0 ? z : !0,
        strictTypes: (Y = (J = j.strictTypes) !== null && J !== void 0 ? J : Re) !== null && Y !== void 0 ? Y : "log",
        strictTuples: (k = (I = j.strictTuples) !== null && I !== void 0 ? I : Re) !== null && k !== void 0 ? k : "log",
        strictRequired: (V = (L = j.strictRequired) !== null && L !== void 0 ? L : Re) !== null && V !== void 0 ? V : !1,
        code: j.code ? { ...j.code, optimize: ut, regExp: lt } : { optimize: ut, regExp: lt },
        loopRequired: (H = j.loopRequired) !== null && H !== void 0 ? H : d,
        loopEnum: (W = j.loopEnum) !== null && W !== void 0 ? W : d,
        meta: (Z = j.meta) !== null && Z !== void 0 ? Z : !0,
        messages: (de = j.messages) !== null && de !== void 0 ? de : !0,
        inlineRefs: (oe = j.inlineRefs) !== null && oe !== void 0 ? oe : !0,
        schemaId: (ce = j.schemaId) !== null && ce !== void 0 ? ce : "$id",
        addUsedSchema: (se = j.addUsedSchema) !== null && se !== void 0 ? se : !0,
        validateSchema: (Se = j.validateSchema) !== null && Se !== void 0 ? Se : !0,
        validateFormats: (he = j.validateFormats) !== null && he !== void 0 ? he : !0,
        unicodeRegExp: (He = j.unicodeRegExp) !== null && He !== void 0 ? He : !0,
        int32range: (xe = j.int32range) !== null && xe !== void 0 ? xe : !0,
        uriResolver: Pn
      };
    }
    class R {
      constructor(O = {}) {
        this.schemas = {}, this.refs = {}, this.formats = /* @__PURE__ */ Object.create(null), this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), O = this.opts = { ...O, ...E(O) };
        const { es5: q, lines: N } = this.opts.code;
        this.scope = new s.ValueScope({ scope: {}, prefixes: w, es5: q, lines: N }), this.logger = F(O.logger);
        const l = O.validateFormats;
        O.validateFormats = !1, this.RULES = (0, a.getRules)(), f.call(this, _, O, "NOT SUPPORTED"), f.call(this, $, O, "DEPRECATED", "warn"), this._metaOpts = C.call(this), O.formats && P.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), O.keywords && A.call(this, O.keywords), typeof O.meta == "object" && this.addMetaSchema(O.meta), S.call(this), O.validateFormats = l;
      }
      _addVocabularies() {
        this.addKeyword("$async");
      }
      _addDefaultMetaSchema() {
        const { $data: O, meta: q, schemaId: N } = this.opts;
        let l = p;
        N === "id" && (l = { ...p }, l.id = l.$id, delete l.$id), q && O && this.addMetaSchema(l, l[N], !1);
      }
      defaultMeta() {
        const { meta: O, schemaId: q } = this.opts;
        return this.opts.defaultMeta = typeof O == "object" ? O[q] || O : void 0;
      }
      validate(O, q) {
        let N;
        if (typeof O == "string") {
          if (N = this.getSchema(O), !N)
            throw new Error(`no schema with key or ref "${O}"`);
        } else
          N = this.compile(O);
        const l = N(q);
        return "$async" in N || (this.errors = N.errors), l;
      }
      compile(O, q) {
        const N = this._addSchema(O, q);
        return N.validate || this._compileSchemaEnv(N);
      }
      compileAsync(O, q) {
        if (typeof this.opts.loadSchema != "function")
          throw new Error("options.loadSchema should be a function");
        const { loadSchema: N } = this.opts;
        return l.call(this, O, q);
        async function l(Y, I) {
          await g.call(this, Y.$schema);
          const k = this._addSchema(Y, I);
          return k.validate || T.call(this, k);
        }
        async function g(Y) {
          Y && !this.getSchema(Y) && await l.call(this, { $ref: Y }, !0);
        }
        async function T(Y) {
          try {
            return this._compileSchemaEnv(Y);
          } catch (I) {
            if (!(I instanceof c.default))
              throw I;
            return U.call(this, I), await z.call(this, I.missingSchema), T.call(this, Y);
          }
        }
        function U({ missingSchema: Y, missingRef: I }) {
          if (this.refs[Y])
            throw new Error(`AnySchema ${Y} is loaded but ${I} cannot be resolved`);
        }
        async function z(Y) {
          const I = await J.call(this, Y);
          this.refs[Y] || await g.call(this, I.$schema), this.refs[Y] || this.addSchema(I, Y, q);
        }
        async function J(Y) {
          const I = this._loading[Y];
          if (I)
            return I;
          try {
            return await (this._loading[Y] = N(Y));
          } finally {
            delete this._loading[Y];
          }
        }
      }
      // Adds schema to the instance
      addSchema(O, q, N, l = this.opts.validateSchema) {
        if (Array.isArray(O)) {
          for (const T of O)
            this.addSchema(T, void 0, N, l);
          return this;
        }
        let g;
        if (typeof O == "object") {
          const { schemaId: T } = this.opts;
          if (g = O[T], g !== void 0 && typeof g != "string")
            throw new Error(`schema ${T} must be string`);
        }
        return q = (0, n.normalizeId)(q || g), this._checkUnique(q), this.schemas[q] = this._addSchema(O, N, q, l, !0), this;
      }
      // Add schema that will be used to validate other schemas
      // options in META_IGNORE_OPTIONS are alway set to false
      addMetaSchema(O, q, N = this.opts.validateSchema) {
        return this.addSchema(O, q, !0, N), this;
      }
      //  Validate schema against its meta-schema
      validateSchema(O, q) {
        if (typeof O == "boolean")
          return !0;
        let N;
        if (N = O.$schema, N !== void 0 && typeof N != "string")
          throw new Error("$schema must be a string");
        if (N = N || this.opts.defaultMeta || this.defaultMeta(), !N)
          return this.logger.warn("meta-schema not available"), this.errors = null, !0;
        const l = this.validate(N, O);
        if (!l && q) {
          const g = "schema is invalid: " + this.errorsText();
          if (this.opts.validateSchema === "log")
            this.logger.error(g);
          else
            throw new Error(g);
        }
        return l;
      }
      // Get compiled schema by `key` or `ref`.
      // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
      getSchema(O) {
        let q;
        for (; typeof (q = m.call(this, O)) == "string"; )
          O = q;
        if (q === void 0) {
          const { schemaId: N } = this.opts, l = new t.SchemaEnv({ schema: {}, schemaId: N });
          if (q = t.resolveSchema.call(this, l, O), !q)
            return;
          this.refs[O] = q;
        }
        return q.validate || this._compileSchemaEnv(q);
      }
      // Remove cached schema(s).
      // If no parameter is passed all schemas but meta-schemas are removed.
      // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
      // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
      removeSchema(O) {
        if (O instanceof RegExp)
          return this._removeAllSchemas(this.schemas, O), this._removeAllSchemas(this.refs, O), this;
        switch (typeof O) {
          case "undefined":
            return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
          case "string": {
            const q = m.call(this, O);
            return typeof q == "object" && this._cache.delete(q.schema), delete this.schemas[O], delete this.refs[O], this;
          }
          case "object": {
            const q = O;
            this._cache.delete(q);
            let N = O[this.opts.schemaId];
            return N && (N = (0, n.normalizeId)(N), delete this.schemas[N], delete this.refs[N]), this;
          }
          default:
            throw new Error("ajv.removeSchema: invalid parameter");
        }
      }
      // add "vocabulary" - a collection of keywords
      addVocabulary(O) {
        for (const q of O)
          this.addKeyword(q);
        return this;
      }
      addKeyword(O, q) {
        let N;
        if (typeof O == "string")
          N = O, typeof q == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), q.keyword = N);
        else if (typeof O == "object" && q === void 0) {
          if (q = O, N = q.keyword, Array.isArray(N) && !N.length)
            throw new Error("addKeywords: keyword must be string or non-empty array");
        } else
          throw new Error("invalid addKeywords parameters");
        if (B.call(this, N, q), !q)
          return (0, i.eachItem)(N, (g) => X.call(this, g)), this;
        x.call(this, q);
        const l = {
          ...q,
          type: (0, u.getJSONTypes)(q.type),
          schemaType: (0, u.getJSONTypes)(q.schemaType)
        };
        return (0, i.eachItem)(N, l.type.length === 0 ? (g) => X.call(this, g, l) : (g) => l.type.forEach((T) => X.call(this, g, l, T))), this;
      }
      getKeyword(O) {
        const q = this.RULES.all[O];
        return typeof q == "object" ? q.definition : !!q;
      }
      // Remove keyword
      removeKeyword(O) {
        const { RULES: q } = this;
        delete q.keywords[O], delete q.all[O];
        for (const N of q.rules) {
          const l = N.rules.findIndex((g) => g.keyword === O);
          l >= 0 && N.rules.splice(l, 1);
        }
        return this;
      }
      // Add format
      addFormat(O, q) {
        return typeof q == "string" && (q = new RegExp(q)), this.formats[O] = q, this;
      }
      errorsText(O = this.errors, { separator: q = ", ", dataVar: N = "data" } = {}) {
        return !O || O.length === 0 ? "No errors" : O.map((l) => `${N}${l.instancePath} ${l.message}`).reduce((l, g) => l + q + g);
      }
      $dataMetaSchema(O, q) {
        const N = this.RULES.all;
        O = JSON.parse(JSON.stringify(O));
        for (const l of q) {
          const g = l.split("/").slice(1);
          let T = O;
          for (const U of g)
            T = T[U];
          for (const U in N) {
            const z = N[U];
            if (typeof z != "object")
              continue;
            const { $data: J } = z.definition, Y = T[U];
            J && Y && (T[U] = K(Y));
          }
        }
        return O;
      }
      _removeAllSchemas(O, q) {
        for (const N in O) {
          const l = O[N];
          (!q || q.test(N)) && (typeof l == "string" ? delete O[N] : l && !l.meta && (this._cache.delete(l.schema), delete O[N]));
        }
      }
      _addSchema(O, q, N, l = this.opts.validateSchema, g = this.opts.addUsedSchema) {
        let T;
        const { schemaId: U } = this.opts;
        if (typeof O == "object")
          T = O[U];
        else {
          if (this.opts.jtd)
            throw new Error("schema must be object");
          if (typeof O != "boolean")
            throw new Error("schema must be object or boolean");
        }
        let z = this._cache.get(O);
        if (z !== void 0)
          return z;
        N = (0, n.normalizeId)(T || N);
        const J = n.getSchemaRefs.call(this, O, N);
        return z = new t.SchemaEnv({ schema: O, schemaId: U, meta: q, baseId: N, localRefs: J }), this._cache.set(z.schema, z), g && !N.startsWith("#") && (N && this._checkUnique(N), this.refs[N] = z), l && this.validateSchema(O, !0), z;
      }
      _checkUnique(O) {
        if (this.schemas[O] || this.refs[O])
          throw new Error(`schema with key or id "${O}" already exists`);
      }
      _compileSchemaEnv(O) {
        if (O.meta ? this._compileMetaSchema(O) : t.compileSchema.call(this, O), !O.validate)
          throw new Error("ajv implementation error");
        return O.validate;
      }
      _compileMetaSchema(O) {
        const q = this.opts;
        this.opts = this._metaOpts;
        try {
          t.compileSchema.call(this, O);
        } finally {
          this.opts = q;
        }
      }
    }
    R.ValidationError = o.default, R.MissingRefError = c.default, e.default = R;
    function f(j, O, q, N = "error") {
      for (const l in j) {
        const g = l;
        g in O && this.logger[N](`${q}: option ${l}. ${j[g]}`);
      }
    }
    function m(j) {
      return j = (0, n.normalizeId)(j), this.schemas[j] || this.refs[j];
    }
    function S() {
      const j = this.opts.schemas;
      if (j)
        if (Array.isArray(j))
          this.addSchema(j);
        else
          for (const O in j)
            this.addSchema(j[O], O);
    }
    function P() {
      for (const j in this.opts.formats) {
        const O = this.opts.formats[j];
        O && this.addFormat(j, O);
      }
    }
    function A(j) {
      if (Array.isArray(j)) {
        this.addVocabulary(j);
        return;
      }
      this.logger.warn("keywords option as map is deprecated, pass array");
      for (const O in j) {
        const q = j[O];
        q.keyword || (q.keyword = O), this.addKeyword(q);
      }
    }
    function C() {
      const j = { ...this.opts };
      for (const O of b)
        delete j[O];
      return j;
    }
    const D = { log() {
    }, warn() {
    }, error() {
    } };
    function F(j) {
      if (j === !1)
        return D;
      if (j === void 0)
        return console;
      if (j.log && j.warn && j.error)
        return j;
      throw new Error("logger must implement log, warn and error methods");
    }
    const G = /^[a-z_$][a-z0-9_$:-]*$/i;
    function B(j, O) {
      const { RULES: q } = this;
      if ((0, i.eachItem)(j, (N) => {
        if (q.keywords[N])
          throw new Error(`Keyword ${N} is already defined`);
        if (!G.test(N))
          throw new Error(`Keyword ${N} has invalid name`);
      }), !!O && O.$data && !("code" in O || "validate" in O))
        throw new Error('$data keyword must have "code" or "validate" function');
    }
    function X(j, O, q) {
      var N;
      const l = O == null ? void 0 : O.post;
      if (q && l)
        throw new Error('keyword with "post" flag cannot have "type"');
      const { RULES: g } = this;
      let T = l ? g.post : g.rules.find(({ type: z }) => z === q);
      if (T || (T = { type: q, rules: [] }, g.rules.push(T)), g.keywords[j] = !0, !O)
        return;
      const U = {
        keyword: j,
        definition: {
          ...O,
          type: (0, u.getJSONTypes)(O.type),
          schemaType: (0, u.getJSONTypes)(O.schemaType)
        }
      };
      O.before ? Q.call(this, T, U, O.before) : T.rules.push(U), g.all[j] = U, (N = O.implements) === null || N === void 0 || N.forEach((z) => this.addKeyword(z));
    }
    function Q(j, O, q) {
      const N = j.rules.findIndex((l) => l.keyword === q);
      N >= 0 ? j.rules.splice(N, 0, O) : (j.rules.push(O), this.logger.warn(`rule ${q} is not defined`));
    }
    function x(j) {
      let { metaSchema: O } = j;
      O !== void 0 && (j.$data && this.opts.$data && (O = K(O)), j.validateSchema = this.compile(O, !0));
    }
    const M = {
      $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
    };
    function K(j) {
      return { anyOf: [j, M] };
    }
  })(In)), In;
}
var Ft = {}, Vt = {}, Ut = {}, Xi;
function nl() {
  if (Xi) return Ut;
  Xi = 1, Object.defineProperty(Ut, "__esModule", { value: !0 });
  const e = {
    keyword: "id",
    code() {
      throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
    }
  };
  return Ut.default = e, Ut;
}
var Ue = {}, Yi;
function sl() {
  if (Yi) return Ue;
  Yi = 1, Object.defineProperty(Ue, "__esModule", { value: !0 }), Ue.callRef = Ue.getValidate = void 0;
  const e = /* @__PURE__ */ yn(), r = /* @__PURE__ */ Te(), h = /* @__PURE__ */ ne(), o = /* @__PURE__ */ Ke(), c = /* @__PURE__ */ Hs(), a = /* @__PURE__ */ ie(), t = {
    keyword: "$ref",
    schemaType: "string",
    code(u) {
      const { gen: i, schema: p, it: y } = u, { baseId: v, schemaEnv: b, validateName: w, opts: _, self: $ } = y, { root: d } = b;
      if ((p === "#" || p === "#/") && v === d.baseId)
        return R();
      const E = c.resolveRef.call($, d, v, p);
      if (E === void 0)
        throw new e.default(y.opts.uriResolver, v, p);
      if (E instanceof c.SchemaEnv)
        return f(E);
      return m(E);
      function R() {
        if (b === d)
          return n(u, w, b, b.$async);
        const S = i.scopeValue("root", { ref: d });
        return n(u, (0, h._)`${S}.validate`, d, d.$async);
      }
      function f(S) {
        const P = s(u, S);
        n(u, P, S, S.$async);
      }
      function m(S) {
        const P = i.scopeValue("schema", _.code.source === !0 ? { ref: S, code: (0, h.stringify)(S) } : { ref: S }), A = i.name("valid"), C = u.subschema({
          schema: S,
          dataTypes: [],
          schemaPath: h.nil,
          topSchemaRef: P,
          errSchemaPath: p
        }, A);
        u.mergeEvaluated(C), u.ok(A);
      }
    }
  };
  function s(u, i) {
    const { gen: p } = u;
    return i.validate ? p.scopeValue("validate", { ref: i.validate }) : (0, h._)`${p.scopeValue("wrapper", { ref: i })}.validate`;
  }
  Ue.getValidate = s;
  function n(u, i, p, y) {
    const { gen: v, it: b } = u, { allErrors: w, schemaEnv: _, opts: $ } = b, d = $.passContext ? o.default.this : h.nil;
    y ? E() : R();
    function E() {
      if (!_.$async)
        throw new Error("async schema referenced by sync schema");
      const S = v.let("valid");
      v.try(() => {
        v.code((0, h._)`await ${(0, r.callValidateCode)(u, i, d)}`), m(i), w || v.assign(S, !0);
      }, (P) => {
        v.if((0, h._)`!(${P} instanceof ${b.ValidationError})`, () => v.throw(P)), f(P), w || v.assign(S, !1);
      }), u.ok(S);
    }
    function R() {
      u.result((0, r.callValidateCode)(u, i, d), () => m(i), () => f(i));
    }
    function f(S) {
      const P = (0, h._)`${S}.errors`;
      v.assign(o.default.vErrors, (0, h._)`${o.default.vErrors} === null ? ${P} : ${o.default.vErrors}.concat(${P})`), v.assign(o.default.errors, (0, h._)`${o.default.vErrors}.length`);
    }
    function m(S) {
      var P;
      if (!b.opts.unevaluated)
        return;
      const A = (P = p == null ? void 0 : p.validate) === null || P === void 0 ? void 0 : P.evaluated;
      if (b.props !== !0)
        if (A && !A.dynamicProps)
          A.props !== void 0 && (b.props = a.mergeEvaluated.props(v, A.props, b.props));
        else {
          const C = v.var("props", (0, h._)`${S}.evaluated.props`);
          b.props = a.mergeEvaluated.props(v, C, b.props, h.Name);
        }
      if (b.items !== !0)
        if (A && !A.dynamicItems)
          A.items !== void 0 && (b.items = a.mergeEvaluated.items(v, A.items, b.items));
        else {
          const C = v.var("items", (0, h._)`${S}.evaluated.items`);
          b.items = a.mergeEvaluated.items(v, C, b.items, h.Name);
        }
    }
  }
  return Ue.callRef = n, Ue.default = t, Ue;
}
var Qi;
function il() {
  if (Qi) return Vt;
  Qi = 1, Object.defineProperty(Vt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ nl(), r = /* @__PURE__ */ sl(), h = [
    "$schema",
    "$id",
    "$defs",
    "$vocabulary",
    { keyword: "$comment" },
    "definitions",
    e.default,
    r.default
  ];
  return Vt.default = h, Vt;
}
var zt = {}, Kt = {}, Zi;
function al() {
  if (Zi) return Kt;
  Zi = 1, Object.defineProperty(Kt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = e.operators, h = {
    maximum: { okStr: "<=", ok: r.LTE, fail: r.GT },
    minimum: { okStr: ">=", ok: r.GTE, fail: r.LT },
    exclusiveMaximum: { okStr: "<", ok: r.LT, fail: r.GTE },
    exclusiveMinimum: { okStr: ">", ok: r.GT, fail: r.LTE }
  }, o = {
    message: ({ keyword: a, schemaCode: t }) => (0, e.str)`must be ${h[a].okStr} ${t}`,
    params: ({ keyword: a, schemaCode: t }) => (0, e._)`{comparison: ${h[a].okStr}, limit: ${t}}`
  }, c = {
    keyword: Object.keys(h),
    type: "number",
    schemaType: "number",
    $data: !0,
    error: o,
    code(a) {
      const { keyword: t, data: s, schemaCode: n } = a;
      a.fail$data((0, e._)`${s} ${h[t].fail} ${n} || isNaN(${s})`);
    }
  };
  return Kt.default = c, Kt;
}
var Gt = {}, ea;
function ol() {
  if (ea) return Gt;
  ea = 1, Object.defineProperty(Gt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), h = {
    keyword: "multipleOf",
    type: "number",
    schemaType: "number",
    $data: !0,
    error: {
      message: ({ schemaCode: o }) => (0, e.str)`must be multiple of ${o}`,
      params: ({ schemaCode: o }) => (0, e._)`{multipleOf: ${o}}`
    },
    code(o) {
      const { gen: c, data: a, schemaCode: t, it: s } = o, n = s.opts.multipleOfPrecision, u = c.let("res"), i = n ? (0, e._)`Math.abs(Math.round(${u}) - ${u}) > 1e-${n}` : (0, e._)`${u} !== parseInt(${u})`;
      o.fail$data((0, e._)`(${t} === 0 || (${u} = ${a}/${t}, ${i}))`);
    }
  };
  return Gt.default = h, Gt;
}
var Ht = {}, xt = {}, ta;
function cl() {
  if (ta) return xt;
  ta = 1, Object.defineProperty(xt, "__esModule", { value: !0 });
  function e(r) {
    const h = r.length;
    let o = 0, c = 0, a;
    for (; c < h; )
      o++, a = r.charCodeAt(c++), a >= 55296 && a <= 56319 && c < h && (a = r.charCodeAt(c), (a & 64512) === 56320 && c++);
    return o;
  }
  return xt.default = e, e.code = 'require("ajv/dist/runtime/ucs2length").default', xt;
}
var ra;
function ul() {
  if (ra) return Ht;
  ra = 1, Object.defineProperty(Ht, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ cl(), c = {
    keyword: ["maxLength", "minLength"],
    type: "string",
    schemaType: "number",
    $data: !0,
    error: {
      message({ keyword: a, schemaCode: t }) {
        const s = a === "maxLength" ? "more" : "fewer";
        return (0, e.str)`must NOT have ${s} than ${t} characters`;
      },
      params: ({ schemaCode: a }) => (0, e._)`{limit: ${a}}`
    },
    code(a) {
      const { keyword: t, data: s, schemaCode: n, it: u } = a, i = t === "maxLength" ? e.operators.GT : e.operators.LT, p = u.opts.unicode === !1 ? (0, e._)`${s}.length` : (0, e._)`${(0, r.useFunc)(a.gen, h.default)}(${s})`;
      a.fail$data((0, e._)`${p} ${i} ${n}`);
    }
  };
  return Ht.default = c, Ht;
}
var Bt = {}, na;
function ll() {
  if (na) return Bt;
  na = 1, Object.defineProperty(Bt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ Te(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ ne(), c = {
    keyword: "pattern",
    type: "string",
    schemaType: "string",
    $data: !0,
    error: {
      message: ({ schemaCode: a }) => (0, h.str)`must match pattern "${a}"`,
      params: ({ schemaCode: a }) => (0, h._)`{pattern: ${a}}`
    },
    code(a) {
      const { gen: t, data: s, $data: n, schema: u, schemaCode: i, it: p } = a, y = p.opts.unicodeRegExp ? "u" : "";
      if (n) {
        const { regExp: v } = p.opts.code, b = v.code === "new RegExp" ? (0, h._)`new RegExp` : (0, r.useFunc)(t, v), w = t.let("valid");
        t.try(() => t.assign(w, (0, h._)`${b}(${i}, ${y}).test(${s})`), () => t.assign(w, !1)), a.fail$data((0, h._)`!${w}`);
      } else {
        const v = (0, e.usePattern)(a, u);
        a.fail$data((0, h._)`!${v}.test(${s})`);
      }
    }
  };
  return Bt.default = c, Bt;
}
var Wt = {}, sa;
function fl() {
  if (sa) return Wt;
  sa = 1, Object.defineProperty(Wt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), h = {
    keyword: ["maxProperties", "minProperties"],
    type: "object",
    schemaType: "number",
    $data: !0,
    error: {
      message({ keyword: o, schemaCode: c }) {
        const a = o === "maxProperties" ? "more" : "fewer";
        return (0, e.str)`must NOT have ${a} than ${c} properties`;
      },
      params: ({ schemaCode: o }) => (0, e._)`{limit: ${o}}`
    },
    code(o) {
      const { keyword: c, data: a, schemaCode: t } = o, s = c === "maxProperties" ? e.operators.GT : e.operators.LT;
      o.fail$data((0, e._)`Object.keys(${a}).length ${s} ${t}`);
    }
  };
  return Wt.default = h, Wt;
}
var Jt = {}, ia;
function dl() {
  if (ia) return Jt;
  ia = 1, Object.defineProperty(Jt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ Te(), r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ ie(), c = {
    keyword: "required",
    type: "object",
    schemaType: "array",
    $data: !0,
    error: {
      message: ({ params: { missingProperty: a } }) => (0, r.str)`must have required property '${a}'`,
      params: ({ params: { missingProperty: a } }) => (0, r._)`{missingProperty: ${a}}`
    },
    code(a) {
      const { gen: t, schema: s, schemaCode: n, data: u, $data: i, it: p } = a, { opts: y } = p;
      if (!i && s.length === 0)
        return;
      const v = s.length >= y.loopRequired;
      if (p.allErrors ? b() : w(), y.strictRequired) {
        const d = a.parentSchema.properties, { definedProperties: E } = a.it;
        for (const R of s)
          if ((d == null ? void 0 : d[R]) === void 0 && !E.has(R)) {
            const f = p.schemaEnv.baseId + p.errSchemaPath, m = `required property "${R}" is not defined at "${f}" (strictRequired)`;
            (0, h.checkStrictMode)(p, m, p.opts.strictRequired);
          }
      }
      function b() {
        if (v || i)
          a.block$data(r.nil, _);
        else
          for (const d of s)
            (0, e.checkReportMissingProp)(a, d);
      }
      function w() {
        const d = t.let("missing");
        if (v || i) {
          const E = t.let("valid", !0);
          a.block$data(E, () => $(d, E)), a.ok(E);
        } else
          t.if((0, e.checkMissingProp)(a, s, d)), (0, e.reportMissingProp)(a, d), t.else();
      }
      function _() {
        t.forOf("prop", n, (d) => {
          a.setParams({ missingProperty: d }), t.if((0, e.noPropertyInData)(t, u, d, y.ownProperties), () => a.error());
        });
      }
      function $(d, E) {
        a.setParams({ missingProperty: d }), t.forOf(d, n, () => {
          t.assign(E, (0, e.propertyInData)(t, u, d, y.ownProperties)), t.if((0, r.not)(E), () => {
            a.error(), t.break();
          });
        }, r.nil);
      }
    }
  };
  return Jt.default = c, Jt;
}
var Xt = {}, aa;
function hl() {
  if (aa) return Xt;
  aa = 1, Object.defineProperty(Xt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), h = {
    keyword: ["maxItems", "minItems"],
    type: "array",
    schemaType: "number",
    $data: !0,
    error: {
      message({ keyword: o, schemaCode: c }) {
        const a = o === "maxItems" ? "more" : "fewer";
        return (0, e.str)`must NOT have ${a} than ${c} items`;
      },
      params: ({ schemaCode: o }) => (0, e._)`{limit: ${o}}`
    },
    code(o) {
      const { keyword: c, data: a, schemaCode: t } = o, s = c === "maxItems" ? e.operators.GT : e.operators.LT;
      o.fail$data((0, e._)`${a}.length ${s} ${t}`);
    }
  };
  return Xt.default = h, Xt;
}
var Yt = {}, Qt = {}, oa;
function xs() {
  if (oa) return Qt;
  oa = 1, Object.defineProperty(Qt, "__esModule", { value: !0 });
  const e = hn();
  return e.code = 'require("ajv/dist/runtime/equal").default', Qt.default = e, Qt;
}
var ca;
function pl() {
  if (ca) return Yt;
  ca = 1, Object.defineProperty(Yt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ un(), r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ ie(), o = /* @__PURE__ */ xs(), a = {
    keyword: "uniqueItems",
    type: "array",
    schemaType: "boolean",
    $data: !0,
    error: {
      message: ({ params: { i: t, j: s } }) => (0, r.str)`must NOT have duplicate items (items ## ${s} and ${t} are identical)`,
      params: ({ params: { i: t, j: s } }) => (0, r._)`{i: ${t}, j: ${s}}`
    },
    code(t) {
      const { gen: s, data: n, $data: u, schema: i, parentSchema: p, schemaCode: y, it: v } = t;
      if (!u && !i)
        return;
      const b = s.let("valid"), w = p.items ? (0, e.getSchemaTypes)(p.items) : [];
      t.block$data(b, _, (0, r._)`${y} === false`), t.ok(b);
      function _() {
        const R = s.let("i", (0, r._)`${n}.length`), f = s.let("j");
        t.setParams({ i: R, j: f }), s.assign(b, !0), s.if((0, r._)`${R} > 1`, () => ($() ? d : E)(R, f));
      }
      function $() {
        return w.length > 0 && !w.some((R) => R === "object" || R === "array");
      }
      function d(R, f) {
        const m = s.name("item"), S = (0, e.checkDataTypes)(w, m, v.opts.strictNumbers, e.DataType.Wrong), P = s.const("indices", (0, r._)`{}`);
        s.for((0, r._)`;${R}--;`, () => {
          s.let(m, (0, r._)`${n}[${R}]`), s.if(S, (0, r._)`continue`), w.length > 1 && s.if((0, r._)`typeof ${m} == "string"`, (0, r._)`${m} += "_"`), s.if((0, r._)`typeof ${P}[${m}] == "number"`, () => {
            s.assign(f, (0, r._)`${P}[${m}]`), t.error(), s.assign(b, !1).break();
          }).code((0, r._)`${P}[${m}] = ${R}`);
        });
      }
      function E(R, f) {
        const m = (0, h.useFunc)(s, o.default), S = s.name("outer");
        s.label(S).for((0, r._)`;${R}--;`, () => s.for((0, r._)`${f} = ${R}; ${f}--;`, () => s.if((0, r._)`${m}(${n}[${R}], ${n}[${f}])`, () => {
          t.error(), s.assign(b, !1).break(S);
        })));
      }
    }
  };
  return Yt.default = a, Yt;
}
var Zt = {}, ua;
function ml() {
  if (ua) return Zt;
  ua = 1, Object.defineProperty(Zt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ xs(), c = {
    keyword: "const",
    $data: !0,
    error: {
      message: "must be equal to constant",
      params: ({ schemaCode: a }) => (0, e._)`{allowedValue: ${a}}`
    },
    code(a) {
      const { gen: t, data: s, $data: n, schemaCode: u, schema: i } = a;
      n || i && typeof i == "object" ? a.fail$data((0, e._)`!${(0, r.useFunc)(t, h.default)}(${s}, ${u})`) : a.fail((0, e._)`${i} !== ${s}`);
    }
  };
  return Zt.default = c, Zt;
}
var er = {}, la;
function yl() {
  if (la) return er;
  la = 1, Object.defineProperty(er, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ xs(), c = {
    keyword: "enum",
    schemaType: "array",
    $data: !0,
    error: {
      message: "must be equal to one of the allowed values",
      params: ({ schemaCode: a }) => (0, e._)`{allowedValues: ${a}}`
    },
    code(a) {
      const { gen: t, data: s, $data: n, schema: u, schemaCode: i, it: p } = a;
      if (!n && u.length === 0)
        throw new Error("enum must have non-empty array");
      const y = u.length >= p.opts.loopEnum;
      let v;
      const b = () => v ?? (v = (0, r.useFunc)(t, h.default));
      let w;
      if (y || n)
        w = t.let("valid"), a.block$data(w, _);
      else {
        if (!Array.isArray(u))
          throw new Error("ajv implementation error");
        const d = t.const("vSchema", i);
        w = (0, e.or)(...u.map((E, R) => $(d, R)));
      }
      a.pass(w);
      function _() {
        t.assign(w, !1), t.forOf("v", i, (d) => t.if((0, e._)`${b()}(${s}, ${d})`, () => t.assign(w, !0).break()));
      }
      function $(d, E) {
        const R = u[E];
        return typeof R == "object" && R !== null ? (0, e._)`${b()}(${s}, ${d}[${E}])` : (0, e._)`${s} === ${R}`;
      }
    }
  };
  return er.default = c, er;
}
var fa;
function vl() {
  if (fa) return zt;
  fa = 1, Object.defineProperty(zt, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ al(), r = /* @__PURE__ */ ol(), h = /* @__PURE__ */ ul(), o = /* @__PURE__ */ ll(), c = /* @__PURE__ */ fl(), a = /* @__PURE__ */ dl(), t = /* @__PURE__ */ hl(), s = /* @__PURE__ */ pl(), n = /* @__PURE__ */ ml(), u = /* @__PURE__ */ yl(), i = [
    // number
    e.default,
    r.default,
    // string
    h.default,
    o.default,
    // object
    c.default,
    a.default,
    // array
    t.default,
    s.default,
    // any
    { keyword: "type", schemaType: ["string", "array"] },
    { keyword: "nullable", schemaType: "boolean" },
    n.default,
    u.default
  ];
  return zt.default = i, zt;
}
var tr = {}, st = {}, da;
function su() {
  if (da) return st;
  da = 1, Object.defineProperty(st, "__esModule", { value: !0 }), st.validateAdditionalItems = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), o = {
    keyword: "additionalItems",
    type: "array",
    schemaType: ["boolean", "object"],
    before: "uniqueItems",
    error: {
      message: ({ params: { len: a } }) => (0, e.str)`must NOT have more than ${a} items`,
      params: ({ params: { len: a } }) => (0, e._)`{limit: ${a}}`
    },
    code(a) {
      const { parentSchema: t, it: s } = a, { items: n } = t;
      if (!Array.isArray(n)) {
        (0, r.checkStrictMode)(s, '"additionalItems" is ignored when "items" is not an array of schemas');
        return;
      }
      c(a, n);
    }
  };
  function c(a, t) {
    const { gen: s, schema: n, data: u, keyword: i, it: p } = a;
    p.items = !0;
    const y = s.const("len", (0, e._)`${u}.length`);
    if (n === !1)
      a.setParams({ len: t.length }), a.pass((0, e._)`${y} <= ${t.length}`);
    else if (typeof n == "object" && !(0, r.alwaysValidSchema)(p, n)) {
      const b = s.var("valid", (0, e._)`${y} <= ${t.length}`);
      s.if((0, e.not)(b), () => v(b)), a.ok(b);
    }
    function v(b) {
      s.forRange("i", t.length, y, (w) => {
        a.subschema({ keyword: i, dataProp: w, dataPropType: r.Type.Num }, b), p.allErrors || s.if((0, e.not)(b), () => s.break());
      });
    }
  }
  return st.validateAdditionalItems = c, st.default = o, st;
}
var rr = {}, it = {}, ha;
function iu() {
  if (ha) return it;
  ha = 1, Object.defineProperty(it, "__esModule", { value: !0 }), it.validateTuple = void 0;
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ Te(), o = {
    keyword: "items",
    type: "array",
    schemaType: ["object", "array", "boolean"],
    before: "uniqueItems",
    code(a) {
      const { schema: t, it: s } = a;
      if (Array.isArray(t))
        return c(a, "additionalItems", t);
      s.items = !0, !(0, r.alwaysValidSchema)(s, t) && a.ok((0, h.validateArray)(a));
    }
  };
  function c(a, t, s = a.schema) {
    const { gen: n, parentSchema: u, data: i, keyword: p, it: y } = a;
    w(u), y.opts.unevaluated && s.length && y.items !== !0 && (y.items = r.mergeEvaluated.items(n, s.length, y.items));
    const v = n.name("valid"), b = n.const("len", (0, e._)`${i}.length`);
    s.forEach((_, $) => {
      (0, r.alwaysValidSchema)(y, _) || (n.if((0, e._)`${b} > ${$}`, () => a.subschema({
        keyword: p,
        schemaProp: $,
        dataProp: $
      }, v)), a.ok(v));
    });
    function w(_) {
      const { opts: $, errSchemaPath: d } = y, E = s.length, R = E === _.minItems && (E === _.maxItems || _[t] === !1);
      if ($.strictTuples && !R) {
        const f = `"${p}" is ${E}-tuple, but minItems or maxItems/${t} are not specified or different at path "${d}"`;
        (0, r.checkStrictMode)(y, f, $.strictTuples);
      }
    }
  }
  return it.validateTuple = c, it.default = o, it;
}
var pa;
function _l() {
  if (pa) return rr;
  pa = 1, Object.defineProperty(rr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ iu(), r = {
    keyword: "prefixItems",
    type: "array",
    schemaType: ["array"],
    before: "uniqueItems",
    code: (h) => (0, e.validateTuple)(h, "items")
  };
  return rr.default = r, rr;
}
var nr = {}, ma;
function $l() {
  if (ma) return nr;
  ma = 1, Object.defineProperty(nr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), h = /* @__PURE__ */ Te(), o = /* @__PURE__ */ su(), a = {
    keyword: "items",
    type: "array",
    schemaType: ["object", "boolean"],
    before: "uniqueItems",
    error: {
      message: ({ params: { len: t } }) => (0, e.str)`must NOT have more than ${t} items`,
      params: ({ params: { len: t } }) => (0, e._)`{limit: ${t}}`
    },
    code(t) {
      const { schema: s, parentSchema: n, it: u } = t, { prefixItems: i } = n;
      u.items = !0, !(0, r.alwaysValidSchema)(u, s) && (i ? (0, o.validateAdditionalItems)(t, i) : t.ok((0, h.validateArray)(t)));
    }
  };
  return nr.default = a, nr;
}
var sr = {}, ya;
function gl() {
  if (ya) return sr;
  ya = 1, Object.defineProperty(sr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), o = {
    keyword: "contains",
    type: "array",
    schemaType: ["object", "boolean"],
    before: "uniqueItems",
    trackErrors: !0,
    error: {
      message: ({ params: { min: c, max: a } }) => a === void 0 ? (0, e.str)`must contain at least ${c} valid item(s)` : (0, e.str)`must contain at least ${c} and no more than ${a} valid item(s)`,
      params: ({ params: { min: c, max: a } }) => a === void 0 ? (0, e._)`{minContains: ${c}}` : (0, e._)`{minContains: ${c}, maxContains: ${a}}`
    },
    code(c) {
      const { gen: a, schema: t, parentSchema: s, data: n, it: u } = c;
      let i, p;
      const { minContains: y, maxContains: v } = s;
      u.opts.next ? (i = y === void 0 ? 1 : y, p = v) : i = 1;
      const b = a.const("len", (0, e._)`${n}.length`);
      if (c.setParams({ min: i, max: p }), p === void 0 && i === 0) {
        (0, r.checkStrictMode)(u, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
        return;
      }
      if (p !== void 0 && i > p) {
        (0, r.checkStrictMode)(u, '"minContains" > "maxContains" is always invalid'), c.fail();
        return;
      }
      if ((0, r.alwaysValidSchema)(u, t)) {
        let E = (0, e._)`${b} >= ${i}`;
        p !== void 0 && (E = (0, e._)`${E} && ${b} <= ${p}`), c.pass(E);
        return;
      }
      u.items = !0;
      const w = a.name("valid");
      p === void 0 && i === 1 ? $(w, () => a.if(w, () => a.break())) : i === 0 ? (a.let(w, !0), p !== void 0 && a.if((0, e._)`${n}.length > 0`, _)) : (a.let(w, !1), _()), c.result(w, () => c.reset());
      function _() {
        const E = a.name("_valid"), R = a.let("count", 0);
        $(E, () => a.if(E, () => d(R)));
      }
      function $(E, R) {
        a.forRange("i", 0, b, (f) => {
          c.subschema({
            keyword: "contains",
            dataProp: f,
            dataPropType: r.Type.Num,
            compositeRule: !0
          }, E), R();
        });
      }
      function d(E) {
        a.code((0, e._)`${E}++`), p === void 0 ? a.if((0, e._)`${E} >= ${i}`, () => a.assign(w, !0).break()) : (a.if((0, e._)`${E} > ${p}`, () => a.assign(w, !1).break()), i === 1 ? a.assign(w, !0) : a.if((0, e._)`${E} >= ${i}`, () => a.assign(w, !0)));
      }
    }
  };
  return sr.default = o, sr;
}
var Ln = {}, va;
function wl() {
  return va || (va = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
    const r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ ie(), o = /* @__PURE__ */ Te();
    e.error = {
      message: ({ params: { property: n, depsCount: u, deps: i } }) => {
        const p = u === 1 ? "property" : "properties";
        return (0, r.str)`must have ${p} ${i} when property ${n} is present`;
      },
      params: ({ params: { property: n, depsCount: u, deps: i, missingProperty: p } }) => (0, r._)`{property: ${n},
    missingProperty: ${p},
    depsCount: ${u},
    deps: ${i}}`
      // TODO change to reference
    };
    const c = {
      keyword: "dependencies",
      type: "object",
      schemaType: "object",
      error: e.error,
      code(n) {
        const [u, i] = a(n);
        t(n, u), s(n, i);
      }
    };
    function a({ schema: n }) {
      const u = {}, i = {};
      for (const p in n) {
        if (p === "__proto__")
          continue;
        const y = Array.isArray(n[p]) ? u : i;
        y[p] = n[p];
      }
      return [u, i];
    }
    function t(n, u = n.schema) {
      const { gen: i, data: p, it: y } = n;
      if (Object.keys(u).length === 0)
        return;
      const v = i.let("missing");
      for (const b in u) {
        const w = u[b];
        if (w.length === 0)
          continue;
        const _ = (0, o.propertyInData)(i, p, b, y.opts.ownProperties);
        n.setParams({
          property: b,
          depsCount: w.length,
          deps: w.join(", ")
        }), y.allErrors ? i.if(_, () => {
          for (const $ of w)
            (0, o.checkReportMissingProp)(n, $);
        }) : (i.if((0, r._)`${_} && (${(0, o.checkMissingProp)(n, w, v)})`), (0, o.reportMissingProp)(n, v), i.else());
      }
    }
    e.validatePropertyDeps = t;
    function s(n, u = n.schema) {
      const { gen: i, data: p, keyword: y, it: v } = n, b = i.name("valid");
      for (const w in u)
        (0, h.alwaysValidSchema)(v, u[w]) || (i.if(
          (0, o.propertyInData)(i, p, w, v.opts.ownProperties),
          () => {
            const _ = n.subschema({ keyword: y, schemaProp: w }, b);
            n.mergeValidEvaluated(_, b);
          },
          () => i.var(b, !0)
          // TODO var
        ), n.ok(b));
    }
    e.validateSchemaDeps = s, e.default = c;
  })(Ln)), Ln;
}
var ir = {}, _a;
function El() {
  if (_a) return ir;
  _a = 1, Object.defineProperty(ir, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), o = {
    keyword: "propertyNames",
    type: "object",
    schemaType: ["object", "boolean"],
    error: {
      message: "property name must be valid",
      params: ({ params: c }) => (0, e._)`{propertyName: ${c.propertyName}}`
    },
    code(c) {
      const { gen: a, schema: t, data: s, it: n } = c;
      if ((0, r.alwaysValidSchema)(n, t))
        return;
      const u = a.name("valid");
      a.forIn("key", s, (i) => {
        c.setParams({ propertyName: i }), c.subschema({
          keyword: "propertyNames",
          data: i,
          dataTypes: ["string"],
          propertyName: i,
          compositeRule: !0
        }, u), a.if((0, e.not)(u), () => {
          c.error(!0), n.allErrors || a.break();
        });
      }), c.ok(u);
    }
  };
  return ir.default = o, ir;
}
var ar = {}, $a;
function au() {
  if ($a) return ar;
  $a = 1, Object.defineProperty(ar, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ Te(), r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ Ke(), o = /* @__PURE__ */ ie(), a = {
    keyword: "additionalProperties",
    type: ["object"],
    schemaType: ["boolean", "object"],
    allowUndefined: !0,
    trackErrors: !0,
    error: {
      message: "must NOT have additional properties",
      params: ({ params: t }) => (0, r._)`{additionalProperty: ${t.additionalProperty}}`
    },
    code(t) {
      const { gen: s, schema: n, parentSchema: u, data: i, errsCount: p, it: y } = t;
      if (!p)
        throw new Error("ajv implementation error");
      const { allErrors: v, opts: b } = y;
      if (y.props = !0, b.removeAdditional !== "all" && (0, o.alwaysValidSchema)(y, n))
        return;
      const w = (0, e.allSchemaProperties)(u.properties), _ = (0, e.allSchemaProperties)(u.patternProperties);
      $(), t.ok((0, r._)`${p} === ${h.default.errors}`);
      function $() {
        s.forIn("key", i, (m) => {
          !w.length && !_.length ? R(m) : s.if(d(m), () => R(m));
        });
      }
      function d(m) {
        let S;
        if (w.length > 8) {
          const P = (0, o.schemaRefOrVal)(y, u.properties, "properties");
          S = (0, e.isOwnProperty)(s, P, m);
        } else w.length ? S = (0, r.or)(...w.map((P) => (0, r._)`${m} === ${P}`)) : S = r.nil;
        return _.length && (S = (0, r.or)(S, ..._.map((P) => (0, r._)`${(0, e.usePattern)(t, P)}.test(${m})`))), (0, r.not)(S);
      }
      function E(m) {
        s.code((0, r._)`delete ${i}[${m}]`);
      }
      function R(m) {
        if (b.removeAdditional === "all" || b.removeAdditional && n === !1) {
          E(m);
          return;
        }
        if (n === !1) {
          t.setParams({ additionalProperty: m }), t.error(), v || s.break();
          return;
        }
        if (typeof n == "object" && !(0, o.alwaysValidSchema)(y, n)) {
          const S = s.name("valid");
          b.removeAdditional === "failing" ? (f(m, S, !1), s.if((0, r.not)(S), () => {
            t.reset(), E(m);
          })) : (f(m, S), v || s.if((0, r.not)(S), () => s.break()));
        }
      }
      function f(m, S, P) {
        const A = {
          keyword: "additionalProperties",
          dataProp: m,
          dataPropType: o.Type.Str
        };
        P === !1 && Object.assign(A, {
          compositeRule: !0,
          createErrors: !1,
          allErrors: !1
        }), t.subschema(A, S);
      }
    }
  };
  return ar.default = a, ar;
}
var or = {}, ga;
function Sl() {
  if (ga) return or;
  ga = 1, Object.defineProperty(or, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ mn(), r = /* @__PURE__ */ Te(), h = /* @__PURE__ */ ie(), o = /* @__PURE__ */ au(), c = {
    keyword: "properties",
    type: "object",
    schemaType: "object",
    code(a) {
      const { gen: t, schema: s, parentSchema: n, data: u, it: i } = a;
      i.opts.removeAdditional === "all" && n.additionalProperties === void 0 && o.default.code(new e.KeywordCxt(i, o.default, "additionalProperties"));
      const p = (0, r.allSchemaProperties)(s);
      for (const _ of p)
        i.definedProperties.add(_);
      i.opts.unevaluated && p.length && i.props !== !0 && (i.props = h.mergeEvaluated.props(t, (0, h.toHash)(p), i.props));
      const y = p.filter((_) => !(0, h.alwaysValidSchema)(i, s[_]));
      if (y.length === 0)
        return;
      const v = t.name("valid");
      for (const _ of y)
        b(_) ? w(_) : (t.if((0, r.propertyInData)(t, u, _, i.opts.ownProperties)), w(_), i.allErrors || t.else().var(v, !0), t.endIf()), a.it.definedProperties.add(_), a.ok(v);
      function b(_) {
        return i.opts.useDefaults && !i.compositeRule && s[_].default !== void 0;
      }
      function w(_) {
        a.subschema({
          keyword: "properties",
          schemaProp: _,
          dataProp: _
        }, v);
      }
    }
  };
  return or.default = c, or;
}
var cr = {}, wa;
function bl() {
  if (wa) return cr;
  wa = 1, Object.defineProperty(cr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ Te(), r = /* @__PURE__ */ ne(), h = /* @__PURE__ */ ie(), o = /* @__PURE__ */ ie(), c = {
    keyword: "patternProperties",
    type: "object",
    schemaType: "object",
    code(a) {
      const { gen: t, schema: s, data: n, parentSchema: u, it: i } = a, { opts: p } = i, y = (0, e.allSchemaProperties)(s), v = y.filter((R) => (0, h.alwaysValidSchema)(i, s[R]));
      if (y.length === 0 || v.length === y.length && (!i.opts.unevaluated || i.props === !0))
        return;
      const b = p.strictSchema && !p.allowMatchingProperties && u.properties, w = t.name("valid");
      i.props !== !0 && !(i.props instanceof r.Name) && (i.props = (0, o.evaluatedPropsToName)(t, i.props));
      const { props: _ } = i;
      $();
      function $() {
        for (const R of y)
          b && d(R), i.allErrors ? E(R) : (t.var(w, !0), E(R), t.if(w));
      }
      function d(R) {
        for (const f in b)
          new RegExp(R).test(f) && (0, h.checkStrictMode)(i, `property ${f} matches pattern ${R} (use allowMatchingProperties)`);
      }
      function E(R) {
        t.forIn("key", n, (f) => {
          t.if((0, r._)`${(0, e.usePattern)(a, R)}.test(${f})`, () => {
            const m = v.includes(R);
            m || a.subschema({
              keyword: "patternProperties",
              schemaProp: R,
              dataProp: f,
              dataPropType: o.Type.Str
            }, w), i.opts.unevaluated && _ !== !0 ? t.assign((0, r._)`${_}[${f}]`, !0) : !m && !i.allErrors && t.if((0, r.not)(w), () => t.break());
          });
        });
      }
    }
  };
  return cr.default = c, cr;
}
var ur = {}, Ea;
function Pl() {
  if (Ea) return ur;
  Ea = 1, Object.defineProperty(ur, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ie(), r = {
    keyword: "not",
    schemaType: ["object", "boolean"],
    trackErrors: !0,
    code(h) {
      const { gen: o, schema: c, it: a } = h;
      if ((0, e.alwaysValidSchema)(a, c)) {
        h.fail();
        return;
      }
      const t = o.name("valid");
      h.subschema({
        keyword: "not",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, t), h.failResult(t, () => h.reset(), () => h.error());
    },
    error: { message: "must NOT be valid" }
  };
  return ur.default = r, ur;
}
var lr = {}, Sa;
function Rl() {
  if (Sa) return lr;
  Sa = 1, Object.defineProperty(lr, "__esModule", { value: !0 });
  const r = {
    keyword: "anyOf",
    schemaType: "array",
    trackErrors: !0,
    code: (/* @__PURE__ */ Te()).validateUnion,
    error: { message: "must match a schema in anyOf" }
  };
  return lr.default = r, lr;
}
var fr = {}, ba;
function Ol() {
  if (ba) return fr;
  ba = 1, Object.defineProperty(fr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), o = {
    keyword: "oneOf",
    schemaType: "array",
    trackErrors: !0,
    error: {
      message: "must match exactly one schema in oneOf",
      params: ({ params: c }) => (0, e._)`{passingSchemas: ${c.passing}}`
    },
    code(c) {
      const { gen: a, schema: t, parentSchema: s, it: n } = c;
      if (!Array.isArray(t))
        throw new Error("ajv implementation error");
      if (n.opts.discriminator && s.discriminator)
        return;
      const u = t, i = a.let("valid", !1), p = a.let("passing", null), y = a.name("_valid");
      c.setParams({ passing: p }), a.block(v), c.result(i, () => c.reset(), () => c.error(!0));
      function v() {
        u.forEach((b, w) => {
          let _;
          (0, r.alwaysValidSchema)(n, b) ? a.var(y, !0) : _ = c.subschema({
            keyword: "oneOf",
            schemaProp: w,
            compositeRule: !0
          }, y), w > 0 && a.if((0, e._)`${y} && ${i}`).assign(i, !1).assign(p, (0, e._)`[${p}, ${w}]`).else(), a.if(y, () => {
            a.assign(i, !0), a.assign(p, w), _ && c.mergeEvaluated(_, e.Name);
          });
        });
      }
    }
  };
  return fr.default = o, fr;
}
var dr = {}, Pa;
function Nl() {
  if (Pa) return dr;
  Pa = 1, Object.defineProperty(dr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ie(), r = {
    keyword: "allOf",
    schemaType: "array",
    code(h) {
      const { gen: o, schema: c, it: a } = h;
      if (!Array.isArray(c))
        throw new Error("ajv implementation error");
      const t = o.name("valid");
      c.forEach((s, n) => {
        if ((0, e.alwaysValidSchema)(a, s))
          return;
        const u = h.subschema({ keyword: "allOf", schemaProp: n }, t);
        h.ok(t), h.mergeEvaluated(u);
      });
    }
  };
  return dr.default = r, dr;
}
var hr = {}, Ra;
function Il() {
  if (Ra) return hr;
  Ra = 1, Object.defineProperty(hr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ ie(), o = {
    keyword: "if",
    schemaType: ["object", "boolean"],
    trackErrors: !0,
    error: {
      message: ({ params: a }) => (0, e.str)`must match "${a.ifClause}" schema`,
      params: ({ params: a }) => (0, e._)`{failingKeyword: ${a.ifClause}}`
    },
    code(a) {
      const { gen: t, parentSchema: s, it: n } = a;
      s.then === void 0 && s.else === void 0 && (0, r.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
      const u = c(n, "then"), i = c(n, "else");
      if (!u && !i)
        return;
      const p = t.let("valid", !0), y = t.name("_valid");
      if (v(), a.reset(), u && i) {
        const w = t.let("ifClause");
        a.setParams({ ifClause: w }), t.if(y, b("then", w), b("else", w));
      } else u ? t.if(y, b("then")) : t.if((0, e.not)(y), b("else"));
      a.pass(p, () => a.error(!0));
      function v() {
        const w = a.subschema({
          keyword: "if",
          compositeRule: !0,
          createErrors: !1,
          allErrors: !1
        }, y);
        a.mergeEvaluated(w);
      }
      function b(w, _) {
        return () => {
          const $ = a.subschema({ keyword: w }, y);
          t.assign(p, y), a.mergeValidEvaluated($, p), _ ? t.assign(_, (0, e._)`${w}`) : a.setParams({ ifClause: w });
        };
      }
    }
  };
  function c(a, t) {
    const s = a.schema[t];
    return s !== void 0 && !(0, r.alwaysValidSchema)(a, s);
  }
  return hr.default = o, hr;
}
var pr = {}, Oa;
function Tl() {
  if (Oa) return pr;
  Oa = 1, Object.defineProperty(pr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ie(), r = {
    keyword: ["then", "else"],
    schemaType: ["object", "boolean"],
    code({ keyword: h, parentSchema: o, it: c }) {
      o.if === void 0 && (0, e.checkStrictMode)(c, `"${h}" without "if" is ignored`);
    }
  };
  return pr.default = r, pr;
}
var Na;
function jl() {
  if (Na) return tr;
  Na = 1, Object.defineProperty(tr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ su(), r = /* @__PURE__ */ _l(), h = /* @__PURE__ */ iu(), o = /* @__PURE__ */ $l(), c = /* @__PURE__ */ gl(), a = /* @__PURE__ */ wl(), t = /* @__PURE__ */ El(), s = /* @__PURE__ */ au(), n = /* @__PURE__ */ Sl(), u = /* @__PURE__ */ bl(), i = /* @__PURE__ */ Pl(), p = /* @__PURE__ */ Rl(), y = /* @__PURE__ */ Ol(), v = /* @__PURE__ */ Nl(), b = /* @__PURE__ */ Il(), w = /* @__PURE__ */ Tl();
  function _($ = !1) {
    const d = [
      // any
      i.default,
      p.default,
      y.default,
      v.default,
      b.default,
      w.default,
      // object
      t.default,
      s.default,
      a.default,
      n.default,
      u.default
    ];
    return $ ? d.push(r.default, o.default) : d.push(e.default, h.default), d.push(c.default), d;
  }
  return tr.default = _, tr;
}
var mr = {}, yr = {}, Ia;
function Al() {
  if (Ia) return yr;
  Ia = 1, Object.defineProperty(yr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), h = {
    keyword: "format",
    type: ["number", "string"],
    schemaType: "string",
    $data: !0,
    error: {
      message: ({ schemaCode: o }) => (0, e.str)`must match format "${o}"`,
      params: ({ schemaCode: o }) => (0, e._)`{format: ${o}}`
    },
    code(o, c) {
      const { gen: a, data: t, $data: s, schema: n, schemaCode: u, it: i } = o, { opts: p, errSchemaPath: y, schemaEnv: v, self: b } = i;
      if (!p.validateFormats)
        return;
      s ? w() : _();
      function w() {
        const $ = a.scopeValue("formats", {
          ref: b.formats,
          code: p.code.formats
        }), d = a.const("fDef", (0, e._)`${$}[${u}]`), E = a.let("fType"), R = a.let("format");
        a.if((0, e._)`typeof ${d} == "object" && !(${d} instanceof RegExp)`, () => a.assign(E, (0, e._)`${d}.type || "string"`).assign(R, (0, e._)`${d}.validate`), () => a.assign(E, (0, e._)`"string"`).assign(R, d)), o.fail$data((0, e.or)(f(), m()));
        function f() {
          return p.strictSchema === !1 ? e.nil : (0, e._)`${u} && !${R}`;
        }
        function m() {
          const S = v.$async ? (0, e._)`(${d}.async ? await ${R}(${t}) : ${R}(${t}))` : (0, e._)`${R}(${t})`, P = (0, e._)`(typeof ${R} == "function" ? ${S} : ${R}.test(${t}))`;
          return (0, e._)`${R} && ${R} !== true && ${E} === ${c} && !${P}`;
        }
      }
      function _() {
        const $ = b.formats[n];
        if (!$) {
          f();
          return;
        }
        if ($ === !0)
          return;
        const [d, E, R] = m($);
        d === c && o.pass(S());
        function f() {
          if (p.strictSchema === !1) {
            b.logger.warn(P());
            return;
          }
          throw new Error(P());
          function P() {
            return `unknown format "${n}" ignored in schema at path "${y}"`;
          }
        }
        function m(P) {
          const A = P instanceof RegExp ? (0, e.regexpCode)(P) : p.code.formats ? (0, e._)`${p.code.formats}${(0, e.getProperty)(n)}` : void 0, C = a.scopeValue("formats", { key: n, ref: P, code: A });
          return typeof P == "object" && !(P instanceof RegExp) ? [P.type || "string", P.validate, (0, e._)`${C}.validate`] : ["string", P, C];
        }
        function S() {
          if (typeof $ == "object" && !($ instanceof RegExp) && $.async) {
            if (!v.$async)
              throw new Error("async format in sync schema");
            return (0, e._)`await ${R}(${t})`;
          }
          return typeof E == "function" ? (0, e._)`${R}(${t})` : (0, e._)`${R}.test(${t})`;
        }
      }
    }
  };
  return yr.default = h, yr;
}
var Ta;
function kl() {
  if (Ta) return mr;
  Ta = 1, Object.defineProperty(mr, "__esModule", { value: !0 });
  const r = [(/* @__PURE__ */ Al()).default];
  return mr.default = r, mr;
}
var Qe = {}, ja;
function ql() {
  return ja || (ja = 1, Object.defineProperty(Qe, "__esModule", { value: !0 }), Qe.contentVocabulary = Qe.metadataVocabulary = void 0, Qe.metadataVocabulary = [
    "title",
    "description",
    "default",
    "deprecated",
    "readOnly",
    "writeOnly",
    "examples"
  ], Qe.contentVocabulary = [
    "contentMediaType",
    "contentEncoding",
    "contentSchema"
  ]), Qe;
}
var Aa;
function Cl() {
  if (Aa) return Ft;
  Aa = 1, Object.defineProperty(Ft, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ il(), r = /* @__PURE__ */ vl(), h = /* @__PURE__ */ jl(), o = /* @__PURE__ */ kl(), c = /* @__PURE__ */ ql(), a = [
    e.default,
    r.default,
    (0, h.default)(),
    o.default,
    c.metadataVocabulary,
    c.contentVocabulary
  ];
  return Ft.default = a, Ft;
}
var vr = {}, ht = {}, ka;
function Dl() {
  if (ka) return ht;
  ka = 1, Object.defineProperty(ht, "__esModule", { value: !0 }), ht.DiscrError = void 0;
  var e;
  return (function(r) {
    r.Tag = "tag", r.Mapping = "mapping";
  })(e || (ht.DiscrError = e = {})), ht;
}
var qa;
function Ml() {
  if (qa) return vr;
  qa = 1, Object.defineProperty(vr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ne(), r = /* @__PURE__ */ Dl(), h = /* @__PURE__ */ Hs(), o = /* @__PURE__ */ yn(), c = /* @__PURE__ */ ie(), t = {
    keyword: "discriminator",
    type: "object",
    schemaType: "object",
    error: {
      message: ({ params: { discrError: s, tagName: n } }) => s === r.DiscrError.Tag ? `tag "${n}" must be string` : `value of tag "${n}" must be in oneOf`,
      params: ({ params: { discrError: s, tag: n, tagName: u } }) => (0, e._)`{error: ${s}, tag: ${u}, tagValue: ${n}}`
    },
    code(s) {
      const { gen: n, data: u, schema: i, parentSchema: p, it: y } = s, { oneOf: v } = p;
      if (!y.opts.discriminator)
        throw new Error("discriminator: requires discriminator option");
      const b = i.propertyName;
      if (typeof b != "string")
        throw new Error("discriminator: requires propertyName");
      if (i.mapping)
        throw new Error("discriminator: mapping is not supported");
      if (!v)
        throw new Error("discriminator: requires oneOf keyword");
      const w = n.let("valid", !1), _ = n.const("tag", (0, e._)`${u}${(0, e.getProperty)(b)}`);
      n.if((0, e._)`typeof ${_} == "string"`, () => $(), () => s.error(!1, { discrError: r.DiscrError.Tag, tag: _, tagName: b })), s.ok(w);
      function $() {
        const R = E();
        n.if(!1);
        for (const f in R)
          n.elseIf((0, e._)`${_} === ${f}`), n.assign(w, d(R[f]));
        n.else(), s.error(!1, { discrError: r.DiscrError.Mapping, tag: _, tagName: b }), n.endIf();
      }
      function d(R) {
        const f = n.name("valid"), m = s.subschema({ keyword: "oneOf", schemaProp: R }, f);
        return s.mergeEvaluated(m, e.Name), f;
      }
      function E() {
        var R;
        const f = {}, m = P(p);
        let S = !0;
        for (let D = 0; D < v.length; D++) {
          let F = v[D];
          if (F != null && F.$ref && !(0, c.schemaHasRulesButRef)(F, y.self.RULES)) {
            const B = F.$ref;
            if (F = h.resolveRef.call(y.self, y.schemaEnv.root, y.baseId, B), F instanceof h.SchemaEnv && (F = F.schema), F === void 0)
              throw new o.default(y.opts.uriResolver, y.baseId, B);
          }
          const G = (R = F == null ? void 0 : F.properties) === null || R === void 0 ? void 0 : R[b];
          if (typeof G != "object")
            throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${b}"`);
          S = S && (m || P(F)), A(G, D);
        }
        if (!S)
          throw new Error(`discriminator: "${b}" must be required`);
        return f;
        function P({ required: D }) {
          return Array.isArray(D) && D.includes(b);
        }
        function A(D, F) {
          if (D.const)
            C(D.const, F);
          else if (D.enum)
            for (const G of D.enum)
              C(G, F);
          else
            throw new Error(`discriminator: "properties/${b}" must have "const" or "enum"`);
        }
        function C(D, F) {
          if (typeof D != "string" || D in f)
            throw new Error(`discriminator: "${b}" values must be unique strings`);
          f[D] = F;
        }
      }
    }
  };
  return vr.default = t, vr;
}
const Ll = "http://json-schema.org/draft-07/schema#", Fl = "http://json-schema.org/draft-07/schema#", Vl = "Core schema meta-schema", Ul = { schemaArray: { type: "array", minItems: 1, items: { $ref: "#" } }, nonNegativeInteger: { type: "integer", minimum: 0 }, nonNegativeIntegerDefault0: { allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }] }, simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] }, stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] } }, zl = ["object", "boolean"], Kl = { $id: { type: "string", format: "uri-reference" }, $schema: { type: "string", format: "uri" }, $ref: { type: "string", format: "uri-reference" }, $comment: { type: "string" }, title: { type: "string" }, description: { type: "string" }, default: !0, readOnly: { type: "boolean", default: !1 }, examples: { type: "array", items: !0 }, multipleOf: { type: "number", exclusiveMinimum: 0 }, maximum: { type: "number" }, exclusiveMaximum: { type: "number" }, minimum: { type: "number" }, exclusiveMinimum: { type: "number" }, maxLength: { $ref: "#/definitions/nonNegativeInteger" }, minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, pattern: { type: "string", format: "regex" }, additionalItems: { $ref: "#" }, items: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }], default: !0 }, maxItems: { $ref: "#/definitions/nonNegativeInteger" }, minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, uniqueItems: { type: "boolean", default: !1 }, contains: { $ref: "#" }, maxProperties: { $ref: "#/definitions/nonNegativeInteger" }, minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, required: { $ref: "#/definitions/stringArray" }, additionalProperties: { $ref: "#" }, definitions: { type: "object", additionalProperties: { $ref: "#" }, default: {} }, properties: { type: "object", additionalProperties: { $ref: "#" }, default: {} }, patternProperties: { type: "object", additionalProperties: { $ref: "#" }, propertyNames: { format: "regex" }, default: {} }, dependencies: { type: "object", additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] } }, propertyNames: { $ref: "#" }, const: !0, enum: { type: "array", items: !0, minItems: 1, uniqueItems: !0 }, type: { anyOf: [{ $ref: "#/definitions/simpleTypes" }, { type: "array", items: { $ref: "#/definitions/simpleTypes" }, minItems: 1, uniqueItems: !0 }] }, format: { type: "string" }, contentMediaType: { type: "string" }, contentEncoding: { type: "string" }, if: { $ref: "#" }, then: { $ref: "#" }, else: { $ref: "#" }, allOf: { $ref: "#/definitions/schemaArray" }, anyOf: { $ref: "#/definitions/schemaArray" }, oneOf: { $ref: "#/definitions/schemaArray" }, not: { $ref: "#" } }, Gl = {
  $schema: Ll,
  $id: Fl,
  title: Vl,
  definitions: Ul,
  type: zl,
  properties: Kl,
  default: !0
};
var Ca;
function Hl() {
  return Ca || (Ca = 1, (function(e, r) {
    Object.defineProperty(r, "__esModule", { value: !0 }), r.MissingRefError = r.ValidationError = r.CodeGen = r.Name = r.nil = r.stringify = r.str = r._ = r.KeywordCxt = r.Ajv = void 0;
    const h = /* @__PURE__ */ rl(), o = /* @__PURE__ */ Cl(), c = /* @__PURE__ */ Ml(), a = Gl, t = ["/properties"], s = "http://json-schema.org/draft-07/schema";
    class n extends h.default {
      _addVocabularies() {
        super._addVocabularies(), o.default.forEach((b) => this.addVocabulary(b)), this.opts.discriminator && this.addKeyword(c.default);
      }
      _addDefaultMetaSchema() {
        if (super._addDefaultMetaSchema(), !this.opts.meta)
          return;
        const b = this.opts.$data ? this.$dataMetaSchema(a, t) : a;
        this.addMetaSchema(b, s, !1), this.refs["http://json-schema.org/schema"] = s;
      }
      defaultMeta() {
        return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(s) ? s : void 0);
      }
    }
    r.Ajv = n, e.exports = r = n, e.exports.Ajv = n, Object.defineProperty(r, "__esModule", { value: !0 }), r.default = n;
    var u = /* @__PURE__ */ mn();
    Object.defineProperty(r, "KeywordCxt", { enumerable: !0, get: function() {
      return u.KeywordCxt;
    } });
    var i = /* @__PURE__ */ ne();
    Object.defineProperty(r, "_", { enumerable: !0, get: function() {
      return i._;
    } }), Object.defineProperty(r, "str", { enumerable: !0, get: function() {
      return i.str;
    } }), Object.defineProperty(r, "stringify", { enumerable: !0, get: function() {
      return i.stringify;
    } }), Object.defineProperty(r, "nil", { enumerable: !0, get: function() {
      return i.nil;
    } }), Object.defineProperty(r, "Name", { enumerable: !0, get: function() {
      return i.Name;
    } }), Object.defineProperty(r, "CodeGen", { enumerable: !0, get: function() {
      return i.CodeGen;
    } });
    var p = /* @__PURE__ */ Gs();
    Object.defineProperty(r, "ValidationError", { enumerable: !0, get: function() {
      return p.default;
    } });
    var y = /* @__PURE__ */ yn();
    Object.defineProperty(r, "MissingRefError", { enumerable: !0, get: function() {
      return y.default;
    } });
  })(qt, qt.exports)), qt.exports;
}
var _r = { exports: {} }, Fn = {}, Da;
function xl() {
  return Da || (Da = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.formatNames = e.fastFormats = e.fullFormats = void 0;
    function r(A, C) {
      return { validate: A, compare: C };
    }
    e.fullFormats = {
      // date: http://tools.ietf.org/html/rfc3339#section-5.6
      date: r(a, t),
      // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
      time: r(n, u),
      "date-time": r(p, y),
      // duration: https://tools.ietf.org/html/rfc3339#appendix-A
      duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
      uri: w,
      "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
      // uri-template: https://tools.ietf.org/html/rfc6570
      "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
      // For the source: https://gist.github.com/dperini/729294
      // For test cases: https://mathiasbynens.be/demo/url-regex
      url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
      email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
      hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
      // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
      ipv4: /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/,
      ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
      regex: P,
      // uuid: http://tools.ietf.org/html/rfc4122
      uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
      // JSON-pointer: https://tools.ietf.org/html/rfc6901
      // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
      "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
      "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
      // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
      "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
      // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
      // byte: https://github.com/miguelmota/is-base64
      byte: $,
      // signed 32 bit integer
      int32: { type: "number", validate: R },
      // signed 64 bit integer
      int64: { type: "number", validate: f },
      // C-type float
      float: { type: "number", validate: m },
      // C-type double
      double: { type: "number", validate: m },
      // hint to the UI to hide input strings
      password: !0,
      // unchecked string payload
      binary: !0
    }, e.fastFormats = {
      ...e.fullFormats,
      date: r(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, t),
      time: r(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, u),
      "date-time": r(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, y),
      // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
      uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
      "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
      // email (sources from jsen validator):
      // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
      // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
      email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
    }, e.formatNames = Object.keys(e.fullFormats);
    function h(A) {
      return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0);
    }
    const o = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, c = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function a(A) {
      const C = o.exec(A);
      if (!C)
        return !1;
      const D = +C[1], F = +C[2], G = +C[3];
      return F >= 1 && F <= 12 && G >= 1 && G <= (F === 2 && h(D) ? 29 : c[F]);
    }
    function t(A, C) {
      if (A && C)
        return A > C ? 1 : A < C ? -1 : 0;
    }
    const s = /^(\d\d):(\d\d):(\d\d)(\.\d+)?(z|[+-]\d\d(?::?\d\d)?)?$/i;
    function n(A, C) {
      const D = s.exec(A);
      if (!D)
        return !1;
      const F = +D[1], G = +D[2], B = +D[3], X = D[5];
      return (F <= 23 && G <= 59 && B <= 59 || F === 23 && G === 59 && B === 60) && (!C || X !== "");
    }
    function u(A, C) {
      if (!(A && C))
        return;
      const D = s.exec(A), F = s.exec(C);
      if (D && F)
        return A = D[1] + D[2] + D[3] + (D[4] || ""), C = F[1] + F[2] + F[3] + (F[4] || ""), A > C ? 1 : A < C ? -1 : 0;
    }
    const i = /t|\s/i;
    function p(A) {
      const C = A.split(i);
      return C.length === 2 && a(C[0]) && n(C[1], !0);
    }
    function y(A, C) {
      if (!(A && C))
        return;
      const [D, F] = A.split(i), [G, B] = C.split(i), X = t(D, G);
      if (X !== void 0)
        return X || u(F, B);
    }
    const v = /\/|:/, b = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
    function w(A) {
      return v.test(A) && b.test(A);
    }
    const _ = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
    function $(A) {
      return _.lastIndex = 0, _.test(A);
    }
    const d = -2147483648, E = 2 ** 31 - 1;
    function R(A) {
      return Number.isInteger(A) && A <= E && A >= d;
    }
    function f(A) {
      return Number.isInteger(A);
    }
    function m() {
      return !0;
    }
    const S = /[^\\]\\Z/;
    function P(A) {
      if (S.test(A))
        return !1;
      try {
        return new RegExp(A), !0;
      } catch {
        return !1;
      }
    }
  })(Fn)), Fn;
}
var Vn = {}, $r = { exports: {} }, Un = {}, Le = {}, Ze = {}, zn = {}, Kn = {}, Gn = {}, Ma;
function ln() {
  return Ma || (Ma = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.regexpCode = e.getEsmExportName = e.getProperty = e.safeStringify = e.stringify = e.strConcat = e.addCodeArg = e.str = e._ = e.nil = e._Code = e.Name = e.IDENTIFIER = e._CodeOrName = void 0;
    class r {
    }
    e._CodeOrName = r, e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
    class h extends r {
      constructor(d) {
        if (super(), !e.IDENTIFIER.test(d))
          throw new Error("CodeGen: name must be a valid identifier");
        this.str = d;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        return !1;
      }
      get names() {
        return { [this.str]: 1 };
      }
    }
    e.Name = h;
    class o extends r {
      constructor(d) {
        super(), this._items = typeof d == "string" ? [d] : d;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        if (this._items.length > 1)
          return !1;
        const d = this._items[0];
        return d === "" || d === '""';
      }
      get str() {
        var d;
        return (d = this._str) !== null && d !== void 0 ? d : this._str = this._items.reduce((E, R) => `${E}${R}`, "");
      }
      get names() {
        var d;
        return (d = this._names) !== null && d !== void 0 ? d : this._names = this._items.reduce((E, R) => (R instanceof h && (E[R.str] = (E[R.str] || 0) + 1), E), {});
      }
    }
    e._Code = o, e.nil = new o("");
    function c($, ...d) {
      const E = [$[0]];
      let R = 0;
      for (; R < d.length; )
        s(E, d[R]), E.push($[++R]);
      return new o(E);
    }
    e._ = c;
    const a = new o("+");
    function t($, ...d) {
      const E = [v($[0])];
      let R = 0;
      for (; R < d.length; )
        E.push(a), s(E, d[R]), E.push(a, v($[++R]));
      return n(E), new o(E);
    }
    e.str = t;
    function s($, d) {
      d instanceof o ? $.push(...d._items) : d instanceof h ? $.push(d) : $.push(p(d));
    }
    e.addCodeArg = s;
    function n($) {
      let d = 1;
      for (; d < $.length - 1; ) {
        if ($[d] === a) {
          const E = u($[d - 1], $[d + 1]);
          if (E !== void 0) {
            $.splice(d - 1, 3, E);
            continue;
          }
          $[d++] = "+";
        }
        d++;
      }
    }
    function u($, d) {
      if (d === '""')
        return $;
      if ($ === '""')
        return d;
      if (typeof $ == "string")
        return d instanceof h || $[$.length - 1] !== '"' ? void 0 : typeof d != "string" ? `${$.slice(0, -1)}${d}"` : d[0] === '"' ? $.slice(0, -1) + d.slice(1) : void 0;
      if (typeof d == "string" && d[0] === '"' && !($ instanceof h))
        return `"${$}${d.slice(1)}`;
    }
    function i($, d) {
      return d.emptyStr() ? $ : $.emptyStr() ? d : t`${$}${d}`;
    }
    e.strConcat = i;
    function p($) {
      return typeof $ == "number" || typeof $ == "boolean" || $ === null ? $ : v(Array.isArray($) ? $.join(",") : $);
    }
    function y($) {
      return new o(v($));
    }
    e.stringify = y;
    function v($) {
      return JSON.stringify($).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    }
    e.safeStringify = v;
    function b($) {
      return typeof $ == "string" && e.IDENTIFIER.test($) ? new o(`.${$}`) : c`[${$}]`;
    }
    e.getProperty = b;
    function w($) {
      if (typeof $ == "string" && e.IDENTIFIER.test($))
        return new o(`${$}`);
      throw new Error(`CodeGen: invalid export name: ${$}, use explicit $id name mapping`);
    }
    e.getEsmExportName = w;
    function _($) {
      return new o($.toString());
    }
    e.regexpCode = _;
  })(Gn)), Gn;
}
var Hn = {}, La;
function Fa() {
  return La || (La = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0;
    const r = /* @__PURE__ */ ln();
    class h extends Error {
      constructor(u) {
        super(`CodeGen: "code" for ${u} not defined`), this.value = u.value;
      }
    }
    var o;
    (function(n) {
      n[n.Started = 0] = "Started", n[n.Completed = 1] = "Completed";
    })(o || (e.UsedValueState = o = {})), e.varKinds = {
      const: new r.Name("const"),
      let: new r.Name("let"),
      var: new r.Name("var")
    };
    class c {
      constructor({ prefixes: u, parent: i } = {}) {
        this._names = {}, this._prefixes = u, this._parent = i;
      }
      toName(u) {
        return u instanceof r.Name ? u : this.name(u);
      }
      name(u) {
        return new r.Name(this._newName(u));
      }
      _newName(u) {
        const i = this._names[u] || this._nameGroup(u);
        return `${u}${i.index++}`;
      }
      _nameGroup(u) {
        var i, p;
        if (!((p = (i = this._parent) === null || i === void 0 ? void 0 : i._prefixes) === null || p === void 0) && p.has(u) || this._prefixes && !this._prefixes.has(u))
          throw new Error(`CodeGen: prefix "${u}" is not allowed in this scope`);
        return this._names[u] = { prefix: u, index: 0 };
      }
    }
    e.Scope = c;
    class a extends r.Name {
      constructor(u, i) {
        super(i), this.prefix = u;
      }
      setValue(u, { property: i, itemIndex: p }) {
        this.value = u, this.scopePath = (0, r._)`.${new r.Name(i)}[${p}]`;
      }
    }
    e.ValueScopeName = a;
    const t = (0, r._)`\n`;
    class s extends c {
      constructor(u) {
        super(u), this._values = {}, this._scope = u.scope, this.opts = { ...u, _n: u.lines ? t : r.nil };
      }
      get() {
        return this._scope;
      }
      name(u) {
        return new a(u, this._newName(u));
      }
      value(u, i) {
        var p;
        if (i.ref === void 0)
          throw new Error("CodeGen: ref must be passed in value");
        const y = this.toName(u), { prefix: v } = y, b = (p = i.key) !== null && p !== void 0 ? p : i.ref;
        let w = this._values[v];
        if (w) {
          const d = w.get(b);
          if (d)
            return d;
        } else
          w = this._values[v] = /* @__PURE__ */ new Map();
        w.set(b, y);
        const _ = this._scope[v] || (this._scope[v] = []), $ = _.length;
        return _[$] = i.ref, y.setValue(i, { property: v, itemIndex: $ }), y;
      }
      getValue(u, i) {
        const p = this._values[u];
        if (p)
          return p.get(i);
      }
      scopeRefs(u, i = this._values) {
        return this._reduceValues(i, (p) => {
          if (p.scopePath === void 0)
            throw new Error(`CodeGen: name "${p}" has no value`);
          return (0, r._)`${u}${p.scopePath}`;
        });
      }
      scopeCode(u = this._values, i, p) {
        return this._reduceValues(u, (y) => {
          if (y.value === void 0)
            throw new Error(`CodeGen: name "${y}" has no value`);
          return y.value.code;
        }, i, p);
      }
      _reduceValues(u, i, p = {}, y) {
        let v = r.nil;
        for (const b in u) {
          const w = u[b];
          if (!w)
            continue;
          const _ = p[b] = p[b] || /* @__PURE__ */ new Map();
          w.forEach(($) => {
            if (_.has($))
              return;
            _.set($, o.Started);
            let d = i($);
            if (d) {
              const E = this.opts.es5 ? e.varKinds.var : e.varKinds.const;
              v = (0, r._)`${v}${E} ${$} = ${d};${this.opts._n}`;
            } else if (d = y == null ? void 0 : y($))
              v = (0, r._)`${v}${d}${this.opts._n}`;
            else
              throw new h($);
            _.set($, o.Completed);
          });
        }
        return v;
      }
    }
    e.ValueScope = s;
  })(Hn)), Hn;
}
var Va;
function re() {
  return Va || (Va = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.or = e.and = e.not = e.CodeGen = e.operators = e.varKinds = e.ValueScopeName = e.ValueScope = e.Scope = e.Name = e.regexpCode = e.stringify = e.getProperty = e.nil = e.strConcat = e.str = e._ = void 0;
    const r = /* @__PURE__ */ ln(), h = /* @__PURE__ */ Fa();
    var o = /* @__PURE__ */ ln();
    Object.defineProperty(e, "_", { enumerable: !0, get: function() {
      return o._;
    } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
      return o.str;
    } }), Object.defineProperty(e, "strConcat", { enumerable: !0, get: function() {
      return o.strConcat;
    } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
      return o.nil;
    } }), Object.defineProperty(e, "getProperty", { enumerable: !0, get: function() {
      return o.getProperty;
    } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
      return o.stringify;
    } }), Object.defineProperty(e, "regexpCode", { enumerable: !0, get: function() {
      return o.regexpCode;
    } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
      return o.Name;
    } });
    var c = /* @__PURE__ */ Fa();
    Object.defineProperty(e, "Scope", { enumerable: !0, get: function() {
      return c.Scope;
    } }), Object.defineProperty(e, "ValueScope", { enumerable: !0, get: function() {
      return c.ValueScope;
    } }), Object.defineProperty(e, "ValueScopeName", { enumerable: !0, get: function() {
      return c.ValueScopeName;
    } }), Object.defineProperty(e, "varKinds", { enumerable: !0, get: function() {
      return c.varKinds;
    } }), e.operators = {
      GT: new r._Code(">"),
      GTE: new r._Code(">="),
      LT: new r._Code("<"),
      LTE: new r._Code("<="),
      EQ: new r._Code("==="),
      NEQ: new r._Code("!=="),
      NOT: new r._Code("!"),
      OR: new r._Code("||"),
      AND: new r._Code("&&"),
      ADD: new r._Code("+")
    };
    class a {
      optimizeNodes() {
        return this;
      }
      optimizeNames(l, g) {
        return this;
      }
    }
    class t extends a {
      constructor(l, g, T) {
        super(), this.varKind = l, this.name = g, this.rhs = T;
      }
      render({ es5: l, _n: g }) {
        const T = l ? h.varKinds.var : this.varKind, U = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
        return `${T} ${this.name}${U};` + g;
      }
      optimizeNames(l, g) {
        if (l[this.name.str])
          return this.rhs && (this.rhs = B(this.rhs, l, g)), this;
      }
      get names() {
        return this.rhs instanceof r._CodeOrName ? this.rhs.names : {};
      }
    }
    class s extends a {
      constructor(l, g, T) {
        super(), this.lhs = l, this.rhs = g, this.sideEffects = T;
      }
      render({ _n: l }) {
        return `${this.lhs} = ${this.rhs};` + l;
      }
      optimizeNames(l, g) {
        if (!(this.lhs instanceof r.Name && !l[this.lhs.str] && !this.sideEffects))
          return this.rhs = B(this.rhs, l, g), this;
      }
      get names() {
        const l = this.lhs instanceof r.Name ? {} : { ...this.lhs.names };
        return G(l, this.rhs);
      }
    }
    class n extends s {
      constructor(l, g, T, U) {
        super(l, T, U), this.op = g;
      }
      render({ _n: l }) {
        return `${this.lhs} ${this.op}= ${this.rhs};` + l;
      }
    }
    class u extends a {
      constructor(l) {
        super(), this.label = l, this.names = {};
      }
      render({ _n: l }) {
        return `${this.label}:` + l;
      }
    }
    class i extends a {
      constructor(l) {
        super(), this.label = l, this.names = {};
      }
      render({ _n: l }) {
        return `break${this.label ? ` ${this.label}` : ""};` + l;
      }
    }
    class p extends a {
      constructor(l) {
        super(), this.error = l;
      }
      render({ _n: l }) {
        return `throw ${this.error};` + l;
      }
      get names() {
        return this.error.names;
      }
    }
    class y extends a {
      constructor(l) {
        super(), this.code = l;
      }
      render({ _n: l }) {
        return `${this.code};` + l;
      }
      optimizeNodes() {
        return `${this.code}` ? this : void 0;
      }
      optimizeNames(l, g) {
        return this.code = B(this.code, l, g), this;
      }
      get names() {
        return this.code instanceof r._CodeOrName ? this.code.names : {};
      }
    }
    class v extends a {
      constructor(l = []) {
        super(), this.nodes = l;
      }
      render(l) {
        return this.nodes.reduce((g, T) => g + T.render(l), "");
      }
      optimizeNodes() {
        const { nodes: l } = this;
        let g = l.length;
        for (; g--; ) {
          const T = l[g].optimizeNodes();
          Array.isArray(T) ? l.splice(g, 1, ...T) : T ? l[g] = T : l.splice(g, 1);
        }
        return l.length > 0 ? this : void 0;
      }
      optimizeNames(l, g) {
        const { nodes: T } = this;
        let U = T.length;
        for (; U--; ) {
          const z = T[U];
          z.optimizeNames(l, g) || (X(l, z.names), T.splice(U, 1));
        }
        return T.length > 0 ? this : void 0;
      }
      get names() {
        return this.nodes.reduce((l, g) => F(l, g.names), {});
      }
    }
    class b extends v {
      render(l) {
        return "{" + l._n + super.render(l) + "}" + l._n;
      }
    }
    class w extends v {
    }
    class _ extends b {
    }
    _.kind = "else";
    class $ extends b {
      constructor(l, g) {
        super(g), this.condition = l;
      }
      render(l) {
        let g = `if(${this.condition})` + super.render(l);
        return this.else && (g += "else " + this.else.render(l)), g;
      }
      optimizeNodes() {
        super.optimizeNodes();
        const l = this.condition;
        if (l === !0)
          return this.nodes;
        let g = this.else;
        if (g) {
          const T = g.optimizeNodes();
          g = this.else = Array.isArray(T) ? new _(T) : T;
        }
        if (g)
          return l === !1 ? g instanceof $ ? g : g.nodes : this.nodes.length ? this : new $(Q(l), g instanceof $ ? [g] : g.nodes);
        if (!(l === !1 || !this.nodes.length))
          return this;
      }
      optimizeNames(l, g) {
        var T;
        if (this.else = (T = this.else) === null || T === void 0 ? void 0 : T.optimizeNames(l, g), !!(super.optimizeNames(l, g) || this.else))
          return this.condition = B(this.condition, l, g), this;
      }
      get names() {
        const l = super.names;
        return G(l, this.condition), this.else && F(l, this.else.names), l;
      }
    }
    $.kind = "if";
    class d extends b {
    }
    d.kind = "for";
    class E extends d {
      constructor(l) {
        super(), this.iteration = l;
      }
      render(l) {
        return `for(${this.iteration})` + super.render(l);
      }
      optimizeNames(l, g) {
        if (super.optimizeNames(l, g))
          return this.iteration = B(this.iteration, l, g), this;
      }
      get names() {
        return F(super.names, this.iteration.names);
      }
    }
    class R extends d {
      constructor(l, g, T, U) {
        super(), this.varKind = l, this.name = g, this.from = T, this.to = U;
      }
      render(l) {
        const g = l.es5 ? h.varKinds.var : this.varKind, { name: T, from: U, to: z } = this;
        return `for(${g} ${T}=${U}; ${T}<${z}; ${T}++)` + super.render(l);
      }
      get names() {
        const l = G(super.names, this.from);
        return G(l, this.to);
      }
    }
    class f extends d {
      constructor(l, g, T, U) {
        super(), this.loop = l, this.varKind = g, this.name = T, this.iterable = U;
      }
      render(l) {
        return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(l);
      }
      optimizeNames(l, g) {
        if (super.optimizeNames(l, g))
          return this.iterable = B(this.iterable, l, g), this;
      }
      get names() {
        return F(super.names, this.iterable.names);
      }
    }
    class m extends b {
      constructor(l, g, T) {
        super(), this.name = l, this.args = g, this.async = T;
      }
      render(l) {
        return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(l);
      }
    }
    m.kind = "func";
    class S extends v {
      render(l) {
        return "return " + super.render(l);
      }
    }
    S.kind = "return";
    class P extends b {
      render(l) {
        let g = "try" + super.render(l);
        return this.catch && (g += this.catch.render(l)), this.finally && (g += this.finally.render(l)), g;
      }
      optimizeNodes() {
        var l, g;
        return super.optimizeNodes(), (l = this.catch) === null || l === void 0 || l.optimizeNodes(), (g = this.finally) === null || g === void 0 || g.optimizeNodes(), this;
      }
      optimizeNames(l, g) {
        var T, U;
        return super.optimizeNames(l, g), (T = this.catch) === null || T === void 0 || T.optimizeNames(l, g), (U = this.finally) === null || U === void 0 || U.optimizeNames(l, g), this;
      }
      get names() {
        const l = super.names;
        return this.catch && F(l, this.catch.names), this.finally && F(l, this.finally.names), l;
      }
    }
    class A extends b {
      constructor(l) {
        super(), this.error = l;
      }
      render(l) {
        return `catch(${this.error})` + super.render(l);
      }
    }
    A.kind = "catch";
    class C extends b {
      render(l) {
        return "finally" + super.render(l);
      }
    }
    C.kind = "finally";
    class D {
      constructor(l, g = {}) {
        this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = { ...g, _n: g.lines ? `
` : "" }, this._extScope = l, this._scope = new h.Scope({ parent: l }), this._nodes = [new w()];
      }
      toString() {
        return this._root.render(this.opts);
      }
      // returns unique name in the internal scope
      name(l) {
        return this._scope.name(l);
      }
      // reserves unique name in the external scope
      scopeName(l) {
        return this._extScope.name(l);
      }
      // reserves unique name in the external scope and assigns value to it
      scopeValue(l, g) {
        const T = this._extScope.value(l, g);
        return (this._values[T.prefix] || (this._values[T.prefix] = /* @__PURE__ */ new Set())).add(T), T;
      }
      getScopeValue(l, g) {
        return this._extScope.getValue(l, g);
      }
      // return code that assigns values in the external scope to the names that are used internally
      // (same names that were returned by gen.scopeName or gen.scopeValue)
      scopeRefs(l) {
        return this._extScope.scopeRefs(l, this._values);
      }
      scopeCode() {
        return this._extScope.scopeCode(this._values);
      }
      _def(l, g, T, U) {
        const z = this._scope.toName(g);
        return T !== void 0 && U && (this._constants[z.str] = T), this._leafNode(new t(l, z, T)), z;
      }
      // `const` declaration (`var` in es5 mode)
      const(l, g, T) {
        return this._def(h.varKinds.const, l, g, T);
      }
      // `let` declaration with optional assignment (`var` in es5 mode)
      let(l, g, T) {
        return this._def(h.varKinds.let, l, g, T);
      }
      // `var` declaration with optional assignment
      var(l, g, T) {
        return this._def(h.varKinds.var, l, g, T);
      }
      // assignment code
      assign(l, g, T) {
        return this._leafNode(new s(l, g, T));
      }
      // `+=` code
      add(l, g) {
        return this._leafNode(new n(l, e.operators.ADD, g));
      }
      // appends passed SafeExpr to code or executes Block
      code(l) {
        return typeof l == "function" ? l() : l !== r.nil && this._leafNode(new y(l)), this;
      }
      // returns code for object literal for the passed argument list of key-value pairs
      object(...l) {
        const g = ["{"];
        for (const [T, U] of l)
          g.length > 1 && g.push(","), g.push(T), (T !== U || this.opts.es5) && (g.push(":"), (0, r.addCodeArg)(g, U));
        return g.push("}"), new r._Code(g);
      }
      // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
      if(l, g, T) {
        if (this._blockNode(new $(l)), g && T)
          this.code(g).else().code(T).endIf();
        else if (g)
          this.code(g).endIf();
        else if (T)
          throw new Error('CodeGen: "else" body without "then" body');
        return this;
      }
      // `else if` clause - invalid without `if` or after `else` clauses
      elseIf(l) {
        return this._elseNode(new $(l));
      }
      // `else` clause - only valid after `if` or `else if` clauses
      else() {
        return this._elseNode(new _());
      }
      // end `if` statement (needed if gen.if was used only with condition)
      endIf() {
        return this._endBlockNode($, _);
      }
      _for(l, g) {
        return this._blockNode(l), g && this.code(g).endFor(), this;
      }
      // a generic `for` clause (or statement if `forBody` is passed)
      for(l, g) {
        return this._for(new E(l), g);
      }
      // `for` statement for a range of values
      forRange(l, g, T, U, z = this.opts.es5 ? h.varKinds.var : h.varKinds.let) {
        const J = this._scope.toName(l);
        return this._for(new R(z, J, g, T), () => U(J));
      }
      // `for-of` statement (in es5 mode replace with a normal for loop)
      forOf(l, g, T, U = h.varKinds.const) {
        const z = this._scope.toName(l);
        if (this.opts.es5) {
          const J = g instanceof r.Name ? g : this.var("_arr", g);
          return this.forRange("_i", 0, (0, r._)`${J}.length`, (Y) => {
            this.var(z, (0, r._)`${J}[${Y}]`), T(z);
          });
        }
        return this._for(new f("of", U, z, g), () => T(z));
      }
      // `for-in` statement.
      // With option `ownProperties` replaced with a `for-of` loop for object keys
      forIn(l, g, T, U = this.opts.es5 ? h.varKinds.var : h.varKinds.const) {
        if (this.opts.ownProperties)
          return this.forOf(l, (0, r._)`Object.keys(${g})`, T);
        const z = this._scope.toName(l);
        return this._for(new f("in", U, z, g), () => T(z));
      }
      // end `for` loop
      endFor() {
        return this._endBlockNode(d);
      }
      // `label` statement
      label(l) {
        return this._leafNode(new u(l));
      }
      // `break` statement
      break(l) {
        return this._leafNode(new i(l));
      }
      // `return` statement
      return(l) {
        const g = new S();
        if (this._blockNode(g), this.code(l), g.nodes.length !== 1)
          throw new Error('CodeGen: "return" should have one node');
        return this._endBlockNode(S);
      }
      // `try` statement
      try(l, g, T) {
        if (!g && !T)
          throw new Error('CodeGen: "try" without "catch" and "finally"');
        const U = new P();
        if (this._blockNode(U), this.code(l), g) {
          const z = this.name("e");
          this._currNode = U.catch = new A(z), g(z);
        }
        return T && (this._currNode = U.finally = new C(), this.code(T)), this._endBlockNode(A, C);
      }
      // `throw` statement
      throw(l) {
        return this._leafNode(new p(l));
      }
      // start self-balancing block
      block(l, g) {
        return this._blockStarts.push(this._nodes.length), l && this.code(l).endBlock(g), this;
      }
      // end the current self-balancing block
      endBlock(l) {
        const g = this._blockStarts.pop();
        if (g === void 0)
          throw new Error("CodeGen: not in self-balancing block");
        const T = this._nodes.length - g;
        if (T < 0 || l !== void 0 && T !== l)
          throw new Error(`CodeGen: wrong number of nodes: ${T} vs ${l} expected`);
        return this._nodes.length = g, this;
      }
      // `function` heading (or definition if funcBody is passed)
      func(l, g = r.nil, T, U) {
        return this._blockNode(new m(l, g, T)), U && this.code(U).endFunc(), this;
      }
      // end function definition
      endFunc() {
        return this._endBlockNode(m);
      }
      optimize(l = 1) {
        for (; l-- > 0; )
          this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants);
      }
      _leafNode(l) {
        return this._currNode.nodes.push(l), this;
      }
      _blockNode(l) {
        this._currNode.nodes.push(l), this._nodes.push(l);
      }
      _endBlockNode(l, g) {
        const T = this._currNode;
        if (T instanceof l || g && T instanceof g)
          return this._nodes.pop(), this;
        throw new Error(`CodeGen: not in block "${g ? `${l.kind}/${g.kind}` : l.kind}"`);
      }
      _elseNode(l) {
        const g = this._currNode;
        if (!(g instanceof $))
          throw new Error('CodeGen: "else" without "if"');
        return this._currNode = g.else = l, this;
      }
      get _root() {
        return this._nodes[0];
      }
      get _currNode() {
        const l = this._nodes;
        return l[l.length - 1];
      }
      set _currNode(l) {
        const g = this._nodes;
        g[g.length - 1] = l;
      }
    }
    e.CodeGen = D;
    function F(N, l) {
      for (const g in l)
        N[g] = (N[g] || 0) + (l[g] || 0);
      return N;
    }
    function G(N, l) {
      return l instanceof r._CodeOrName ? F(N, l.names) : N;
    }
    function B(N, l, g) {
      if (N instanceof r.Name)
        return T(N);
      if (!U(N))
        return N;
      return new r._Code(N._items.reduce((z, J) => (J instanceof r.Name && (J = T(J)), J instanceof r._Code ? z.push(...J._items) : z.push(J), z), []));
      function T(z) {
        const J = g[z.str];
        return J === void 0 || l[z.str] !== 1 ? z : (delete l[z.str], J);
      }
      function U(z) {
        return z instanceof r._Code && z._items.some((J) => J instanceof r.Name && l[J.str] === 1 && g[J.str] !== void 0);
      }
    }
    function X(N, l) {
      for (const g in l)
        N[g] = (N[g] || 0) - (l[g] || 0);
    }
    function Q(N) {
      return typeof N == "boolean" || typeof N == "number" || N === null ? !N : (0, r._)`!${q(N)}`;
    }
    e.not = Q;
    const x = O(e.operators.AND);
    function M(...N) {
      return N.reduce(x);
    }
    e.and = M;
    const K = O(e.operators.OR);
    function j(...N) {
      return N.reduce(K);
    }
    e.or = j;
    function O(N) {
      return (l, g) => l === r.nil ? g : g === r.nil ? l : (0, r._)`${q(l)} ${N} ${q(g)}`;
    }
    function q(N) {
      return N instanceof r.Name ? N : (0, r._)`(${N})`;
    }
  })(Kn)), Kn;
}
var te = {}, Ua;
function ae() {
  if (Ua) return te;
  Ua = 1, Object.defineProperty(te, "__esModule", { value: !0 }), te.checkStrictMode = te.getErrorPath = te.Type = te.useFunc = te.setEvaluated = te.evaluatedPropsToName = te.mergeEvaluated = te.eachItem = te.unescapeJsonPointer = te.escapeJsonPointer = te.escapeFragment = te.unescapeFragment = te.schemaRefOrVal = te.schemaHasRulesButRef = te.schemaHasRules = te.checkUnknownRules = te.alwaysValidSchema = te.toHash = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ln();
  function h(f) {
    const m = {};
    for (const S of f)
      m[S] = !0;
    return m;
  }
  te.toHash = h;
  function o(f, m) {
    return typeof m == "boolean" ? m : Object.keys(m).length === 0 ? !0 : (c(f, m), !a(m, f.self.RULES.all));
  }
  te.alwaysValidSchema = o;
  function c(f, m = f.schema) {
    const { opts: S, self: P } = f;
    if (!S.strictSchema || typeof m == "boolean")
      return;
    const A = P.RULES.keywords;
    for (const C in m)
      A[C] || R(f, `unknown keyword: "${C}"`);
  }
  te.checkUnknownRules = c;
  function a(f, m) {
    if (typeof f == "boolean")
      return !f;
    for (const S in f)
      if (m[S])
        return !0;
    return !1;
  }
  te.schemaHasRules = a;
  function t(f, m) {
    if (typeof f == "boolean")
      return !f;
    for (const S in f)
      if (S !== "$ref" && m.all[S])
        return !0;
    return !1;
  }
  te.schemaHasRulesButRef = t;
  function s({ topSchemaRef: f, schemaPath: m }, S, P, A) {
    if (!A) {
      if (typeof S == "number" || typeof S == "boolean")
        return S;
      if (typeof S == "string")
        return (0, e._)`${S}`;
    }
    return (0, e._)`${f}${m}${(0, e.getProperty)(P)}`;
  }
  te.schemaRefOrVal = s;
  function n(f) {
    return p(decodeURIComponent(f));
  }
  te.unescapeFragment = n;
  function u(f) {
    return encodeURIComponent(i(f));
  }
  te.escapeFragment = u;
  function i(f) {
    return typeof f == "number" ? `${f}` : f.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  te.escapeJsonPointer = i;
  function p(f) {
    return f.replace(/~1/g, "/").replace(/~0/g, "~");
  }
  te.unescapeJsonPointer = p;
  function y(f, m) {
    if (Array.isArray(f))
      for (const S of f)
        m(S);
    else
      m(f);
  }
  te.eachItem = y;
  function v({ mergeNames: f, mergeToName: m, mergeValues: S, resultToName: P }) {
    return (A, C, D, F) => {
      const G = D === void 0 ? C : D instanceof e.Name ? (C instanceof e.Name ? f(A, C, D) : m(A, C, D), D) : C instanceof e.Name ? (m(A, D, C), C) : S(C, D);
      return F === e.Name && !(G instanceof e.Name) ? P(A, G) : G;
    };
  }
  te.mergeEvaluated = {
    props: v({
      mergeNames: (f, m, S) => f.if((0, e._)`${S} !== true && ${m} !== undefined`, () => {
        f.if((0, e._)`${m} === true`, () => f.assign(S, !0), () => f.assign(S, (0, e._)`${S} || {}`).code((0, e._)`Object.assign(${S}, ${m})`));
      }),
      mergeToName: (f, m, S) => f.if((0, e._)`${S} !== true`, () => {
        m === !0 ? f.assign(S, !0) : (f.assign(S, (0, e._)`${S} || {}`), w(f, S, m));
      }),
      mergeValues: (f, m) => f === !0 ? !0 : { ...f, ...m },
      resultToName: b
    }),
    items: v({
      mergeNames: (f, m, S) => f.if((0, e._)`${S} !== true && ${m} !== undefined`, () => f.assign(S, (0, e._)`${m} === true ? true : ${S} > ${m} ? ${S} : ${m}`)),
      mergeToName: (f, m, S) => f.if((0, e._)`${S} !== true`, () => f.assign(S, m === !0 ? !0 : (0, e._)`${S} > ${m} ? ${S} : ${m}`)),
      mergeValues: (f, m) => f === !0 ? !0 : Math.max(f, m),
      resultToName: (f, m) => f.var("items", m)
    })
  };
  function b(f, m) {
    if (m === !0)
      return f.var("props", !0);
    const S = f.var("props", (0, e._)`{}`);
    return m !== void 0 && w(f, S, m), S;
  }
  te.evaluatedPropsToName = b;
  function w(f, m, S) {
    Object.keys(S).forEach((P) => f.assign((0, e._)`${m}${(0, e.getProperty)(P)}`, !0));
  }
  te.setEvaluated = w;
  const _ = {};
  function $(f, m) {
    return f.scopeValue("func", {
      ref: m,
      code: _[m.code] || (_[m.code] = new r._Code(m.code))
    });
  }
  te.useFunc = $;
  var d;
  (function(f) {
    f[f.Num = 0] = "Num", f[f.Str = 1] = "Str";
  })(d || (te.Type = d = {}));
  function E(f, m, S) {
    if (f instanceof e.Name) {
      const P = m === d.Num;
      return S ? P ? (0, e._)`"[" + ${f} + "]"` : (0, e._)`"['" + ${f} + "']"` : P ? (0, e._)`"/" + ${f}` : (0, e._)`"/" + ${f}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
    }
    return S ? (0, e.getProperty)(f).toString() : "/" + i(f);
  }
  te.getErrorPath = E;
  function R(f, m, S = f.opts.strictSchema) {
    if (S) {
      if (m = `strict mode: ${m}`, S === !0)
        throw new Error(m);
      f.self.logger.warn(m);
    }
  }
  return te.checkStrictMode = R, te;
}
var gr = {}, za;
function Ge() {
  if (za) return gr;
  za = 1, Object.defineProperty(gr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = {
    // validation function arguments
    data: new e.Name("data"),
    // data passed to validation function
    // args passed from referencing schema
    valCxt: new e.Name("valCxt"),
    // validation/data context - should not be used directly, it is destructured to the names below
    instancePath: new e.Name("instancePath"),
    parentData: new e.Name("parentData"),
    parentDataProperty: new e.Name("parentDataProperty"),
    rootData: new e.Name("rootData"),
    // root data - same as the data passed to the first/top validation function
    dynamicAnchors: new e.Name("dynamicAnchors"),
    // used to support recursiveRef and dynamicRef
    // function scoped variables
    vErrors: new e.Name("vErrors"),
    // null or array of validation errors
    errors: new e.Name("errors"),
    // counter of validation errors
    this: new e.Name("this"),
    // "globals"
    self: new e.Name("self"),
    scope: new e.Name("scope"),
    // JTD serialize/parse name for JSON string and position
    json: new e.Name("json"),
    jsonPos: new e.Name("jsonPos"),
    jsonLen: new e.Name("jsonLen"),
    jsonPart: new e.Name("jsonPart")
  };
  return gr.default = r, gr;
}
var Ka;
function vn() {
  return Ka || (Ka = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.extendErrors = e.resetErrorsCount = e.reportExtraError = e.reportError = e.keyword$DataError = e.keywordError = void 0;
    const r = /* @__PURE__ */ re(), h = /* @__PURE__ */ ae(), o = /* @__PURE__ */ Ge();
    e.keywordError = {
      message: ({ keyword: _ }) => (0, r.str)`must pass "${_}" keyword validation`
    }, e.keyword$DataError = {
      message: ({ keyword: _, schemaType: $ }) => $ ? (0, r.str)`"${_}" keyword must be ${$} ($data)` : (0, r.str)`"${_}" keyword is invalid ($data)`
    };
    function c(_, $ = e.keywordError, d, E) {
      const { it: R } = _, { gen: f, compositeRule: m, allErrors: S } = R, P = p(_, $, d);
      E ?? (m || S) ? n(f, P) : u(R, (0, r._)`[${P}]`);
    }
    e.reportError = c;
    function a(_, $ = e.keywordError, d) {
      const { it: E } = _, { gen: R, compositeRule: f, allErrors: m } = E, S = p(_, $, d);
      n(R, S), f || m || u(E, o.default.vErrors);
    }
    e.reportExtraError = a;
    function t(_, $) {
      _.assign(o.default.errors, $), _.if((0, r._)`${o.default.vErrors} !== null`, () => _.if($, () => _.assign((0, r._)`${o.default.vErrors}.length`, $), () => _.assign(o.default.vErrors, null)));
    }
    e.resetErrorsCount = t;
    function s({ gen: _, keyword: $, schemaValue: d, data: E, errsCount: R, it: f }) {
      if (R === void 0)
        throw new Error("ajv implementation error");
      const m = _.name("err");
      _.forRange("i", R, o.default.errors, (S) => {
        _.const(m, (0, r._)`${o.default.vErrors}[${S}]`), _.if((0, r._)`${m}.instancePath === undefined`, () => _.assign((0, r._)`${m}.instancePath`, (0, r.strConcat)(o.default.instancePath, f.errorPath))), _.assign((0, r._)`${m}.schemaPath`, (0, r.str)`${f.errSchemaPath}/${$}`), f.opts.verbose && (_.assign((0, r._)`${m}.schema`, d), _.assign((0, r._)`${m}.data`, E));
      });
    }
    e.extendErrors = s;
    function n(_, $) {
      const d = _.const("err", $);
      _.if((0, r._)`${o.default.vErrors} === null`, () => _.assign(o.default.vErrors, (0, r._)`[${d}]`), (0, r._)`${o.default.vErrors}.push(${d})`), _.code((0, r._)`${o.default.errors}++`);
    }
    function u(_, $) {
      const { gen: d, validateName: E, schemaEnv: R } = _;
      R.$async ? d.throw((0, r._)`new ${_.ValidationError}(${$})`) : (d.assign((0, r._)`${E}.errors`, $), d.return(!1));
    }
    const i = {
      keyword: new r.Name("keyword"),
      schemaPath: new r.Name("schemaPath"),
      // also used in JTD errors
      params: new r.Name("params"),
      propertyName: new r.Name("propertyName"),
      message: new r.Name("message"),
      schema: new r.Name("schema"),
      parentSchema: new r.Name("parentSchema")
    };
    function p(_, $, d) {
      const { createErrors: E } = _.it;
      return E === !1 ? (0, r._)`{}` : y(_, $, d);
    }
    function y(_, $, d = {}) {
      const { gen: E, it: R } = _, f = [
        v(R, d),
        b(_, d)
      ];
      return w(_, $, f), E.object(...f);
    }
    function v({ errorPath: _ }, { instancePath: $ }) {
      const d = $ ? (0, r.str)`${_}${(0, h.getErrorPath)($, h.Type.Str)}` : _;
      return [o.default.instancePath, (0, r.strConcat)(o.default.instancePath, d)];
    }
    function b({ keyword: _, it: { errSchemaPath: $ } }, { schemaPath: d, parentSchema: E }) {
      let R = E ? $ : (0, r.str)`${$}/${_}`;
      return d && (R = (0, r.str)`${R}${(0, h.getErrorPath)(d, h.Type.Str)}`), [i.schemaPath, R];
    }
    function w(_, { params: $, message: d }, E) {
      const { keyword: R, data: f, schemaValue: m, it: S } = _, { opts: P, propertyName: A, topSchemaRef: C, schemaPath: D } = S;
      E.push([i.keyword, R], [i.params, typeof $ == "function" ? $(_) : $ || (0, r._)`{}`]), P.messages && E.push([i.message, typeof d == "function" ? d(_) : d]), P.verbose && E.push([i.schema, m], [i.parentSchema, (0, r._)`${C}${D}`], [o.default.data, f]), A && E.push([i.propertyName, A]);
    }
  })(zn)), zn;
}
var Ga;
function Bl() {
  if (Ga) return Ze;
  Ga = 1, Object.defineProperty(Ze, "__esModule", { value: !0 }), Ze.boolOrEmptySchema = Ze.topBoolOrEmptySchema = void 0;
  const e = /* @__PURE__ */ vn(), r = /* @__PURE__ */ re(), h = /* @__PURE__ */ Ge(), o = {
    message: "boolean schema is false"
  };
  function c(s) {
    const { gen: n, schema: u, validateName: i } = s;
    u === !1 ? t(s, !1) : typeof u == "object" && u.$async === !0 ? n.return(h.default.data) : (n.assign((0, r._)`${i}.errors`, null), n.return(!0));
  }
  Ze.topBoolOrEmptySchema = c;
  function a(s, n) {
    const { gen: u, schema: i } = s;
    i === !1 ? (u.var(n, !1), t(s)) : u.var(n, !0);
  }
  Ze.boolOrEmptySchema = a;
  function t(s, n) {
    const { gen: u, data: i } = s, p = {
      gen: u,
      keyword: "false schema",
      data: i,
      schema: !1,
      schemaCode: !1,
      schemaValue: !1,
      params: {},
      it: s
    };
    (0, e.reportError)(p, o, void 0, n);
  }
  return Ze;
}
var ve = {}, et = {}, Ha;
function ou() {
  if (Ha) return et;
  Ha = 1, Object.defineProperty(et, "__esModule", { value: !0 }), et.getRules = et.isJSONType = void 0;
  const e = ["string", "number", "integer", "boolean", "null", "object", "array"], r = new Set(e);
  function h(c) {
    return typeof c == "string" && r.has(c);
  }
  et.isJSONType = h;
  function o() {
    const c = {
      number: { type: "number", rules: [] },
      string: { type: "string", rules: [] },
      array: { type: "array", rules: [] },
      object: { type: "object", rules: [] }
    };
    return {
      types: { ...c, integer: !0, boolean: !0, null: !0 },
      rules: [{ rules: [] }, c.number, c.string, c.array, c.object],
      post: { rules: [] },
      all: {},
      keywords: {}
    };
  }
  return et.getRules = o, et;
}
var Fe = {}, xa;
function cu() {
  if (xa) return Fe;
  xa = 1, Object.defineProperty(Fe, "__esModule", { value: !0 }), Fe.shouldUseRule = Fe.shouldUseGroup = Fe.schemaHasRulesForType = void 0;
  function e({ schema: o, self: c }, a) {
    const t = c.RULES.types[a];
    return t && t !== !0 && r(o, t);
  }
  Fe.schemaHasRulesForType = e;
  function r(o, c) {
    return c.rules.some((a) => h(o, a));
  }
  Fe.shouldUseGroup = r;
  function h(o, c) {
    var a;
    return o[c.keyword] !== void 0 || ((a = c.definition.implements) === null || a === void 0 ? void 0 : a.some((t) => o[t] !== void 0));
  }
  return Fe.shouldUseRule = h, Fe;
}
var Ba;
function fn() {
  if (Ba) return ve;
  Ba = 1, Object.defineProperty(ve, "__esModule", { value: !0 }), ve.reportTypeError = ve.checkDataTypes = ve.checkDataType = ve.coerceAndCheckDataType = ve.getJSONTypes = ve.getSchemaTypes = ve.DataType = void 0;
  const e = /* @__PURE__ */ ou(), r = /* @__PURE__ */ cu(), h = /* @__PURE__ */ vn(), o = /* @__PURE__ */ re(), c = /* @__PURE__ */ ae();
  var a;
  (function(d) {
    d[d.Correct = 0] = "Correct", d[d.Wrong = 1] = "Wrong";
  })(a || (ve.DataType = a = {}));
  function t(d) {
    const E = s(d.type);
    if (E.includes("null")) {
      if (d.nullable === !1)
        throw new Error("type: null contradicts nullable: false");
    } else {
      if (!E.length && d.nullable !== void 0)
        throw new Error('"nullable" cannot be used without "type"');
      d.nullable === !0 && E.push("null");
    }
    return E;
  }
  ve.getSchemaTypes = t;
  function s(d) {
    const E = Array.isArray(d) ? d : d ? [d] : [];
    if (E.every(e.isJSONType))
      return E;
    throw new Error("type must be JSONType or JSONType[]: " + E.join(","));
  }
  ve.getJSONTypes = s;
  function n(d, E) {
    const { gen: R, data: f, opts: m } = d, S = i(E, m.coerceTypes), P = E.length > 0 && !(S.length === 0 && E.length === 1 && (0, r.schemaHasRulesForType)(d, E[0]));
    if (P) {
      const A = b(E, f, m.strictNumbers, a.Wrong);
      R.if(A, () => {
        S.length ? p(d, E, S) : _(d);
      });
    }
    return P;
  }
  ve.coerceAndCheckDataType = n;
  const u = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
  function i(d, E) {
    return E ? d.filter((R) => u.has(R) || E === "array" && R === "array") : [];
  }
  function p(d, E, R) {
    const { gen: f, data: m, opts: S } = d, P = f.let("dataType", (0, o._)`typeof ${m}`), A = f.let("coerced", (0, o._)`undefined`);
    S.coerceTypes === "array" && f.if((0, o._)`${P} == 'object' && Array.isArray(${m}) && ${m}.length == 1`, () => f.assign(m, (0, o._)`${m}[0]`).assign(P, (0, o._)`typeof ${m}`).if(b(E, m, S.strictNumbers), () => f.assign(A, m))), f.if((0, o._)`${A} !== undefined`);
    for (const D of R)
      (u.has(D) || D === "array" && S.coerceTypes === "array") && C(D);
    f.else(), _(d), f.endIf(), f.if((0, o._)`${A} !== undefined`, () => {
      f.assign(m, A), y(d, A);
    });
    function C(D) {
      switch (D) {
        case "string":
          f.elseIf((0, o._)`${P} == "number" || ${P} == "boolean"`).assign(A, (0, o._)`"" + ${m}`).elseIf((0, o._)`${m} === null`).assign(A, (0, o._)`""`);
          return;
        case "number":
          f.elseIf((0, o._)`${P} == "boolean" || ${m} === null
              || (${P} == "string" && ${m} && ${m} == +${m})`).assign(A, (0, o._)`+${m}`);
          return;
        case "integer":
          f.elseIf((0, o._)`${P} === "boolean" || ${m} === null
              || (${P} === "string" && ${m} && ${m} == +${m} && !(${m} % 1))`).assign(A, (0, o._)`+${m}`);
          return;
        case "boolean":
          f.elseIf((0, o._)`${m} === "false" || ${m} === 0 || ${m} === null`).assign(A, !1).elseIf((0, o._)`${m} === "true" || ${m} === 1`).assign(A, !0);
          return;
        case "null":
          f.elseIf((0, o._)`${m} === "" || ${m} === 0 || ${m} === false`), f.assign(A, null);
          return;
        case "array":
          f.elseIf((0, o._)`${P} === "string" || ${P} === "number"
              || ${P} === "boolean" || ${m} === null`).assign(A, (0, o._)`[${m}]`);
      }
    }
  }
  function y({ gen: d, parentData: E, parentDataProperty: R }, f) {
    d.if((0, o._)`${E} !== undefined`, () => d.assign((0, o._)`${E}[${R}]`, f));
  }
  function v(d, E, R, f = a.Correct) {
    const m = f === a.Correct ? o.operators.EQ : o.operators.NEQ;
    let S;
    switch (d) {
      case "null":
        return (0, o._)`${E} ${m} null`;
      case "array":
        S = (0, o._)`Array.isArray(${E})`;
        break;
      case "object":
        S = (0, o._)`${E} && typeof ${E} == "object" && !Array.isArray(${E})`;
        break;
      case "integer":
        S = P((0, o._)`!(${E} % 1) && !isNaN(${E})`);
        break;
      case "number":
        S = P();
        break;
      default:
        return (0, o._)`typeof ${E} ${m} ${d}`;
    }
    return f === a.Correct ? S : (0, o.not)(S);
    function P(A = o.nil) {
      return (0, o.and)((0, o._)`typeof ${E} == "number"`, A, R ? (0, o._)`isFinite(${E})` : o.nil);
    }
  }
  ve.checkDataType = v;
  function b(d, E, R, f) {
    if (d.length === 1)
      return v(d[0], E, R, f);
    let m;
    const S = (0, c.toHash)(d);
    if (S.array && S.object) {
      const P = (0, o._)`typeof ${E} != "object"`;
      m = S.null ? P : (0, o._)`!${E} || ${P}`, delete S.null, delete S.array, delete S.object;
    } else
      m = o.nil;
    S.number && delete S.integer;
    for (const P in S)
      m = (0, o.and)(m, v(P, E, R, f));
    return m;
  }
  ve.checkDataTypes = b;
  const w = {
    message: ({ schema: d }) => `must be ${d}`,
    params: ({ schema: d, schemaValue: E }) => typeof d == "string" ? (0, o._)`{type: ${d}}` : (0, o._)`{type: ${E}}`
  };
  function _(d) {
    const E = $(d);
    (0, h.reportError)(E, w);
  }
  ve.reportTypeError = _;
  function $(d) {
    const { gen: E, data: R, schema: f } = d, m = (0, c.schemaRefOrVal)(d, f, "type");
    return {
      gen: E,
      keyword: "type",
      data: R,
      schema: f.type,
      schemaCode: m,
      schemaValue: m,
      parentSchema: f,
      params: {},
      it: d
    };
  }
  return ve;
}
var pt = {}, Wa;
function Wl() {
  if (Wa) return pt;
  Wa = 1, Object.defineProperty(pt, "__esModule", { value: !0 }), pt.assignDefaults = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae();
  function h(c, a) {
    const { properties: t, items: s } = c.schema;
    if (a === "object" && t)
      for (const n in t)
        o(c, n, t[n].default);
    else a === "array" && Array.isArray(s) && s.forEach((n, u) => o(c, u, n.default));
  }
  pt.assignDefaults = h;
  function o(c, a, t) {
    const { gen: s, compositeRule: n, data: u, opts: i } = c;
    if (t === void 0)
      return;
    const p = (0, e._)`${u}${(0, e.getProperty)(a)}`;
    if (n) {
      (0, r.checkStrictMode)(c, `default is ignored for: ${p}`);
      return;
    }
    let y = (0, e._)`${p} === undefined`;
    i.useDefaults === "empty" && (y = (0, e._)`${y} || ${p} === null || ${p} === ""`), s.if(y, (0, e._)`${p} = ${(0, e.stringify)(t)}`);
  }
  return pt;
}
var Ie = {}, le = {}, Ja;
function je() {
  if (Ja) return le;
  Ja = 1, Object.defineProperty(le, "__esModule", { value: !0 }), le.validateUnion = le.validateArray = le.usePattern = le.callValidateCode = le.schemaProperties = le.allSchemaProperties = le.noPropertyInData = le.propertyInData = le.isOwnProperty = le.hasPropFunc = le.reportMissingProp = le.checkMissingProp = le.checkReportMissingProp = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ Ge(), o = /* @__PURE__ */ ae();
  function c(d, E) {
    const { gen: R, data: f, it: m } = d;
    R.if(i(R, f, E, m.opts.ownProperties), () => {
      d.setParams({ missingProperty: (0, e._)`${E}` }, !0), d.error();
    });
  }
  le.checkReportMissingProp = c;
  function a({ gen: d, data: E, it: { opts: R } }, f, m) {
    return (0, e.or)(...f.map((S) => (0, e.and)(i(d, E, S, R.ownProperties), (0, e._)`${m} = ${S}`)));
  }
  le.checkMissingProp = a;
  function t(d, E) {
    d.setParams({ missingProperty: E }, !0), d.error();
  }
  le.reportMissingProp = t;
  function s(d) {
    return d.scopeValue("func", {
      // eslint-disable-next-line @typescript-eslint/unbound-method
      ref: Object.prototype.hasOwnProperty,
      code: (0, e._)`Object.prototype.hasOwnProperty`
    });
  }
  le.hasPropFunc = s;
  function n(d, E, R) {
    return (0, e._)`${s(d)}.call(${E}, ${R})`;
  }
  le.isOwnProperty = n;
  function u(d, E, R, f) {
    const m = (0, e._)`${E}${(0, e.getProperty)(R)} !== undefined`;
    return f ? (0, e._)`${m} && ${n(d, E, R)}` : m;
  }
  le.propertyInData = u;
  function i(d, E, R, f) {
    const m = (0, e._)`${E}${(0, e.getProperty)(R)} === undefined`;
    return f ? (0, e.or)(m, (0, e.not)(n(d, E, R))) : m;
  }
  le.noPropertyInData = i;
  function p(d) {
    return d ? Object.keys(d).filter((E) => E !== "__proto__") : [];
  }
  le.allSchemaProperties = p;
  function y(d, E) {
    return p(E).filter((R) => !(0, r.alwaysValidSchema)(d, E[R]));
  }
  le.schemaProperties = y;
  function v({ schemaCode: d, data: E, it: { gen: R, topSchemaRef: f, schemaPath: m, errorPath: S }, it: P }, A, C, D) {
    const F = D ? (0, e._)`${d}, ${E}, ${f}${m}` : E, G = [
      [h.default.instancePath, (0, e.strConcat)(h.default.instancePath, S)],
      [h.default.parentData, P.parentData],
      [h.default.parentDataProperty, P.parentDataProperty],
      [h.default.rootData, h.default.rootData]
    ];
    P.opts.dynamicRef && G.push([h.default.dynamicAnchors, h.default.dynamicAnchors]);
    const B = (0, e._)`${F}, ${R.object(...G)}`;
    return C !== e.nil ? (0, e._)`${A}.call(${C}, ${B})` : (0, e._)`${A}(${B})`;
  }
  le.callValidateCode = v;
  const b = (0, e._)`new RegExp`;
  function w({ gen: d, it: { opts: E } }, R) {
    const f = E.unicodeRegExp ? "u" : "", { regExp: m } = E.code, S = m(R, f);
    return d.scopeValue("pattern", {
      key: S.toString(),
      ref: S,
      code: (0, e._)`${m.code === "new RegExp" ? b : (0, o.useFunc)(d, m)}(${R}, ${f})`
    });
  }
  le.usePattern = w;
  function _(d) {
    const { gen: E, data: R, keyword: f, it: m } = d, S = E.name("valid");
    if (m.allErrors) {
      const A = E.let("valid", !0);
      return P(() => E.assign(A, !1)), A;
    }
    return E.var(S, !0), P(() => E.break()), S;
    function P(A) {
      const C = E.const("len", (0, e._)`${R}.length`);
      E.forRange("i", 0, C, (D) => {
        d.subschema({
          keyword: f,
          dataProp: D,
          dataPropType: r.Type.Num
        }, S), E.if((0, e.not)(S), A);
      });
    }
  }
  le.validateArray = _;
  function $(d) {
    const { gen: E, schema: R, keyword: f, it: m } = d;
    if (!Array.isArray(R))
      throw new Error("ajv implementation error");
    if (R.some((C) => (0, r.alwaysValidSchema)(m, C)) && !m.opts.unevaluated)
      return;
    const P = E.let("valid", !1), A = E.name("_valid");
    E.block(() => R.forEach((C, D) => {
      const F = d.subschema({
        keyword: f,
        schemaProp: D,
        compositeRule: !0
      }, A);
      E.assign(P, (0, e._)`${P} || ${A}`), d.mergeValidEvaluated(F, A) || E.if((0, e.not)(P));
    })), d.result(P, () => d.reset(), () => d.error(!0));
  }
  return le.validateUnion = $, le;
}
var Xa;
function Jl() {
  if (Xa) return Ie;
  Xa = 1, Object.defineProperty(Ie, "__esModule", { value: !0 }), Ie.validateKeywordUsage = Ie.validSchemaType = Ie.funcKeywordCode = Ie.macroKeywordCode = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ Ge(), h = /* @__PURE__ */ je(), o = /* @__PURE__ */ vn();
  function c(y, v) {
    const { gen: b, keyword: w, schema: _, parentSchema: $, it: d } = y, E = v.macro.call(d.self, _, $, d), R = u(b, w, E);
    d.opts.validateSchema !== !1 && d.self.validateSchema(E, !0);
    const f = b.name("valid");
    y.subschema({
      schema: E,
      schemaPath: e.nil,
      errSchemaPath: `${d.errSchemaPath}/${w}`,
      topSchemaRef: R,
      compositeRule: !0
    }, f), y.pass(f, () => y.error(!0));
  }
  Ie.macroKeywordCode = c;
  function a(y, v) {
    var b;
    const { gen: w, keyword: _, schema: $, parentSchema: d, $data: E, it: R } = y;
    n(R, v);
    const f = !E && v.compile ? v.compile.call(R.self, $, d, R) : v.validate, m = u(w, _, f), S = w.let("valid");
    y.block$data(S, P), y.ok((b = v.valid) !== null && b !== void 0 ? b : S);
    function P() {
      if (v.errors === !1)
        D(), v.modifying && t(y), F(() => y.error());
      else {
        const G = v.async ? A() : C();
        v.modifying && t(y), F(() => s(y, G));
      }
    }
    function A() {
      const G = w.let("ruleErrs", null);
      return w.try(() => D((0, e._)`await `), (B) => w.assign(S, !1).if((0, e._)`${B} instanceof ${R.ValidationError}`, () => w.assign(G, (0, e._)`${B}.errors`), () => w.throw(B))), G;
    }
    function C() {
      const G = (0, e._)`${m}.errors`;
      return w.assign(G, null), D(e.nil), G;
    }
    function D(G = v.async ? (0, e._)`await ` : e.nil) {
      const B = R.opts.passContext ? r.default.this : r.default.self, X = !("compile" in v && !E || v.schema === !1);
      w.assign(S, (0, e._)`${G}${(0, h.callValidateCode)(y, m, B, X)}`, v.modifying);
    }
    function F(G) {
      var B;
      w.if((0, e.not)((B = v.valid) !== null && B !== void 0 ? B : S), G);
    }
  }
  Ie.funcKeywordCode = a;
  function t(y) {
    const { gen: v, data: b, it: w } = y;
    v.if(w.parentData, () => v.assign(b, (0, e._)`${w.parentData}[${w.parentDataProperty}]`));
  }
  function s(y, v) {
    const { gen: b } = y;
    b.if((0, e._)`Array.isArray(${v})`, () => {
      b.assign(r.default.vErrors, (0, e._)`${r.default.vErrors} === null ? ${v} : ${r.default.vErrors}.concat(${v})`).assign(r.default.errors, (0, e._)`${r.default.vErrors}.length`), (0, o.extendErrors)(y);
    }, () => y.error());
  }
  function n({ schemaEnv: y }, v) {
    if (v.async && !y.$async)
      throw new Error("async keyword in sync schema");
  }
  function u(y, v, b) {
    if (b === void 0)
      throw new Error(`keyword "${v}" failed to compile`);
    return y.scopeValue("keyword", typeof b == "function" ? { ref: b } : { ref: b, code: (0, e.stringify)(b) });
  }
  function i(y, v, b = !1) {
    return !v.length || v.some((w) => w === "array" ? Array.isArray(y) : w === "object" ? y && typeof y == "object" && !Array.isArray(y) : typeof y == w || b && typeof y > "u");
  }
  Ie.validSchemaType = i;
  function p({ schema: y, opts: v, self: b, errSchemaPath: w }, _, $) {
    if (Array.isArray(_.keyword) ? !_.keyword.includes($) : _.keyword !== $)
      throw new Error("ajv implementation error");
    const d = _.dependencies;
    if (d != null && d.some((E) => !Object.prototype.hasOwnProperty.call(y, E)))
      throw new Error(`parent schema must have dependencies of ${$}: ${d.join(",")}`);
    if (_.validateSchema && !_.validateSchema(y[$])) {
      const R = `keyword "${$}" value is invalid at path "${w}": ` + b.errorsText(_.validateSchema.errors);
      if (v.validateSchema === "log")
        b.logger.error(R);
      else
        throw new Error(R);
    }
  }
  return Ie.validateKeywordUsage = p, Ie;
}
var Ve = {}, Ya;
function Xl() {
  if (Ya) return Ve;
  Ya = 1, Object.defineProperty(Ve, "__esModule", { value: !0 }), Ve.extendSubschemaMode = Ve.extendSubschemaData = Ve.getSubschema = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae();
  function h(a, { keyword: t, schemaProp: s, schema: n, schemaPath: u, errSchemaPath: i, topSchemaRef: p }) {
    if (t !== void 0 && n !== void 0)
      throw new Error('both "keyword" and "schema" passed, only one allowed');
    if (t !== void 0) {
      const y = a.schema[t];
      return s === void 0 ? {
        schema: y,
        schemaPath: (0, e._)`${a.schemaPath}${(0, e.getProperty)(t)}`,
        errSchemaPath: `${a.errSchemaPath}/${t}`
      } : {
        schema: y[s],
        schemaPath: (0, e._)`${a.schemaPath}${(0, e.getProperty)(t)}${(0, e.getProperty)(s)}`,
        errSchemaPath: `${a.errSchemaPath}/${t}/${(0, r.escapeFragment)(s)}`
      };
    }
    if (n !== void 0) {
      if (u === void 0 || i === void 0 || p === void 0)
        throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
      return {
        schema: n,
        schemaPath: u,
        topSchemaRef: p,
        errSchemaPath: i
      };
    }
    throw new Error('either "keyword" or "schema" must be passed');
  }
  Ve.getSubschema = h;
  function o(a, t, { dataProp: s, dataPropType: n, data: u, dataTypes: i, propertyName: p }) {
    if (u !== void 0 && s !== void 0)
      throw new Error('both "data" and "dataProp" passed, only one allowed');
    const { gen: y } = t;
    if (s !== void 0) {
      const { errorPath: b, dataPathArr: w, opts: _ } = t, $ = y.let("data", (0, e._)`${t.data}${(0, e.getProperty)(s)}`, !0);
      v($), a.errorPath = (0, e.str)`${b}${(0, r.getErrorPath)(s, n, _.jsPropertySyntax)}`, a.parentDataProperty = (0, e._)`${s}`, a.dataPathArr = [...w, a.parentDataProperty];
    }
    if (u !== void 0) {
      const b = u instanceof e.Name ? u : y.let("data", u, !0);
      v(b), p !== void 0 && (a.propertyName = p);
    }
    i && (a.dataTypes = i);
    function v(b) {
      a.data = b, a.dataLevel = t.dataLevel + 1, a.dataTypes = [], t.definedProperties = /* @__PURE__ */ new Set(), a.parentData = t.data, a.dataNames = [...t.dataNames, b];
    }
  }
  Ve.extendSubschemaData = o;
  function c(a, { jtdDiscriminator: t, jtdMetadata: s, compositeRule: n, createErrors: u, allErrors: i }) {
    n !== void 0 && (a.compositeRule = n), u !== void 0 && (a.createErrors = u), i !== void 0 && (a.allErrors = i), a.jtdDiscriminator = t, a.jtdMetadata = s;
  }
  return Ve.extendSubschemaMode = c, Ve;
}
var we = {}, xn = { exports: {} }, Qa;
function Yl() {
  if (Qa) return xn.exports;
  Qa = 1;
  var e = xn.exports = function(o, c, a) {
    typeof c == "function" && (a = c, c = {}), a = c.cb || a;
    var t = typeof a == "function" ? a : a.pre || function() {
    }, s = a.post || function() {
    };
    r(c, t, s, o, "", o);
  };
  e.keywords = {
    additionalItems: !0,
    items: !0,
    contains: !0,
    additionalProperties: !0,
    propertyNames: !0,
    not: !0,
    if: !0,
    then: !0,
    else: !0
  }, e.arrayKeywords = {
    items: !0,
    allOf: !0,
    anyOf: !0,
    oneOf: !0
  }, e.propsKeywords = {
    $defs: !0,
    definitions: !0,
    properties: !0,
    patternProperties: !0,
    dependencies: !0
  }, e.skipKeywords = {
    default: !0,
    enum: !0,
    const: !0,
    required: !0,
    maximum: !0,
    minimum: !0,
    exclusiveMaximum: !0,
    exclusiveMinimum: !0,
    multipleOf: !0,
    maxLength: !0,
    minLength: !0,
    pattern: !0,
    format: !0,
    maxItems: !0,
    minItems: !0,
    uniqueItems: !0,
    maxProperties: !0,
    minProperties: !0
  };
  function r(o, c, a, t, s, n, u, i, p, y) {
    if (t && typeof t == "object" && !Array.isArray(t)) {
      c(t, s, n, u, i, p, y);
      for (var v in t) {
        var b = t[v];
        if (Array.isArray(b)) {
          if (v in e.arrayKeywords)
            for (var w = 0; w < b.length; w++)
              r(o, c, a, b[w], s + "/" + v + "/" + w, n, s, v, t, w);
        } else if (v in e.propsKeywords) {
          if (b && typeof b == "object")
            for (var _ in b)
              r(o, c, a, b[_], s + "/" + v + "/" + h(_), n, s, v, t, _);
        } else (v in e.keywords || o.allKeys && !(v in e.skipKeywords)) && r(o, c, a, b, s + "/" + v, n, s, v, t);
      }
      a(t, s, n, u, i, p, y);
    }
  }
  function h(o) {
    return o.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  return xn.exports;
}
var Za;
function _n() {
  if (Za) return we;
  Za = 1, Object.defineProperty(we, "__esModule", { value: !0 }), we.getSchemaRefs = we.resolveUrl = we.normalizeId = we._getFullPath = we.getFullPath = we.inlineRef = void 0;
  const e = /* @__PURE__ */ ae(), r = hn(), h = Yl(), o = /* @__PURE__ */ new Set([
    "type",
    "format",
    "pattern",
    "maxLength",
    "minLength",
    "maxProperties",
    "minProperties",
    "maxItems",
    "minItems",
    "maximum",
    "minimum",
    "uniqueItems",
    "multipleOf",
    "required",
    "enum",
    "const"
  ]);
  function c(w, _ = !0) {
    return typeof w == "boolean" ? !0 : _ === !0 ? !t(w) : _ ? s(w) <= _ : !1;
  }
  we.inlineRef = c;
  const a = /* @__PURE__ */ new Set([
    "$ref",
    "$recursiveRef",
    "$recursiveAnchor",
    "$dynamicRef",
    "$dynamicAnchor"
  ]);
  function t(w) {
    for (const _ in w) {
      if (a.has(_))
        return !0;
      const $ = w[_];
      if (Array.isArray($) && $.some(t) || typeof $ == "object" && t($))
        return !0;
    }
    return !1;
  }
  function s(w) {
    let _ = 0;
    for (const $ in w) {
      if ($ === "$ref")
        return 1 / 0;
      if (_++, !o.has($) && (typeof w[$] == "object" && (0, e.eachItem)(w[$], (d) => _ += s(d)), _ === 1 / 0))
        return 1 / 0;
    }
    return _;
  }
  function n(w, _ = "", $) {
    $ !== !1 && (_ = p(_));
    const d = w.parse(_);
    return u(w, d);
  }
  we.getFullPath = n;
  function u(w, _) {
    return w.serialize(_).split("#")[0] + "#";
  }
  we._getFullPath = u;
  const i = /#\/?$/;
  function p(w) {
    return w ? w.replace(i, "") : "";
  }
  we.normalizeId = p;
  function y(w, _, $) {
    return $ = p($), w.resolve(_, $);
  }
  we.resolveUrl = y;
  const v = /^[a-z_][-a-z0-9._]*$/i;
  function b(w, _) {
    if (typeof w == "boolean")
      return {};
    const { schemaId: $, uriResolver: d } = this.opts, E = p(w[$] || _), R = { "": E }, f = n(d, E, !1), m = {}, S = /* @__PURE__ */ new Set();
    return h(w, { allKeys: !0 }, (C, D, F, G) => {
      if (G === void 0)
        return;
      const B = f + D;
      let X = R[G];
      typeof C[$] == "string" && (X = Q.call(this, C[$])), x.call(this, C.$anchor), x.call(this, C.$dynamicAnchor), R[D] = X;
      function Q(M) {
        const K = this.opts.uriResolver.resolve;
        if (M = p(X ? K(X, M) : M), S.has(M))
          throw A(M);
        S.add(M);
        let j = this.refs[M];
        return typeof j == "string" && (j = this.refs[j]), typeof j == "object" ? P(C, j.schema, M) : M !== p(B) && (M[0] === "#" ? (P(C, m[M], M), m[M] = C) : this.refs[M] = B), M;
      }
      function x(M) {
        if (typeof M == "string") {
          if (!v.test(M))
            throw new Error(`invalid anchor "${M}"`);
          Q.call(this, `#${M}`);
        }
      }
    }), m;
    function P(C, D, F) {
      if (D !== void 0 && !r(C, D))
        throw A(F);
    }
    function A(C) {
      return new Error(`reference "${C}" resolves to more than one schema`);
    }
  }
  return we.getSchemaRefs = b, we;
}
var eo;
function $n() {
  if (eo) return Le;
  eo = 1, Object.defineProperty(Le, "__esModule", { value: !0 }), Le.getData = Le.KeywordCxt = Le.validateFunctionCode = void 0;
  const e = /* @__PURE__ */ Bl(), r = /* @__PURE__ */ fn(), h = /* @__PURE__ */ cu(), o = /* @__PURE__ */ fn(), c = /* @__PURE__ */ Wl(), a = /* @__PURE__ */ Jl(), t = /* @__PURE__ */ Xl(), s = /* @__PURE__ */ re(), n = /* @__PURE__ */ Ge(), u = /* @__PURE__ */ _n(), i = /* @__PURE__ */ ae(), p = /* @__PURE__ */ vn();
  function y(I) {
    if (f(I) && (S(I), R(I))) {
      _(I);
      return;
    }
    v(I, () => (0, e.topBoolOrEmptySchema)(I));
  }
  Le.validateFunctionCode = y;
  function v({ gen: I, validateName: k, schema: L, schemaEnv: V, opts: H }, W) {
    H.code.es5 ? I.func(k, (0, s._)`${n.default.data}, ${n.default.valCxt}`, V.$async, () => {
      I.code((0, s._)`"use strict"; ${d(L, H)}`), w(I, H), I.code(W);
    }) : I.func(k, (0, s._)`${n.default.data}, ${b(H)}`, V.$async, () => I.code(d(L, H)).code(W));
  }
  function b(I) {
    return (0, s._)`{${n.default.instancePath}="", ${n.default.parentData}, ${n.default.parentDataProperty}, ${n.default.rootData}=${n.default.data}${I.dynamicRef ? (0, s._)`, ${n.default.dynamicAnchors}={}` : s.nil}}={}`;
  }
  function w(I, k) {
    I.if(n.default.valCxt, () => {
      I.var(n.default.instancePath, (0, s._)`${n.default.valCxt}.${n.default.instancePath}`), I.var(n.default.parentData, (0, s._)`${n.default.valCxt}.${n.default.parentData}`), I.var(n.default.parentDataProperty, (0, s._)`${n.default.valCxt}.${n.default.parentDataProperty}`), I.var(n.default.rootData, (0, s._)`${n.default.valCxt}.${n.default.rootData}`), k.dynamicRef && I.var(n.default.dynamicAnchors, (0, s._)`${n.default.valCxt}.${n.default.dynamicAnchors}`);
    }, () => {
      I.var(n.default.instancePath, (0, s._)`""`), I.var(n.default.parentData, (0, s._)`undefined`), I.var(n.default.parentDataProperty, (0, s._)`undefined`), I.var(n.default.rootData, n.default.data), k.dynamicRef && I.var(n.default.dynamicAnchors, (0, s._)`{}`);
    });
  }
  function _(I) {
    const { schema: k, opts: L, gen: V } = I;
    v(I, () => {
      L.$comment && k.$comment && G(I), C(I), V.let(n.default.vErrors, null), V.let(n.default.errors, 0), L.unevaluated && $(I), P(I), B(I);
    });
  }
  function $(I) {
    const { gen: k, validateName: L } = I;
    I.evaluated = k.const("evaluated", (0, s._)`${L}.evaluated`), k.if((0, s._)`${I.evaluated}.dynamicProps`, () => k.assign((0, s._)`${I.evaluated}.props`, (0, s._)`undefined`)), k.if((0, s._)`${I.evaluated}.dynamicItems`, () => k.assign((0, s._)`${I.evaluated}.items`, (0, s._)`undefined`));
  }
  function d(I, k) {
    const L = typeof I == "object" && I[k.schemaId];
    return L && (k.code.source || k.code.process) ? (0, s._)`/*# sourceURL=${L} */` : s.nil;
  }
  function E(I, k) {
    if (f(I) && (S(I), R(I))) {
      m(I, k);
      return;
    }
    (0, e.boolOrEmptySchema)(I, k);
  }
  function R({ schema: I, self: k }) {
    if (typeof I == "boolean")
      return !I;
    for (const L in I)
      if (k.RULES.all[L])
        return !0;
    return !1;
  }
  function f(I) {
    return typeof I.schema != "boolean";
  }
  function m(I, k) {
    const { schema: L, gen: V, opts: H } = I;
    H.$comment && L.$comment && G(I), D(I), F(I);
    const W = V.const("_errs", n.default.errors);
    P(I, W), V.var(k, (0, s._)`${W} === ${n.default.errors}`);
  }
  function S(I) {
    (0, i.checkUnknownRules)(I), A(I);
  }
  function P(I, k) {
    if (I.opts.jtd)
      return Q(I, [], !1, k);
    const L = (0, r.getSchemaTypes)(I.schema), V = (0, r.coerceAndCheckDataType)(I, L);
    Q(I, L, !V, k);
  }
  function A(I) {
    const { schema: k, errSchemaPath: L, opts: V, self: H } = I;
    k.$ref && V.ignoreKeywordsWithRef && (0, i.schemaHasRulesButRef)(k, H.RULES) && H.logger.warn(`$ref: keywords ignored in schema at path "${L}"`);
  }
  function C(I) {
    const { schema: k, opts: L } = I;
    k.default !== void 0 && L.useDefaults && L.strictSchema && (0, i.checkStrictMode)(I, "default is ignored in the schema root");
  }
  function D(I) {
    const k = I.schema[I.opts.schemaId];
    k && (I.baseId = (0, u.resolveUrl)(I.opts.uriResolver, I.baseId, k));
  }
  function F(I) {
    if (I.schema.$async && !I.schemaEnv.$async)
      throw new Error("async schema in sync schema");
  }
  function G({ gen: I, schemaEnv: k, schema: L, errSchemaPath: V, opts: H }) {
    const W = L.$comment;
    if (H.$comment === !0)
      I.code((0, s._)`${n.default.self}.logger.log(${W})`);
    else if (typeof H.$comment == "function") {
      const Z = (0, s.str)`${V}/$comment`, de = I.scopeValue("root", { ref: k.root });
      I.code((0, s._)`${n.default.self}.opts.$comment(${W}, ${Z}, ${de}.schema)`);
    }
  }
  function B(I) {
    const { gen: k, schemaEnv: L, validateName: V, ValidationError: H, opts: W } = I;
    L.$async ? k.if((0, s._)`${n.default.errors} === 0`, () => k.return(n.default.data), () => k.throw((0, s._)`new ${H}(${n.default.vErrors})`)) : (k.assign((0, s._)`${V}.errors`, n.default.vErrors), W.unevaluated && X(I), k.return((0, s._)`${n.default.errors} === 0`));
  }
  function X({ gen: I, evaluated: k, props: L, items: V }) {
    L instanceof s.Name && I.assign((0, s._)`${k}.props`, L), V instanceof s.Name && I.assign((0, s._)`${k}.items`, V);
  }
  function Q(I, k, L, V) {
    const { gen: H, schema: W, data: Z, allErrors: de, opts: oe, self: ce } = I, { RULES: se } = ce;
    if (W.$ref && (oe.ignoreKeywordsWithRef || !(0, i.schemaHasRulesButRef)(W, se))) {
      H.block(() => U(I, "$ref", se.all.$ref.definition));
      return;
    }
    oe.jtd || M(I, k), H.block(() => {
      for (const he of se.rules)
        Se(he);
      Se(se.post);
    });
    function Se(he) {
      (0, h.shouldUseGroup)(W, he) && (he.type ? (H.if((0, o.checkDataType)(he.type, Z, oe.strictNumbers)), x(I, he), k.length === 1 && k[0] === he.type && L && (H.else(), (0, o.reportTypeError)(I)), H.endIf()) : x(I, he), de || H.if((0, s._)`${n.default.errors} === ${V || 0}`));
    }
  }
  function x(I, k) {
    const { gen: L, schema: V, opts: { useDefaults: H } } = I;
    H && (0, c.assignDefaults)(I, k.type), L.block(() => {
      for (const W of k.rules)
        (0, h.shouldUseRule)(V, W) && U(I, W.keyword, W.definition, k.type);
    });
  }
  function M(I, k) {
    I.schemaEnv.meta || !I.opts.strictTypes || (K(I, k), I.opts.allowUnionTypes || j(I, k), O(I, I.dataTypes));
  }
  function K(I, k) {
    if (k.length) {
      if (!I.dataTypes.length) {
        I.dataTypes = k;
        return;
      }
      k.forEach((L) => {
        N(I.dataTypes, L) || g(I, `type "${L}" not allowed by context "${I.dataTypes.join(",")}"`);
      }), l(I, k);
    }
  }
  function j(I, k) {
    k.length > 1 && !(k.length === 2 && k.includes("null")) && g(I, "use allowUnionTypes to allow union type keyword");
  }
  function O(I, k) {
    const L = I.self.RULES.all;
    for (const V in L) {
      const H = L[V];
      if (typeof H == "object" && (0, h.shouldUseRule)(I.schema, H)) {
        const { type: W } = H.definition;
        W.length && !W.some((Z) => q(k, Z)) && g(I, `missing type "${W.join(",")}" for keyword "${V}"`);
      }
    }
  }
  function q(I, k) {
    return I.includes(k) || k === "number" && I.includes("integer");
  }
  function N(I, k) {
    return I.includes(k) || k === "integer" && I.includes("number");
  }
  function l(I, k) {
    const L = [];
    for (const V of I.dataTypes)
      N(k, V) ? L.push(V) : k.includes("integer") && V === "number" && L.push("integer");
    I.dataTypes = L;
  }
  function g(I, k) {
    const L = I.schemaEnv.baseId + I.errSchemaPath;
    k += ` at "${L}" (strictTypes)`, (0, i.checkStrictMode)(I, k, I.opts.strictTypes);
  }
  class T {
    constructor(k, L, V) {
      if ((0, a.validateKeywordUsage)(k, L, V), this.gen = k.gen, this.allErrors = k.allErrors, this.keyword = V, this.data = k.data, this.schema = k.schema[V], this.$data = L.$data && k.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, i.schemaRefOrVal)(k, this.schema, V, this.$data), this.schemaType = L.schemaType, this.parentSchema = k.schema, this.params = {}, this.it = k, this.def = L, this.$data)
        this.schemaCode = k.gen.const("vSchema", Y(this.$data, k));
      else if (this.schemaCode = this.schemaValue, !(0, a.validSchemaType)(this.schema, L.schemaType, L.allowUndefined))
        throw new Error(`${V} value must be ${JSON.stringify(L.schemaType)}`);
      ("code" in L ? L.trackErrors : L.errors !== !1) && (this.errsCount = k.gen.const("_errs", n.default.errors));
    }
    result(k, L, V) {
      this.failResult((0, s.not)(k), L, V);
    }
    failResult(k, L, V) {
      this.gen.if(k), V ? V() : this.error(), L ? (this.gen.else(), L(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    pass(k, L) {
      this.failResult((0, s.not)(k), void 0, L);
    }
    fail(k) {
      if (k === void 0) {
        this.error(), this.allErrors || this.gen.if(!1);
        return;
      }
      this.gen.if(k), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
    }
    fail$data(k) {
      if (!this.$data)
        return this.fail(k);
      const { schemaCode: L } = this;
      this.fail((0, s._)`${L} !== undefined && (${(0, s.or)(this.invalid$data(), k)})`);
    }
    error(k, L, V) {
      if (L) {
        this.setParams(L), this._error(k, V), this.setParams({});
        return;
      }
      this._error(k, V);
    }
    _error(k, L) {
      (k ? p.reportExtraError : p.reportError)(this, this.def.error, L);
    }
    $dataError() {
      (0, p.reportError)(this, this.def.$dataError || p.keyword$DataError);
    }
    reset() {
      if (this.errsCount === void 0)
        throw new Error('add "trackErrors" to keyword definition');
      (0, p.resetErrorsCount)(this.gen, this.errsCount);
    }
    ok(k) {
      this.allErrors || this.gen.if(k);
    }
    setParams(k, L) {
      L ? Object.assign(this.params, k) : this.params = k;
    }
    block$data(k, L, V = s.nil) {
      this.gen.block(() => {
        this.check$data(k, V), L();
      });
    }
    check$data(k = s.nil, L = s.nil) {
      if (!this.$data)
        return;
      const { gen: V, schemaCode: H, schemaType: W, def: Z } = this;
      V.if((0, s.or)((0, s._)`${H} === undefined`, L)), k !== s.nil && V.assign(k, !0), (W.length || Z.validateSchema) && (V.elseIf(this.invalid$data()), this.$dataError(), k !== s.nil && V.assign(k, !1)), V.else();
    }
    invalid$data() {
      const { gen: k, schemaCode: L, schemaType: V, def: H, it: W } = this;
      return (0, s.or)(Z(), de());
      function Z() {
        if (V.length) {
          if (!(L instanceof s.Name))
            throw new Error("ajv implementation error");
          const oe = Array.isArray(V) ? V : [V];
          return (0, s._)`${(0, o.checkDataTypes)(oe, L, W.opts.strictNumbers, o.DataType.Wrong)}`;
        }
        return s.nil;
      }
      function de() {
        if (H.validateSchema) {
          const oe = k.scopeValue("validate$data", { ref: H.validateSchema });
          return (0, s._)`!${oe}(${L})`;
        }
        return s.nil;
      }
    }
    subschema(k, L) {
      const V = (0, t.getSubschema)(this.it, k);
      (0, t.extendSubschemaData)(V, this.it, k), (0, t.extendSubschemaMode)(V, k);
      const H = { ...this.it, ...V, items: void 0, props: void 0 };
      return E(H, L), H;
    }
    mergeEvaluated(k, L) {
      const { it: V, gen: H } = this;
      V.opts.unevaluated && (V.props !== !0 && k.props !== void 0 && (V.props = i.mergeEvaluated.props(H, k.props, V.props, L)), V.items !== !0 && k.items !== void 0 && (V.items = i.mergeEvaluated.items(H, k.items, V.items, L)));
    }
    mergeValidEvaluated(k, L) {
      const { it: V, gen: H } = this;
      if (V.opts.unevaluated && (V.props !== !0 || V.items !== !0))
        return H.if(L, () => this.mergeEvaluated(k, s.Name)), !0;
    }
  }
  Le.KeywordCxt = T;
  function U(I, k, L, V) {
    const H = new T(I, L, k);
    "code" in L ? L.code(H, V) : H.$data && L.validate ? (0, a.funcKeywordCode)(H, L) : "macro" in L ? (0, a.macroKeywordCode)(H, L) : (L.compile || L.validate) && (0, a.funcKeywordCode)(H, L);
  }
  const z = /^\/(?:[^~]|~0|~1)*$/, J = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function Y(I, { dataLevel: k, dataNames: L, dataPathArr: V }) {
    let H, W;
    if (I === "")
      return n.default.rootData;
    if (I[0] === "/") {
      if (!z.test(I))
        throw new Error(`Invalid JSON-pointer: ${I}`);
      H = I, W = n.default.rootData;
    } else {
      const ce = J.exec(I);
      if (!ce)
        throw new Error(`Invalid JSON-pointer: ${I}`);
      const se = +ce[1];
      if (H = ce[2], H === "#") {
        if (se >= k)
          throw new Error(oe("property/index", se));
        return V[k - se];
      }
      if (se > k)
        throw new Error(oe("data", se));
      if (W = L[k - se], !H)
        return W;
    }
    let Z = W;
    const de = H.split("/");
    for (const ce of de)
      ce && (W = (0, s._)`${W}${(0, s.getProperty)((0, i.unescapeJsonPointer)(ce))}`, Z = (0, s._)`${Z} && ${W}`);
    return Z;
    function oe(ce, se) {
      return `Cannot access ${ce} ${se} levels up, current level is ${k}`;
    }
  }
  return Le.getData = Y, Le;
}
var wr = {}, to;
function Bs() {
  if (to) return wr;
  to = 1, Object.defineProperty(wr, "__esModule", { value: !0 });
  class e extends Error {
    constructor(h) {
      super("validation failed"), this.errors = h, this.ajv = this.validation = !0;
    }
  }
  return wr.default = e, wr;
}
var Er = {}, ro;
function gn() {
  if (ro) return Er;
  ro = 1, Object.defineProperty(Er, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ _n();
  class r extends Error {
    constructor(o, c, a, t) {
      super(t || `can't resolve reference ${a} from id ${c}`), this.missingRef = (0, e.resolveUrl)(o, c, a), this.missingSchema = (0, e.normalizeId)((0, e.getFullPath)(o, this.missingRef));
    }
  }
  return Er.default = r, Er;
}
var Pe = {}, no;
function Ws() {
  if (no) return Pe;
  no = 1, Object.defineProperty(Pe, "__esModule", { value: !0 }), Pe.resolveSchema = Pe.getCompilingSchema = Pe.resolveRef = Pe.compileSchema = Pe.SchemaEnv = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ Bs(), h = /* @__PURE__ */ Ge(), o = /* @__PURE__ */ _n(), c = /* @__PURE__ */ ae(), a = /* @__PURE__ */ $n();
  class t {
    constructor($) {
      var d;
      this.refs = {}, this.dynamicAnchors = {};
      let E;
      typeof $.schema == "object" && (E = $.schema), this.schema = $.schema, this.schemaId = $.schemaId, this.root = $.root || this, this.baseId = (d = $.baseId) !== null && d !== void 0 ? d : (0, o.normalizeId)(E == null ? void 0 : E[$.schemaId || "$id"]), this.schemaPath = $.schemaPath, this.localRefs = $.localRefs, this.meta = $.meta, this.$async = E == null ? void 0 : E.$async, this.refs = {};
    }
  }
  Pe.SchemaEnv = t;
  function s(_) {
    const $ = i.call(this, _);
    if ($)
      return $;
    const d = (0, o.getFullPath)(this.opts.uriResolver, _.root.baseId), { es5: E, lines: R } = this.opts.code, { ownProperties: f } = this.opts, m = new e.CodeGen(this.scope, { es5: E, lines: R, ownProperties: f });
    let S;
    _.$async && (S = m.scopeValue("Error", {
      ref: r.default,
      code: (0, e._)`require("ajv/dist/runtime/validation_error").default`
    }));
    const P = m.scopeName("validate");
    _.validateName = P;
    const A = {
      gen: m,
      allErrors: this.opts.allErrors,
      data: h.default.data,
      parentData: h.default.parentData,
      parentDataProperty: h.default.parentDataProperty,
      dataNames: [h.default.data],
      dataPathArr: [e.nil],
      // TODO can its length be used as dataLevel if nil is removed?
      dataLevel: 0,
      dataTypes: [],
      definedProperties: /* @__PURE__ */ new Set(),
      topSchemaRef: m.scopeValue("schema", this.opts.code.source === !0 ? { ref: _.schema, code: (0, e.stringify)(_.schema) } : { ref: _.schema }),
      validateName: P,
      ValidationError: S,
      schema: _.schema,
      schemaEnv: _,
      rootId: d,
      baseId: _.baseId || d,
      schemaPath: e.nil,
      errSchemaPath: _.schemaPath || (this.opts.jtd ? "" : "#"),
      errorPath: (0, e._)`""`,
      opts: this.opts,
      self: this
    };
    let C;
    try {
      this._compilations.add(_), (0, a.validateFunctionCode)(A), m.optimize(this.opts.code.optimize);
      const D = m.toString();
      C = `${m.scopeRefs(h.default.scope)}return ${D}`, this.opts.code.process && (C = this.opts.code.process(C, _));
      const G = new Function(`${h.default.self}`, `${h.default.scope}`, C)(this, this.scope.get());
      if (this.scope.value(P, { ref: G }), G.errors = null, G.schema = _.schema, G.schemaEnv = _, _.$async && (G.$async = !0), this.opts.code.source === !0 && (G.source = { validateName: P, validateCode: D, scopeValues: m._values }), this.opts.unevaluated) {
        const { props: B, items: X } = A;
        G.evaluated = {
          props: B instanceof e.Name ? void 0 : B,
          items: X instanceof e.Name ? void 0 : X,
          dynamicProps: B instanceof e.Name,
          dynamicItems: X instanceof e.Name
        }, G.source && (G.source.evaluated = (0, e.stringify)(G.evaluated));
      }
      return _.validate = G, _;
    } catch (D) {
      throw delete _.validate, delete _.validateName, C && this.logger.error("Error compiling schema, function code:", C), D;
    } finally {
      this._compilations.delete(_);
    }
  }
  Pe.compileSchema = s;
  function n(_, $, d) {
    var E;
    d = (0, o.resolveUrl)(this.opts.uriResolver, $, d);
    const R = _.refs[d];
    if (R)
      return R;
    let f = y.call(this, _, d);
    if (f === void 0) {
      const m = (E = _.localRefs) === null || E === void 0 ? void 0 : E[d], { schemaId: S } = this.opts;
      m && (f = new t({ schema: m, schemaId: S, root: _, baseId: $ }));
    }
    if (f !== void 0)
      return _.refs[d] = u.call(this, f);
  }
  Pe.resolveRef = n;
  function u(_) {
    return (0, o.inlineRef)(_.schema, this.opts.inlineRefs) ? _.schema : _.validate ? _ : s.call(this, _);
  }
  function i(_) {
    for (const $ of this._compilations)
      if (p($, _))
        return $;
  }
  Pe.getCompilingSchema = i;
  function p(_, $) {
    return _.schema === $.schema && _.root === $.root && _.baseId === $.baseId;
  }
  function y(_, $) {
    let d;
    for (; typeof (d = this.refs[$]) == "string"; )
      $ = d;
    return d || this.schemas[$] || v.call(this, _, $);
  }
  function v(_, $) {
    const d = this.opts.uriResolver.parse($), E = (0, o._getFullPath)(this.opts.uriResolver, d);
    let R = (0, o.getFullPath)(this.opts.uriResolver, _.baseId, void 0);
    if (Object.keys(_.schema).length > 0 && E === R)
      return w.call(this, d, _);
    const f = (0, o.normalizeId)(E), m = this.refs[f] || this.schemas[f];
    if (typeof m == "string") {
      const S = v.call(this, _, m);
      return typeof (S == null ? void 0 : S.schema) != "object" ? void 0 : w.call(this, d, S);
    }
    if (typeof (m == null ? void 0 : m.schema) == "object") {
      if (m.validate || s.call(this, m), f === (0, o.normalizeId)($)) {
        const { schema: S } = m, { schemaId: P } = this.opts, A = S[P];
        return A && (R = (0, o.resolveUrl)(this.opts.uriResolver, R, A)), new t({ schema: S, schemaId: P, root: _, baseId: R });
      }
      return w.call(this, d, m);
    }
  }
  Pe.resolveSchema = v;
  const b = /* @__PURE__ */ new Set([
    "properties",
    "patternProperties",
    "enum",
    "dependencies",
    "definitions"
  ]);
  function w(_, { baseId: $, schema: d, root: E }) {
    var R;
    if (((R = _.fragment) === null || R === void 0 ? void 0 : R[0]) !== "/")
      return;
    for (const S of _.fragment.slice(1).split("/")) {
      if (typeof d == "boolean")
        return;
      const P = d[(0, c.unescapeFragment)(S)];
      if (P === void 0)
        return;
      d = P;
      const A = typeof d == "object" && d[this.opts.schemaId];
      !b.has(S) && A && ($ = (0, o.resolveUrl)(this.opts.uriResolver, $, A));
    }
    let f;
    if (typeof d != "boolean" && d.$ref && !(0, c.schemaHasRulesButRef)(d, this.RULES)) {
      const S = (0, o.resolveUrl)(this.opts.uriResolver, $, d.$ref);
      f = v.call(this, E, S);
    }
    const { schemaId: m } = this.opts;
    if (f = f || new t({ schema: d, schemaId: m, root: E, baseId: $ }), f.schema !== f.root.schema)
      return f;
  }
  return Pe;
}
const Ql = "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#", Zl = "Meta-schema for $data reference (JSON AnySchema extension proposal)", ef = "object", tf = ["$data"], rf = { $data: { type: "string", anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }] } }, nf = !1, sf = {
  $id: Ql,
  description: Zl,
  type: ef,
  required: tf,
  properties: rf,
  additionalProperties: nf
};
var Sr = {}, so;
function af() {
  if (so) return Sr;
  so = 1, Object.defineProperty(Sr, "__esModule", { value: !0 });
  const e = nu();
  return e.code = 'require("ajv/dist/runtime/uri").default', Sr.default = e, Sr;
}
var io;
function of() {
  return io || (io = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0;
    var r = /* @__PURE__ */ $n();
    Object.defineProperty(e, "KeywordCxt", { enumerable: !0, get: function() {
      return r.KeywordCxt;
    } });
    var h = /* @__PURE__ */ re();
    Object.defineProperty(e, "_", { enumerable: !0, get: function() {
      return h._;
    } }), Object.defineProperty(e, "str", { enumerable: !0, get: function() {
      return h.str;
    } }), Object.defineProperty(e, "stringify", { enumerable: !0, get: function() {
      return h.stringify;
    } }), Object.defineProperty(e, "nil", { enumerable: !0, get: function() {
      return h.nil;
    } }), Object.defineProperty(e, "Name", { enumerable: !0, get: function() {
      return h.Name;
    } }), Object.defineProperty(e, "CodeGen", { enumerable: !0, get: function() {
      return h.CodeGen;
    } });
    const o = /* @__PURE__ */ Bs(), c = /* @__PURE__ */ gn(), a = /* @__PURE__ */ ou(), t = /* @__PURE__ */ Ws(), s = /* @__PURE__ */ re(), n = /* @__PURE__ */ _n(), u = /* @__PURE__ */ fn(), i = /* @__PURE__ */ ae(), p = sf, y = /* @__PURE__ */ af(), v = (j, O) => new RegExp(j, O);
    v.code = "new RegExp";
    const b = ["removeAdditional", "useDefaults", "coerceTypes"], w = /* @__PURE__ */ new Set([
      "validate",
      "serialize",
      "parse",
      "wrapper",
      "root",
      "schema",
      "keyword",
      "pattern",
      "formats",
      "validate$data",
      "func",
      "obj",
      "Error"
    ]), _ = {
      errorDataPath: "",
      format: "`validateFormats: false` can be used instead.",
      nullable: '"nullable" keyword is supported by default.',
      jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
      extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
      missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
      processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
      sourceCode: "Use option `code: {source: true}`",
      strictDefaults: "It is default now, see option `strict`.",
      strictKeywords: "It is default now, see option `strict`.",
      uniqueItems: '"uniqueItems" keyword is always validated.',
      unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
      cache: "Map is used as cache, schema object as key.",
      serialize: "Map is used as cache, schema object as key.",
      ajvErrors: "It is default now."
    }, $ = {
      ignoreKeywordsWithRef: "",
      jsPropertySyntax: "",
      unicode: '"minLength"/"maxLength" account for unicode characters by default.'
    }, d = 200;
    function E(j) {
      var O, q, N, l, g, T, U, z, J, Y, I, k, L, V, H, W, Z, de, oe, ce, se, Se, he, He, xe;
      const Re = j.strict, Be = (O = j.code) === null || O === void 0 ? void 0 : O.optimize, ut = Be === !0 || Be === void 0 ? 1 : Be || 0, lt = (N = (q = j.code) === null || q === void 0 ? void 0 : q.regExp) !== null && N !== void 0 ? N : v, Pn = (l = j.uriResolver) !== null && l !== void 0 ? l : y.default;
      return {
        strictSchema: (T = (g = j.strictSchema) !== null && g !== void 0 ? g : Re) !== null && T !== void 0 ? T : !0,
        strictNumbers: (z = (U = j.strictNumbers) !== null && U !== void 0 ? U : Re) !== null && z !== void 0 ? z : !0,
        strictTypes: (Y = (J = j.strictTypes) !== null && J !== void 0 ? J : Re) !== null && Y !== void 0 ? Y : "log",
        strictTuples: (k = (I = j.strictTuples) !== null && I !== void 0 ? I : Re) !== null && k !== void 0 ? k : "log",
        strictRequired: (V = (L = j.strictRequired) !== null && L !== void 0 ? L : Re) !== null && V !== void 0 ? V : !1,
        code: j.code ? { ...j.code, optimize: ut, regExp: lt } : { optimize: ut, regExp: lt },
        loopRequired: (H = j.loopRequired) !== null && H !== void 0 ? H : d,
        loopEnum: (W = j.loopEnum) !== null && W !== void 0 ? W : d,
        meta: (Z = j.meta) !== null && Z !== void 0 ? Z : !0,
        messages: (de = j.messages) !== null && de !== void 0 ? de : !0,
        inlineRefs: (oe = j.inlineRefs) !== null && oe !== void 0 ? oe : !0,
        schemaId: (ce = j.schemaId) !== null && ce !== void 0 ? ce : "$id",
        addUsedSchema: (se = j.addUsedSchema) !== null && se !== void 0 ? se : !0,
        validateSchema: (Se = j.validateSchema) !== null && Se !== void 0 ? Se : !0,
        validateFormats: (he = j.validateFormats) !== null && he !== void 0 ? he : !0,
        unicodeRegExp: (He = j.unicodeRegExp) !== null && He !== void 0 ? He : !0,
        int32range: (xe = j.int32range) !== null && xe !== void 0 ? xe : !0,
        uriResolver: Pn
      };
    }
    class R {
      constructor(O = {}) {
        this.schemas = {}, this.refs = {}, this.formats = /* @__PURE__ */ Object.create(null), this._compilations = /* @__PURE__ */ new Set(), this._loading = {}, this._cache = /* @__PURE__ */ new Map(), O = this.opts = { ...O, ...E(O) };
        const { es5: q, lines: N } = this.opts.code;
        this.scope = new s.ValueScope({ scope: {}, prefixes: w, es5: q, lines: N }), this.logger = F(O.logger);
        const l = O.validateFormats;
        O.validateFormats = !1, this.RULES = (0, a.getRules)(), f.call(this, _, O, "NOT SUPPORTED"), f.call(this, $, O, "DEPRECATED", "warn"), this._metaOpts = C.call(this), O.formats && P.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), O.keywords && A.call(this, O.keywords), typeof O.meta == "object" && this.addMetaSchema(O.meta), S.call(this), O.validateFormats = l;
      }
      _addVocabularies() {
        this.addKeyword("$async");
      }
      _addDefaultMetaSchema() {
        const { $data: O, meta: q, schemaId: N } = this.opts;
        let l = p;
        N === "id" && (l = { ...p }, l.id = l.$id, delete l.$id), q && O && this.addMetaSchema(l, l[N], !1);
      }
      defaultMeta() {
        const { meta: O, schemaId: q } = this.opts;
        return this.opts.defaultMeta = typeof O == "object" ? O[q] || O : void 0;
      }
      validate(O, q) {
        let N;
        if (typeof O == "string") {
          if (N = this.getSchema(O), !N)
            throw new Error(`no schema with key or ref "${O}"`);
        } else
          N = this.compile(O);
        const l = N(q);
        return "$async" in N || (this.errors = N.errors), l;
      }
      compile(O, q) {
        const N = this._addSchema(O, q);
        return N.validate || this._compileSchemaEnv(N);
      }
      compileAsync(O, q) {
        if (typeof this.opts.loadSchema != "function")
          throw new Error("options.loadSchema should be a function");
        const { loadSchema: N } = this.opts;
        return l.call(this, O, q);
        async function l(Y, I) {
          await g.call(this, Y.$schema);
          const k = this._addSchema(Y, I);
          return k.validate || T.call(this, k);
        }
        async function g(Y) {
          Y && !this.getSchema(Y) && await l.call(this, { $ref: Y }, !0);
        }
        async function T(Y) {
          try {
            return this._compileSchemaEnv(Y);
          } catch (I) {
            if (!(I instanceof c.default))
              throw I;
            return U.call(this, I), await z.call(this, I.missingSchema), T.call(this, Y);
          }
        }
        function U({ missingSchema: Y, missingRef: I }) {
          if (this.refs[Y])
            throw new Error(`AnySchema ${Y} is loaded but ${I} cannot be resolved`);
        }
        async function z(Y) {
          const I = await J.call(this, Y);
          this.refs[Y] || await g.call(this, I.$schema), this.refs[Y] || this.addSchema(I, Y, q);
        }
        async function J(Y) {
          const I = this._loading[Y];
          if (I)
            return I;
          try {
            return await (this._loading[Y] = N(Y));
          } finally {
            delete this._loading[Y];
          }
        }
      }
      // Adds schema to the instance
      addSchema(O, q, N, l = this.opts.validateSchema) {
        if (Array.isArray(O)) {
          for (const T of O)
            this.addSchema(T, void 0, N, l);
          return this;
        }
        let g;
        if (typeof O == "object") {
          const { schemaId: T } = this.opts;
          if (g = O[T], g !== void 0 && typeof g != "string")
            throw new Error(`schema ${T} must be string`);
        }
        return q = (0, n.normalizeId)(q || g), this._checkUnique(q), this.schemas[q] = this._addSchema(O, N, q, l, !0), this;
      }
      // Add schema that will be used to validate other schemas
      // options in META_IGNORE_OPTIONS are alway set to false
      addMetaSchema(O, q, N = this.opts.validateSchema) {
        return this.addSchema(O, q, !0, N), this;
      }
      //  Validate schema against its meta-schema
      validateSchema(O, q) {
        if (typeof O == "boolean")
          return !0;
        let N;
        if (N = O.$schema, N !== void 0 && typeof N != "string")
          throw new Error("$schema must be a string");
        if (N = N || this.opts.defaultMeta || this.defaultMeta(), !N)
          return this.logger.warn("meta-schema not available"), this.errors = null, !0;
        const l = this.validate(N, O);
        if (!l && q) {
          const g = "schema is invalid: " + this.errorsText();
          if (this.opts.validateSchema === "log")
            this.logger.error(g);
          else
            throw new Error(g);
        }
        return l;
      }
      // Get compiled schema by `key` or `ref`.
      // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
      getSchema(O) {
        let q;
        for (; typeof (q = m.call(this, O)) == "string"; )
          O = q;
        if (q === void 0) {
          const { schemaId: N } = this.opts, l = new t.SchemaEnv({ schema: {}, schemaId: N });
          if (q = t.resolveSchema.call(this, l, O), !q)
            return;
          this.refs[O] = q;
        }
        return q.validate || this._compileSchemaEnv(q);
      }
      // Remove cached schema(s).
      // If no parameter is passed all schemas but meta-schemas are removed.
      // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
      // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
      removeSchema(O) {
        if (O instanceof RegExp)
          return this._removeAllSchemas(this.schemas, O), this._removeAllSchemas(this.refs, O), this;
        switch (typeof O) {
          case "undefined":
            return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
          case "string": {
            const q = m.call(this, O);
            return typeof q == "object" && this._cache.delete(q.schema), delete this.schemas[O], delete this.refs[O], this;
          }
          case "object": {
            const q = O;
            this._cache.delete(q);
            let N = O[this.opts.schemaId];
            return N && (N = (0, n.normalizeId)(N), delete this.schemas[N], delete this.refs[N]), this;
          }
          default:
            throw new Error("ajv.removeSchema: invalid parameter");
        }
      }
      // add "vocabulary" - a collection of keywords
      addVocabulary(O) {
        for (const q of O)
          this.addKeyword(q);
        return this;
      }
      addKeyword(O, q) {
        let N;
        if (typeof O == "string")
          N = O, typeof q == "object" && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), q.keyword = N);
        else if (typeof O == "object" && q === void 0) {
          if (q = O, N = q.keyword, Array.isArray(N) && !N.length)
            throw new Error("addKeywords: keyword must be string or non-empty array");
        } else
          throw new Error("invalid addKeywords parameters");
        if (B.call(this, N, q), !q)
          return (0, i.eachItem)(N, (g) => X.call(this, g)), this;
        x.call(this, q);
        const l = {
          ...q,
          type: (0, u.getJSONTypes)(q.type),
          schemaType: (0, u.getJSONTypes)(q.schemaType)
        };
        return (0, i.eachItem)(N, l.type.length === 0 ? (g) => X.call(this, g, l) : (g) => l.type.forEach((T) => X.call(this, g, l, T))), this;
      }
      getKeyword(O) {
        const q = this.RULES.all[O];
        return typeof q == "object" ? q.definition : !!q;
      }
      // Remove keyword
      removeKeyword(O) {
        const { RULES: q } = this;
        delete q.keywords[O], delete q.all[O];
        for (const N of q.rules) {
          const l = N.rules.findIndex((g) => g.keyword === O);
          l >= 0 && N.rules.splice(l, 1);
        }
        return this;
      }
      // Add format
      addFormat(O, q) {
        return typeof q == "string" && (q = new RegExp(q)), this.formats[O] = q, this;
      }
      errorsText(O = this.errors, { separator: q = ", ", dataVar: N = "data" } = {}) {
        return !O || O.length === 0 ? "No errors" : O.map((l) => `${N}${l.instancePath} ${l.message}`).reduce((l, g) => l + q + g);
      }
      $dataMetaSchema(O, q) {
        const N = this.RULES.all;
        O = JSON.parse(JSON.stringify(O));
        for (const l of q) {
          const g = l.split("/").slice(1);
          let T = O;
          for (const U of g)
            T = T[U];
          for (const U in N) {
            const z = N[U];
            if (typeof z != "object")
              continue;
            const { $data: J } = z.definition, Y = T[U];
            J && Y && (T[U] = K(Y));
          }
        }
        return O;
      }
      _removeAllSchemas(O, q) {
        for (const N in O) {
          const l = O[N];
          (!q || q.test(N)) && (typeof l == "string" ? delete O[N] : l && !l.meta && (this._cache.delete(l.schema), delete O[N]));
        }
      }
      _addSchema(O, q, N, l = this.opts.validateSchema, g = this.opts.addUsedSchema) {
        let T;
        const { schemaId: U } = this.opts;
        if (typeof O == "object")
          T = O[U];
        else {
          if (this.opts.jtd)
            throw new Error("schema must be object");
          if (typeof O != "boolean")
            throw new Error("schema must be object or boolean");
        }
        let z = this._cache.get(O);
        if (z !== void 0)
          return z;
        N = (0, n.normalizeId)(T || N);
        const J = n.getSchemaRefs.call(this, O, N);
        return z = new t.SchemaEnv({ schema: O, schemaId: U, meta: q, baseId: N, localRefs: J }), this._cache.set(z.schema, z), g && !N.startsWith("#") && (N && this._checkUnique(N), this.refs[N] = z), l && this.validateSchema(O, !0), z;
      }
      _checkUnique(O) {
        if (this.schemas[O] || this.refs[O])
          throw new Error(`schema with key or id "${O}" already exists`);
      }
      _compileSchemaEnv(O) {
        if (O.meta ? this._compileMetaSchema(O) : t.compileSchema.call(this, O), !O.validate)
          throw new Error("ajv implementation error");
        return O.validate;
      }
      _compileMetaSchema(O) {
        const q = this.opts;
        this.opts = this._metaOpts;
        try {
          t.compileSchema.call(this, O);
        } finally {
          this.opts = q;
        }
      }
    }
    R.ValidationError = o.default, R.MissingRefError = c.default, e.default = R;
    function f(j, O, q, N = "error") {
      for (const l in j) {
        const g = l;
        g in O && this.logger[N](`${q}: option ${l}. ${j[g]}`);
      }
    }
    function m(j) {
      return j = (0, n.normalizeId)(j), this.schemas[j] || this.refs[j];
    }
    function S() {
      const j = this.opts.schemas;
      if (j)
        if (Array.isArray(j))
          this.addSchema(j);
        else
          for (const O in j)
            this.addSchema(j[O], O);
    }
    function P() {
      for (const j in this.opts.formats) {
        const O = this.opts.formats[j];
        O && this.addFormat(j, O);
      }
    }
    function A(j) {
      if (Array.isArray(j)) {
        this.addVocabulary(j);
        return;
      }
      this.logger.warn("keywords option as map is deprecated, pass array");
      for (const O in j) {
        const q = j[O];
        q.keyword || (q.keyword = O), this.addKeyword(q);
      }
    }
    function C() {
      const j = { ...this.opts };
      for (const O of b)
        delete j[O];
      return j;
    }
    const D = { log() {
    }, warn() {
    }, error() {
    } };
    function F(j) {
      if (j === !1)
        return D;
      if (j === void 0)
        return console;
      if (j.log && j.warn && j.error)
        return j;
      throw new Error("logger must implement log, warn and error methods");
    }
    const G = /^[a-z_$][a-z0-9_$:-]*$/i;
    function B(j, O) {
      const { RULES: q } = this;
      if ((0, i.eachItem)(j, (N) => {
        if (q.keywords[N])
          throw new Error(`Keyword ${N} is already defined`);
        if (!G.test(N))
          throw new Error(`Keyword ${N} has invalid name`);
      }), !!O && O.$data && !("code" in O || "validate" in O))
        throw new Error('$data keyword must have "code" or "validate" function');
    }
    function X(j, O, q) {
      var N;
      const l = O == null ? void 0 : O.post;
      if (q && l)
        throw new Error('keyword with "post" flag cannot have "type"');
      const { RULES: g } = this;
      let T = l ? g.post : g.rules.find(({ type: z }) => z === q);
      if (T || (T = { type: q, rules: [] }, g.rules.push(T)), g.keywords[j] = !0, !O)
        return;
      const U = {
        keyword: j,
        definition: {
          ...O,
          type: (0, u.getJSONTypes)(O.type),
          schemaType: (0, u.getJSONTypes)(O.schemaType)
        }
      };
      O.before ? Q.call(this, T, U, O.before) : T.rules.push(U), g.all[j] = U, (N = O.implements) === null || N === void 0 || N.forEach((z) => this.addKeyword(z));
    }
    function Q(j, O, q) {
      const N = j.rules.findIndex((l) => l.keyword === q);
      N >= 0 ? j.rules.splice(N, 0, O) : (j.rules.push(O), this.logger.warn(`rule ${q} is not defined`));
    }
    function x(j) {
      let { metaSchema: O } = j;
      O !== void 0 && (j.$data && this.opts.$data && (O = K(O)), j.validateSchema = this.compile(O, !0));
    }
    const M = {
      $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
    };
    function K(j) {
      return { anyOf: [j, M] };
    }
  })(Un)), Un;
}
var br = {}, Pr = {}, Rr = {}, ao;
function cf() {
  if (ao) return Rr;
  ao = 1, Object.defineProperty(Rr, "__esModule", { value: !0 });
  const e = {
    keyword: "id",
    code() {
      throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
    }
  };
  return Rr.default = e, Rr;
}
var ze = {}, oo;
function uf() {
  if (oo) return ze;
  oo = 1, Object.defineProperty(ze, "__esModule", { value: !0 }), ze.callRef = ze.getValidate = void 0;
  const e = /* @__PURE__ */ gn(), r = /* @__PURE__ */ je(), h = /* @__PURE__ */ re(), o = /* @__PURE__ */ Ge(), c = /* @__PURE__ */ Ws(), a = /* @__PURE__ */ ae(), t = {
    keyword: "$ref",
    schemaType: "string",
    code(u) {
      const { gen: i, schema: p, it: y } = u, { baseId: v, schemaEnv: b, validateName: w, opts: _, self: $ } = y, { root: d } = b;
      if ((p === "#" || p === "#/") && v === d.baseId)
        return R();
      const E = c.resolveRef.call($, d, v, p);
      if (E === void 0)
        throw new e.default(y.opts.uriResolver, v, p);
      if (E instanceof c.SchemaEnv)
        return f(E);
      return m(E);
      function R() {
        if (b === d)
          return n(u, w, b, b.$async);
        const S = i.scopeValue("root", { ref: d });
        return n(u, (0, h._)`${S}.validate`, d, d.$async);
      }
      function f(S) {
        const P = s(u, S);
        n(u, P, S, S.$async);
      }
      function m(S) {
        const P = i.scopeValue("schema", _.code.source === !0 ? { ref: S, code: (0, h.stringify)(S) } : { ref: S }), A = i.name("valid"), C = u.subschema({
          schema: S,
          dataTypes: [],
          schemaPath: h.nil,
          topSchemaRef: P,
          errSchemaPath: p
        }, A);
        u.mergeEvaluated(C), u.ok(A);
      }
    }
  };
  function s(u, i) {
    const { gen: p } = u;
    return i.validate ? p.scopeValue("validate", { ref: i.validate }) : (0, h._)`${p.scopeValue("wrapper", { ref: i })}.validate`;
  }
  ze.getValidate = s;
  function n(u, i, p, y) {
    const { gen: v, it: b } = u, { allErrors: w, schemaEnv: _, opts: $ } = b, d = $.passContext ? o.default.this : h.nil;
    y ? E() : R();
    function E() {
      if (!_.$async)
        throw new Error("async schema referenced by sync schema");
      const S = v.let("valid");
      v.try(() => {
        v.code((0, h._)`await ${(0, r.callValidateCode)(u, i, d)}`), m(i), w || v.assign(S, !0);
      }, (P) => {
        v.if((0, h._)`!(${P} instanceof ${b.ValidationError})`, () => v.throw(P)), f(P), w || v.assign(S, !1);
      }), u.ok(S);
    }
    function R() {
      u.result((0, r.callValidateCode)(u, i, d), () => m(i), () => f(i));
    }
    function f(S) {
      const P = (0, h._)`${S}.errors`;
      v.assign(o.default.vErrors, (0, h._)`${o.default.vErrors} === null ? ${P} : ${o.default.vErrors}.concat(${P})`), v.assign(o.default.errors, (0, h._)`${o.default.vErrors}.length`);
    }
    function m(S) {
      var P;
      if (!b.opts.unevaluated)
        return;
      const A = (P = p == null ? void 0 : p.validate) === null || P === void 0 ? void 0 : P.evaluated;
      if (b.props !== !0)
        if (A && !A.dynamicProps)
          A.props !== void 0 && (b.props = a.mergeEvaluated.props(v, A.props, b.props));
        else {
          const C = v.var("props", (0, h._)`${S}.evaluated.props`);
          b.props = a.mergeEvaluated.props(v, C, b.props, h.Name);
        }
      if (b.items !== !0)
        if (A && !A.dynamicItems)
          A.items !== void 0 && (b.items = a.mergeEvaluated.items(v, A.items, b.items));
        else {
          const C = v.var("items", (0, h._)`${S}.evaluated.items`);
          b.items = a.mergeEvaluated.items(v, C, b.items, h.Name);
        }
    }
  }
  return ze.callRef = n, ze.default = t, ze;
}
var co;
function lf() {
  if (co) return Pr;
  co = 1, Object.defineProperty(Pr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ cf(), r = /* @__PURE__ */ uf(), h = [
    "$schema",
    "$id",
    "$defs",
    "$vocabulary",
    { keyword: "$comment" },
    "definitions",
    e.default,
    r.default
  ];
  return Pr.default = h, Pr;
}
var Or = {}, Nr = {}, uo;
function ff() {
  if (uo) return Nr;
  uo = 1, Object.defineProperty(Nr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = e.operators, h = {
    maximum: { okStr: "<=", ok: r.LTE, fail: r.GT },
    minimum: { okStr: ">=", ok: r.GTE, fail: r.LT },
    exclusiveMaximum: { okStr: "<", ok: r.LT, fail: r.GTE },
    exclusiveMinimum: { okStr: ">", ok: r.GT, fail: r.LTE }
  }, o = {
    message: ({ keyword: a, schemaCode: t }) => (0, e.str)`must be ${h[a].okStr} ${t}`,
    params: ({ keyword: a, schemaCode: t }) => (0, e._)`{comparison: ${h[a].okStr}, limit: ${t}}`
  }, c = {
    keyword: Object.keys(h),
    type: "number",
    schemaType: "number",
    $data: !0,
    error: o,
    code(a) {
      const { keyword: t, data: s, schemaCode: n } = a;
      a.fail$data((0, e._)`${s} ${h[t].fail} ${n} || isNaN(${s})`);
    }
  };
  return Nr.default = c, Nr;
}
var Ir = {}, lo;
function df() {
  if (lo) return Ir;
  lo = 1, Object.defineProperty(Ir, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), h = {
    keyword: "multipleOf",
    type: "number",
    schemaType: "number",
    $data: !0,
    error: {
      message: ({ schemaCode: o }) => (0, e.str)`must be multiple of ${o}`,
      params: ({ schemaCode: o }) => (0, e._)`{multipleOf: ${o}}`
    },
    code(o) {
      const { gen: c, data: a, schemaCode: t, it: s } = o, n = s.opts.multipleOfPrecision, u = c.let("res"), i = n ? (0, e._)`Math.abs(Math.round(${u}) - ${u}) > 1e-${n}` : (0, e._)`${u} !== parseInt(${u})`;
      o.fail$data((0, e._)`(${t} === 0 || (${u} = ${a}/${t}, ${i}))`);
    }
  };
  return Ir.default = h, Ir;
}
var Tr = {}, jr = {}, fo;
function hf() {
  if (fo) return jr;
  fo = 1, Object.defineProperty(jr, "__esModule", { value: !0 });
  function e(r) {
    const h = r.length;
    let o = 0, c = 0, a;
    for (; c < h; )
      o++, a = r.charCodeAt(c++), a >= 55296 && a <= 56319 && c < h && (a = r.charCodeAt(c), (a & 64512) === 56320 && c++);
    return o;
  }
  return jr.default = e, e.code = 'require("ajv/dist/runtime/ucs2length").default', jr;
}
var ho;
function pf() {
  if (ho) return Tr;
  ho = 1, Object.defineProperty(Tr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ hf(), c = {
    keyword: ["maxLength", "minLength"],
    type: "string",
    schemaType: "number",
    $data: !0,
    error: {
      message({ keyword: a, schemaCode: t }) {
        const s = a === "maxLength" ? "more" : "fewer";
        return (0, e.str)`must NOT have ${s} than ${t} characters`;
      },
      params: ({ schemaCode: a }) => (0, e._)`{limit: ${a}}`
    },
    code(a) {
      const { keyword: t, data: s, schemaCode: n, it: u } = a, i = t === "maxLength" ? e.operators.GT : e.operators.LT, p = u.opts.unicode === !1 ? (0, e._)`${s}.length` : (0, e._)`${(0, r.useFunc)(a.gen, h.default)}(${s})`;
      a.fail$data((0, e._)`${p} ${i} ${n}`);
    }
  };
  return Tr.default = c, Tr;
}
var Ar = {}, po;
function mf() {
  if (po) return Ar;
  po = 1, Object.defineProperty(Ar, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ je(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ re(), c = {
    keyword: "pattern",
    type: "string",
    schemaType: "string",
    $data: !0,
    error: {
      message: ({ schemaCode: a }) => (0, h.str)`must match pattern "${a}"`,
      params: ({ schemaCode: a }) => (0, h._)`{pattern: ${a}}`
    },
    code(a) {
      const { gen: t, data: s, $data: n, schema: u, schemaCode: i, it: p } = a, y = p.opts.unicodeRegExp ? "u" : "";
      if (n) {
        const { regExp: v } = p.opts.code, b = v.code === "new RegExp" ? (0, h._)`new RegExp` : (0, r.useFunc)(t, v), w = t.let("valid");
        t.try(() => t.assign(w, (0, h._)`${b}(${i}, ${y}).test(${s})`), () => t.assign(w, !1)), a.fail$data((0, h._)`!${w}`);
      } else {
        const v = (0, e.usePattern)(a, u);
        a.fail$data((0, h._)`!${v}.test(${s})`);
      }
    }
  };
  return Ar.default = c, Ar;
}
var kr = {}, mo;
function yf() {
  if (mo) return kr;
  mo = 1, Object.defineProperty(kr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), h = {
    keyword: ["maxProperties", "minProperties"],
    type: "object",
    schemaType: "number",
    $data: !0,
    error: {
      message({ keyword: o, schemaCode: c }) {
        const a = o === "maxProperties" ? "more" : "fewer";
        return (0, e.str)`must NOT have ${a} than ${c} properties`;
      },
      params: ({ schemaCode: o }) => (0, e._)`{limit: ${o}}`
    },
    code(o) {
      const { keyword: c, data: a, schemaCode: t } = o, s = c === "maxProperties" ? e.operators.GT : e.operators.LT;
      o.fail$data((0, e._)`Object.keys(${a}).length ${s} ${t}`);
    }
  };
  return kr.default = h, kr;
}
var qr = {}, yo;
function vf() {
  if (yo) return qr;
  yo = 1, Object.defineProperty(qr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ je(), r = /* @__PURE__ */ re(), h = /* @__PURE__ */ ae(), c = {
    keyword: "required",
    type: "object",
    schemaType: "array",
    $data: !0,
    error: {
      message: ({ params: { missingProperty: a } }) => (0, r.str)`must have required property '${a}'`,
      params: ({ params: { missingProperty: a } }) => (0, r._)`{missingProperty: ${a}}`
    },
    code(a) {
      const { gen: t, schema: s, schemaCode: n, data: u, $data: i, it: p } = a, { opts: y } = p;
      if (!i && s.length === 0)
        return;
      const v = s.length >= y.loopRequired;
      if (p.allErrors ? b() : w(), y.strictRequired) {
        const d = a.parentSchema.properties, { definedProperties: E } = a.it;
        for (const R of s)
          if ((d == null ? void 0 : d[R]) === void 0 && !E.has(R)) {
            const f = p.schemaEnv.baseId + p.errSchemaPath, m = `required property "${R}" is not defined at "${f}" (strictRequired)`;
            (0, h.checkStrictMode)(p, m, p.opts.strictRequired);
          }
      }
      function b() {
        if (v || i)
          a.block$data(r.nil, _);
        else
          for (const d of s)
            (0, e.checkReportMissingProp)(a, d);
      }
      function w() {
        const d = t.let("missing");
        if (v || i) {
          const E = t.let("valid", !0);
          a.block$data(E, () => $(d, E)), a.ok(E);
        } else
          t.if((0, e.checkMissingProp)(a, s, d)), (0, e.reportMissingProp)(a, d), t.else();
      }
      function _() {
        t.forOf("prop", n, (d) => {
          a.setParams({ missingProperty: d }), t.if((0, e.noPropertyInData)(t, u, d, y.ownProperties), () => a.error());
        });
      }
      function $(d, E) {
        a.setParams({ missingProperty: d }), t.forOf(d, n, () => {
          t.assign(E, (0, e.propertyInData)(t, u, d, y.ownProperties)), t.if((0, r.not)(E), () => {
            a.error(), t.break();
          });
        }, r.nil);
      }
    }
  };
  return qr.default = c, qr;
}
var Cr = {}, vo;
function _f() {
  if (vo) return Cr;
  vo = 1, Object.defineProperty(Cr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), h = {
    keyword: ["maxItems", "minItems"],
    type: "array",
    schemaType: "number",
    $data: !0,
    error: {
      message({ keyword: o, schemaCode: c }) {
        const a = o === "maxItems" ? "more" : "fewer";
        return (0, e.str)`must NOT have ${a} than ${c} items`;
      },
      params: ({ schemaCode: o }) => (0, e._)`{limit: ${o}}`
    },
    code(o) {
      const { keyword: c, data: a, schemaCode: t } = o, s = c === "maxItems" ? e.operators.GT : e.operators.LT;
      o.fail$data((0, e._)`${a}.length ${s} ${t}`);
    }
  };
  return Cr.default = h, Cr;
}
var Dr = {}, Mr = {}, _o;
function Js() {
  if (_o) return Mr;
  _o = 1, Object.defineProperty(Mr, "__esModule", { value: !0 });
  const e = hn();
  return e.code = 'require("ajv/dist/runtime/equal").default', Mr.default = e, Mr;
}
var $o;
function $f() {
  if ($o) return Dr;
  $o = 1, Object.defineProperty(Dr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ fn(), r = /* @__PURE__ */ re(), h = /* @__PURE__ */ ae(), o = /* @__PURE__ */ Js(), a = {
    keyword: "uniqueItems",
    type: "array",
    schemaType: "boolean",
    $data: !0,
    error: {
      message: ({ params: { i: t, j: s } }) => (0, r.str)`must NOT have duplicate items (items ## ${s} and ${t} are identical)`,
      params: ({ params: { i: t, j: s } }) => (0, r._)`{i: ${t}, j: ${s}}`
    },
    code(t) {
      const { gen: s, data: n, $data: u, schema: i, parentSchema: p, schemaCode: y, it: v } = t;
      if (!u && !i)
        return;
      const b = s.let("valid"), w = p.items ? (0, e.getSchemaTypes)(p.items) : [];
      t.block$data(b, _, (0, r._)`${y} === false`), t.ok(b);
      function _() {
        const R = s.let("i", (0, r._)`${n}.length`), f = s.let("j");
        t.setParams({ i: R, j: f }), s.assign(b, !0), s.if((0, r._)`${R} > 1`, () => ($() ? d : E)(R, f));
      }
      function $() {
        return w.length > 0 && !w.some((R) => R === "object" || R === "array");
      }
      function d(R, f) {
        const m = s.name("item"), S = (0, e.checkDataTypes)(w, m, v.opts.strictNumbers, e.DataType.Wrong), P = s.const("indices", (0, r._)`{}`);
        s.for((0, r._)`;${R}--;`, () => {
          s.let(m, (0, r._)`${n}[${R}]`), s.if(S, (0, r._)`continue`), w.length > 1 && s.if((0, r._)`typeof ${m} == "string"`, (0, r._)`${m} += "_"`), s.if((0, r._)`typeof ${P}[${m}] == "number"`, () => {
            s.assign(f, (0, r._)`${P}[${m}]`), t.error(), s.assign(b, !1).break();
          }).code((0, r._)`${P}[${m}] = ${R}`);
        });
      }
      function E(R, f) {
        const m = (0, h.useFunc)(s, o.default), S = s.name("outer");
        s.label(S).for((0, r._)`;${R}--;`, () => s.for((0, r._)`${f} = ${R}; ${f}--;`, () => s.if((0, r._)`${m}(${n}[${R}], ${n}[${f}])`, () => {
          t.error(), s.assign(b, !1).break(S);
        })));
      }
    }
  };
  return Dr.default = a, Dr;
}
var Lr = {}, go;
function gf() {
  if (go) return Lr;
  go = 1, Object.defineProperty(Lr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ Js(), c = {
    keyword: "const",
    $data: !0,
    error: {
      message: "must be equal to constant",
      params: ({ schemaCode: a }) => (0, e._)`{allowedValue: ${a}}`
    },
    code(a) {
      const { gen: t, data: s, $data: n, schemaCode: u, schema: i } = a;
      n || i && typeof i == "object" ? a.fail$data((0, e._)`!${(0, r.useFunc)(t, h.default)}(${s}, ${u})`) : a.fail((0, e._)`${i} !== ${s}`);
    }
  };
  return Lr.default = c, Lr;
}
var Fr = {}, wo;
function wf() {
  if (wo) return Fr;
  wo = 1, Object.defineProperty(Fr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ Js(), c = {
    keyword: "enum",
    schemaType: "array",
    $data: !0,
    error: {
      message: "must be equal to one of the allowed values",
      params: ({ schemaCode: a }) => (0, e._)`{allowedValues: ${a}}`
    },
    code(a) {
      const { gen: t, data: s, $data: n, schema: u, schemaCode: i, it: p } = a;
      if (!n && u.length === 0)
        throw new Error("enum must have non-empty array");
      const y = u.length >= p.opts.loopEnum;
      let v;
      const b = () => v ?? (v = (0, r.useFunc)(t, h.default));
      let w;
      if (y || n)
        w = t.let("valid"), a.block$data(w, _);
      else {
        if (!Array.isArray(u))
          throw new Error("ajv implementation error");
        const d = t.const("vSchema", i);
        w = (0, e.or)(...u.map((E, R) => $(d, R)));
      }
      a.pass(w);
      function _() {
        t.assign(w, !1), t.forOf("v", i, (d) => t.if((0, e._)`${b()}(${s}, ${d})`, () => t.assign(w, !0).break()));
      }
      function $(d, E) {
        const R = u[E];
        return typeof R == "object" && R !== null ? (0, e._)`${b()}(${s}, ${d}[${E}])` : (0, e._)`${s} === ${R}`;
      }
    }
  };
  return Fr.default = c, Fr;
}
var Eo;
function Ef() {
  if (Eo) return Or;
  Eo = 1, Object.defineProperty(Or, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ff(), r = /* @__PURE__ */ df(), h = /* @__PURE__ */ pf(), o = /* @__PURE__ */ mf(), c = /* @__PURE__ */ yf(), a = /* @__PURE__ */ vf(), t = /* @__PURE__ */ _f(), s = /* @__PURE__ */ $f(), n = /* @__PURE__ */ gf(), u = /* @__PURE__ */ wf(), i = [
    // number
    e.default,
    r.default,
    // string
    h.default,
    o.default,
    // object
    c.default,
    a.default,
    // array
    t.default,
    s.default,
    // any
    { keyword: "type", schemaType: ["string", "array"] },
    { keyword: "nullable", schemaType: "boolean" },
    n.default,
    u.default
  ];
  return Or.default = i, Or;
}
var Vr = {}, at = {}, So;
function uu() {
  if (So) return at;
  So = 1, Object.defineProperty(at, "__esModule", { value: !0 }), at.validateAdditionalItems = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), o = {
    keyword: "additionalItems",
    type: "array",
    schemaType: ["boolean", "object"],
    before: "uniqueItems",
    error: {
      message: ({ params: { len: a } }) => (0, e.str)`must NOT have more than ${a} items`,
      params: ({ params: { len: a } }) => (0, e._)`{limit: ${a}}`
    },
    code(a) {
      const { parentSchema: t, it: s } = a, { items: n } = t;
      if (!Array.isArray(n)) {
        (0, r.checkStrictMode)(s, '"additionalItems" is ignored when "items" is not an array of schemas');
        return;
      }
      c(a, n);
    }
  };
  function c(a, t) {
    const { gen: s, schema: n, data: u, keyword: i, it: p } = a;
    p.items = !0;
    const y = s.const("len", (0, e._)`${u}.length`);
    if (n === !1)
      a.setParams({ len: t.length }), a.pass((0, e._)`${y} <= ${t.length}`);
    else if (typeof n == "object" && !(0, r.alwaysValidSchema)(p, n)) {
      const b = s.var("valid", (0, e._)`${y} <= ${t.length}`);
      s.if((0, e.not)(b), () => v(b)), a.ok(b);
    }
    function v(b) {
      s.forRange("i", t.length, y, (w) => {
        a.subschema({ keyword: i, dataProp: w, dataPropType: r.Type.Num }, b), p.allErrors || s.if((0, e.not)(b), () => s.break());
      });
    }
  }
  return at.validateAdditionalItems = c, at.default = o, at;
}
var Ur = {}, ot = {}, bo;
function lu() {
  if (bo) return ot;
  bo = 1, Object.defineProperty(ot, "__esModule", { value: !0 }), ot.validateTuple = void 0;
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ je(), o = {
    keyword: "items",
    type: "array",
    schemaType: ["object", "array", "boolean"],
    before: "uniqueItems",
    code(a) {
      const { schema: t, it: s } = a;
      if (Array.isArray(t))
        return c(a, "additionalItems", t);
      s.items = !0, !(0, r.alwaysValidSchema)(s, t) && a.ok((0, h.validateArray)(a));
    }
  };
  function c(a, t, s = a.schema) {
    const { gen: n, parentSchema: u, data: i, keyword: p, it: y } = a;
    w(u), y.opts.unevaluated && s.length && y.items !== !0 && (y.items = r.mergeEvaluated.items(n, s.length, y.items));
    const v = n.name("valid"), b = n.const("len", (0, e._)`${i}.length`);
    s.forEach((_, $) => {
      (0, r.alwaysValidSchema)(y, _) || (n.if((0, e._)`${b} > ${$}`, () => a.subschema({
        keyword: p,
        schemaProp: $,
        dataProp: $
      }, v)), a.ok(v));
    });
    function w(_) {
      const { opts: $, errSchemaPath: d } = y, E = s.length, R = E === _.minItems && (E === _.maxItems || _[t] === !1);
      if ($.strictTuples && !R) {
        const f = `"${p}" is ${E}-tuple, but minItems or maxItems/${t} are not specified or different at path "${d}"`;
        (0, r.checkStrictMode)(y, f, $.strictTuples);
      }
    }
  }
  return ot.validateTuple = c, ot.default = o, ot;
}
var Po;
function Sf() {
  if (Po) return Ur;
  Po = 1, Object.defineProperty(Ur, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ lu(), r = {
    keyword: "prefixItems",
    type: "array",
    schemaType: ["array"],
    before: "uniqueItems",
    code: (h) => (0, e.validateTuple)(h, "items")
  };
  return Ur.default = r, Ur;
}
var zr = {}, Ro;
function bf() {
  if (Ro) return zr;
  Ro = 1, Object.defineProperty(zr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), h = /* @__PURE__ */ je(), o = /* @__PURE__ */ uu(), a = {
    keyword: "items",
    type: "array",
    schemaType: ["object", "boolean"],
    before: "uniqueItems",
    error: {
      message: ({ params: { len: t } }) => (0, e.str)`must NOT have more than ${t} items`,
      params: ({ params: { len: t } }) => (0, e._)`{limit: ${t}}`
    },
    code(t) {
      const { schema: s, parentSchema: n, it: u } = t, { prefixItems: i } = n;
      u.items = !0, !(0, r.alwaysValidSchema)(u, s) && (i ? (0, o.validateAdditionalItems)(t, i) : t.ok((0, h.validateArray)(t)));
    }
  };
  return zr.default = a, zr;
}
var Kr = {}, Oo;
function Pf() {
  if (Oo) return Kr;
  Oo = 1, Object.defineProperty(Kr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), o = {
    keyword: "contains",
    type: "array",
    schemaType: ["object", "boolean"],
    before: "uniqueItems",
    trackErrors: !0,
    error: {
      message: ({ params: { min: c, max: a } }) => a === void 0 ? (0, e.str)`must contain at least ${c} valid item(s)` : (0, e.str)`must contain at least ${c} and no more than ${a} valid item(s)`,
      params: ({ params: { min: c, max: a } }) => a === void 0 ? (0, e._)`{minContains: ${c}}` : (0, e._)`{minContains: ${c}, maxContains: ${a}}`
    },
    code(c) {
      const { gen: a, schema: t, parentSchema: s, data: n, it: u } = c;
      let i, p;
      const { minContains: y, maxContains: v } = s;
      u.opts.next ? (i = y === void 0 ? 1 : y, p = v) : i = 1;
      const b = a.const("len", (0, e._)`${n}.length`);
      if (c.setParams({ min: i, max: p }), p === void 0 && i === 0) {
        (0, r.checkStrictMode)(u, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
        return;
      }
      if (p !== void 0 && i > p) {
        (0, r.checkStrictMode)(u, '"minContains" > "maxContains" is always invalid'), c.fail();
        return;
      }
      if ((0, r.alwaysValidSchema)(u, t)) {
        let E = (0, e._)`${b} >= ${i}`;
        p !== void 0 && (E = (0, e._)`${E} && ${b} <= ${p}`), c.pass(E);
        return;
      }
      u.items = !0;
      const w = a.name("valid");
      p === void 0 && i === 1 ? $(w, () => a.if(w, () => a.break())) : i === 0 ? (a.let(w, !0), p !== void 0 && a.if((0, e._)`${n}.length > 0`, _)) : (a.let(w, !1), _()), c.result(w, () => c.reset());
      function _() {
        const E = a.name("_valid"), R = a.let("count", 0);
        $(E, () => a.if(E, () => d(R)));
      }
      function $(E, R) {
        a.forRange("i", 0, b, (f) => {
          c.subschema({
            keyword: "contains",
            dataProp: f,
            dataPropType: r.Type.Num,
            compositeRule: !0
          }, E), R();
        });
      }
      function d(E) {
        a.code((0, e._)`${E}++`), p === void 0 ? a.if((0, e._)`${E} >= ${i}`, () => a.assign(w, !0).break()) : (a.if((0, e._)`${E} > ${p}`, () => a.assign(w, !1).break()), i === 1 ? a.assign(w, !0) : a.if((0, e._)`${E} >= ${i}`, () => a.assign(w, !0)));
      }
    }
  };
  return Kr.default = o, Kr;
}
var Bn = {}, No;
function Rf() {
  return No || (No = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0;
    const r = /* @__PURE__ */ re(), h = /* @__PURE__ */ ae(), o = /* @__PURE__ */ je();
    e.error = {
      message: ({ params: { property: n, depsCount: u, deps: i } }) => {
        const p = u === 1 ? "property" : "properties";
        return (0, r.str)`must have ${p} ${i} when property ${n} is present`;
      },
      params: ({ params: { property: n, depsCount: u, deps: i, missingProperty: p } }) => (0, r._)`{property: ${n},
    missingProperty: ${p},
    depsCount: ${u},
    deps: ${i}}`
      // TODO change to reference
    };
    const c = {
      keyword: "dependencies",
      type: "object",
      schemaType: "object",
      error: e.error,
      code(n) {
        const [u, i] = a(n);
        t(n, u), s(n, i);
      }
    };
    function a({ schema: n }) {
      const u = {}, i = {};
      for (const p in n) {
        if (p === "__proto__")
          continue;
        const y = Array.isArray(n[p]) ? u : i;
        y[p] = n[p];
      }
      return [u, i];
    }
    function t(n, u = n.schema) {
      const { gen: i, data: p, it: y } = n;
      if (Object.keys(u).length === 0)
        return;
      const v = i.let("missing");
      for (const b in u) {
        const w = u[b];
        if (w.length === 0)
          continue;
        const _ = (0, o.propertyInData)(i, p, b, y.opts.ownProperties);
        n.setParams({
          property: b,
          depsCount: w.length,
          deps: w.join(", ")
        }), y.allErrors ? i.if(_, () => {
          for (const $ of w)
            (0, o.checkReportMissingProp)(n, $);
        }) : (i.if((0, r._)`${_} && (${(0, o.checkMissingProp)(n, w, v)})`), (0, o.reportMissingProp)(n, v), i.else());
      }
    }
    e.validatePropertyDeps = t;
    function s(n, u = n.schema) {
      const { gen: i, data: p, keyword: y, it: v } = n, b = i.name("valid");
      for (const w in u)
        (0, h.alwaysValidSchema)(v, u[w]) || (i.if(
          (0, o.propertyInData)(i, p, w, v.opts.ownProperties),
          () => {
            const _ = n.subschema({ keyword: y, schemaProp: w }, b);
            n.mergeValidEvaluated(_, b);
          },
          () => i.var(b, !0)
          // TODO var
        ), n.ok(b));
    }
    e.validateSchemaDeps = s, e.default = c;
  })(Bn)), Bn;
}
var Gr = {}, Io;
function Of() {
  if (Io) return Gr;
  Io = 1, Object.defineProperty(Gr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), o = {
    keyword: "propertyNames",
    type: "object",
    schemaType: ["object", "boolean"],
    error: {
      message: "property name must be valid",
      params: ({ params: c }) => (0, e._)`{propertyName: ${c.propertyName}}`
    },
    code(c) {
      const { gen: a, schema: t, data: s, it: n } = c;
      if ((0, r.alwaysValidSchema)(n, t))
        return;
      const u = a.name("valid");
      a.forIn("key", s, (i) => {
        c.setParams({ propertyName: i }), c.subschema({
          keyword: "propertyNames",
          data: i,
          dataTypes: ["string"],
          propertyName: i,
          compositeRule: !0
        }, u), a.if((0, e.not)(u), () => {
          c.error(!0), n.allErrors || a.break();
        });
      }), c.ok(u);
    }
  };
  return Gr.default = o, Gr;
}
var Hr = {}, To;
function fu() {
  if (To) return Hr;
  To = 1, Object.defineProperty(Hr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ je(), r = /* @__PURE__ */ re(), h = /* @__PURE__ */ Ge(), o = /* @__PURE__ */ ae(), a = {
    keyword: "additionalProperties",
    type: ["object"],
    schemaType: ["boolean", "object"],
    allowUndefined: !0,
    trackErrors: !0,
    error: {
      message: "must NOT have additional properties",
      params: ({ params: t }) => (0, r._)`{additionalProperty: ${t.additionalProperty}}`
    },
    code(t) {
      const { gen: s, schema: n, parentSchema: u, data: i, errsCount: p, it: y } = t;
      if (!p)
        throw new Error("ajv implementation error");
      const { allErrors: v, opts: b } = y;
      if (y.props = !0, b.removeAdditional !== "all" && (0, o.alwaysValidSchema)(y, n))
        return;
      const w = (0, e.allSchemaProperties)(u.properties), _ = (0, e.allSchemaProperties)(u.patternProperties);
      $(), t.ok((0, r._)`${p} === ${h.default.errors}`);
      function $() {
        s.forIn("key", i, (m) => {
          !w.length && !_.length ? R(m) : s.if(d(m), () => R(m));
        });
      }
      function d(m) {
        let S;
        if (w.length > 8) {
          const P = (0, o.schemaRefOrVal)(y, u.properties, "properties");
          S = (0, e.isOwnProperty)(s, P, m);
        } else w.length ? S = (0, r.or)(...w.map((P) => (0, r._)`${m} === ${P}`)) : S = r.nil;
        return _.length && (S = (0, r.or)(S, ..._.map((P) => (0, r._)`${(0, e.usePattern)(t, P)}.test(${m})`))), (0, r.not)(S);
      }
      function E(m) {
        s.code((0, r._)`delete ${i}[${m}]`);
      }
      function R(m) {
        if (b.removeAdditional === "all" || b.removeAdditional && n === !1) {
          E(m);
          return;
        }
        if (n === !1) {
          t.setParams({ additionalProperty: m }), t.error(), v || s.break();
          return;
        }
        if (typeof n == "object" && !(0, o.alwaysValidSchema)(y, n)) {
          const S = s.name("valid");
          b.removeAdditional === "failing" ? (f(m, S, !1), s.if((0, r.not)(S), () => {
            t.reset(), E(m);
          })) : (f(m, S), v || s.if((0, r.not)(S), () => s.break()));
        }
      }
      function f(m, S, P) {
        const A = {
          keyword: "additionalProperties",
          dataProp: m,
          dataPropType: o.Type.Str
        };
        P === !1 && Object.assign(A, {
          compositeRule: !0,
          createErrors: !1,
          allErrors: !1
        }), t.subschema(A, S);
      }
    }
  };
  return Hr.default = a, Hr;
}
var xr = {}, jo;
function Nf() {
  if (jo) return xr;
  jo = 1, Object.defineProperty(xr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ $n(), r = /* @__PURE__ */ je(), h = /* @__PURE__ */ ae(), o = /* @__PURE__ */ fu(), c = {
    keyword: "properties",
    type: "object",
    schemaType: "object",
    code(a) {
      const { gen: t, schema: s, parentSchema: n, data: u, it: i } = a;
      i.opts.removeAdditional === "all" && n.additionalProperties === void 0 && o.default.code(new e.KeywordCxt(i, o.default, "additionalProperties"));
      const p = (0, r.allSchemaProperties)(s);
      for (const _ of p)
        i.definedProperties.add(_);
      i.opts.unevaluated && p.length && i.props !== !0 && (i.props = h.mergeEvaluated.props(t, (0, h.toHash)(p), i.props));
      const y = p.filter((_) => !(0, h.alwaysValidSchema)(i, s[_]));
      if (y.length === 0)
        return;
      const v = t.name("valid");
      for (const _ of y)
        b(_) ? w(_) : (t.if((0, r.propertyInData)(t, u, _, i.opts.ownProperties)), w(_), i.allErrors || t.else().var(v, !0), t.endIf()), a.it.definedProperties.add(_), a.ok(v);
      function b(_) {
        return i.opts.useDefaults && !i.compositeRule && s[_].default !== void 0;
      }
      function w(_) {
        a.subschema({
          keyword: "properties",
          schemaProp: _,
          dataProp: _
        }, v);
      }
    }
  };
  return xr.default = c, xr;
}
var Br = {}, Ao;
function If() {
  if (Ao) return Br;
  Ao = 1, Object.defineProperty(Br, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ je(), r = /* @__PURE__ */ re(), h = /* @__PURE__ */ ae(), o = /* @__PURE__ */ ae(), c = {
    keyword: "patternProperties",
    type: "object",
    schemaType: "object",
    code(a) {
      const { gen: t, schema: s, data: n, parentSchema: u, it: i } = a, { opts: p } = i, y = (0, e.allSchemaProperties)(s), v = y.filter((R) => (0, h.alwaysValidSchema)(i, s[R]));
      if (y.length === 0 || v.length === y.length && (!i.opts.unevaluated || i.props === !0))
        return;
      const b = p.strictSchema && !p.allowMatchingProperties && u.properties, w = t.name("valid");
      i.props !== !0 && !(i.props instanceof r.Name) && (i.props = (0, o.evaluatedPropsToName)(t, i.props));
      const { props: _ } = i;
      $();
      function $() {
        for (const R of y)
          b && d(R), i.allErrors ? E(R) : (t.var(w, !0), E(R), t.if(w));
      }
      function d(R) {
        for (const f in b)
          new RegExp(R).test(f) && (0, h.checkStrictMode)(i, `property ${f} matches pattern ${R} (use allowMatchingProperties)`);
      }
      function E(R) {
        t.forIn("key", n, (f) => {
          t.if((0, r._)`${(0, e.usePattern)(a, R)}.test(${f})`, () => {
            const m = v.includes(R);
            m || a.subschema({
              keyword: "patternProperties",
              schemaProp: R,
              dataProp: f,
              dataPropType: o.Type.Str
            }, w), i.opts.unevaluated && _ !== !0 ? t.assign((0, r._)`${_}[${f}]`, !0) : !m && !i.allErrors && t.if((0, r.not)(w), () => t.break());
          });
        });
      }
    }
  };
  return Br.default = c, Br;
}
var Wr = {}, ko;
function Tf() {
  if (ko) return Wr;
  ko = 1, Object.defineProperty(Wr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ae(), r = {
    keyword: "not",
    schemaType: ["object", "boolean"],
    trackErrors: !0,
    code(h) {
      const { gen: o, schema: c, it: a } = h;
      if ((0, e.alwaysValidSchema)(a, c)) {
        h.fail();
        return;
      }
      const t = o.name("valid");
      h.subschema({
        keyword: "not",
        compositeRule: !0,
        createErrors: !1,
        allErrors: !1
      }, t), h.failResult(t, () => h.reset(), () => h.error());
    },
    error: { message: "must NOT be valid" }
  };
  return Wr.default = r, Wr;
}
var Jr = {}, qo;
function jf() {
  if (qo) return Jr;
  qo = 1, Object.defineProperty(Jr, "__esModule", { value: !0 });
  const r = {
    keyword: "anyOf",
    schemaType: "array",
    trackErrors: !0,
    code: (/* @__PURE__ */ je()).validateUnion,
    error: { message: "must match a schema in anyOf" }
  };
  return Jr.default = r, Jr;
}
var Xr = {}, Co;
function Af() {
  if (Co) return Xr;
  Co = 1, Object.defineProperty(Xr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), o = {
    keyword: "oneOf",
    schemaType: "array",
    trackErrors: !0,
    error: {
      message: "must match exactly one schema in oneOf",
      params: ({ params: c }) => (0, e._)`{passingSchemas: ${c.passing}}`
    },
    code(c) {
      const { gen: a, schema: t, parentSchema: s, it: n } = c;
      if (!Array.isArray(t))
        throw new Error("ajv implementation error");
      if (n.opts.discriminator && s.discriminator)
        return;
      const u = t, i = a.let("valid", !1), p = a.let("passing", null), y = a.name("_valid");
      c.setParams({ passing: p }), a.block(v), c.result(i, () => c.reset(), () => c.error(!0));
      function v() {
        u.forEach((b, w) => {
          let _;
          (0, r.alwaysValidSchema)(n, b) ? a.var(y, !0) : _ = c.subschema({
            keyword: "oneOf",
            schemaProp: w,
            compositeRule: !0
          }, y), w > 0 && a.if((0, e._)`${y} && ${i}`).assign(i, !1).assign(p, (0, e._)`[${p}, ${w}]`).else(), a.if(y, () => {
            a.assign(i, !0), a.assign(p, w), _ && c.mergeEvaluated(_, e.Name);
          });
        });
      }
    }
  };
  return Xr.default = o, Xr;
}
var Yr = {}, Do;
function kf() {
  if (Do) return Yr;
  Do = 1, Object.defineProperty(Yr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ae(), r = {
    keyword: "allOf",
    schemaType: "array",
    code(h) {
      const { gen: o, schema: c, it: a } = h;
      if (!Array.isArray(c))
        throw new Error("ajv implementation error");
      const t = o.name("valid");
      c.forEach((s, n) => {
        if ((0, e.alwaysValidSchema)(a, s))
          return;
        const u = h.subschema({ keyword: "allOf", schemaProp: n }, t);
        h.ok(t), h.mergeEvaluated(u);
      });
    }
  };
  return Yr.default = r, Yr;
}
var Qr = {}, Mo;
function qf() {
  if (Mo) return Qr;
  Mo = 1, Object.defineProperty(Qr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ ae(), o = {
    keyword: "if",
    schemaType: ["object", "boolean"],
    trackErrors: !0,
    error: {
      message: ({ params: a }) => (0, e.str)`must match "${a.ifClause}" schema`,
      params: ({ params: a }) => (0, e._)`{failingKeyword: ${a.ifClause}}`
    },
    code(a) {
      const { gen: t, parentSchema: s, it: n } = a;
      s.then === void 0 && s.else === void 0 && (0, r.checkStrictMode)(n, '"if" without "then" and "else" is ignored');
      const u = c(n, "then"), i = c(n, "else");
      if (!u && !i)
        return;
      const p = t.let("valid", !0), y = t.name("_valid");
      if (v(), a.reset(), u && i) {
        const w = t.let("ifClause");
        a.setParams({ ifClause: w }), t.if(y, b("then", w), b("else", w));
      } else u ? t.if(y, b("then")) : t.if((0, e.not)(y), b("else"));
      a.pass(p, () => a.error(!0));
      function v() {
        const w = a.subschema({
          keyword: "if",
          compositeRule: !0,
          createErrors: !1,
          allErrors: !1
        }, y);
        a.mergeEvaluated(w);
      }
      function b(w, _) {
        return () => {
          const $ = a.subschema({ keyword: w }, y);
          t.assign(p, y), a.mergeValidEvaluated($, p), _ ? t.assign(_, (0, e._)`${w}`) : a.setParams({ ifClause: w });
        };
      }
    }
  };
  function c(a, t) {
    const s = a.schema[t];
    return s !== void 0 && !(0, r.alwaysValidSchema)(a, s);
  }
  return Qr.default = o, Qr;
}
var Zr = {}, Lo;
function Cf() {
  if (Lo) return Zr;
  Lo = 1, Object.defineProperty(Zr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ ae(), r = {
    keyword: ["then", "else"],
    schemaType: ["object", "boolean"],
    code({ keyword: h, parentSchema: o, it: c }) {
      o.if === void 0 && (0, e.checkStrictMode)(c, `"${h}" without "if" is ignored`);
    }
  };
  return Zr.default = r, Zr;
}
var Fo;
function Df() {
  if (Fo) return Vr;
  Fo = 1, Object.defineProperty(Vr, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ uu(), r = /* @__PURE__ */ Sf(), h = /* @__PURE__ */ lu(), o = /* @__PURE__ */ bf(), c = /* @__PURE__ */ Pf(), a = /* @__PURE__ */ Rf(), t = /* @__PURE__ */ Of(), s = /* @__PURE__ */ fu(), n = /* @__PURE__ */ Nf(), u = /* @__PURE__ */ If(), i = /* @__PURE__ */ Tf(), p = /* @__PURE__ */ jf(), y = /* @__PURE__ */ Af(), v = /* @__PURE__ */ kf(), b = /* @__PURE__ */ qf(), w = /* @__PURE__ */ Cf();
  function _($ = !1) {
    const d = [
      // any
      i.default,
      p.default,
      y.default,
      v.default,
      b.default,
      w.default,
      // object
      t.default,
      s.default,
      a.default,
      n.default,
      u.default
    ];
    return $ ? d.push(r.default, o.default) : d.push(e.default, h.default), d.push(c.default), d;
  }
  return Vr.default = _, Vr;
}
var en = {}, tn = {}, Vo;
function Mf() {
  if (Vo) return tn;
  Vo = 1, Object.defineProperty(tn, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), h = {
    keyword: "format",
    type: ["number", "string"],
    schemaType: "string",
    $data: !0,
    error: {
      message: ({ schemaCode: o }) => (0, e.str)`must match format "${o}"`,
      params: ({ schemaCode: o }) => (0, e._)`{format: ${o}}`
    },
    code(o, c) {
      const { gen: a, data: t, $data: s, schema: n, schemaCode: u, it: i } = o, { opts: p, errSchemaPath: y, schemaEnv: v, self: b } = i;
      if (!p.validateFormats)
        return;
      s ? w() : _();
      function w() {
        const $ = a.scopeValue("formats", {
          ref: b.formats,
          code: p.code.formats
        }), d = a.const("fDef", (0, e._)`${$}[${u}]`), E = a.let("fType"), R = a.let("format");
        a.if((0, e._)`typeof ${d} == "object" && !(${d} instanceof RegExp)`, () => a.assign(E, (0, e._)`${d}.type || "string"`).assign(R, (0, e._)`${d}.validate`), () => a.assign(E, (0, e._)`"string"`).assign(R, d)), o.fail$data((0, e.or)(f(), m()));
        function f() {
          return p.strictSchema === !1 ? e.nil : (0, e._)`${u} && !${R}`;
        }
        function m() {
          const S = v.$async ? (0, e._)`(${d}.async ? await ${R}(${t}) : ${R}(${t}))` : (0, e._)`${R}(${t})`, P = (0, e._)`(typeof ${R} == "function" ? ${S} : ${R}.test(${t}))`;
          return (0, e._)`${R} && ${R} !== true && ${E} === ${c} && !${P}`;
        }
      }
      function _() {
        const $ = b.formats[n];
        if (!$) {
          f();
          return;
        }
        if ($ === !0)
          return;
        const [d, E, R] = m($);
        d === c && o.pass(S());
        function f() {
          if (p.strictSchema === !1) {
            b.logger.warn(P());
            return;
          }
          throw new Error(P());
          function P() {
            return `unknown format "${n}" ignored in schema at path "${y}"`;
          }
        }
        function m(P) {
          const A = P instanceof RegExp ? (0, e.regexpCode)(P) : p.code.formats ? (0, e._)`${p.code.formats}${(0, e.getProperty)(n)}` : void 0, C = a.scopeValue("formats", { key: n, ref: P, code: A });
          return typeof P == "object" && !(P instanceof RegExp) ? [P.type || "string", P.validate, (0, e._)`${C}.validate`] : ["string", P, C];
        }
        function S() {
          if (typeof $ == "object" && !($ instanceof RegExp) && $.async) {
            if (!v.$async)
              throw new Error("async format in sync schema");
            return (0, e._)`await ${R}(${t})`;
          }
          return typeof E == "function" ? (0, e._)`${R}(${t})` : (0, e._)`${R}.test(${t})`;
        }
      }
    }
  };
  return tn.default = h, tn;
}
var Uo;
function Lf() {
  if (Uo) return en;
  Uo = 1, Object.defineProperty(en, "__esModule", { value: !0 });
  const r = [(/* @__PURE__ */ Mf()).default];
  return en.default = r, en;
}
var tt = {}, zo;
function Ff() {
  return zo || (zo = 1, Object.defineProperty(tt, "__esModule", { value: !0 }), tt.contentVocabulary = tt.metadataVocabulary = void 0, tt.metadataVocabulary = [
    "title",
    "description",
    "default",
    "deprecated",
    "readOnly",
    "writeOnly",
    "examples"
  ], tt.contentVocabulary = [
    "contentMediaType",
    "contentEncoding",
    "contentSchema"
  ]), tt;
}
var Ko;
function Vf() {
  if (Ko) return br;
  Ko = 1, Object.defineProperty(br, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ lf(), r = /* @__PURE__ */ Ef(), h = /* @__PURE__ */ Df(), o = /* @__PURE__ */ Lf(), c = /* @__PURE__ */ Ff(), a = [
    e.default,
    r.default,
    (0, h.default)(),
    o.default,
    c.metadataVocabulary,
    c.contentVocabulary
  ];
  return br.default = a, br;
}
var rn = {}, mt = {}, Go;
function Uf() {
  if (Go) return mt;
  Go = 1, Object.defineProperty(mt, "__esModule", { value: !0 }), mt.DiscrError = void 0;
  var e;
  return (function(r) {
    r.Tag = "tag", r.Mapping = "mapping";
  })(e || (mt.DiscrError = e = {})), mt;
}
var Ho;
function zf() {
  if (Ho) return rn;
  Ho = 1, Object.defineProperty(rn, "__esModule", { value: !0 });
  const e = /* @__PURE__ */ re(), r = /* @__PURE__ */ Uf(), h = /* @__PURE__ */ Ws(), o = /* @__PURE__ */ gn(), c = /* @__PURE__ */ ae(), t = {
    keyword: "discriminator",
    type: "object",
    schemaType: "object",
    error: {
      message: ({ params: { discrError: s, tagName: n } }) => s === r.DiscrError.Tag ? `tag "${n}" must be string` : `value of tag "${n}" must be in oneOf`,
      params: ({ params: { discrError: s, tag: n, tagName: u } }) => (0, e._)`{error: ${s}, tag: ${u}, tagValue: ${n}}`
    },
    code(s) {
      const { gen: n, data: u, schema: i, parentSchema: p, it: y } = s, { oneOf: v } = p;
      if (!y.opts.discriminator)
        throw new Error("discriminator: requires discriminator option");
      const b = i.propertyName;
      if (typeof b != "string")
        throw new Error("discriminator: requires propertyName");
      if (i.mapping)
        throw new Error("discriminator: mapping is not supported");
      if (!v)
        throw new Error("discriminator: requires oneOf keyword");
      const w = n.let("valid", !1), _ = n.const("tag", (0, e._)`${u}${(0, e.getProperty)(b)}`);
      n.if((0, e._)`typeof ${_} == "string"`, () => $(), () => s.error(!1, { discrError: r.DiscrError.Tag, tag: _, tagName: b })), s.ok(w);
      function $() {
        const R = E();
        n.if(!1);
        for (const f in R)
          n.elseIf((0, e._)`${_} === ${f}`), n.assign(w, d(R[f]));
        n.else(), s.error(!1, { discrError: r.DiscrError.Mapping, tag: _, tagName: b }), n.endIf();
      }
      function d(R) {
        const f = n.name("valid"), m = s.subschema({ keyword: "oneOf", schemaProp: R }, f);
        return s.mergeEvaluated(m, e.Name), f;
      }
      function E() {
        var R;
        const f = {}, m = P(p);
        let S = !0;
        for (let D = 0; D < v.length; D++) {
          let F = v[D];
          if (F != null && F.$ref && !(0, c.schemaHasRulesButRef)(F, y.self.RULES)) {
            const B = F.$ref;
            if (F = h.resolveRef.call(y.self, y.schemaEnv.root, y.baseId, B), F instanceof h.SchemaEnv && (F = F.schema), F === void 0)
              throw new o.default(y.opts.uriResolver, y.baseId, B);
          }
          const G = (R = F == null ? void 0 : F.properties) === null || R === void 0 ? void 0 : R[b];
          if (typeof G != "object")
            throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${b}"`);
          S = S && (m || P(F)), A(G, D);
        }
        if (!S)
          throw new Error(`discriminator: "${b}" must be required`);
        return f;
        function P({ required: D }) {
          return Array.isArray(D) && D.includes(b);
        }
        function A(D, F) {
          if (D.const)
            C(D.const, F);
          else if (D.enum)
            for (const G of D.enum)
              C(G, F);
          else
            throw new Error(`discriminator: "properties/${b}" must have "const" or "enum"`);
        }
        function C(D, F) {
          if (typeof D != "string" || D in f)
            throw new Error(`discriminator: "${b}" values must be unique strings`);
          f[D] = F;
        }
      }
    }
  };
  return rn.default = t, rn;
}
const Kf = "http://json-schema.org/draft-07/schema#", Gf = "http://json-schema.org/draft-07/schema#", Hf = "Core schema meta-schema", xf = { schemaArray: { type: "array", minItems: 1, items: { $ref: "#" } }, nonNegativeInteger: { type: "integer", minimum: 0 }, nonNegativeIntegerDefault0: { allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }] }, simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] }, stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] } }, Bf = ["object", "boolean"], Wf = { $id: { type: "string", format: "uri-reference" }, $schema: { type: "string", format: "uri" }, $ref: { type: "string", format: "uri-reference" }, $comment: { type: "string" }, title: { type: "string" }, description: { type: "string" }, default: !0, readOnly: { type: "boolean", default: !1 }, examples: { type: "array", items: !0 }, multipleOf: { type: "number", exclusiveMinimum: 0 }, maximum: { type: "number" }, exclusiveMaximum: { type: "number" }, minimum: { type: "number" }, exclusiveMinimum: { type: "number" }, maxLength: { $ref: "#/definitions/nonNegativeInteger" }, minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, pattern: { type: "string", format: "regex" }, additionalItems: { $ref: "#" }, items: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }], default: !0 }, maxItems: { $ref: "#/definitions/nonNegativeInteger" }, minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, uniqueItems: { type: "boolean", default: !1 }, contains: { $ref: "#" }, maxProperties: { $ref: "#/definitions/nonNegativeInteger" }, minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" }, required: { $ref: "#/definitions/stringArray" }, additionalProperties: { $ref: "#" }, definitions: { type: "object", additionalProperties: { $ref: "#" }, default: {} }, properties: { type: "object", additionalProperties: { $ref: "#" }, default: {} }, patternProperties: { type: "object", additionalProperties: { $ref: "#" }, propertyNames: { format: "regex" }, default: {} }, dependencies: { type: "object", additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] } }, propertyNames: { $ref: "#" }, const: !0, enum: { type: "array", items: !0, minItems: 1, uniqueItems: !0 }, type: { anyOf: [{ $ref: "#/definitions/simpleTypes" }, { type: "array", items: { $ref: "#/definitions/simpleTypes" }, minItems: 1, uniqueItems: !0 }] }, format: { type: "string" }, contentMediaType: { type: "string" }, contentEncoding: { type: "string" }, if: { $ref: "#" }, then: { $ref: "#" }, else: { $ref: "#" }, allOf: { $ref: "#/definitions/schemaArray" }, anyOf: { $ref: "#/definitions/schemaArray" }, oneOf: { $ref: "#/definitions/schemaArray" }, not: { $ref: "#" } }, Jf = {
  $schema: Kf,
  $id: Gf,
  title: Hf,
  definitions: xf,
  type: Bf,
  properties: Wf,
  default: !0
};
var xo;
function Xf() {
  return xo || (xo = 1, (function(e, r) {
    Object.defineProperty(r, "__esModule", { value: !0 }), r.MissingRefError = r.ValidationError = r.CodeGen = r.Name = r.nil = r.stringify = r.str = r._ = r.KeywordCxt = r.Ajv = void 0;
    const h = /* @__PURE__ */ of(), o = /* @__PURE__ */ Vf(), c = /* @__PURE__ */ zf(), a = Jf, t = ["/properties"], s = "http://json-schema.org/draft-07/schema";
    class n extends h.default {
      _addVocabularies() {
        super._addVocabularies(), o.default.forEach((b) => this.addVocabulary(b)), this.opts.discriminator && this.addKeyword(c.default);
      }
      _addDefaultMetaSchema() {
        if (super._addDefaultMetaSchema(), !this.opts.meta)
          return;
        const b = this.opts.$data ? this.$dataMetaSchema(a, t) : a;
        this.addMetaSchema(b, s, !1), this.refs["http://json-schema.org/schema"] = s;
      }
      defaultMeta() {
        return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(s) ? s : void 0);
      }
    }
    r.Ajv = n, e.exports = r = n, e.exports.Ajv = n, Object.defineProperty(r, "__esModule", { value: !0 }), r.default = n;
    var u = /* @__PURE__ */ $n();
    Object.defineProperty(r, "KeywordCxt", { enumerable: !0, get: function() {
      return u.KeywordCxt;
    } });
    var i = /* @__PURE__ */ re();
    Object.defineProperty(r, "_", { enumerable: !0, get: function() {
      return i._;
    } }), Object.defineProperty(r, "str", { enumerable: !0, get: function() {
      return i.str;
    } }), Object.defineProperty(r, "stringify", { enumerable: !0, get: function() {
      return i.stringify;
    } }), Object.defineProperty(r, "nil", { enumerable: !0, get: function() {
      return i.nil;
    } }), Object.defineProperty(r, "Name", { enumerable: !0, get: function() {
      return i.Name;
    } }), Object.defineProperty(r, "CodeGen", { enumerable: !0, get: function() {
      return i.CodeGen;
    } });
    var p = /* @__PURE__ */ Bs();
    Object.defineProperty(r, "ValidationError", { enumerable: !0, get: function() {
      return p.default;
    } });
    var y = /* @__PURE__ */ gn();
    Object.defineProperty(r, "MissingRefError", { enumerable: !0, get: function() {
      return y.default;
    } });
  })($r, $r.exports)), $r.exports;
}
var Bo;
function Yf() {
  return Bo || (Bo = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.formatLimitDefinition = void 0;
    const r = /* @__PURE__ */ Xf(), h = /* @__PURE__ */ re(), o = h.operators, c = {
      formatMaximum: { okStr: "<=", ok: o.LTE, fail: o.GT },
      formatMinimum: { okStr: ">=", ok: o.GTE, fail: o.LT },
      formatExclusiveMaximum: { okStr: "<", ok: o.LT, fail: o.GTE },
      formatExclusiveMinimum: { okStr: ">", ok: o.GT, fail: o.LTE }
    }, a = {
      message: ({ keyword: s, schemaCode: n }) => h.str`should be ${c[s].okStr} ${n}`,
      params: ({ keyword: s, schemaCode: n }) => h._`{comparison: ${c[s].okStr}, limit: ${n}}`
    };
    e.formatLimitDefinition = {
      keyword: Object.keys(c),
      type: "string",
      schemaType: "string",
      $data: !0,
      error: a,
      code(s) {
        const { gen: n, data: u, schemaCode: i, keyword: p, it: y } = s, { opts: v, self: b } = y;
        if (!v.validateFormats)
          return;
        const w = new r.KeywordCxt(y, b.RULES.all.format.definition, "format");
        w.$data ? _() : $();
        function _() {
          const E = n.scopeValue("formats", {
            ref: b.formats,
            code: v.code.formats
          }), R = n.const("fmt", h._`${E}[${w.schemaCode}]`);
          s.fail$data(h.or(h._`typeof ${R} != "object"`, h._`${R} instanceof RegExp`, h._`typeof ${R}.compare != "function"`, d(R)));
        }
        function $() {
          const E = w.schema, R = b.formats[E];
          if (!R || R === !0)
            return;
          if (typeof R != "object" || R instanceof RegExp || typeof R.compare != "function")
            throw new Error(`"${p}": format "${E}" does not define "compare" function`);
          const f = n.scopeValue("formats", {
            key: E,
            ref: R,
            code: v.code.formats ? h._`${v.code.formats}${h.getProperty(E)}` : void 0
          });
          s.fail$data(d(f));
        }
        function d(E) {
          return h._`${E}.compare(${u}, ${i}) ${c[p].fail} 0`;
        }
      },
      dependencies: ["format"]
    };
    const t = (s) => (s.addKeyword(e.formatLimitDefinition), s);
    e.default = t;
  })(Vn)), Vn;
}
var Wo;
function Qf() {
  return Wo || (Wo = 1, (function(e, r) {
    Object.defineProperty(r, "__esModule", { value: !0 });
    const h = xl(), o = Yf(), c = /* @__PURE__ */ re(), a = new c.Name("fullFormats"), t = new c.Name("fastFormats"), s = (u, i = { keywords: !0 }) => {
      if (Array.isArray(i))
        return n(u, i, h.fullFormats, a), u;
      const [p, y] = i.mode === "fast" ? [h.fastFormats, t] : [h.fullFormats, a], v = i.formats || h.formatNames;
      return n(u, v, p, y), i.keywords && o.default(u), u;
    };
    s.get = (u, i = "full") => {
      const y = (i === "fast" ? h.fastFormats : h.fullFormats)[u];
      if (!y)
        throw new Error(`Unknown format "${u}"`);
      return y;
    };
    function n(u, i, p, y) {
      var v, b;
      (v = (b = u.opts.code).formats) !== null && v !== void 0 || (b.formats = c._`require("ajv-formats/dist/formats").${y}`);
      for (const w of i)
        u.addFormat(w, p[w]);
    }
    e.exports = r = s, Object.defineProperty(r, "__esModule", { value: !0 }), r.default = s;
  })(_r, _r.exports)), _r.exports;
}
var Wn, Jo;
function Zf() {
  if (Jo) return Wn;
  Jo = 1;
  const e = (n, u, i, p) => {
    if (i === "length" || i === "prototype" || i === "arguments" || i === "caller")
      return;
    const y = Object.getOwnPropertyDescriptor(n, i), v = Object.getOwnPropertyDescriptor(u, i);
    !r(y, v) && p || Object.defineProperty(n, i, v);
  }, r = function(n, u) {
    return n === void 0 || n.configurable || n.writable === u.writable && n.enumerable === u.enumerable && n.configurable === u.configurable && (n.writable || n.value === u.value);
  }, h = (n, u) => {
    const i = Object.getPrototypeOf(u);
    i !== Object.getPrototypeOf(n) && Object.setPrototypeOf(n, i);
  }, o = (n, u) => `/* Wrapped ${n}*/
${u}`, c = Object.getOwnPropertyDescriptor(Function.prototype, "toString"), a = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name"), t = (n, u, i) => {
    const p = i === "" ? "" : `with ${i.trim()}() `, y = o.bind(null, p, u.toString());
    Object.defineProperty(y, "name", a), Object.defineProperty(n, "toString", { ...c, value: y });
  };
  return Wn = (n, u, { ignoreNonConfigurable: i = !1 } = {}) => {
    const { name: p } = n;
    for (const y of Reflect.ownKeys(u))
      e(n, u, y, i);
    return h(n, u), t(n, u, p), n;
  }, Wn;
}
var Jn, Xo;
function ed() {
  if (Xo) return Jn;
  Xo = 1;
  const e = Zf();
  return Jn = (r, h = {}) => {
    if (typeof r != "function")
      throw new TypeError(`Expected the first argument to be a function, got \`${typeof r}\``);
    const {
      wait: o = 0,
      before: c = !1,
      after: a = !0
    } = h;
    if (!c && !a)
      throw new Error("Both `before` and `after` are false, function wouldn't be called.");
    let t, s;
    const n = function(...u) {
      const i = this, p = () => {
        t = void 0, a && (s = r.apply(i, u));
      }, y = c && !t;
      return clearTimeout(t), t = setTimeout(p, o), y && (s = r.apply(i, u)), s;
    };
    return e(n, r), n.cancel = () => {
      t && (clearTimeout(t), t = void 0);
    }, n;
  }, Jn;
}
var nn = { exports: {} }, Xn, Yo;
function $t() {
  if (Yo) return Xn;
  Yo = 1;
  const e = "2.0.0", r = 256, h = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
  9007199254740991, o = 16, c = r - 6;
  return Xn = {
    MAX_LENGTH: r,
    MAX_SAFE_COMPONENT_LENGTH: o,
    MAX_SAFE_BUILD_LENGTH: c,
    MAX_SAFE_INTEGER: h,
    RELEASE_TYPES: [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ],
    SEMVER_SPEC_VERSION: e,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  }, Xn;
}
var Yn, Qo;
function wn() {
  return Qo || (Qo = 1, Yn = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...r) => console.error("SEMVER", ...r) : () => {
  }), Yn;
}
var Zo;
function gt() {
  return Zo || (Zo = 1, (function(e, r) {
    const {
      MAX_SAFE_COMPONENT_LENGTH: h,
      MAX_SAFE_BUILD_LENGTH: o,
      MAX_LENGTH: c
    } = $t(), a = wn();
    r = e.exports = {};
    const t = r.re = [], s = r.safeRe = [], n = r.src = [], u = r.safeSrc = [], i = r.t = {};
    let p = 0;
    const y = "[a-zA-Z0-9-]", v = [
      ["\\s", 1],
      ["\\d", c],
      [y, o]
    ], b = (_) => {
      for (const [$, d] of v)
        _ = _.split(`${$}*`).join(`${$}{0,${d}}`).split(`${$}+`).join(`${$}{1,${d}}`);
      return _;
    }, w = (_, $, d) => {
      const E = b($), R = p++;
      a(_, R, $), i[_] = R, n[R] = $, u[R] = E, t[R] = new RegExp($, d ? "g" : void 0), s[R] = new RegExp(E, d ? "g" : void 0);
    };
    w("NUMERICIDENTIFIER", "0|[1-9]\\d*"), w("NUMERICIDENTIFIERLOOSE", "\\d+"), w("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${y}*`), w("MAINVERSION", `(${n[i.NUMERICIDENTIFIER]})\\.(${n[i.NUMERICIDENTIFIER]})\\.(${n[i.NUMERICIDENTIFIER]})`), w("MAINVERSIONLOOSE", `(${n[i.NUMERICIDENTIFIERLOOSE]})\\.(${n[i.NUMERICIDENTIFIERLOOSE]})\\.(${n[i.NUMERICIDENTIFIERLOOSE]})`), w("PRERELEASEIDENTIFIER", `(?:${n[i.NONNUMERICIDENTIFIER]}|${n[i.NUMERICIDENTIFIER]})`), w("PRERELEASEIDENTIFIERLOOSE", `(?:${n[i.NONNUMERICIDENTIFIER]}|${n[i.NUMERICIDENTIFIERLOOSE]})`), w("PRERELEASE", `(?:-(${n[i.PRERELEASEIDENTIFIER]}(?:\\.${n[i.PRERELEASEIDENTIFIER]})*))`), w("PRERELEASELOOSE", `(?:-?(${n[i.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${n[i.PRERELEASEIDENTIFIERLOOSE]})*))`), w("BUILDIDENTIFIER", `${y}+`), w("BUILD", `(?:\\+(${n[i.BUILDIDENTIFIER]}(?:\\.${n[i.BUILDIDENTIFIER]})*))`), w("FULLPLAIN", `v?${n[i.MAINVERSION]}${n[i.PRERELEASE]}?${n[i.BUILD]}?`), w("FULL", `^${n[i.FULLPLAIN]}$`), w("LOOSEPLAIN", `[v=\\s]*${n[i.MAINVERSIONLOOSE]}${n[i.PRERELEASELOOSE]}?${n[i.BUILD]}?`), w("LOOSE", `^${n[i.LOOSEPLAIN]}$`), w("GTLT", "((?:<|>)?=?)"), w("XRANGEIDENTIFIERLOOSE", `${n[i.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), w("XRANGEIDENTIFIER", `${n[i.NUMERICIDENTIFIER]}|x|X|\\*`), w("XRANGEPLAIN", `[v=\\s]*(${n[i.XRANGEIDENTIFIER]})(?:\\.(${n[i.XRANGEIDENTIFIER]})(?:\\.(${n[i.XRANGEIDENTIFIER]})(?:${n[i.PRERELEASE]})?${n[i.BUILD]}?)?)?`), w("XRANGEPLAINLOOSE", `[v=\\s]*(${n[i.XRANGEIDENTIFIERLOOSE]})(?:\\.(${n[i.XRANGEIDENTIFIERLOOSE]})(?:\\.(${n[i.XRANGEIDENTIFIERLOOSE]})(?:${n[i.PRERELEASELOOSE]})?${n[i.BUILD]}?)?)?`), w("XRANGE", `^${n[i.GTLT]}\\s*${n[i.XRANGEPLAIN]}$`), w("XRANGELOOSE", `^${n[i.GTLT]}\\s*${n[i.XRANGEPLAINLOOSE]}$`), w("COERCEPLAIN", `(^|[^\\d])(\\d{1,${h}})(?:\\.(\\d{1,${h}}))?(?:\\.(\\d{1,${h}}))?`), w("COERCE", `${n[i.COERCEPLAIN]}(?:$|[^\\d])`), w("COERCEFULL", n[i.COERCEPLAIN] + `(?:${n[i.PRERELEASE]})?(?:${n[i.BUILD]})?(?:$|[^\\d])`), w("COERCERTL", n[i.COERCE], !0), w("COERCERTLFULL", n[i.COERCEFULL], !0), w("LONETILDE", "(?:~>?)"), w("TILDETRIM", `(\\s*)${n[i.LONETILDE]}\\s+`, !0), r.tildeTrimReplace = "$1~", w("TILDE", `^${n[i.LONETILDE]}${n[i.XRANGEPLAIN]}$`), w("TILDELOOSE", `^${n[i.LONETILDE]}${n[i.XRANGEPLAINLOOSE]}$`), w("LONECARET", "(?:\\^)"), w("CARETTRIM", `(\\s*)${n[i.LONECARET]}\\s+`, !0), r.caretTrimReplace = "$1^", w("CARET", `^${n[i.LONECARET]}${n[i.XRANGEPLAIN]}$`), w("CARETLOOSE", `^${n[i.LONECARET]}${n[i.XRANGEPLAINLOOSE]}$`), w("COMPARATORLOOSE", `^${n[i.GTLT]}\\s*(${n[i.LOOSEPLAIN]})$|^$`), w("COMPARATOR", `^${n[i.GTLT]}\\s*(${n[i.FULLPLAIN]})$|^$`), w("COMPARATORTRIM", `(\\s*)${n[i.GTLT]}\\s*(${n[i.LOOSEPLAIN]}|${n[i.XRANGEPLAIN]})`, !0), r.comparatorTrimReplace = "$1$2$3", w("HYPHENRANGE", `^\\s*(${n[i.XRANGEPLAIN]})\\s+-\\s+(${n[i.XRANGEPLAIN]})\\s*$`), w("HYPHENRANGELOOSE", `^\\s*(${n[i.XRANGEPLAINLOOSE]})\\s+-\\s+(${n[i.XRANGEPLAINLOOSE]})\\s*$`), w("STAR", "(<|>)?=?\\s*\\*"), w("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), w("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  })(nn, nn.exports)), nn.exports;
}
var Qn, ec;
function Xs() {
  if (ec) return Qn;
  ec = 1;
  const e = Object.freeze({ loose: !0 }), r = Object.freeze({});
  return Qn = (o) => o ? typeof o != "object" ? e : o : r, Qn;
}
var Zn, tc;
function du() {
  if (tc) return Zn;
  tc = 1;
  const e = /^[0-9]+$/, r = (o, c) => {
    if (typeof o == "number" && typeof c == "number")
      return o === c ? 0 : o < c ? -1 : 1;
    const a = e.test(o), t = e.test(c);
    return a && t && (o = +o, c = +c), o === c ? 0 : a && !t ? -1 : t && !a ? 1 : o < c ? -1 : 1;
  };
  return Zn = {
    compareIdentifiers: r,
    rcompareIdentifiers: (o, c) => r(c, o)
  }, Zn;
}
var es, rc;
function $e() {
  if (rc) return es;
  rc = 1;
  const e = wn(), { MAX_LENGTH: r, MAX_SAFE_INTEGER: h } = $t(), { safeRe: o, t: c } = gt(), a = Xs(), { compareIdentifiers: t } = du(), s = (u, i) => {
    const p = i.split(".");
    if (p.length > u.length)
      return !1;
    for (let y = 0; y < p.length; y++)
      if (t(u[y], p[y]) !== 0)
        return !1;
    return !0;
  };
  class n {
    constructor(i, p) {
      if (p = a(p), i instanceof n) {
        if (i.loose === !!p.loose && i.includePrerelease === !!p.includePrerelease)
          return i;
        i = i.version;
      } else if (typeof i != "string")
        throw new TypeError(`Invalid version. Must be a string. Got type "${typeof i}".`);
      if (i.length > r)
        throw new TypeError(
          `version is longer than ${r} characters`
        );
      e("SemVer", i, p), this.options = p, this.loose = !!p.loose, this.includePrerelease = !!p.includePrerelease;
      const y = i.trim().match(p.loose ? o[c.LOOSE] : o[c.FULL]);
      if (!y)
        throw new TypeError(`Invalid Version: ${i}`);
      if (this.raw = i, this.major = +y[1], this.minor = +y[2], this.patch = +y[3], this.major > h || this.major < 0)
        throw new TypeError("Invalid major version");
      if (this.minor > h || this.minor < 0)
        throw new TypeError("Invalid minor version");
      if (this.patch > h || this.patch < 0)
        throw new TypeError("Invalid patch version");
      y[4] ? this.prerelease = y[4].split(".").map((v) => {
        if (/^[0-9]+$/.test(v)) {
          const b = +v;
          if (b >= 0 && b < h)
            return b;
        }
        return v;
      }) : this.prerelease = [], this.build = y[5] ? y[5].split(".") : [], this.format();
    }
    format() {
      return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
    }
    toString() {
      return this.version;
    }
    compare(i) {
      if (e("SemVer.compare", this.version, this.options, i), !(i instanceof n)) {
        if (typeof i == "string" && i === this.version)
          return 0;
        i = new n(i, this.options);
      }
      return i.version === this.version ? 0 : this.compareMain(i) || this.comparePre(i);
    }
    compareMain(i) {
      return i instanceof n || (i = new n(i, this.options)), this.major < i.major ? -1 : this.major > i.major ? 1 : this.minor < i.minor ? -1 : this.minor > i.minor ? 1 : this.patch < i.patch ? -1 : this.patch > i.patch ? 1 : 0;
    }
    comparePre(i) {
      if (i instanceof n || (i = new n(i, this.options)), this.prerelease.length && !i.prerelease.length)
        return -1;
      if (!this.prerelease.length && i.prerelease.length)
        return 1;
      if (!this.prerelease.length && !i.prerelease.length)
        return 0;
      let p = 0;
      do {
        const y = this.prerelease[p], v = i.prerelease[p];
        if (e("prerelease compare", p, y, v), y === void 0 && v === void 0)
          return 0;
        if (v === void 0)
          return 1;
        if (y === void 0)
          return -1;
        if (y === v)
          continue;
        return t(y, v);
      } while (++p);
    }
    compareBuild(i) {
      i instanceof n || (i = new n(i, this.options));
      let p = 0;
      do {
        const y = this.build[p], v = i.build[p];
        if (e("build compare", p, y, v), y === void 0 && v === void 0)
          return 0;
        if (v === void 0)
          return 1;
        if (y === void 0)
          return -1;
        if (y === v)
          continue;
        return t(y, v);
      } while (++p);
    }
    // preminor will bump the version up to the next minor release, and immediately
    // down to pre-release. premajor and prepatch work the same way.
    inc(i, p, y) {
      if (i.startsWith("pre")) {
        if (!p && y === !1)
          throw new Error("invalid increment argument: identifier is empty");
        if (p) {
          const v = `-${p}`.match(this.options.loose ? o[c.PRERELEASELOOSE] : o[c.PRERELEASE]);
          if (!v || v[1] !== p)
            throw new Error(`invalid identifier: ${p}`);
        }
      }
      switch (i) {
        case "premajor":
          this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", p, y);
          break;
        case "preminor":
          this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", p, y);
          break;
        case "prepatch":
          this.prerelease.length = 0, this.inc("patch", p, y), this.inc("pre", p, y);
          break;
        // If the input is a non-prerelease version, this acts the same as
        // prepatch.
        case "prerelease":
          this.prerelease.length === 0 && this.inc("patch", p, y), this.inc("pre", p, y);
          break;
        case "release":
          if (this.prerelease.length === 0)
            throw new Error(`version ${this.raw} is not a prerelease`);
          this.prerelease.length = 0;
          break;
        case "major":
          (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
          break;
        case "minor":
          (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
          break;
        case "patch":
          this.prerelease.length === 0 && this.patch++, this.prerelease = [];
          break;
        // This probably shouldn't be used publicly.
        // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
        case "pre": {
          const v = Number(y) ? 1 : 0;
          if (this.prerelease.length === 0)
            this.prerelease = [v];
          else {
            let b = this.prerelease.length;
            for (; --b >= 0; )
              typeof this.prerelease[b] == "number" && (this.prerelease[b]++, b = -2);
            if (b === -1) {
              if (p === this.prerelease.join(".") && y === !1)
                throw new Error("invalid increment argument: identifier already exists");
              this.prerelease.push(v);
            }
          }
          if (p) {
            let b = [p, v];
            if (y === !1 && (b = [p]), s(this.prerelease, p)) {
              const w = this.prerelease[p.split(".").length];
              isNaN(w) && (this.prerelease = b);
            } else
              this.prerelease = b;
          }
          break;
        }
        default:
          throw new Error(`invalid increment argument: ${i}`);
      }
      return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
    }
  }
  return es = n, es;
}
var ts, nc;
function nt() {
  if (nc) return ts;
  nc = 1;
  const e = $e();
  return ts = (h, o, c = !1) => {
    if (h instanceof e)
      return h;
    try {
      return new e(h, o);
    } catch (a) {
      if (!c)
        return null;
      throw a;
    }
  }, ts;
}
var rs, sc;
function td() {
  if (sc) return rs;
  sc = 1;
  const e = nt();
  return rs = (h, o) => {
    const c = e(h, o);
    return c ? c.version : null;
  }, rs;
}
var ns, ic;
function rd() {
  if (ic) return ns;
  ic = 1;
  const e = nt();
  return ns = (h, o) => {
    const c = e(h.trim().replace(/^[=v]+/, ""), o);
    return c ? c.version : null;
  }, ns;
}
var ss, ac;
function nd() {
  if (ac) return ss;
  ac = 1;
  const e = $e();
  return ss = (h, o, c, a, t) => {
    typeof c == "string" && (t = a, a = c, c = void 0);
    try {
      return new e(
        h instanceof e ? h.version : h,
        c
      ).inc(o, a, t).version;
    } catch {
      return null;
    }
  }, ss;
}
var is, oc;
function sd() {
  if (oc) return is;
  oc = 1;
  const e = nt();
  return is = (h, o) => {
    const c = e(h, null, !0), a = e(o, null, !0), t = c.compare(a);
    if (t === 0)
      return null;
    const s = t > 0, n = s ? c : a, u = s ? a : c, i = !!n.prerelease.length;
    if (!!u.prerelease.length && !i) {
      if (!u.patch && !u.minor)
        return "major";
      if (u.compareMain(n) === 0)
        return u.minor && !u.patch ? "minor" : "patch";
    }
    const y = i ? "pre" : "";
    return c.major !== a.major ? y + "major" : c.minor !== a.minor ? y + "minor" : c.patch !== a.patch ? y + "patch" : "prerelease";
  }, is;
}
var as, cc;
function id() {
  if (cc) return as;
  cc = 1;
  const e = $e();
  return as = (h, o) => new e(h, o).major, as;
}
var os, uc;
function ad() {
  if (uc) return os;
  uc = 1;
  const e = $e();
  return os = (h, o) => new e(h, o).minor, os;
}
var cs, lc;
function od() {
  if (lc) return cs;
  lc = 1;
  const e = $e();
  return cs = (h, o) => new e(h, o).patch, cs;
}
var us, fc;
function cd() {
  if (fc) return us;
  fc = 1;
  const e = nt();
  return us = (h, o) => {
    const c = e(h, o);
    return c && c.prerelease.length ? c.prerelease : null;
  }, us;
}
var ls, dc;
function Ae() {
  if (dc) return ls;
  dc = 1;
  const e = $e();
  return ls = (h, o, c) => new e(h, c).compare(new e(o, c)), ls;
}
var fs, hc;
function ud() {
  if (hc) return fs;
  hc = 1;
  const e = Ae();
  return fs = (h, o, c) => e(o, h, c), fs;
}
var ds, pc;
function ld() {
  if (pc) return ds;
  pc = 1;
  const e = Ae();
  return ds = (h, o) => e(h, o, !0), ds;
}
var hs, mc;
function Ys() {
  if (mc) return hs;
  mc = 1;
  const e = $e();
  return hs = (h, o, c) => {
    const a = new e(h, c), t = new e(o, c);
    return a.compare(t) || a.compareBuild(t);
  }, hs;
}
var ps, yc;
function fd() {
  if (yc) return ps;
  yc = 1;
  const e = Ys();
  return ps = (h, o) => h.sort((c, a) => e(c, a, o)), ps;
}
var ms, vc;
function dd() {
  if (vc) return ms;
  vc = 1;
  const e = Ys();
  return ms = (h, o) => h.sort((c, a) => e(a, c, o)), ms;
}
var ys, _c;
function En() {
  if (_c) return ys;
  _c = 1;
  const e = Ae();
  return ys = (h, o, c) => e(h, o, c) > 0, ys;
}
var vs, $c;
function Qs() {
  if ($c) return vs;
  $c = 1;
  const e = Ae();
  return vs = (h, o, c) => e(h, o, c) < 0, vs;
}
var _s, gc;
function hu() {
  if (gc) return _s;
  gc = 1;
  const e = Ae();
  return _s = (h, o, c) => e(h, o, c) === 0, _s;
}
var $s, wc;
function pu() {
  if (wc) return $s;
  wc = 1;
  const e = Ae();
  return $s = (h, o, c) => e(h, o, c) !== 0, $s;
}
var gs, Ec;
function Zs() {
  if (Ec) return gs;
  Ec = 1;
  const e = Ae();
  return gs = (h, o, c) => e(h, o, c) >= 0, gs;
}
var ws, Sc;
function ei() {
  if (Sc) return ws;
  Sc = 1;
  const e = Ae();
  return ws = (h, o, c) => e(h, o, c) <= 0, ws;
}
var Es, bc;
function mu() {
  if (bc) return Es;
  bc = 1;
  const e = hu(), r = pu(), h = En(), o = Zs(), c = Qs(), a = ei();
  return Es = (s, n, u, i) => {
    switch (n) {
      case "===":
        return typeof s == "object" && (s = s.version), typeof u == "object" && (u = u.version), s === u;
      case "!==":
        return typeof s == "object" && (s = s.version), typeof u == "object" && (u = u.version), s !== u;
      case "":
      case "=":
      case "==":
        return e(s, u, i);
      case "!=":
        return r(s, u, i);
      case ">":
        return h(s, u, i);
      case ">=":
        return o(s, u, i);
      case "<":
        return c(s, u, i);
      case "<=":
        return a(s, u, i);
      default:
        throw new TypeError(`Invalid operator: ${n}`);
    }
  }, Es;
}
var Ss, Pc;
function hd() {
  if (Pc) return Ss;
  Pc = 1;
  const e = $e(), r = nt(), { safeRe: h, t: o } = gt();
  return Ss = (a, t) => {
    if (a instanceof e)
      return a;
    if (typeof a == "number" && (a = String(a)), typeof a != "string")
      return null;
    t = t || {};
    let s = null;
    if (!t.rtl)
      s = a.match(t.includePrerelease ? h[o.COERCEFULL] : h[o.COERCE]);
    else {
      const v = t.includePrerelease ? h[o.COERCERTLFULL] : h[o.COERCERTL];
      let b;
      for (; (b = v.exec(a)) && (!s || s.index + s[0].length !== a.length); )
        (!s || b.index + b[0].length !== s.index + s[0].length) && (s = b), v.lastIndex = b.index + b[1].length + b[2].length;
      v.lastIndex = -1;
    }
    if (s === null)
      return null;
    const n = s[2], u = s[3] || "0", i = s[4] || "0", p = t.includePrerelease && s[5] ? `-${s[5]}` : "", y = t.includePrerelease && s[6] ? `+${s[6]}` : "";
    return r(`${n}.${u}.${i}${p}${y}`, t);
  }, Ss;
}
var bs, Rc;
function pd() {
  if (Rc) return bs;
  Rc = 1;
  const e = nt(), r = $t(), h = $e(), o = (s, n, u) => {
    if (!r.RELEASE_TYPES.includes(n))
      return null;
    const i = c(s, u);
    return i && a(i, n);
  }, c = (s, n) => {
    const u = s instanceof h ? s.version : s;
    return e(u, n);
  }, a = (s, n) => {
    if (t(n))
      return s.version;
    switch (s.prerelease = [], n) {
      case "major":
        s.minor = 0, s.patch = 0;
        break;
      case "minor":
        s.patch = 0;
        break;
    }
    return s.format();
  }, t = (s) => s.startsWith("pre");
  return bs = o, bs;
}
var Ps, Oc;
function md() {
  if (Oc) return Ps;
  Oc = 1;
  class e {
    constructor() {
      this.max = 1e3, this.map = /* @__PURE__ */ new Map();
    }
    get(h) {
      const o = this.map.get(h);
      if (o !== void 0)
        return this.map.delete(h), this.map.set(h, o), o;
    }
    delete(h) {
      return this.map.delete(h);
    }
    set(h, o) {
      if (!this.delete(h) && o !== void 0) {
        if (this.map.size >= this.max) {
          const a = this.map.keys().next().value;
          this.delete(a);
        }
        this.map.set(h, o);
      }
      return this;
    }
  }
  return Ps = e, Ps;
}
var Rs, Nc;
function ke() {
  if (Nc) return Rs;
  Nc = 1;
  const e = /\s+/g;
  class r {
    constructor(M, K) {
      if (K = c(K), M instanceof r)
        return M.loose === !!K.loose && M.includePrerelease === !!K.includePrerelease ? M : new r(M.raw, K);
      if (M instanceof a)
        return this.raw = M.value, this.set = [[M]], this.formatted = void 0, this;
      if (this.options = K, this.loose = !!K.loose, this.includePrerelease = !!K.includePrerelease, this.raw = M.trim().replace(e, " "), this.set = this.raw.split("||").map((j) => this.parseRange(j.trim())).filter((j) => j.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const j = this.set[0];
        if (this.set = this.set.filter((O) => !$(O[0])), this.set.length === 0)
          this.set = [j];
        else if (this.set.length > 1) {
          for (const O of this.set)
            if (O.length === 1 && d(O[0])) {
              this.set = [O];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let M = 0; M < this.set.length; M++) {
          M > 0 && (this.formatted += "||");
          const K = this.set[M];
          for (let j = 0; j < K.length; j++)
            j > 0 && (this.formatted += " "), this.formatted += K[j].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(M) {
      M = M.replace(_, "");
      const j = ((this.options.includePrerelease && b) | (this.options.loose && w)) + ":" + M, O = o.get(j);
      if (O)
        return O;
      const q = this.options.loose, N = q ? n[i.HYPHENRANGELOOSE] : n[i.HYPHENRANGE];
      M = M.replace(N, X(this.options.includePrerelease)), t("hyphen replace", M), M = M.replace(n[i.COMPARATORTRIM], p), t("comparator trim", M), M = M.replace(n[i.TILDETRIM], y), t("tilde trim", M), M = M.replace(n[i.CARETTRIM], v), t("caret trim", M);
      let l = M.split(" ").map((z) => R(z, this.options)).join(" ").split(/\s+/).map((z) => B(z, this.options));
      q && (l = l.filter((z) => (t("loose invalid filter", z, this.options), !!z.match(n[i.COMPARATORLOOSE])))), t("range list", l);
      const g = /* @__PURE__ */ new Map(), T = l.map((z) => new a(z, this.options));
      for (const z of T) {
        if ($(z))
          return [z];
        g.set(z.value, z);
      }
      g.size > 1 && g.has("") && g.delete("");
      const U = [...g.values()];
      return o.set(j, U), U;
    }
    intersects(M, K) {
      if (!(M instanceof r))
        throw new TypeError("a Range is required");
      return this.set.some((j) => E(j, K) && M.set.some((O) => E(O, K) && j.every((q) => O.every((N) => q.intersects(N, K)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(M) {
      if (!M)
        return !1;
      if (typeof M == "string")
        try {
          M = new s(M, this.options);
        } catch {
          return !1;
        }
      for (let K = 0; K < this.set.length; K++)
        if (Q(this.set[K], M, this.options))
          return !0;
      return !1;
    }
  }
  Rs = r;
  const h = md(), o = new h(), c = Xs(), a = Sn(), t = wn(), s = $e(), {
    safeRe: n,
    src: u,
    t: i,
    comparatorTrimReplace: p,
    tildeTrimReplace: y,
    caretTrimReplace: v
  } = gt(), { FLAG_INCLUDE_PRERELEASE: b, FLAG_LOOSE: w } = $t(), _ = new RegExp(u[i.BUILD], "g"), $ = (x) => x.value === "<0.0.0-0", d = (x) => x.value === "", E = (x, M) => {
    let K = !0;
    const j = x.slice();
    let O = j.pop();
    for (; K && j.length; )
      K = j.every((q) => O.intersects(q, M)), O = j.pop();
    return K;
  }, R = (x, M) => (x = x.replace(n[i.BUILD], ""), t("comp", x, M), x = A(x, M), t("caret", x), x = S(x, M), t("tildes", x), x = D(x, M), t("xrange", x), x = G(x, M), t("stars", x), x), f = (x) => !x || x.toLowerCase() === "x" || x === "*", m = (x, M, K) => f(x) && !f(M) || f(M) && K && !f(K), S = (x, M) => x.trim().split(/\s+/).map((K) => P(K, M)).join(" "), P = (x, M) => {
    const K = M.loose ? n[i.TILDELOOSE] : n[i.TILDE], j = M.includePrerelease ? "-0" : "";
    return x.replace(K, (O, q, N, l, g) => {
      t("tilde", x, O, q, N, l, g);
      let T;
      return f(q) ? T = "" : f(N) ? T = `>=${q}.0.0${j} <${+q + 1}.0.0-0` : f(l) ? T = `>=${q}.${N}.0${j} <${q}.${+N + 1}.0-0` : g ? (t("replaceTilde pr", g), T = `>=${q}.${N}.${l}-${g} <${q}.${+N + 1}.0-0`) : T = `>=${q}.${N}.${l} <${q}.${+N + 1}.0-0`, t("tilde return", T), T;
    });
  }, A = (x, M) => x.trim().split(/\s+/).map((K) => C(K, M)).join(" "), C = (x, M) => {
    t("caret", x, M);
    const K = M.loose ? n[i.CARETLOOSE] : n[i.CARET], j = M.includePrerelease ? "-0" : "";
    return x.replace(K, (O, q, N, l, g) => {
      t("caret", x, O, q, N, l, g);
      let T;
      return f(q) ? T = "" : f(N) ? T = `>=${q}.0.0${j} <${+q + 1}.0.0-0` : f(l) ? q === "0" ? T = `>=${q}.${N}.0${j} <${q}.${+N + 1}.0-0` : T = `>=${q}.${N}.0${j} <${+q + 1}.0.0-0` : g ? (t("replaceCaret pr", g), q === "0" ? N === "0" ? T = `>=${q}.${N}.${l}-${g} <${q}.${N}.${+l + 1}-0` : T = `>=${q}.${N}.${l}-${g} <${q}.${+N + 1}.0-0` : T = `>=${q}.${N}.${l}-${g} <${+q + 1}.0.0-0`) : (t("no pr"), q === "0" ? N === "0" ? T = `>=${q}.${N}.${l} <${q}.${N}.${+l + 1}-0` : T = `>=${q}.${N}.${l} <${q}.${+N + 1}.0-0` : T = `>=${q}.${N}.${l} <${+q + 1}.0.0-0`), t("caret return", T), T;
    });
  }, D = (x, M) => (t("replaceXRanges", x, M), x.split(/\s+/).map((K) => F(K, M)).join(" ")), F = (x, M) => {
    x = x.trim();
    const K = M.loose ? n[i.XRANGELOOSE] : n[i.XRANGE];
    return x.replace(K, (j, O, q, N, l, g) => {
      if (t("xRange", x, j, O, q, N, l, g), m(q, N, l))
        return x;
      const T = f(q), U = T || f(N), z = U || f(l), J = z;
      return O === "=" && J && (O = ""), g = M.includePrerelease ? "-0" : "", T ? O === ">" || O === "<" ? j = "<0.0.0-0" : j = "*" : O && J ? (U && (N = 0), l = 0, O === ">" ? (O = ">=", U ? (q = +q + 1, N = 0, l = 0) : (N = +N + 1, l = 0)) : O === "<=" && (O = "<", U ? q = +q + 1 : N = +N + 1), O === "<" && (g = "-0"), j = `${O + q}.${N}.${l}${g}`) : U ? j = `>=${q}.0.0${g} <${+q + 1}.0.0-0` : z && (j = `>=${q}.${N}.0${g} <${q}.${+N + 1}.0-0`), t("xRange return", j), j;
    });
  }, G = (x, M) => (t("replaceStars", x, M), x.trim().replace(n[i.STAR], "")), B = (x, M) => (t("replaceGTE0", x, M), x.trim().replace(n[M.includePrerelease ? i.GTE0PRE : i.GTE0], "")), X = (x) => (M, K, j, O, q, N, l, g, T, U, z, J) => (f(j) ? K = "" : f(O) ? K = `>=${j}.0.0${x ? "-0" : ""}` : f(q) ? K = `>=${j}.${O}.0${x ? "-0" : ""}` : N ? K = `>=${K}` : K = `>=${K}${x ? "-0" : ""}`, f(T) ? g = "" : f(U) ? g = `<${+T + 1}.0.0-0` : f(z) ? g = `<${T}.${+U + 1}.0-0` : J ? g = `<=${T}.${U}.${z}-${J}` : x ? g = `<${T}.${U}.${+z + 1}-0` : g = `<=${g}`, `${K} ${g}`.trim()), Q = (x, M, K) => {
    for (let j = 0; j < x.length; j++)
      if (!x[j].test(M))
        return !1;
    if (M.prerelease.length && !K.includePrerelease) {
      for (let j = 0; j < x.length; j++)
        if (t(x[j].semver), x[j].semver !== a.ANY && x[j].semver.prerelease.length > 0) {
          const O = x[j].semver;
          if (O.major === M.major && O.minor === M.minor && O.patch === M.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return Rs;
}
var Os, Ic;
function Sn() {
  if (Ic) return Os;
  Ic = 1;
  const e = Symbol("SemVer ANY");
  class r {
    static get ANY() {
      return e;
    }
    constructor(i, p) {
      if (p = h(p), i instanceof r) {
        if (i.loose === !!p.loose)
          return i;
        i = i.value;
      }
      i = i.trim().split(/\s+/).join(" "), t("comparator", i, p), this.options = p, this.loose = !!p.loose, this.parse(i), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, t("comp", this);
    }
    parse(i) {
      const p = this.options.loose ? o[c.COMPARATORLOOSE] : o[c.COMPARATOR], y = i.match(p);
      if (!y)
        throw new TypeError(`Invalid comparator: ${i}`);
      this.operator = y[1] !== void 0 ? y[1] : "", this.operator === "=" && (this.operator = ""), y[2] ? this.semver = new s(y[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(i) {
      if (t("Comparator.test", i, this.options.loose), this.semver === e || i === e)
        return !0;
      if (typeof i == "string")
        try {
          i = new s(i, this.options);
        } catch {
          return !1;
        }
      return a(i, this.operator, this.semver, this.options);
    }
    intersects(i, p) {
      if (!(i instanceof r))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new n(i.value, p).test(this.value) : i.operator === "" ? i.value === "" ? !0 : new n(this.value, p).test(i.semver) : (p = h(p), p.includePrerelease && (this.value === "<0.0.0-0" || i.value === "<0.0.0-0") || !p.includePrerelease && (this.value.startsWith("<0.0.0") || i.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && i.operator.startsWith(">") || this.operator.startsWith("<") && i.operator.startsWith("<") || this.semver.version === i.semver.version && this.operator.includes("=") && i.operator.includes("=") || a(this.semver, "<", i.semver, p) && this.operator.startsWith(">") && i.operator.startsWith("<") || a(this.semver, ">", i.semver, p) && this.operator.startsWith("<") && i.operator.startsWith(">")));
    }
  }
  Os = r;
  const h = Xs(), { safeRe: o, t: c } = gt(), a = mu(), t = wn(), s = $e(), n = ke();
  return Os;
}
var Ns, Tc;
function bn() {
  if (Tc) return Ns;
  Tc = 1;
  const e = ke();
  return Ns = (h, o, c) => {
    try {
      o = new e(o, c);
    } catch {
      return !1;
    }
    return o.test(h);
  }, Ns;
}
var Is, jc;
function yd() {
  if (jc) return Is;
  jc = 1;
  const e = ke();
  return Is = (h, o) => new e(h, o).set.map((c) => c.map((a) => a.value).join(" ").trim().split(" ")), Is;
}
var Ts, Ac;
function vd() {
  if (Ac) return Ts;
  Ac = 1;
  const e = $e(), r = ke();
  return Ts = (o, c, a) => {
    let t = null, s = null, n = null;
    try {
      n = new r(c, a);
    } catch {
      return null;
    }
    return o.forEach((u) => {
      n.test(u) && (!t || s.compare(u) === -1) && (t = u, s = new e(t, a));
    }), t;
  }, Ts;
}
var js, kc;
function _d() {
  if (kc) return js;
  kc = 1;
  const e = $e(), r = ke();
  return js = (o, c, a) => {
    let t = null, s = null, n = null;
    try {
      n = new r(c, a);
    } catch {
      return null;
    }
    return o.forEach((u) => {
      n.test(u) && (!t || s.compare(u) === 1) && (t = u, s = new e(t, a));
    }), t;
  }, js;
}
var As, qc;
function $d() {
  if (qc) return As;
  qc = 1;
  const e = $e(), r = ke(), h = En();
  return As = (c, a) => {
    c = new r(c, a);
    let t = new e("0.0.0");
    if (c.test(t) || (t = new e("0.0.0-0"), c.test(t)))
      return t;
    t = null;
    for (let s = 0; s < c.set.length; ++s) {
      const n = c.set[s];
      let u = null;
      n.forEach((i) => {
        const p = new e(i.semver.version);
        switch (i.operator) {
          case ">":
            p.prerelease.length === 0 ? p.patch++ : p.prerelease.push(0), p.raw = p.format();
          /* fallthrough */
          case "":
          case ">=":
            (!u || h(p, u)) && (u = p);
            break;
          case "<":
          case "<=":
            break;
          /* istanbul ignore next */
          default:
            throw new Error(`Unexpected operation: ${i.operator}`);
        }
      }), u && (!t || h(t, u)) && (t = u);
    }
    return t && c.test(t) ? t : null;
  }, As;
}
var ks, Cc;
function gd() {
  if (Cc) return ks;
  Cc = 1;
  const e = ke();
  return ks = (h, o) => {
    try {
      return new e(h, o).range || "*";
    } catch {
      return null;
    }
  }, ks;
}
var qs, Dc;
function ti() {
  if (Dc) return qs;
  Dc = 1;
  const e = $e(), r = Sn(), { ANY: h } = r, o = ke(), c = bn(), a = En(), t = Qs(), s = ei(), n = Zs();
  return qs = (i, p, y, v) => {
    i = new e(i, v), p = new o(p, v);
    let b, w, _, $, d;
    switch (y) {
      case ">":
        b = a, w = s, _ = t, $ = ">", d = ">=";
        break;
      case "<":
        b = t, w = n, _ = a, $ = "<", d = "<=";
        break;
      default:
        throw new TypeError('Must provide a hilo val of "<" or ">"');
    }
    if (c(i, p, v))
      return !1;
    for (let E = 0; E < p.set.length; ++E) {
      const R = p.set[E];
      let f = null, m = null;
      if (R.forEach((S) => {
        S.semver === h && (S = new r(">=0.0.0")), f = f || S, m = m || S, b(S.semver, f.semver, v) ? f = S : _(S.semver, m.semver, v) && (m = S);
      }), f.operator === $ || f.operator === d || (!m.operator || m.operator === $) && w(i, m.semver))
        return !1;
      if (m.operator === d && _(i, m.semver))
        return !1;
    }
    return !0;
  }, qs;
}
var Cs, Mc;
function wd() {
  if (Mc) return Cs;
  Mc = 1;
  const e = ti();
  return Cs = (h, o, c) => e(h, o, ">", c), Cs;
}
var Ds, Lc;
function Ed() {
  if (Lc) return Ds;
  Lc = 1;
  const e = ti();
  return Ds = (h, o, c) => e(h, o, "<", c), Ds;
}
var Ms, Fc;
function Sd() {
  if (Fc) return Ms;
  Fc = 1;
  const e = ke();
  return Ms = (h, o, c) => (h = new e(h, c), o = new e(o, c), h.intersects(o, c)), Ms;
}
var Ls, Vc;
function bd() {
  if (Vc) return Ls;
  Vc = 1;
  const e = bn(), r = Ae();
  return Ls = (h, o, c) => {
    const a = [];
    let t = null, s = null;
    const n = h.sort((y, v) => r(y, v, c));
    for (const y of n)
      e(y, o, c) ? (s = y, t || (t = y)) : (s && a.push([t, s]), s = null, t = null);
    t && a.push([t, null]);
    const u = [];
    for (const [y, v] of a)
      y === v ? u.push(y) : !v && y === n[0] ? u.push("*") : v ? y === n[0] ? u.push(`<=${v}`) : u.push(`${y} - ${v}`) : u.push(`>=${y}`);
    const i = u.join(" || "), p = typeof o.raw == "string" ? o.raw : String(o);
    return i.length < p.length ? i : o;
  }, Ls;
}
var Fs, Uc;
function Pd() {
  if (Uc) return Fs;
  Uc = 1;
  const e = ke(), r = Sn(), { ANY: h } = r, o = bn(), c = Ae(), a = (p, y, v = {}) => {
    if (p === y)
      return !0;
    p = new e(p, v), y = new e(y, v);
    let b = !1;
    e: for (const w of p.set) {
      for (const _ of y.set) {
        const $ = n(w, _, v);
        if (b = b || $ !== null, $)
          continue e;
      }
      if (b)
        return !1;
    }
    return !0;
  }, t = [new r(">=0.0.0-0")], s = [new r(">=0.0.0")], n = (p, y, v) => {
    if (p === y)
      return !0;
    if (p.length === 1 && p[0].semver === h) {
      if (y.length === 1 && y[0].semver === h)
        return !0;
      v.includePrerelease ? p = t : p = s;
    }
    if (y.length === 1 && y[0].semver === h) {
      if (v.includePrerelease)
        return !0;
      y = s;
    }
    const b = /* @__PURE__ */ new Set();
    let w, _;
    for (const P of p)
      P.operator === ">" || P.operator === ">=" ? w = u(w, P, v) : P.operator === "<" || P.operator === "<=" ? _ = i(_, P, v) : b.add(P.semver);
    if (b.size > 1)
      return null;
    let $;
    if (w && _) {
      if ($ = c(w.semver, _.semver, v), $ > 0)
        return null;
      if ($ === 0 && (w.operator !== ">=" || _.operator !== "<="))
        return null;
    }
    for (const P of b) {
      if (w && !o(P, String(w), v) || _ && !o(P, String(_), v))
        return null;
      for (const A of y)
        if (!o(P, String(A), v))
          return !1;
      return !0;
    }
    let d, E, R, f, m = _ && !v.includePrerelease && _.semver.prerelease.length ? _.semver : !1, S = w && !v.includePrerelease && w.semver.prerelease.length ? w.semver : !1;
    m && m.prerelease.length === 1 && _.operator === "<" && m.prerelease[0] === 0 && (m = !1);
    for (const P of y) {
      if (f = f || P.operator === ">" || P.operator === ">=", R = R || P.operator === "<" || P.operator === "<=", w) {
        if (S && P.semver.prerelease && P.semver.prerelease.length && P.semver.major === S.major && P.semver.minor === S.minor && P.semver.patch === S.patch && (S = !1), P.operator === ">" || P.operator === ">=") {
          if (d = u(w, P, v), d === P && d !== w)
            return !1;
        } else if (w.operator === ">=" && !P.test(w.semver))
          return !1;
      }
      if (_) {
        if (m && P.semver.prerelease && P.semver.prerelease.length && P.semver.major === m.major && P.semver.minor === m.minor && P.semver.patch === m.patch && (m = !1), P.operator === "<" || P.operator === "<=") {
          if (E = i(_, P, v), E === P && E !== _)
            return !1;
        } else if (_.operator === "<=" && !P.test(_.semver))
          return !1;
      }
      if (!P.operator && (_ || w) && $ !== 0)
        return !1;
    }
    return !(w && R && !_ && $ !== 0 || _ && f && !w && $ !== 0 || S || m);
  }, u = (p, y, v) => {
    if (!p)
      return y;
    const b = c(p.semver, y.semver, v);
    return b > 0 ? p : b < 0 || y.operator === ">" && p.operator === ">=" ? y : p;
  }, i = (p, y, v) => {
    if (!p)
      return y;
    const b = c(p.semver, y.semver, v);
    return b < 0 ? p : b > 0 || y.operator === "<" && p.operator === "<=" ? y : p;
  };
  return Fs = a, Fs;
}
var Vs, zc;
function Rd() {
  if (zc) return Vs;
  zc = 1;
  const e = gt(), r = $t(), h = $e(), o = du(), c = nt(), a = td(), t = rd(), s = nd(), n = sd(), u = id(), i = ad(), p = od(), y = cd(), v = Ae(), b = ud(), w = ld(), _ = Ys(), $ = fd(), d = dd(), E = En(), R = Qs(), f = hu(), m = pu(), S = Zs(), P = ei(), A = mu(), C = hd(), D = pd(), F = Sn(), G = ke(), B = bn(), X = yd(), Q = vd(), x = _d(), M = $d(), K = gd(), j = ti(), O = wd(), q = Ed(), N = Sd(), l = bd(), g = Pd();
  return Vs = {
    parse: c,
    valid: a,
    clean: t,
    inc: s,
    diff: n,
    major: u,
    minor: i,
    patch: p,
    prerelease: y,
    compare: v,
    rcompare: b,
    compareLoose: w,
    compareBuild: _,
    sort: $,
    rsort: d,
    gt: E,
    lt: R,
    eq: f,
    neq: m,
    gte: S,
    lte: P,
    cmp: A,
    coerce: C,
    truncate: D,
    Comparator: F,
    Range: G,
    satisfies: B,
    toComparators: X,
    maxSatisfying: Q,
    minSatisfying: x,
    minVersion: M,
    validRange: K,
    outside: j,
    gtr: O,
    ltr: q,
    intersects: N,
    simplifyRange: l,
    subset: g,
    SemVer: h,
    re: e.re,
    src: e.src,
    tokens: e.t,
    SEMVER_SPEC_VERSION: r.SEMVER_SPEC_VERSION,
    RELEASE_TYPES: r.RELEASE_TYPES,
    compareIdentifiers: o.compareIdentifiers,
    rcompareIdentifiers: o.rcompareIdentifiers
  }, Vs;
}
var yt = { exports: {} }, sn = { exports: {} }, Kc;
function Od() {
  if (Kc) return sn.exports;
  Kc = 1;
  const e = (r, h) => {
    for (const o of Reflect.ownKeys(h))
      Object.defineProperty(r, o, Object.getOwnPropertyDescriptor(h, o));
    return r;
  };
  return sn.exports = e, sn.exports.default = e, sn.exports;
}
var Gc;
function Nd() {
  if (Gc) return yt.exports;
  Gc = 1;
  const e = Od(), r = /* @__PURE__ */ new WeakMap(), h = (o, c = {}) => {
    if (typeof o != "function")
      throw new TypeError("Expected a function");
    let a, t = 0;
    const s = o.displayName || o.name || "<anonymous>", n = function(...u) {
      if (r.set(n, ++t), t === 1)
        a = o.apply(this, u), o = null;
      else if (c.throw === !0)
        throw new Error(`Function \`${s}\` can only be called once`);
      return a;
    };
    return e(n, o), r.set(n, t), n;
  };
  return yt.exports = h, yt.exports.default = h, yt.exports.callCount = (o) => {
    if (!r.has(o))
      throw new Error(`The given function \`${o.name}\` is not wrapped by the \`onetime\` package`);
    return r.get(o);
  }, yt.exports;
}
var an = vt.exports, Hc;
function Id() {
  return Hc || (Hc = 1, (function(e, r) {
    var h = an && an.__classPrivateFieldSet || function(x, M, K, j, O) {
      if (j === "m") throw new TypeError("Private method is not writable");
      if (j === "a" && !O) throw new TypeError("Private accessor was defined without a setter");
      if (typeof M == "function" ? x !== M || !O : !M.has(x)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return j === "a" ? O.call(x, K) : O ? O.value = K : M.set(x, K), K;
    }, o = an && an.__classPrivateFieldGet || function(x, M, K, j) {
      if (K === "a" && !j) throw new TypeError("Private accessor was defined without a getter");
      if (typeof M == "function" ? x !== M || !j : !M.has(x)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return K === "m" ? j : K === "a" ? j.call(x) : j ? j.value : M.get(x);
    }, c, a, t, s, n, u;
    Object.defineProperty(r, "__esModule", { value: !0 });
    const i = Qc, p = _e, y = me, v = Ks, b = gu, w = wu, _ = Pu(), $ = Au(), d = ku(), E = Uu(), R = /* @__PURE__ */ Hl(), f = Qf(), m = ed(), S = Rd(), P = Nd(), A = "aes-256-cbc", C = () => /* @__PURE__ */ Object.create(null), D = (x) => x != null;
    let F = "";
    try {
      delete require.cache[__filename], F = y.dirname((a = (c = e.parent) === null || c === void 0 ? void 0 : c.filename) !== null && a !== void 0 ? a : ".");
    } catch {
    }
    const G = (x, M) => {
      const K = /* @__PURE__ */ new Set([
        "undefined",
        "symbol",
        "function"
      ]), j = typeof M;
      if (K.has(j))
        throw new TypeError(`Setting a value of type \`${j}\` for key \`${x}\` is not allowed as it's not supported by JSON`);
    }, B = "__internal__", X = `${B}.migrations.version`;
    class Q {
      constructor(M = {}) {
        var K;
        t.set(this, void 0), s.set(this, void 0), n.set(this, void 0), u.set(this, {}), this._deserialize = (g) => JSON.parse(g), this._serialize = (g) => JSON.stringify(g, void 0, "	");
        const j = {
          configName: "config",
          fileExtension: "json",
          projectSuffix: "nodejs",
          clearInvalidConfig: !1,
          accessPropertiesByDotNotation: !0,
          configFileMode: 438,
          ...M
        }, O = P(() => {
          const g = $.sync({ cwd: F }), T = g && JSON.parse(p.readFileSync(g, "utf8"));
          return T ?? {};
        });
        if (!j.cwd) {
          if (j.projectName || (j.projectName = O().name), !j.projectName)
            throw new Error("Project name could not be inferred. Please specify the `projectName` option.");
          j.cwd = d(j.projectName, { suffix: j.projectSuffix }).config;
        }
        if (h(this, n, j, "f"), j.schema) {
          if (typeof j.schema != "object")
            throw new TypeError("The `schema` option must be an object.");
          const g = new R.default({
            allErrors: !0,
            useDefaults: !0
          });
          (0, f.default)(g);
          const T = {
            type: "object",
            properties: j.schema
          };
          h(this, t, g.compile(T), "f");
          for (const [U, z] of Object.entries(j.schema))
            z != null && z.default && (o(this, u, "f")[U] = z.default);
        }
        j.defaults && h(this, u, {
          ...o(this, u, "f"),
          ...j.defaults
        }, "f"), j.serialize && (this._serialize = j.serialize), j.deserialize && (this._deserialize = j.deserialize), this.events = new w.EventEmitter(), h(this, s, j.encryptionKey, "f");
        const q = j.fileExtension ? `.${j.fileExtension}` : "";
        this.path = y.resolve(j.cwd, `${(K = j.configName) !== null && K !== void 0 ? K : "config"}${q}`);
        const N = this.store, l = Object.assign(C(), j.defaults, N);
        this._validate(l);
        try {
          b.deepEqual(N, l);
        } catch {
          this.store = l;
        }
        if (j.watch && this._watch(), j.migrations) {
          if (j.projectVersion || (j.projectVersion = O().version), !j.projectVersion)
            throw new Error("Project version could not be inferred. Please specify the `projectVersion` option.");
          this._migrate(j.migrations, j.projectVersion, j.beforeEachMigration);
        }
      }
      get(M, K) {
        if (o(this, n, "f").accessPropertiesByDotNotation)
          return this._get(M, K);
        const { store: j } = this;
        return M in j ? j[M] : K;
      }
      set(M, K) {
        if (typeof M != "string" && typeof M != "object")
          throw new TypeError(`Expected \`key\` to be of type \`string\` or \`object\`, got ${typeof M}`);
        if (typeof M != "object" && K === void 0)
          throw new TypeError("Use `delete()` to clear values");
        if (this._containsReservedKey(M))
          throw new TypeError(`Please don't use the ${B} key, as it's used to manage this module internal operations.`);
        const { store: j } = this, O = (q, N) => {
          G(q, N), o(this, n, "f").accessPropertiesByDotNotation ? _.set(j, q, N) : j[q] = N;
        };
        if (typeof M == "object") {
          const q = M;
          for (const [N, l] of Object.entries(q))
            O(N, l);
        } else
          O(M, K);
        this.store = j;
      }
      /**
          Check if an item exists.
      
          @param key - The key of the item to check.
          */
      has(M) {
        return o(this, n, "f").accessPropertiesByDotNotation ? _.has(this.store, M) : M in this.store;
      }
      /**
          Reset items to their default values, as defined by the `defaults` or `schema` option.
      
          @see `clear()` to reset all items.
      
          @param keys - The keys of the items to reset.
          */
      reset(...M) {
        for (const K of M)
          D(o(this, u, "f")[K]) && this.set(K, o(this, u, "f")[K]);
      }
      /**
          Delete an item.
      
          @param key - The key of the item to delete.
          */
      delete(M) {
        const { store: K } = this;
        o(this, n, "f").accessPropertiesByDotNotation ? _.delete(K, M) : delete K[M], this.store = K;
      }
      /**
          Delete all items.
      
          This resets known items to their default values, if defined by the `defaults` or `schema` option.
          */
      clear() {
        this.store = C();
        for (const M of Object.keys(o(this, u, "f")))
          this.reset(M);
      }
      /**
          Watches the given `key`, calling `callback` on any changes.
      
          @param key - The key wo watch.
          @param callback - A callback function that is called on any changes. When a `key` is first set `oldValue` will be `undefined`, and when a key is deleted `newValue` will be `undefined`.
          @returns A function, that when called, will unsubscribe.
          */
      onDidChange(M, K) {
        if (typeof M != "string")
          throw new TypeError(`Expected \`key\` to be of type \`string\`, got ${typeof M}`);
        if (typeof K != "function")
          throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof K}`);
        return this._handleChange(() => this.get(M), K);
      }
      /**
          Watches the whole config object, calling `callback` on any changes.
      
          @param callback - A callback function that is called on any changes. When a `key` is first set `oldValue` will be `undefined`, and when a key is deleted `newValue` will be `undefined`.
          @returns A function, that when called, will unsubscribe.
          */
      onDidAnyChange(M) {
        if (typeof M != "function")
          throw new TypeError(`Expected \`callback\` to be of type \`function\`, got ${typeof M}`);
        return this._handleChange(() => this.store, M);
      }
      get size() {
        return Object.keys(this.store).length;
      }
      get store() {
        try {
          const M = p.readFileSync(this.path, o(this, s, "f") ? null : "utf8"), K = this._encryptData(M), j = this._deserialize(K);
          return this._validate(j), Object.assign(C(), j);
        } catch (M) {
          if ((M == null ? void 0 : M.code) === "ENOENT")
            return this._ensureDirectory(), C();
          if (o(this, n, "f").clearInvalidConfig && M.name === "SyntaxError")
            return C();
          throw M;
        }
      }
      set store(M) {
        this._ensureDirectory(), this._validate(M), this._write(M), this.events.emit("change");
      }
      *[(t = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap(), Symbol.iterator)]() {
        for (const [M, K] of Object.entries(this.store))
          yield [M, K];
      }
      _encryptData(M) {
        if (!o(this, s, "f"))
          return M.toString();
        try {
          if (o(this, s, "f"))
            try {
              if (M.slice(16, 17).toString() === ":") {
                const K = M.slice(0, 16), j = v.pbkdf2Sync(o(this, s, "f"), K.toString(), 1e4, 32, "sha512"), O = v.createDecipheriv(A, j, K);
                M = Buffer.concat([O.update(Buffer.from(M.slice(17))), O.final()]).toString("utf8");
              } else {
                const K = v.createDecipher(A, o(this, s, "f"));
                M = Buffer.concat([K.update(Buffer.from(M)), K.final()]).toString("utf8");
              }
            } catch {
            }
        } catch {
        }
        return M.toString();
      }
      _handleChange(M, K) {
        let j = M();
        const O = () => {
          const q = j, N = M();
          (0, i.isDeepStrictEqual)(N, q) || (j = N, K.call(this, N, q));
        };
        return this.events.on("change", O), () => this.events.removeListener("change", O);
      }
      _validate(M) {
        if (!o(this, t, "f") || o(this, t, "f").call(this, M) || !o(this, t, "f").errors)
          return;
        const j = o(this, t, "f").errors.map(({ instancePath: O, message: q = "" }) => `\`${O.slice(1)}\` ${q}`);
        throw new Error("Config schema violation: " + j.join("; "));
      }
      _ensureDirectory() {
        p.mkdirSync(y.dirname(this.path), { recursive: !0 });
      }
      _write(M) {
        let K = this._serialize(M);
        if (o(this, s, "f")) {
          const j = v.randomBytes(16), O = v.pbkdf2Sync(o(this, s, "f"), j.toString(), 1e4, 32, "sha512"), q = v.createCipheriv(A, O, j);
          K = Buffer.concat([j, Buffer.from(":"), q.update(Buffer.from(K)), q.final()]);
        }
        if (process.env.SNAP)
          p.writeFileSync(this.path, K, { mode: o(this, n, "f").configFileMode });
        else
          try {
            E.writeFileSync(this.path, K, { mode: o(this, n, "f").configFileMode });
          } catch (j) {
            if ((j == null ? void 0 : j.code) === "EXDEV") {
              p.writeFileSync(this.path, K, { mode: o(this, n, "f").configFileMode });
              return;
            }
            throw j;
          }
      }
      _watch() {
        this._ensureDirectory(), p.existsSync(this.path) || this._write(C()), process.platform === "win32" ? p.watch(this.path, { persistent: !1 }, m(() => {
          this.events.emit("change");
        }, { wait: 100 })) : p.watchFile(this.path, { persistent: !1 }, m(() => {
          this.events.emit("change");
        }, { wait: 5e3 }));
      }
      _migrate(M, K, j) {
        let O = this._get(X, "0.0.0");
        const q = Object.keys(M).filter((l) => this._shouldPerformMigration(l, O, K));
        let N = { ...this.store };
        for (const l of q)
          try {
            j && j(this, {
              fromVersion: O,
              toVersion: l,
              finalVersion: K,
              versions: q
            });
            const g = M[l];
            g(this), this._set(X, l), O = l, N = { ...this.store };
          } catch (g) {
            throw this.store = N, new Error(`Something went wrong during the migration! Changes applied to the store until this failed migration will be restored. ${g}`);
          }
        (this._isVersionInRangeFormat(O) || !S.eq(O, K)) && this._set(X, K);
      }
      _containsReservedKey(M) {
        return typeof M == "object" && Object.keys(M)[0] === B ? !0 : typeof M != "string" ? !1 : o(this, n, "f").accessPropertiesByDotNotation ? !!M.startsWith(`${B}.`) : !1;
      }
      _isVersionInRangeFormat(M) {
        return S.clean(M) === null;
      }
      _shouldPerformMigration(M, K, j) {
        return this._isVersionInRangeFormat(M) ? K !== "0.0.0" && S.satisfies(K, M) ? !1 : S.satisfies(j, M) : !(S.lte(M, K) || S.gt(M, j));
      }
      _get(M, K) {
        return _.get(this.store, M, K);
      }
      _set(M, K) {
        const { store: j } = this;
        _.set(j, M, K), this.store = j;
      }
    }
    r.default = Q, e.exports = Q, e.exports.default = Q;
  })(vt, vt.exports)), vt.exports;
}
var Us, xc;
function Td() {
  if (xc) return Us;
  xc = 1;
  const e = me, { app: r, ipcMain: h, ipcRenderer: o, shell: c } = yu, a = Id();
  let t = !1;
  const s = () => {
    if (!h || !r)
      throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
    const u = {
      defaultCwd: r.getPath("userData"),
      appVersion: r.getVersion()
    };
    return t || (h.on("electron-store-get-data", (i) => {
      i.returnValue = u;
    }), t = !0), u;
  };
  class n extends a {
    constructor(i) {
      let p, y;
      if (o) {
        const v = o.sendSync("electron-store-get-data");
        if (!v)
          throw new Error("Electron Store: You need to call `.initRenderer()` from the main process.");
        ({ defaultCwd: p, appVersion: y } = v);
      } else h && r && ({ defaultCwd: p, appVersion: y } = s());
      i = {
        name: "config",
        ...i
      }, i.projectVersion || (i.projectVersion = y), i.cwd ? i.cwd = e.isAbsolute(i.cwd) ? i.cwd : e.join(p, i.cwd) : i.cwd = p, i.configName = i.name, delete i.name, super(i);
    }
    static initRenderer() {
      s();
    }
    async openInEditor() {
      const i = await c.openPath(this.path);
      if (i)
        throw new Error(i);
    }
  }
  return Us = n, Us;
}
var jd = /* @__PURE__ */ Td();
const Ad = /* @__PURE__ */ Su(jd);
var on = { exports: {} }, kd = on.exports, Bc;
function qd() {
  return Bc || (Bc = 1, (function(e, r) {
    (function(h, o) {
      e.exports = o(ri, Ks);
    })(kd, function(h, o) {
      return (function(c) {
        function a(s) {
          if (t[s]) return t[s].exports;
          var n = t[s] = { exports: {}, id: s, loaded: !1 };
          return c[s].call(n.exports, n, n.exports, a), n.loaded = !0, n.exports;
        }
        var t = {};
        return a.m = c, a.c = t, a.p = "", a(0);
      })([function(c, a, t) {
        c.exports = t(34);
      }, function(c, a, t) {
        var s = t(29)("wks"), n = t(33), u = t(2).Symbol, i = typeof u == "function", p = c.exports = function(y) {
          return s[y] || (s[y] = i && u[y] || (i ? u : n)("Symbol." + y));
        };
        p.store = s;
      }, function(c, a) {
        var t = c.exports = typeof window < "u" && window.Math == Math ? window : typeof self < "u" && self.Math == Math ? self : Function("return this")();
        typeof __g == "number" && (__g = t);
      }, function(c, a, t) {
        var s = t(9);
        c.exports = function(n) {
          if (!s(n)) throw TypeError(n + " is not an object!");
          return n;
        };
      }, function(c, a, t) {
        c.exports = !t(24)(function() {
          return Object.defineProperty({}, "a", { get: function() {
            return 7;
          } }).a != 7;
        });
      }, function(c, a, t) {
        var s = t(12), n = t(17);
        c.exports = t(4) ? function(u, i, p) {
          return s.f(u, i, n(1, p));
        } : function(u, i, p) {
          return u[i] = p, u;
        };
      }, function(c, a) {
        var t = c.exports = { version: "2.4.0" };
        typeof __e == "number" && (__e = t);
      }, function(c, a, t) {
        var s = t(14);
        c.exports = function(n, u, i) {
          if (s(n), u === void 0) return n;
          switch (i) {
            case 1:
              return function(p) {
                return n.call(u, p);
              };
            case 2:
              return function(p, y) {
                return n.call(u, p, y);
              };
            case 3:
              return function(p, y, v) {
                return n.call(u, p, y, v);
              };
          }
          return function() {
            return n.apply(u, arguments);
          };
        };
      }, function(c, a) {
        var t = {}.hasOwnProperty;
        c.exports = function(s, n) {
          return t.call(s, n);
        };
      }, function(c, a) {
        c.exports = function(t) {
          return typeof t == "object" ? t !== null : typeof t == "function";
        };
      }, function(c, a) {
        c.exports = {};
      }, function(c, a) {
        var t = {}.toString;
        c.exports = function(s) {
          return t.call(s).slice(8, -1);
        };
      }, function(c, a, t) {
        var s = t(3), n = t(26), u = t(32), i = Object.defineProperty;
        a.f = t(4) ? Object.defineProperty : function(p, y, v) {
          if (s(p), y = u(y, !0), s(v), n) try {
            return i(p, y, v);
          } catch {
          }
          if ("get" in v || "set" in v) throw TypeError("Accessors not supported!");
          return "value" in v && (p[y] = v.value), p;
        };
      }, function(c, a, t) {
        var s = t(42), n = t(15);
        c.exports = function(u) {
          return s(n(u));
        };
      }, function(c, a) {
        c.exports = function(t) {
          if (typeof t != "function") throw TypeError(t + " is not a function!");
          return t;
        };
      }, function(c, a) {
        c.exports = function(t) {
          if (t == null) throw TypeError("Can't call method on  " + t);
          return t;
        };
      }, function(c, a, t) {
        var s = t(9), n = t(2).document, u = s(n) && s(n.createElement);
        c.exports = function(i) {
          return u ? n.createElement(i) : {};
        };
      }, function(c, a) {
        c.exports = function(t, s) {
          return { enumerable: !(1 & t), configurable: !(2 & t), writable: !(4 & t), value: s };
        };
      }, function(c, a, t) {
        var s = t(12).f, n = t(8), u = t(1)("toStringTag");
        c.exports = function(i, p, y) {
          i && !n(i = y ? i : i.prototype, u) && s(i, u, { configurable: !0, value: p });
        };
      }, function(c, a, t) {
        var s = t(29)("keys"), n = t(33);
        c.exports = function(u) {
          return s[u] || (s[u] = n(u));
        };
      }, function(c, a) {
        var t = Math.ceil, s = Math.floor;
        c.exports = function(n) {
          return isNaN(n = +n) ? 0 : (n > 0 ? s : t)(n);
        };
      }, function(c, a, t) {
        var s = t(11), n = t(1)("toStringTag"), u = s(/* @__PURE__ */ (function() {
          return arguments;
        })()) == "Arguments", i = function(p, y) {
          try {
            return p[y];
          } catch {
          }
        };
        c.exports = function(p) {
          var y, v, b;
          return p === void 0 ? "Undefined" : p === null ? "Null" : typeof (v = i(y = Object(p), n)) == "string" ? v : u ? s(y) : (b = s(y)) == "Object" && typeof y.callee == "function" ? "Arguments" : b;
        };
      }, function(c, a) {
        c.exports = "constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",");
      }, function(c, a, t) {
        var s = t(2), n = t(6), u = t(7), i = t(5), p = "prototype", y = function(v, b, w) {
          var _, $, d, E = v & y.F, R = v & y.G, f = v & y.S, m = v & y.P, S = v & y.B, P = v & y.W, A = R ? n : n[b] || (n[b] = {}), C = A[p], D = R ? s : f ? s[b] : (s[b] || {})[p];
          R && (w = b);
          for (_ in w) $ = !E && D && D[_] !== void 0, $ && _ in A || (d = $ ? D[_] : w[_], A[_] = R && typeof D[_] != "function" ? w[_] : S && $ ? u(d, s) : P && D[_] == d ? (function(F) {
            var G = function(B, X, Q) {
              if (this instanceof F) {
                switch (arguments.length) {
                  case 0:
                    return new F();
                  case 1:
                    return new F(B);
                  case 2:
                    return new F(B, X);
                }
                return new F(B, X, Q);
              }
              return F.apply(this, arguments);
            };
            return G[p] = F[p], G;
          })(d) : m && typeof d == "function" ? u(Function.call, d) : d, m && ((A.virtual || (A.virtual = {}))[_] = d, v & y.R && C && !C[_] && i(C, _, d)));
        };
        y.F = 1, y.G = 2, y.S = 4, y.P = 8, y.B = 16, y.W = 32, y.U = 64, y.R = 128, c.exports = y;
      }, function(c, a) {
        c.exports = function(t) {
          try {
            return !!t();
          } catch {
            return !0;
          }
        };
      }, function(c, a, t) {
        c.exports = t(2).document && document.documentElement;
      }, function(c, a, t) {
        c.exports = !t(4) && !t(24)(function() {
          return Object.defineProperty(t(16)("div"), "a", { get: function() {
            return 7;
          } }).a != 7;
        });
      }, function(c, a, t) {
        var s = t(28), n = t(23), u = t(57), i = t(5), p = t(8), y = t(10), v = t(45), b = t(18), w = t(52), _ = t(1)("iterator"), $ = !([].keys && "next" in [].keys()), d = "@@iterator", E = "keys", R = "values", f = function() {
          return this;
        };
        c.exports = function(m, S, P, A, C, D, F) {
          v(P, S, A);
          var G, B, X, Q = function(g) {
            if (!$ && g in j) return j[g];
            switch (g) {
              case E:
                return function() {
                  return new P(this, g);
                };
              case R:
                return function() {
                  return new P(this, g);
                };
            }
            return function() {
              return new P(this, g);
            };
          }, x = S + " Iterator", M = C == R, K = !1, j = m.prototype, O = j[_] || j[d] || C && j[C], q = O || Q(C), N = C ? M ? Q("entries") : q : void 0, l = S == "Array" && j.entries || O;
          if (l && (X = w(l.call(new m())), X !== Object.prototype && (b(X, x, !0), s || p(X, _) || i(X, _, f))), M && O && O.name !== R && (K = !0, q = function() {
            return O.call(this);
          }), s && !F || !$ && !K && j[_] || i(j, _, q), y[S] = q, y[x] = f, C) if (G = { values: M ? q : Q(R), keys: D ? q : Q(E), entries: N }, F) for (B in G) B in j || u(j, B, G[B]);
          else n(n.P + n.F * ($ || K), S, G);
          return G;
        };
      }, function(c, a) {
        c.exports = !0;
      }, function(c, a, t) {
        var s = t(2), n = "__core-js_shared__", u = s[n] || (s[n] = {});
        c.exports = function(i) {
          return u[i] || (u[i] = {});
        };
      }, function(c, a, t) {
        var s, n, u, i = t(7), p = t(41), y = t(25), v = t(16), b = t(2), w = b.process, _ = b.setImmediate, $ = b.clearImmediate, d = b.MessageChannel, E = 0, R = {}, f = "onreadystatechange", m = function() {
          var P = +this;
          if (R.hasOwnProperty(P)) {
            var A = R[P];
            delete R[P], A();
          }
        }, S = function(P) {
          m.call(P.data);
        };
        _ && $ || (_ = function(P) {
          for (var A = [], C = 1; arguments.length > C; ) A.push(arguments[C++]);
          return R[++E] = function() {
            p(typeof P == "function" ? P : Function(P), A);
          }, s(E), E;
        }, $ = function(P) {
          delete R[P];
        }, t(11)(w) == "process" ? s = function(P) {
          w.nextTick(i(m, P, 1));
        } : d ? (n = new d(), u = n.port2, n.port1.onmessage = S, s = i(u.postMessage, u, 1)) : b.addEventListener && typeof postMessage == "function" && !b.importScripts ? (s = function(P) {
          b.postMessage(P + "", "*");
        }, b.addEventListener("message", S, !1)) : s = f in v("script") ? function(P) {
          y.appendChild(v("script"))[f] = function() {
            y.removeChild(this), m.call(P);
          };
        } : function(P) {
          setTimeout(i(m, P, 1), 0);
        }), c.exports = { set: _, clear: $ };
      }, function(c, a, t) {
        var s = t(20), n = Math.min;
        c.exports = function(u) {
          return u > 0 ? n(s(u), 9007199254740991) : 0;
        };
      }, function(c, a, t) {
        var s = t(9);
        c.exports = function(n, u) {
          if (!s(n)) return n;
          var i, p;
          if (u && typeof (i = n.toString) == "function" && !s(p = i.call(n)) || typeof (i = n.valueOf) == "function" && !s(p = i.call(n)) || !u && typeof (i = n.toString) == "function" && !s(p = i.call(n))) return p;
          throw TypeError("Can't convert object to primitive value");
        };
      }, function(c, a) {
        var t = 0, s = Math.random();
        c.exports = function(n) {
          return "Symbol(".concat(n === void 0 ? "" : n, ")_", (++t + s).toString(36));
        };
      }, function(c, a, t) {
        function s(f) {
          return f && f.__esModule ? f : { default: f };
        }
        function n() {
          return process.platform !== "win32" ? "" : process.arch === "ia32" && process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432") ? "mixed" : "native";
        }
        function u(f) {
          return (0, _.createHash)("sha256").update(f).digest("hex");
        }
        function i(f) {
          switch (d) {
            case "darwin":
              return f.split("IOPlatformUUID")[1].split(`
`)[0].replace(/\=|\s+|\"/gi, "").toLowerCase();
            case "win32":
              return f.toString().split("REG_SZ")[1].replace(/\r+|\n+|\s+/gi, "").toLowerCase();
            case "linux":
              return f.toString().replace(/\r+|\n+|\s+/gi, "").toLowerCase();
            case "freebsd":
              return f.toString().replace(/\r+|\n+|\s+/gi, "").toLowerCase();
            default:
              throw new Error("Unsupported platform: " + process.platform);
          }
        }
        function p(f) {
          var m = i((0, w.execSync)(R[d]).toString());
          return f ? m : u(m);
        }
        function y(f) {
          return new b.default(function(m, S) {
            return (0, w.exec)(R[d], {}, function(P, A, C) {
              if (P) return S(new Error("Error while obtaining machine id: " + P.stack));
              var D = i(A.toString());
              return m(f ? D : u(D));
            });
          });
        }
        Object.defineProperty(a, "__esModule", { value: !0 });
        var v = t(35), b = s(v);
        a.machineIdSync = p, a.machineId = y;
        var w = t(70), _ = t(71), $ = process, d = $.platform, E = { native: "%windir%\\System32", mixed: "%windir%\\sysnative\\cmd.exe /c %windir%\\System32" }, R = { darwin: "ioreg -rd1 -c IOPlatformExpertDevice", win32: E[n()] + "\\REG.exe QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid", linux: "( cat /var/lib/dbus/machine-id /etc/machine-id 2> /dev/null || hostname ) | head -n 1 || :", freebsd: "kenv -q smbios.system.uuid || sysctl -n kern.hostuuid" };
      }, function(c, a, t) {
        c.exports = { default: t(36), __esModule: !0 };
      }, function(c, a, t) {
        t(66), t(68), t(69), t(67), c.exports = t(6).Promise;
      }, function(c, a) {
        c.exports = function() {
        };
      }, function(c, a) {
        c.exports = function(t, s, n, u) {
          if (!(t instanceof s) || u !== void 0 && u in t) throw TypeError(n + ": incorrect invocation!");
          return t;
        };
      }, function(c, a, t) {
        var s = t(13), n = t(31), u = t(62);
        c.exports = function(i) {
          return function(p, y, v) {
            var b, w = s(p), _ = n(w.length), $ = u(v, _);
            if (i && y != y) {
              for (; _ > $; ) if (b = w[$++], b != b) return !0;
            } else for (; _ > $; $++) if ((i || $ in w) && w[$] === y) return i || $ || 0;
            return !i && -1;
          };
        };
      }, function(c, w, t) {
        var s = t(7), n = t(44), u = t(43), i = t(3), p = t(31), y = t(64), v = {}, b = {}, w = c.exports = function(_, $, d, E, R) {
          var f, m, S, P, A = R ? function() {
            return _;
          } : y(_), C = s(d, E, $ ? 2 : 1), D = 0;
          if (typeof A != "function") throw TypeError(_ + " is not iterable!");
          if (u(A)) {
            for (f = p(_.length); f > D; D++) if (P = $ ? C(i(m = _[D])[0], m[1]) : C(_[D]), P === v || P === b) return P;
          } else for (S = A.call(_); !(m = S.next()).done; ) if (P = n(S, C, m.value, $), P === v || P === b) return P;
        };
        w.BREAK = v, w.RETURN = b;
      }, function(c, a) {
        c.exports = function(t, s, n) {
          var u = n === void 0;
          switch (s.length) {
            case 0:
              return u ? t() : t.call(n);
            case 1:
              return u ? t(s[0]) : t.call(n, s[0]);
            case 2:
              return u ? t(s[0], s[1]) : t.call(n, s[0], s[1]);
            case 3:
              return u ? t(s[0], s[1], s[2]) : t.call(n, s[0], s[1], s[2]);
            case 4:
              return u ? t(s[0], s[1], s[2], s[3]) : t.call(n, s[0], s[1], s[2], s[3]);
          }
          return t.apply(n, s);
        };
      }, function(c, a, t) {
        var s = t(11);
        c.exports = Object("z").propertyIsEnumerable(0) ? Object : function(n) {
          return s(n) == "String" ? n.split("") : Object(n);
        };
      }, function(c, a, t) {
        var s = t(10), n = t(1)("iterator"), u = Array.prototype;
        c.exports = function(i) {
          return i !== void 0 && (s.Array === i || u[n] === i);
        };
      }, function(c, a, t) {
        var s = t(3);
        c.exports = function(n, u, i, p) {
          try {
            return p ? u(s(i)[0], i[1]) : u(i);
          } catch (v) {
            var y = n.return;
            throw y !== void 0 && s(y.call(n)), v;
          }
        };
      }, function(c, a, t) {
        var s = t(49), n = t(17), u = t(18), i = {};
        t(5)(i, t(1)("iterator"), function() {
          return this;
        }), c.exports = function(p, y, v) {
          p.prototype = s(i, { next: n(1, v) }), u(p, y + " Iterator");
        };
      }, function(c, a, t) {
        var s = t(1)("iterator"), n = !1;
        try {
          var u = [7][s]();
          u.return = function() {
            n = !0;
          }, Array.from(u, function() {
            throw 2;
          });
        } catch {
        }
        c.exports = function(i, p) {
          if (!p && !n) return !1;
          var y = !1;
          try {
            var v = [7], b = v[s]();
            b.next = function() {
              return { done: y = !0 };
            }, v[s] = function() {
              return b;
            }, i(v);
          } catch {
          }
          return y;
        };
      }, function(c, a) {
        c.exports = function(t, s) {
          return { value: s, done: !!t };
        };
      }, function(c, a, t) {
        var s = t(2), n = t(30).set, u = s.MutationObserver || s.WebKitMutationObserver, i = s.process, p = s.Promise, y = t(11)(i) == "process";
        c.exports = function() {
          var v, b, w, _ = function() {
            var R, f;
            for (y && (R = i.domain) && R.exit(); v; ) {
              f = v.fn, v = v.next;
              try {
                f();
              } catch (m) {
                throw v ? w() : b = void 0, m;
              }
            }
            b = void 0, R && R.enter();
          };
          if (y) w = function() {
            i.nextTick(_);
          };
          else if (u) {
            var $ = !0, d = document.createTextNode("");
            new u(_).observe(d, { characterData: !0 }), w = function() {
              d.data = $ = !$;
            };
          } else if (p && p.resolve) {
            var E = p.resolve();
            w = function() {
              E.then(_);
            };
          } else w = function() {
            n.call(s, _);
          };
          return function(R) {
            var f = { fn: R, next: void 0 };
            b && (b.next = f), v || (v = f, w()), b = f;
          };
        };
      }, function(c, a, t) {
        var s = t(3), n = t(50), u = t(22), i = t(19)("IE_PROTO"), p = function() {
        }, y = "prototype", v = function() {
          var b, w = t(16)("iframe"), _ = u.length, $ = ">";
          for (w.style.display = "none", t(25).appendChild(w), w.src = "javascript:", b = w.contentWindow.document, b.open(), b.write("<script>document.F=Object<\/script" + $), b.close(), v = b.F; _--; ) delete v[y][u[_]];
          return v();
        };
        c.exports = Object.create || function(b, w) {
          var _;
          return b !== null ? (p[y] = s(b), _ = new p(), p[y] = null, _[i] = b) : _ = v(), w === void 0 ? _ : n(_, w);
        };
      }, function(c, a, t) {
        var s = t(12), n = t(3), u = t(54);
        c.exports = t(4) ? Object.defineProperties : function(i, p) {
          n(i);
          for (var y, v = u(p), b = v.length, w = 0; b > w; ) s.f(i, y = v[w++], p[y]);
          return i;
        };
      }, function(c, a, t) {
        var s = t(55), n = t(17), u = t(13), i = t(32), p = t(8), y = t(26), v = Object.getOwnPropertyDescriptor;
        a.f = t(4) ? v : function(b, w) {
          if (b = u(b), w = i(w, !0), y) try {
            return v(b, w);
          } catch {
          }
          if (p(b, w)) return n(!s.f.call(b, w), b[w]);
        };
      }, function(c, a, t) {
        var s = t(8), n = t(63), u = t(19)("IE_PROTO"), i = Object.prototype;
        c.exports = Object.getPrototypeOf || function(p) {
          return p = n(p), s(p, u) ? p[u] : typeof p.constructor == "function" && p instanceof p.constructor ? p.constructor.prototype : p instanceof Object ? i : null;
        };
      }, function(c, a, t) {
        var s = t(8), n = t(13), u = t(39)(!1), i = t(19)("IE_PROTO");
        c.exports = function(p, y) {
          var v, b = n(p), w = 0, _ = [];
          for (v in b) v != i && s(b, v) && _.push(v);
          for (; y.length > w; ) s(b, v = y[w++]) && (~u(_, v) || _.push(v));
          return _;
        };
      }, function(c, a, t) {
        var s = t(53), n = t(22);
        c.exports = Object.keys || function(u) {
          return s(u, n);
        };
      }, function(c, a) {
        a.f = {}.propertyIsEnumerable;
      }, function(c, a, t) {
        var s = t(5);
        c.exports = function(n, u, i) {
          for (var p in u) i && n[p] ? n[p] = u[p] : s(n, p, u[p]);
          return n;
        };
      }, function(c, a, t) {
        c.exports = t(5);
      }, function(c, a, t) {
        var s = t(9), n = t(3), u = function(i, p) {
          if (n(i), !s(p) && p !== null) throw TypeError(p + ": can't set as prototype!");
        };
        c.exports = { set: Object.setPrototypeOf || ("__proto__" in {} ? (function(i, p, y) {
          try {
            y = t(7)(Function.call, t(51).f(Object.prototype, "__proto__").set, 2), y(i, []), p = !(i instanceof Array);
          } catch {
            p = !0;
          }
          return function(v, b) {
            return u(v, b), p ? v.__proto__ = b : y(v, b), v;
          };
        })({}, !1) : void 0), check: u };
      }, function(c, a, t) {
        var s = t(2), n = t(6), u = t(12), i = t(4), p = t(1)("species");
        c.exports = function(y) {
          var v = typeof n[y] == "function" ? n[y] : s[y];
          i && v && !v[p] && u.f(v, p, { configurable: !0, get: function() {
            return this;
          } });
        };
      }, function(c, a, t) {
        var s = t(3), n = t(14), u = t(1)("species");
        c.exports = function(i, p) {
          var y, v = s(i).constructor;
          return v === void 0 || (y = s(v)[u]) == null ? p : n(y);
        };
      }, function(c, a, t) {
        var s = t(20), n = t(15);
        c.exports = function(u) {
          return function(i, p) {
            var y, v, b = String(n(i)), w = s(p), _ = b.length;
            return w < 0 || w >= _ ? u ? "" : void 0 : (y = b.charCodeAt(w), y < 55296 || y > 56319 || w + 1 === _ || (v = b.charCodeAt(w + 1)) < 56320 || v > 57343 ? u ? b.charAt(w) : y : u ? b.slice(w, w + 2) : (y - 55296 << 10) + (v - 56320) + 65536);
          };
        };
      }, function(c, a, t) {
        var s = t(20), n = Math.max, u = Math.min;
        c.exports = function(i, p) {
          return i = s(i), i < 0 ? n(i + p, 0) : u(i, p);
        };
      }, function(c, a, t) {
        var s = t(15);
        c.exports = function(n) {
          return Object(s(n));
        };
      }, function(c, a, t) {
        var s = t(21), n = t(1)("iterator"), u = t(10);
        c.exports = t(6).getIteratorMethod = function(i) {
          if (i != null) return i[n] || i["@@iterator"] || u[s(i)];
        };
      }, function(c, a, t) {
        var s = t(37), n = t(47), u = t(10), i = t(13);
        c.exports = t(27)(Array, "Array", function(p, y) {
          this._t = i(p), this._i = 0, this._k = y;
        }, function() {
          var p = this._t, y = this._k, v = this._i++;
          return !p || v >= p.length ? (this._t = void 0, n(1)) : y == "keys" ? n(0, v) : y == "values" ? n(0, p[v]) : n(0, [v, p[v]]);
        }, "values"), u.Arguments = u.Array, s("keys"), s("values"), s("entries");
      }, function(c, a) {
      }, function(c, a, t) {
        var s, n, u, i = t(28), p = t(2), y = t(7), v = t(21), b = t(23), w = t(9), _ = (t(3), t(14)), $ = t(38), d = t(40), E = (t(58).set, t(60)), R = t(30).set, f = t(48)(), m = "Promise", S = p.TypeError, A = p.process, P = p[m], A = p.process, C = v(A) == "process", D = function() {
        }, F = !!(function() {
          try {
            var l = P.resolve(1), g = (l.constructor = {})[t(1)("species")] = function(T) {
              T(D, D);
            };
            return (C || typeof PromiseRejectionEvent == "function") && l.then(D) instanceof g;
          } catch {
          }
        })(), G = function(l, g) {
          return l === g || l === P && g === u;
        }, B = function(l) {
          var g;
          return !(!w(l) || typeof (g = l.then) != "function") && g;
        }, X = function(l) {
          return G(P, l) ? new Q(l) : new n(l);
        }, Q = n = function(l) {
          var g, T;
          this.promise = new l(function(U, z) {
            if (g !== void 0 || T !== void 0) throw S("Bad Promise constructor");
            g = U, T = z;
          }), this.resolve = _(g), this.reject = _(T);
        }, x = function(l) {
          try {
            l();
          } catch (g) {
            return { error: g };
          }
        }, M = function(l, g) {
          if (!l._n) {
            l._n = !0;
            var T = l._c;
            f(function() {
              for (var U = l._v, z = l._s == 1, J = 0, Y = function(I) {
                var k, L, V = z ? I.ok : I.fail, H = I.resolve, W = I.reject, Z = I.domain;
                try {
                  V ? (z || (l._h == 2 && O(l), l._h = 1), V === !0 ? k = U : (Z && Z.enter(), k = V(U), Z && Z.exit()), k === I.promise ? W(S("Promise-chain cycle")) : (L = B(k)) ? L.call(k, H, W) : H(k)) : W(U);
                } catch (de) {
                  W(de);
                }
              }; T.length > J; ) Y(T[J++]);
              l._c = [], l._n = !1, g && !l._h && K(l);
            });
          }
        }, K = function(l) {
          R.call(p, function() {
            var g, T, U, z = l._v;
            if (j(l) && (g = x(function() {
              C ? A.emit("unhandledRejection", z, l) : (T = p.onunhandledrejection) ? T({ promise: l, reason: z }) : (U = p.console) && U.error && U.error("Unhandled promise rejection", z);
            }), l._h = C || j(l) ? 2 : 1), l._a = void 0, g) throw g.error;
          });
        }, j = function(l) {
          if (l._h == 1) return !1;
          for (var g, T = l._a || l._c, U = 0; T.length > U; ) if (g = T[U++], g.fail || !j(g.promise)) return !1;
          return !0;
        }, O = function(l) {
          R.call(p, function() {
            var g;
            C ? A.emit("rejectionHandled", l) : (g = p.onrejectionhandled) && g({ promise: l, reason: l._v });
          });
        }, q = function(l) {
          var g = this;
          g._d || (g._d = !0, g = g._w || g, g._v = l, g._s = 2, g._a || (g._a = g._c.slice()), M(g, !0));
        }, N = function(l) {
          var g, T = this;
          if (!T._d) {
            T._d = !0, T = T._w || T;
            try {
              if (T === l) throw S("Promise can't be resolved itself");
              (g = B(l)) ? f(function() {
                var U = { _w: T, _d: !1 };
                try {
                  g.call(l, y(N, U, 1), y(q, U, 1));
                } catch (z) {
                  q.call(U, z);
                }
              }) : (T._v = l, T._s = 1, M(T, !1));
            } catch (U) {
              q.call({ _w: T, _d: !1 }, U);
            }
          }
        };
        F || (P = function(l) {
          $(this, P, m, "_h"), _(l), s.call(this);
          try {
            l(y(N, this, 1), y(q, this, 1));
          } catch (g) {
            q.call(this, g);
          }
        }, s = function(l) {
          this._c = [], this._a = void 0, this._s = 0, this._d = !1, this._v = void 0, this._h = 0, this._n = !1;
        }, s.prototype = t(56)(P.prototype, { then: function(l, g) {
          var T = X(E(this, P));
          return T.ok = typeof l != "function" || l, T.fail = typeof g == "function" && g, T.domain = C ? A.domain : void 0, this._c.push(T), this._a && this._a.push(T), this._s && M(this, !1), T.promise;
        }, catch: function(l) {
          return this.then(void 0, l);
        } }), Q = function() {
          var l = new s();
          this.promise = l, this.resolve = y(N, l, 1), this.reject = y(q, l, 1);
        }), b(b.G + b.W + b.F * !F, { Promise: P }), t(18)(P, m), t(59)(m), u = t(6)[m], b(b.S + b.F * !F, m, { reject: function(l) {
          var g = X(this), T = g.reject;
          return T(l), g.promise;
        } }), b(b.S + b.F * (i || !F), m, { resolve: function(l) {
          if (l instanceof P && G(l.constructor, this)) return l;
          var g = X(this), T = g.resolve;
          return T(l), g.promise;
        } }), b(b.S + b.F * !(F && t(46)(function(l) {
          P.all(l).catch(D);
        })), m, { all: function(l) {
          var g = this, T = X(g), U = T.resolve, z = T.reject, J = x(function() {
            var Y = [], I = 0, k = 1;
            d(l, !1, function(L) {
              var V = I++, H = !1;
              Y.push(void 0), k++, g.resolve(L).then(function(W) {
                H || (H = !0, Y[V] = W, --k || U(Y));
              }, z);
            }), --k || U(Y);
          });
          return J && z(J.error), T.promise;
        }, race: function(l) {
          var g = this, T = X(g), U = T.reject, z = x(function() {
            d(l, !1, function(J) {
              g.resolve(J).then(T.resolve, U);
            });
          });
          return z && U(z.error), T.promise;
        } });
      }, function(c, a, t) {
        var s = t(61)(!0);
        t(27)(String, "String", function(n) {
          this._t = String(n), this._i = 0;
        }, function() {
          var n, u = this._t, i = this._i;
          return i >= u.length ? { value: void 0, done: !0 } : (n = s(u, i), this._i += n.length, { value: n, done: !1 });
        });
      }, function(c, a, t) {
        t(65);
        for (var s = t(2), n = t(5), u = t(10), i = t(1)("toStringTag"), p = ["NodeList", "DOMTokenList", "MediaList", "StyleSheetList", "CSSRuleList"], y = 0; y < 5; y++) {
          var v = p[y], b = s[v], w = b && b.prototype;
          w && !w[i] && n(w, i, v), u[v] = u.Array;
        }
      }, function(c, a) {
        c.exports = ri;
      }, function(c, a) {
        c.exports = Ks;
      }]);
    });
  })(on)), on.exports;
}
var Cd = qd();
const { PrismaClient: Dd } = _u, Md = $u(import.meta.url), zs = me.dirname(Md), rt = new Ad({
  name: "license-store",
  schema: {
    machineId: { type: "string" },
    trialExpiresAt: { type: "number" },
    cachedLicense: { type: "object" }
  }
});
function Wc() {
  const e = Date.now(), r = rt.get("cachedLicense"), h = rt.get("trialExpiresAt");
  if (r && r.expiresAt > e) {
    const o = Math.ceil((r.expiresAt - e) / 864e5);
    return {
      status: "active",
      plan: r.plan,
      daysRemaining: o,
      businessName: r.businessName
    };
  }
  if (r && r.expiresAt <= e && r.expiresAt + 10080 * 60 * 1e3 > e)
    return {
      status: "grace",
      plan: r.plan,
      daysRemaining: 0,
      businessName: r.businessName
    };
  if (r && r.expiresAt + 10080 * 60 * 1e3 <= e)
    return {
      status: "blocked",
      plan: r.plan,
      daysRemaining: 0,
      businessName: r.businessName
    };
  if (!h) {
    const o = e + 2592e6;
    return rt.set("trialExpiresAt", o), {
      status: "trial",
      plan: "trial",
      daysRemaining: 30,
      businessName: "Trial User"
    };
  }
  return h > e ? {
    status: "trial",
    plan: "trial",
    daysRemaining: Math.ceil((h - e) / 864e5),
    businessName: "Trial User"
  } : {
    status: "blocked",
    plan: "none",
    daysRemaining: 0,
    businessName: "Trial Expired"
  };
}
let ct;
function Ld() {
  if (!ct) {
    const e = qe.isPackaged ? me.join(qe.getPath("userData"), "cosmetic-pos.db") : me.join(process.cwd(), "prisma", "cosmetic-pos.db");
    if (qe.isPackaged && !_e.existsSync(e)) {
      const r = me.join(process.resourcesPath, "prisma", "cosmetic-pos.db");
      if (_e.existsSync(r)) {
        const h = me.dirname(e);
        _e.existsSync(h) || _e.mkdirSync(h, { recursive: !0 }), _e.copyFileSync(r, e);
      }
    }
    process.env.DATABASE_URL = `file:${e}`, ct = new Dd();
  }
  return ct;
}
let pe = null;
function Jc() {
  pe = new Xc({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    frame: !1,
    titleBarStyle: "hidden",
    webPreferences: {
      nodeIntegration: !1,
      contextIsolation: !0,
      preload: me.join(zs, "preload.js")
    },
    icon: me.join(zs, "../public/icon.ico"),
    show: !1,
    backgroundColor: "#0f172a"
  }), process.env.VITE_DEV_SERVER_URL ? (pe.loadURL(process.env.VITE_DEV_SERVER_URL), pe.webContents.openDevTools()) : pe.loadFile(me.join(zs, "../dist/index.html")), pe.once("ready-to-show", () => {
    pe == null || pe.show();
  }), pe.on("closed", () => {
    pe = null;
  });
}
qe.whenReady().then(() => {
  Jc(), Fd(Ld()), qe.on("activate", () => {
    Xc.getAllWindows().length === 0 && Jc();
  });
});
qe.on("window-all-closed", () => {
  process.platform !== "darwin" && (ct == null || ct.$disconnect(), qe.quit());
});
Ee.on("window:minimize", () => pe == null ? void 0 : pe.minimize());
Ee.on("window:maximize", () => {
  pe != null && pe.isMaximized() ? pe.unmaximize() : pe == null || pe.maximize();
});
Ee.on("window:close", () => pe == null ? void 0 : pe.close());
Ee.handle("dialog:openFile", async (e, r) => await Yc.showOpenDialog(pe, r));
Ee.handle("dialog:saveFile", async (e, r) => await Yc.showSaveDialog(pe, r));
Ee.handle("shell:openPath", async (e, r) => {
  await vu.openPath(r);
});
Ee.handle("backup:create", async () => {
  const e = process.env.DATABASE_URL.replace("file:", ""), r = me.join(qe.getPath("userData"), "backups");
  _e.existsSync(r) || _e.mkdirSync(r, { recursive: !0 });
  const h = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-"), o = me.join(r, `backup-${h}.db`);
  return _e.copyFileSync(e, o), { success: !0, path: o };
});
Ee.handle("backup:restore", async (e, r) => {
  const h = process.env.DATABASE_URL.replace("file:", "");
  return _e.copyFileSync(r, h), { success: !0 };
});
Ee.handle("backup:list", async () => {
  const e = me.join(qe.getPath("userData"), "backups");
  return _e.existsSync(e) ? _e.readdirSync(e).filter((r) => r.endsWith(".db")).map((r) => ({ name: r, path: me.join(e, r) })).sort((r, h) => h.name.localeCompare(r.name)) : [];
});
function Fd(e) {
  Ee.handle("license:get", async () => {
    if (!rt.get("machineId"))
      try {
        const r = await Cd.machineId();
        rt.set("machineId", r);
      } catch (r) {
        console.error("Failed to get machine ID:", r);
      }
    return Wc();
  }), Ee.handle("license:validate", async (r, { licenseKey: h }) => {
    try {
      const o = rt.get("machineId") || "";
      let c = "http://localhost:3000";
      try {
        const i = qe.isPackaged ? me.join(process.resourcesPath, ".env") : me.join(process.cwd(), ".env");
        if (_e.existsSync(i)) {
          const y = _e.readFileSync(i, "utf-8").match(/DOMAIN=(.+)/);
          y && y[1] && (c = y[1].trim());
        }
      } catch {
        console.warn("Failed to read .env file, using default API URL");
      }
      const a = `${c}/api/v1/software/validate?key=${encodeURIComponent(h)}`, t = await fetch(a, {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });
      if (!t.ok)
        throw new Error(`API error: ${t.statusText}`);
      const s = await t.json();
      if (!s.success || !s.data)
        throw new Error(s.message || "License validation failed");
      const n = s.data;
      if (!n.isActive || n.status !== "active")
        throw new Error("License is not active");
      const u = {
        licenseKey: n.key,
        expiresAt: new Date(n.expiresAt).getTime(),
        businessName: n.businessName,
        plan: n.plan,
        maxTerminals: n.maxTerminals
      };
      return rt.set("cachedLicense", u), { success: !0, status: Wc(), data: s.data };
    } catch (o) {
      return { success: !1, error: o.message || "License validation failed" };
    }
  }), Ee.handle("db:query", async (r, { model: h, method: o, args: c }) => {
    try {
      const a = e[h];
      if (!a) throw new Error(`Unknown model: ${h}`);
      return { data: await a[o](c) };
    } catch (a) {
      return { error: a.message };
    }
  }), Ee.handle("db:raw", async (r, { sql: h, params: o }) => {
    try {
      return { data: await e.$queryRawUnsafe(h, ...o || []) };
    } catch (c) {
      return { error: c.message };
    }
  }), Ee.handle("db:transaction", async (r, { operations: h }) => {
    try {
      return { data: await e.$transaction(async (c) => {
        const a = [];
        for (const t of h) {
          const n = await c[t.model][t.method](t.args);
          a.push(n);
        }
        return a;
      }) };
    } catch (o) {
      return { error: o.message };
    }
  });
}
//# sourceMappingURL=main.js.map
