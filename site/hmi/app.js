function Vs(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var K5 = { exports: {} }, P0 = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ei;
function Xs() {
  if (ei) return P0;
  ei = 1;
  var c = Symbol.for("react.transitional.element"), f = Symbol.for("react.fragment");
  function p(u, m, y) {
    var b = null;
    if (y !== void 0 && (b = "" + y), m.key !== void 0 && (b = "" + m.key), "key" in m) {
      y = {};
      for (var A in m)
        A !== "key" && (y[A] = m[A]);
    } else y = m;
    return m = y.ref, {
      $$typeof: c,
      type: u,
      key: b,
      ref: m !== void 0 ? m : null,
      props: y
    };
  }
  return P0.Fragment = f, P0.jsx = p, P0.jsxs = p, P0;
}
var ti;
function Ks() {
  return ti || (ti = 1, K5.exports = Xs()), K5.exports;
}
var o = Ks(), J5 = { exports: {} }, Ce = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ai;
function Js() {
  if (ai) return Ce;
  ai = 1;
  var c = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), b = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), C = Symbol.for("react.memo"), M = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), Y = Symbol.iterator;
  function U(h) {
    return h === null || typeof h != "object" ? null : (h = Y && h[Y] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var $ = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ne = Object.assign, X = {};
  function H(h, D, V) {
    this.props = h, this.context = D, this.refs = X, this.updater = V || $;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(h, D) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, D, "setState");
  }, H.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function K() {
  }
  K.prototype = H.prototype;
  function re(h, D, V) {
    this.props = h, this.context = D, this.refs = X, this.updater = V || $;
  }
  var ve = re.prototype = new K();
  ve.constructor = re, ne(ve, H.prototype), ve.isPureReactComponent = !0;
  var W = Array.isArray;
  function ye() {
  }
  var P = { H: null, A: null, T: null, S: null }, O = Object.prototype.hasOwnProperty;
  function se(h, D, V) {
    var ee = V.ref;
    return {
      $$typeof: c,
      type: h,
      key: D,
      ref: ee !== void 0 ? ee : null,
      props: V
    };
  }
  function F(h, D) {
    return se(h.type, D, h.props);
  }
  function k(h) {
    return typeof h == "object" && h !== null && h.$$typeof === c;
  }
  function J(h) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(V) {
      return D[V];
    });
  }
  var le = /\/+/g;
  function oe(h, D) {
    return typeof h == "object" && h !== null && h.key != null ? J("" + h.key) : D.toString(36);
  }
  function we(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(ye, ye) : (h.status = "pending", h.then(
          function(D) {
            h.status === "pending" && (h.status = "fulfilled", h.value = D);
          },
          function(D) {
            h.status === "pending" && (h.status = "rejected", h.reason = D);
          }
        )), h.status) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function z(h, D, V, ee, me) {
    var ge = typeof h;
    (ge === "undefined" || ge === "boolean") && (h = null);
    var Be = !1;
    if (h === null) Be = !0;
    else
      switch (ge) {
        case "bigint":
        case "string":
        case "number":
          Be = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case c:
            case f:
              Be = !0;
              break;
            case M:
              return Be = h._init, z(
                Be(h._payload),
                D,
                V,
                ee,
                me
              );
          }
      }
    if (Be)
      return me = me(h), Be = ee === "" ? "." + oe(h, 0) : ee, W(me) ? (V = "", Be != null && (V = Be.replace(le, "$&/") + "/"), z(me, D, V, "", function(p1) {
        return p1;
      })) : me != null && (k(me) && (me = F(
        me,
        V + (me.key == null || h && h.key === me.key ? "" : ("" + me.key).replace(
          le,
          "$&/"
        ) + "/") + Be
      )), D.push(me)), 1;
    Be = 0;
    var qe = ee === "" ? "." : ee + ":";
    if (W(h))
      for (var je = 0; je < h.length; je++)
        ee = h[je], ge = qe + oe(ee, je), Be += z(
          ee,
          D,
          V,
          ge,
          me
        );
    else if (je = U(h), typeof je == "function")
      for (h = je.call(h), je = 0; !(ee = h.next()).done; )
        ee = ee.value, ge = qe + oe(ee, je++), Be += z(
          ee,
          D,
          V,
          ge,
          me
        );
    else if (ge === "object") {
      if (typeof h.then == "function")
        return z(
          we(h),
          D,
          V,
          ee,
          me
        );
      throw D = String(h), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Be;
  }
  function j(h, D, V) {
    if (h == null) return h;
    var ee = [], me = 0;
    return z(h, ee, "", "", function(ge) {
      return D.call(V, ge, me++);
    }), ee;
  }
  function G(h) {
    if (h._status === -1) {
      var D = h._result;
      D = D(), D.then(
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = V);
        },
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = V);
        }
      ), h._status === -1 && (h._status = 0, h._result = D);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var te = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  }, ae = {
    map: j,
    forEach: function(h, D, V) {
      j(
        h,
        function() {
          D.apply(this, arguments);
        },
        V
      );
    },
    count: function(h) {
      var D = 0;
      return j(h, function() {
        D++;
      }), D;
    },
    toArray: function(h) {
      return j(h, function(D) {
        return D;
      }) || [];
    },
    only: function(h) {
      if (!k(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return Ce.Activity = T, Ce.Children = ae, Ce.Component = H, Ce.Fragment = p, Ce.Profiler = m, Ce.PureComponent = re, Ce.StrictMode = u, Ce.Suspense = g, Ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, Ce.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return P.H.useMemoCache(h);
    }
  }, Ce.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, Ce.cacheSignal = function() {
    return null;
  }, Ce.cloneElement = function(h, D, V) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var ee = ne({}, h.props), me = h.key;
    if (D != null)
      for (ge in D.key !== void 0 && (me = "" + D.key), D)
        !O.call(D, ge) || ge === "key" || ge === "__self" || ge === "__source" || ge === "ref" && D.ref === void 0 || (ee[ge] = D[ge]);
    var ge = arguments.length - 2;
    if (ge === 1) ee.children = V;
    else if (1 < ge) {
      for (var Be = Array(ge), qe = 0; qe < ge; qe++)
        Be[qe] = arguments[qe + 2];
      ee.children = Be;
    }
    return se(h.type, me, ee);
  }, Ce.createContext = function(h) {
    return h = {
      $$typeof: b,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: y,
      _context: h
    }, h;
  }, Ce.createElement = function(h, D, V) {
    var ee, me = {}, ge = null;
    if (D != null)
      for (ee in D.key !== void 0 && (ge = "" + D.key), D)
        O.call(D, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (me[ee] = D[ee]);
    var Be = arguments.length - 2;
    if (Be === 1) me.children = V;
    else if (1 < Be) {
      for (var qe = Array(Be), je = 0; je < Be; je++)
        qe[je] = arguments[je + 2];
      me.children = qe;
    }
    if (h && h.defaultProps)
      for (ee in Be = h.defaultProps, Be)
        me[ee] === void 0 && (me[ee] = Be[ee]);
    return se(h, ge, me);
  }, Ce.createRef = function() {
    return { current: null };
  }, Ce.forwardRef = function(h) {
    return { $$typeof: A, render: h };
  }, Ce.isValidElement = k, Ce.lazy = function(h) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: h },
      _init: G
    };
  }, Ce.memo = function(h, D) {
    return {
      $$typeof: C,
      type: h,
      compare: D === void 0 ? null : D
    };
  }, Ce.startTransition = function(h) {
    var D = P.T, V = {};
    P.T = V;
    try {
      var ee = h(), me = P.S;
      me !== null && me(V, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(ye, te);
    } catch (ge) {
      te(ge);
    } finally {
      D !== null && V.types !== null && (D.types = V.types), P.T = D;
    }
  }, Ce.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, Ce.use = function(h) {
    return P.H.use(h);
  }, Ce.useActionState = function(h, D, V) {
    return P.H.useActionState(h, D, V);
  }, Ce.useCallback = function(h, D) {
    return P.H.useCallback(h, D);
  }, Ce.useContext = function(h) {
    return P.H.useContext(h);
  }, Ce.useDebugValue = function() {
  }, Ce.useDeferredValue = function(h, D) {
    return P.H.useDeferredValue(h, D);
  }, Ce.useEffect = function(h, D) {
    return P.H.useEffect(h, D);
  }, Ce.useEffectEvent = function(h) {
    return P.H.useEffectEvent(h);
  }, Ce.useId = function() {
    return P.H.useId();
  }, Ce.useImperativeHandle = function(h, D, V) {
    return P.H.useImperativeHandle(h, D, V);
  }, Ce.useInsertionEffect = function(h, D) {
    return P.H.useInsertionEffect(h, D);
  }, Ce.useLayoutEffect = function(h, D) {
    return P.H.useLayoutEffect(h, D);
  }, Ce.useMemo = function(h, D) {
    return P.H.useMemo(h, D);
  }, Ce.useOptimistic = function(h, D) {
    return P.H.useOptimistic(h, D);
  }, Ce.useReducer = function(h, D, V) {
    return P.H.useReducer(h, D, V);
  }, Ce.useRef = function(h) {
    return P.H.useRef(h);
  }, Ce.useState = function(h) {
    return P.H.useState(h);
  }, Ce.useSyncExternalStore = function(h, D, V) {
    return P.H.useSyncExternalStore(
      h,
      D,
      V
    );
  }, Ce.useTransition = function() {
    return P.H.useTransition();
  }, Ce.version = "19.2.0", Ce;
}
var li;
function y8() {
  return li || (li = 1, J5.exports = Js()), J5.exports;
}
var Z = y8();
const H6 = /* @__PURE__ */ Vs(Z);
var $5 = { exports: {} }, e4 = {}, W5 = { exports: {} }, I5 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ni;
function $s() {
  return ni || (ni = 1, (function(c) {
    function f(z, j) {
      var G = z.length;
      z.push(j);
      e: for (; 0 < G; ) {
        var te = G - 1 >>> 1, ae = z[te];
        if (0 < m(ae, j))
          z[te] = j, z[G] = ae, G = te;
        else break e;
      }
    }
    function p(z) {
      return z.length === 0 ? null : z[0];
    }
    function u(z) {
      if (z.length === 0) return null;
      var j = z[0], G = z.pop();
      if (G !== j) {
        z[0] = G;
        e: for (var te = 0, ae = z.length, h = ae >>> 1; te < h; ) {
          var D = 2 * (te + 1) - 1, V = z[D], ee = D + 1, me = z[ee];
          if (0 > m(V, G))
            ee < ae && 0 > m(me, V) ? (z[te] = me, z[ee] = G, te = ee) : (z[te] = V, z[D] = G, te = D);
          else if (ee < ae && 0 > m(me, G))
            z[te] = me, z[ee] = G, te = ee;
          else break e;
        }
      }
      return j;
    }
    function m(z, j) {
      var G = z.sortIndex - j.sortIndex;
      return G !== 0 ? G : z.id - j.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var y = performance;
      c.unstable_now = function() {
        return y.now();
      };
    } else {
      var b = Date, A = b.now();
      c.unstable_now = function() {
        return b.now() - A;
      };
    }
    var g = [], C = [], M = 1, T = null, Y = 3, U = !1, $ = !1, ne = !1, X = !1, H = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, re = typeof setImmediate < "u" ? setImmediate : null;
    function ve(z) {
      for (var j = p(C); j !== null; ) {
        if (j.callback === null) u(C);
        else if (j.startTime <= z)
          u(C), j.sortIndex = j.expirationTime, f(g, j);
        else break;
        j = p(C);
      }
    }
    function W(z) {
      if (ne = !1, ve(z), !$)
        if (p(g) !== null)
          $ = !0, ye || (ye = !0, J());
        else {
          var j = p(C);
          j !== null && we(W, j.startTime - z);
        }
    }
    var ye = !1, P = -1, O = 5, se = -1;
    function F() {
      return X ? !0 : !(c.unstable_now() - se < O);
    }
    function k() {
      if (X = !1, ye) {
        var z = c.unstable_now();
        se = z;
        var j = !0;
        try {
          e: {
            $ = !1, ne && (ne = !1, K(P), P = -1), U = !0;
            var G = Y;
            try {
              t: {
                for (ve(z), T = p(g); T !== null && !(T.expirationTime > z && F()); ) {
                  var te = T.callback;
                  if (typeof te == "function") {
                    T.callback = null, Y = T.priorityLevel;
                    var ae = te(
                      T.expirationTime <= z
                    );
                    if (z = c.unstable_now(), typeof ae == "function") {
                      T.callback = ae, ve(z), j = !0;
                      break t;
                    }
                    T === p(g) && u(g), ve(z);
                  } else u(g);
                  T = p(g);
                }
                if (T !== null) j = !0;
                else {
                  var h = p(C);
                  h !== null && we(
                    W,
                    h.startTime - z
                  ), j = !1;
                }
              }
              break e;
            } finally {
              T = null, Y = G, U = !1;
            }
            j = void 0;
          }
        } finally {
          j ? J() : ye = !1;
        }
      }
    }
    var J;
    if (typeof re == "function")
      J = function() {
        re(k);
      };
    else if (typeof MessageChannel < "u") {
      var le = new MessageChannel(), oe = le.port2;
      le.port1.onmessage = k, J = function() {
        oe.postMessage(null);
      };
    } else
      J = function() {
        H(k, 0);
      };
    function we(z, j) {
      P = H(function() {
        z(c.unstable_now());
      }, j);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, c.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : O = 0 < z ? Math.floor(1e3 / z) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return Y;
    }, c.unstable_next = function(z) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
          var j = 3;
          break;
        default:
          j = Y;
      }
      var G = Y;
      Y = j;
      try {
        return z();
      } finally {
        Y = G;
      }
    }, c.unstable_requestPaint = function() {
      X = !0;
    }, c.unstable_runWithPriority = function(z, j) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var G = Y;
      Y = z;
      try {
        return j();
      } finally {
        Y = G;
      }
    }, c.unstable_scheduleCallback = function(z, j, G) {
      var te = c.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? te + G : te) : G = te, z) {
        case 1:
          var ae = -1;
          break;
        case 2:
          ae = 250;
          break;
        case 5:
          ae = 1073741823;
          break;
        case 4:
          ae = 1e4;
          break;
        default:
          ae = 5e3;
      }
      return ae = G + ae, z = {
        id: M++,
        callback: j,
        priorityLevel: z,
        startTime: G,
        expirationTime: ae,
        sortIndex: -1
      }, G > te ? (z.sortIndex = G, f(C, z), p(g) === null && z === p(C) && (ne ? (K(P), P = -1) : ne = !0, we(W, G - te))) : (z.sortIndex = ae, f(g, z), $ || U || ($ = !0, ye || (ye = !0, J()))), z;
    }, c.unstable_shouldYield = F, c.unstable_wrapCallback = function(z) {
      var j = Y;
      return function() {
        var G = Y;
        Y = j;
        try {
          return z.apply(this, arguments);
        } finally {
          Y = G;
        }
      };
    };
  })(I5)), I5;
}
var ii;
function Ws() {
  return ii || (ii = 1, W5.exports = $s()), W5.exports;
}
var P5 = { exports: {} }, D1 = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var si;
function Is() {
  if (si) return D1;
  si = 1;
  var c = y8();
  function f(g) {
    var C = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      C += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        C += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return "Minified React error #" + g + "; visit " + C + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p() {
  }
  var u = {
    d: {
      f: p,
      r: function() {
        throw Error(f(522));
      },
      D: p,
      C: p,
      L: p,
      m: p,
      X: p,
      S: p,
      M: p
    },
    p: 0,
    findDOMNode: null
  }, m = Symbol.for("react.portal");
  function y(g, C, M) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: T == null ? null : "" + T,
      children: g,
      containerInfo: C,
      implementation: M
    };
  }
  var b = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(g, C) {
    if (g === "font") return "";
    if (typeof C == "string")
      return C === "use-credentials" ? C : "";
  }
  return D1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, D1.createPortal = function(g, C) {
    var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!C || C.nodeType !== 1 && C.nodeType !== 9 && C.nodeType !== 11)
      throw Error(f(299));
    return y(g, C, null, M);
  }, D1.flushSync = function(g) {
    var C = b.T, M = u.p;
    try {
      if (b.T = null, u.p = 2, g) return g();
    } finally {
      b.T = C, u.p = M, u.d.f();
    }
  }, D1.preconnect = function(g, C) {
    typeof g == "string" && (C ? (C = C.crossOrigin, C = typeof C == "string" ? C === "use-credentials" ? C : "" : void 0) : C = null, u.d.C(g, C));
  }, D1.prefetchDNS = function(g) {
    typeof g == "string" && u.d.D(g);
  }, D1.preinit = function(g, C) {
    if (typeof g == "string" && C && typeof C.as == "string") {
      var M = C.as, T = A(M, C.crossOrigin), Y = typeof C.integrity == "string" ? C.integrity : void 0, U = typeof C.fetchPriority == "string" ? C.fetchPriority : void 0;
      M === "style" ? u.d.S(
        g,
        typeof C.precedence == "string" ? C.precedence : void 0,
        {
          crossOrigin: T,
          integrity: Y,
          fetchPriority: U
        }
      ) : M === "script" && u.d.X(g, {
        crossOrigin: T,
        integrity: Y,
        fetchPriority: U,
        nonce: typeof C.nonce == "string" ? C.nonce : void 0
      });
    }
  }, D1.preinitModule = function(g, C) {
    if (typeof g == "string")
      if (typeof C == "object" && C !== null) {
        if (C.as == null || C.as === "script") {
          var M = A(
            C.as,
            C.crossOrigin
          );
          u.d.M(g, {
            crossOrigin: M,
            integrity: typeof C.integrity == "string" ? C.integrity : void 0,
            nonce: typeof C.nonce == "string" ? C.nonce : void 0
          });
        }
      } else C == null && u.d.M(g);
  }, D1.preload = function(g, C) {
    if (typeof g == "string" && typeof C == "object" && C !== null && typeof C.as == "string") {
      var M = C.as, T = A(M, C.crossOrigin);
      u.d.L(g, M, {
        crossOrigin: T,
        integrity: typeof C.integrity == "string" ? C.integrity : void 0,
        nonce: typeof C.nonce == "string" ? C.nonce : void 0,
        type: typeof C.type == "string" ? C.type : void 0,
        fetchPriority: typeof C.fetchPriority == "string" ? C.fetchPriority : void 0,
        referrerPolicy: typeof C.referrerPolicy == "string" ? C.referrerPolicy : void 0,
        imageSrcSet: typeof C.imageSrcSet == "string" ? C.imageSrcSet : void 0,
        imageSizes: typeof C.imageSizes == "string" ? C.imageSizes : void 0,
        media: typeof C.media == "string" ? C.media : void 0
      });
    }
  }, D1.preloadModule = function(g, C) {
    if (typeof g == "string")
      if (C) {
        var M = A(C.as, C.crossOrigin);
        u.d.m(g, {
          as: typeof C.as == "string" && C.as !== "script" ? C.as : void 0,
          crossOrigin: M,
          integrity: typeof C.integrity == "string" ? C.integrity : void 0
        });
      } else u.d.m(g);
  }, D1.requestFormReset = function(g) {
    u.d.r(g);
  }, D1.unstable_batchedUpdates = function(g, C) {
    return g(C);
  }, D1.useFormState = function(g, C, M) {
    return b.H.useFormState(g, C, M);
  }, D1.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, D1.version = "19.2.0", D1;
}
var ci;
function Ps() {
  if (ci) return P5.exports;
  ci = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), P5.exports = Is(), P5.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ui;
function ec() {
  if (ui) return e4;
  ui = 1;
  var c = Ws(), f = y8(), p = Ps();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function y(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function b(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function A(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (y(e) !== e)
      throw Error(u(188));
  }
  function C(e) {
    var t = e.alternate;
    if (!t) {
      if (t = y(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var n = a.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === a) return g(n), e;
          if (i === l) return g(n), t;
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== l.return) a = n, l = i;
      else {
        for (var s = !1, r = n.child; r; ) {
          if (r === a) {
            s = !0, a = n, l = i;
            break;
          }
          if (r === l) {
            s = !0, l = n, a = i;
            break;
          }
          r = r.sibling;
        }
        if (!s) {
          for (r = i.child; r; ) {
            if (r === a) {
              s = !0, a = i, l = n;
              break;
            }
            if (r === l) {
              s = !0, l = i, a = n;
              break;
            }
            r = r.sibling;
          }
          if (!s) throw Error(u(189));
        }
      }
      if (a.alternate !== l) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : t;
  }
  function M(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = M(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var T = Object.assign, Y = Symbol.for("react.element"), U = Symbol.for("react.transitional.element"), $ = Symbol.for("react.portal"), ne = Symbol.for("react.fragment"), X = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), K = Symbol.for("react.consumer"), re = Symbol.for("react.context"), ve = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), ye = Symbol.for("react.suspense_list"), P = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), se = Symbol.for("react.activity"), F = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var le = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === le ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ne:
        return "Fragment";
      case H:
        return "Profiler";
      case X:
        return "StrictMode";
      case W:
        return "Suspense";
      case ye:
        return "SuspenseList";
      case se:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case $:
          return "Portal";
        case re:
          return e.displayName || "Context";
        case K:
          return (e._context.displayName || "Context") + ".Consumer";
        case ve:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case P:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case O:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var we = Array.isArray, z = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, te = [], ae = -1;
  function h(e) {
    return { current: e };
  }
  function D(e) {
    0 > ae || (e.current = te[ae], te[ae] = null, ae--);
  }
  function V(e, t) {
    ae++, te[ae] = e.current, e.current = t;
  }
  var ee = h(null), me = h(null), ge = h(null), Be = h(null);
  function qe(e, t) {
    switch (V(ge, t), V(me, e), V(ee, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? A9(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = A9(t), e = S9(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    D(ee), V(ee, e);
  }
  function je() {
    D(ee), D(me), D(ge);
  }
  function p1(e) {
    e.memoizedState !== null && V(Be, e);
    var t = ee.current, a = S9(t, e.type);
    t !== a && (V(me, e), V(ee, a));
  }
  function Y1(e) {
    me.current === e && (D(ee), D(me)), Be.current === e && (D(Be), J0._currentValue = G);
  }
  var pt, m4;
  function N2(e) {
    if (pt === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        pt = t && t[1] || "", m4 = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + pt + e + m4;
  }
  var mt = !1;
  function ht(e, t) {
    if (!e || mt) return "";
    mt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (_) {
                  var B = _;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (_) {
                  B = _;
                }
                e.call(q.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                B = _;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (_) {
            if (_ && B && typeof _.stack == "string")
              return [_.stack, B.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = l.DetermineComponentFrameRoot(), s = i[0], r = i[1];
      if (s && r) {
        var v = s.split(`
`), E = r.split(`
`);
        for (n = l = 0; l < v.length && !v[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < E.length && !E[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === v.length || n === E.length)
          for (l = v.length - 1, n = E.length - 1; 1 <= l && 0 <= n && v[l] !== E[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (v[l] !== E[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || v[l] !== E[n]) {
                  var N = `
` + v[l].replace(" at new ", " at ");
                  return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      mt = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? N2(a) : "";
  }
  function h4(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return N2(e.type);
      case 16:
        return N2("Lazy");
      case 13:
        return e.child !== t && t !== null ? N2("Suspense Fallback") : N2("Suspense");
      case 19:
        return N2("SuspenseList");
      case 0:
      case 15:
        return ht(e.type, !1);
      case 11:
        return ht(e.type.render, !1);
      case 1:
        return ht(e.type, !0);
      case 31:
        return N2("Activity");
      default:
        return "";
    }
  }
  function o1(e) {
    try {
      var t = "", a = null;
      do
        t += h4(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var gt = Object.prototype.hasOwnProperty, F3 = c.unstable_scheduleCallback, Q3 = c.unstable_cancelCallback, Ct = c.unstable_shouldYield, _1 = c.unstable_requestPaint, S1 = c.unstable_now, P1 = c.unstable_getCurrentPriorityLevel, vt = c.unstable_ImmediatePriority, f2 = c.unstable_UserBlockingPriority, L1 = c.unstable_NormalPriority, e2 = c.unstable_LowPriority, i3 = c.unstable_IdlePriority, m1 = c.log, G6 = c.unstable_setDisableYieldValue, Ve = null, E1 = null;
  function w2(e) {
    if (typeof m1 == "function" && G6(e), E1 && typeof E1.setStrictMode == "function")
      try {
        E1.setStrictMode(Ve, e);
      } catch {
      }
  }
  var Ie = Math.clz32 ? Math.clz32 : g4, O2 = Math.log, U2 = Math.LN2;
  function g4(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (O2(e) / U2 | 0) | 0;
  }
  var d2 = 256, s3 = 262144, c3 = 4194304;
  function A2(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Y3(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var r = l & 134217727;
    return r !== 0 ? (l = r & ~i, l !== 0 ? n = A2(l) : (s &= r, s !== 0 ? n = A2(s) : a || (a = r & ~e, a !== 0 && (n = A2(a))))) : (r = l & ~i, r !== 0 ? n = A2(r) : s !== 0 ? n = A2(s) : a || (a = l & ~e, a !== 0 && (n = A2(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, a = t & -t, i >= a || i === 32 && (a & 4194048) !== 0) ? t : n;
  }
  function R2(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function V6(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function l0() {
    var e = c3;
    return c3 <<= 1, (c3 & 62914560) === 0 && (c3 = 4194304), e;
  }
  function u3(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function G1(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function G3(e, t, a, l, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var r = e.entanglements, v = e.expirationTimes, E = e.hiddenUpdates;
    for (a = s & ~a; 0 < a; ) {
      var N = 31 - Ie(a), q = 1 << N;
      r[N] = 0, v[N] = -1;
      var B = E[N];
      if (B !== null)
        for (E[N] = null, N = 0; N < B.length; N++) {
          var _ = B[N];
          _ !== null && (_.lane &= -536870913);
        }
      a &= ~q;
    }
    l !== 0 && yt(e, l, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function yt(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Ie(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function r3(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Ie(a), n = 1 << l;
      n & t | e[l] & t && (e[l] |= t), a &= ~n;
    }
  }
  function n0(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : i0(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function i0(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function h1(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function C4() {
    var e = j.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : X9(e.type));
  }
  function z1(e, t) {
    var a = j.p;
    try {
      return j.p = e, t();
    } finally {
      j.p = a;
    }
  }
  var f1 = Math.random().toString(36).slice(2), ze = "__reactFiber$" + f1, g1 = "__reactProps$" + f1, p2 = "__reactContainer$" + f1, S2 = "__reactEvents$" + f1, o3 = "__reactListeners$" + f1, X6 = "__reactHandles$" + f1, f3 = "__reactResources$" + f1, V3 = "__reactMarker$" + f1;
  function T1(e) {
    delete e[ze], delete e[g1], delete e[S2], delete e[o3], delete e[X6];
  }
  function t2(e) {
    var t = e[ze];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[p2] || a[ze]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = _9(e); e !== null; ) {
            if (a = e[ze]) return a;
            e = _9(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function a1(e) {
    if (e = e[ze] || e[p2]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function L2(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function E2(e) {
    var t = e[f3];
    return t || (t = e[f3] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Pe(e) {
    e[V3] = !0;
  }
  var Ke = /* @__PURE__ */ new Set(), He = {};
  function Z2(e, t) {
    l1(e, t), l1(e + "Capture", t);
  }
  function l1(e, t) {
    for (He[e] = t, e = 0; e < t.length; e++)
      Ke.add(t[e]);
  }
  var s0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), d3 = {}, c0 = {};
  function v4(e) {
    return gt.call(c0, e) ? !0 : gt.call(d3, e) ? !1 : s0.test(e) ? c0[e] = !0 : (d3[e] = !0, !1);
  }
  function X3(e, t, a) {
    if (v4(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function q2(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function C1(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + l);
    }
  }
  function j1(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function y4(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function bt(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, i = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          a = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(s) {
          a = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function u0(e) {
    if (!e._valueTracker) {
      var t = y4(e) ? "checked" : "value";
      e._valueTracker = bt(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function b4(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = y4(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Je(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var r0 = /[\n"\\]/g;
  function N1(e) {
    return e.replace(
      r0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function o0(e, t, a, l, n, i, s, r) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + j1(t)) : e.value !== "" + j1(t) && (e.value = "" + j1(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? K3(e, s, j1(t)) : a != null ? K3(e, s, j1(a)) : l != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + j1(r) : e.removeAttribute("name");
  }
  function x4(e, t, a, l, n, i, s, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || a != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        u0(e);
        return;
      }
      a = a != null ? "" + j1(a) : "", t = t != null ? "" + j1(t) : a, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = r ? e.checked : !!l, e.defaultChecked = !!l, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), u0(e);
  }
  function K3(e, t, a) {
    t === "number" && Je(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function p3(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < a.length; n++)
        t["$" + a[n]] = !0;
      for (a = 0; a < e.length; a++)
        n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + j1(a), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === a) {
          e[n].selected = !0, l && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function J3(e, t, a) {
    if (t != null && (t = "" + j1(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + j1(a) : "";
  }
  function xt(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(u(92));
        if (we(l)) {
          if (1 < l.length) throw Error(u(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = j1(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), u0(e);
  }
  function m2(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var K6 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function f0(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || K6.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function w4(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var n in t)
        l = t[n], t.hasOwnProperty(n) && a[n] !== l && f0(e, n, l);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && f0(e, i, t[i]);
  }
  function m3(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var J6 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), A4 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function wt(e) {
    return A4.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function h2() {
  }
  var d0 = null;
  function p0(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var h3 = null, a2 = null;
  function d(e) {
    var t = a1(e);
    if (t && (e = t.stateNode)) {
      var a = e[g1] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (o0(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + N1(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var n = l[g1] || null;
                if (!n) throw Error(u(90));
                o0(
                  l,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && b4(l);
          }
          break e;
        case "textarea":
          J3(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && p3(e, !!a.multiple, t, !1);
      }
    }
  }
  var w = !1;
  function Q(e, t, a) {
    if (w) return e(t, a);
    w = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (w = !1, (h3 !== null || a2 !== null) && (r6(), h3 && (t = h3, e = a2, a2 = h3 = null, d(t), e)))
        for (t = 0; t < e.length; t++) d(e[t]);
    }
  }
  function I(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[g1] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        u(231, t, typeof a)
      );
    return a;
  }
  var de = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), he = !1;
  if (de)
    try {
      var ce = {};
      Object.defineProperty(ce, "passive", {
        get: function() {
          he = !0;
        }
      }), window.addEventListener("test", ce, ce), window.removeEventListener("test", ce, ce);
    } catch {
      he = !1;
    }
  var Le = null, v1 = null, Qe = null;
  function g2() {
    if (Qe) return Qe;
    var e, t = v1, a = t.length, l, n = "value" in Le ? Le.value : Le.textContent, i = n.length;
    for (e = 0; e < a && t[e] === n[e]; e++) ;
    var s = a - e;
    for (l = 1; l <= s && t[a - l] === n[i - l]; l++) ;
    return Qe = n.slice(e, 1 < l ? 1 - l : void 0);
  }
  function S4(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function L4() {
    return !0;
  }
  function S8() {
    return !1;
  }
  function O1(e) {
    function t(a, l, n, i, s) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (a = e[r], this[r] = a ? a(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? L4 : S8, this.isPropagationStopped = S8, this;
    }
    return T(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = L4);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = L4);
      },
      persist: function() {
      },
      isPersistent: L4
    }), t;
  }
  var $3 = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, E4 = O1($3), m0 = T({}, $3, { view: 0, detail: 0 }), Yi = O1(m0), $6, W6, h0, D4 = T({}, m0, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: P6,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== h0 && (h0 && e.type === "mousemove" ? ($6 = e.screenX - h0.screenX, W6 = e.screenY - h0.screenY) : W6 = $6 = 0, h0 = e), $6);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : W6;
    }
  }), L8 = O1(D4), Gi = T({}, D4, { dataTransfer: 0 }), Vi = O1(Gi), Xi = T({}, m0, { relatedTarget: 0 }), I6 = O1(Xi), Ki = T({}, $3, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ji = O1(Ki), $i = T({}, $3, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Wi = O1($i), Ii = T({}, $3, { data: 0 }), E8 = O1(Ii), Pi = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, e7 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, t7 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function a7(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = t7[e]) ? !!t[e] : !1;
  }
  function P6() {
    return a7;
  }
  var l7 = T({}, m0, {
    key: function(e) {
      if (e.key) {
        var t = Pi[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = S4(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? e7[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: P6,
    charCode: function(e) {
      return e.type === "keypress" ? S4(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? S4(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), n7 = O1(l7), i7 = T({}, D4, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), D8 = O1(i7), s7 = T({}, m0, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: P6
  }), c7 = O1(s7), u7 = T({}, $3, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), r7 = O1(u7), o7 = T({}, D4, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f7 = O1(o7), d7 = T({}, $3, {
    newState: 0,
    oldState: 0
  }), p7 = O1(d7), m7 = [9, 13, 27, 32], ea = de && "CompositionEvent" in window, g0 = null;
  de && "documentMode" in document && (g0 = document.documentMode);
  var h7 = de && "TextEvent" in window && !g0, B8 = de && (!ea || g0 && 8 < g0 && 11 >= g0), M8 = " ", k8 = !1;
  function _8(e, t) {
    switch (e) {
      case "keyup":
        return m7.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function z8(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var At = !1;
  function g7(e, t) {
    switch (e) {
      case "compositionend":
        return z8(t);
      case "keypress":
        return t.which !== 32 ? null : (k8 = !0, M8);
      case "textInput":
        return e = t.data, e === M8 && k8 ? null : e;
      default:
        return null;
    }
  }
  function C7(e, t) {
    if (At)
      return e === "compositionend" || !ea && _8(e, t) ? (e = g2(), Qe = v1 = Le = null, At = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return B8 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var v7 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function T8(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!v7[e.type] : t === "textarea";
  }
  function j8(e, t, a, l) {
    h3 ? a2 ? a2.push(l) : a2 = [l] : h3 = l, t = g6(t, "onChange"), 0 < t.length && (a = new E4(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var C0 = null, v0 = null;
  function y7(e) {
    C9(e, 0);
  }
  function B4(e) {
    var t = L2(e);
    if (b4(t)) return e;
  }
  function N8(e, t) {
    if (e === "change") return t;
  }
  var O8 = !1;
  if (de) {
    var ta;
    if (de) {
      var aa = "oninput" in document;
      if (!aa) {
        var U8 = document.createElement("div");
        U8.setAttribute("oninput", "return;"), aa = typeof U8.oninput == "function";
      }
      ta = aa;
    } else ta = !1;
    O8 = ta && (!document.documentMode || 9 < document.documentMode);
  }
  function R8() {
    C0 && (C0.detachEvent("onpropertychange", Z8), v0 = C0 = null);
  }
  function Z8(e) {
    if (e.propertyName === "value" && B4(v0)) {
      var t = [];
      j8(
        t,
        v0,
        e,
        p0(e)
      ), Q(y7, t);
    }
  }
  function b7(e, t, a) {
    e === "focusin" ? (R8(), C0 = t, v0 = a, C0.attachEvent("onpropertychange", Z8)) : e === "focusout" && R8();
  }
  function x7(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return B4(v0);
  }
  function w7(e, t) {
    if (e === "click") return B4(t);
  }
  function A7(e, t) {
    if (e === "input" || e === "change")
      return B4(t);
  }
  function S7(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var V1 = typeof Object.is == "function" ? Object.is : S7;
  function y0(e, t) {
    if (V1(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!gt.call(t, n) || !V1(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function q8(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function H8(e, t) {
    var a = q8(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t)
          return { node: a, offset: t - e };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = q8(a);
    }
  }
  function F8(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? F8(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Q8(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Je(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Je(e.document);
    }
    return t;
  }
  function la(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var L7 = de && "documentMode" in document && 11 >= document.documentMode, St = null, na = null, b0 = null, ia = !1;
  function Y8(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    ia || St == null || St !== Je(l) || (l = St, "selectionStart" in l && la(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), b0 && y0(b0, l) || (b0 = l, l = g6(na, "onSelect"), 0 < l.length && (t = new E4(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = St)));
  }
  function W3(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Lt = {
    animationend: W3("Animation", "AnimationEnd"),
    animationiteration: W3("Animation", "AnimationIteration"),
    animationstart: W3("Animation", "AnimationStart"),
    transitionrun: W3("Transition", "TransitionRun"),
    transitionstart: W3("Transition", "TransitionStart"),
    transitioncancel: W3("Transition", "TransitionCancel"),
    transitionend: W3("Transition", "TransitionEnd")
  }, sa = {}, G8 = {};
  de && (G8 = document.createElement("div").style, "AnimationEvent" in window || (delete Lt.animationend.animation, delete Lt.animationiteration.animation, delete Lt.animationstart.animation), "TransitionEvent" in window || delete Lt.transitionend.transition);
  function I3(e) {
    if (sa[e]) return sa[e];
    if (!Lt[e]) return e;
    var t = Lt[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in G8)
        return sa[e] = t[a];
    return e;
  }
  var V8 = I3("animationend"), X8 = I3("animationiteration"), K8 = I3("animationstart"), E7 = I3("transitionrun"), D7 = I3("transitionstart"), B7 = I3("transitioncancel"), J8 = I3("transitionend"), $8 = /* @__PURE__ */ new Map(), ca = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ca.push("scrollEnd");
  function C2(e, t) {
    $8.set(e, t), Z2(t, [e]);
  }
  var M4 = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, l2 = [], Et = 0, ua = 0;
  function k4() {
    for (var e = Et, t = ua = Et = 0; t < e; ) {
      var a = l2[t];
      l2[t++] = null;
      var l = l2[t];
      l2[t++] = null;
      var n = l2[t];
      l2[t++] = null;
      var i = l2[t];
      if (l2[t++] = null, l !== null && n !== null) {
        var s = l.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), l.pending = n;
      }
      i !== 0 && W8(a, n, i);
    }
  }
  function _4(e, t, a, l) {
    l2[Et++] = e, l2[Et++] = t, l2[Et++] = a, l2[Et++] = l, ua |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function ra(e, t, a, l) {
    return _4(e, t, a, l), z4(e);
  }
  function P3(e, t) {
    return _4(e, null, null, t), z4(e);
  }
  function W8(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - Ie(a), e = i.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), i) : null;
  }
  function z4(e) {
    if (50 < F0)
      throw F0 = 0, v5 = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Dt = {};
  function M7(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function X1(e, t, a, l) {
    return new M7(e, t, a, l);
  }
  function oa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function H2(e, t) {
    var a = e.alternate;
    return a === null ? (a = X1(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function I8(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function T4(e, t, a, l, n, i) {
    var s = 0;
    if (l = e, typeof e == "function") oa(e) && (s = 1);
    else if (typeof e == "string")
      s = js(
        e,
        a,
        ee.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case se:
          return e = X1(31, a, t, n), e.elementType = se, e.lanes = i, e;
        case ne:
          return et(a.children, n, i, t);
        case X:
          s = 8, n |= 24;
          break;
        case H:
          return e = X1(12, a, t, n | 2), e.elementType = H, e.lanes = i, e;
        case W:
          return e = X1(13, a, t, n), e.elementType = W, e.lanes = i, e;
        case ye:
          return e = X1(19, a, t, n), e.elementType = ye, e.lanes = i, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case re:
                s = 10;
                break e;
              case K:
                s = 9;
                break e;
              case ve:
                s = 11;
                break e;
              case P:
                s = 14;
                break e;
              case O:
                s = 16, l = null;
                break e;
            }
          s = 29, a = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = X1(s, a, t, n), t.elementType = e, t.type = l, t.lanes = i, t;
  }
  function et(e, t, a, l) {
    return e = X1(7, e, l, t), e.lanes = a, e;
  }
  function fa(e, t, a) {
    return e = X1(6, e, null, t), e.lanes = a, e;
  }
  function P8(e) {
    var t = X1(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function da(e, t, a) {
    return t = X1(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var el = /* @__PURE__ */ new WeakMap();
  function n2(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = el.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: o1(t)
      }, el.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: o1(t)
    };
  }
  var Bt = [], Mt = 0, j4 = null, x0 = 0, i2 = [], s2 = 0, g3 = null, D2 = 1, B2 = "";
  function F2(e, t) {
    Bt[Mt++] = x0, Bt[Mt++] = j4, j4 = e, x0 = t;
  }
  function tl(e, t, a) {
    i2[s2++] = D2, i2[s2++] = B2, i2[s2++] = g3, g3 = e;
    var l = D2;
    e = B2;
    var n = 32 - Ie(l) - 1;
    l &= ~(1 << n), a += 1;
    var i = 32 - Ie(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (l & (1 << s) - 1).toString(32), l >>= s, n -= s, D2 = 1 << 32 - Ie(t) + n | a << n | l, B2 = i + e;
    } else
      D2 = 1 << i | a << n | l, B2 = e;
  }
  function pa(e) {
    e.return !== null && (F2(e, 1), tl(e, 1, 0));
  }
  function ma(e) {
    for (; e === j4; )
      j4 = Bt[--Mt], Bt[Mt] = null, x0 = Bt[--Mt], Bt[Mt] = null;
    for (; e === g3; )
      g3 = i2[--s2], i2[s2] = null, B2 = i2[--s2], i2[s2] = null, D2 = i2[--s2], i2[s2] = null;
  }
  function al(e, t) {
    i2[s2++] = D2, i2[s2++] = B2, i2[s2++] = g3, D2 = t.id, B2 = t.overflow, g3 = e;
  }
  var y1 = null, Ye = null, Me = !1, C3 = null, c2 = !1, ha = Error(u(519));
  function v3(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw w0(n2(t, e)), ha;
  }
  function ll(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[ze] = e, t[g1] = l, a) {
      case "dialog":
        Se("cancel", t), Se("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Se("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Y0.length; a++)
          Se(Y0[a], t);
        break;
      case "source":
        Se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Se("error", t), Se("load", t);
        break;
      case "details":
        Se("toggle", t);
        break;
      case "input":
        Se("invalid", t), x4(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Se("invalid", t);
        break;
      case "textarea":
        Se("invalid", t), xt(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || x9(t.textContent, a) ? (l.popover != null && (Se("beforetoggle", t), Se("toggle", t)), l.onScroll != null && Se("scroll", t), l.onScrollEnd != null && Se("scrollend", t), l.onClick != null && (t.onclick = h2), t = !0) : t = !1, t || v3(e, !0);
  }
  function nl(e) {
    for (y1 = e.return; y1; )
      switch (y1.tag) {
        case 5:
        case 31:
        case 13:
          c2 = !1;
          return;
        case 27:
        case 3:
          c2 = !0;
          return;
        default:
          y1 = y1.return;
      }
  }
  function kt(e) {
    if (e !== y1) return !1;
    if (!Me) return nl(e), Me = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || T5(e.type, e.memoizedProps)), a = !a), a && Ye && v3(e), nl(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Ye = k9(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Ye = k9(e);
    } else
      t === 27 ? (t = Ye, z3(e.type) ? (e = R5, R5 = null, Ye = e) : Ye = t) : Ye = y1 ? r2(e.stateNode.nextSibling) : null;
    return !0;
  }
  function tt() {
    Ye = y1 = null, Me = !1;
  }
  function ga() {
    var e = C3;
    return e !== null && (q1 === null ? q1 = e : q1.push.apply(
      q1,
      e
    ), C3 = null), e;
  }
  function w0(e) {
    C3 === null ? C3 = [e] : C3.push(e);
  }
  var Ca = h(null), at = null, Q2 = null;
  function y3(e, t, a) {
    V(Ca, t._currentValue), t._currentValue = a;
  }
  function Y2(e) {
    e._currentValue = Ca.current, D(Ca);
  }
  function va(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function ya(e, t, a, l) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var v = 0; v < t.length; v++)
            if (r.context === t[v]) {
              i.lanes |= a, r = i.alternate, r !== null && (r.lanes |= a), va(
                i.return,
                a,
                e
              ), l || (s = null);
              break e;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(u(341));
        s.lanes |= a, i = s.alternate, i !== null && (i.lanes |= a), va(s, a, e), s = null;
      } else s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function _t(e, t, a, l) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(u(387));
        if (s = s.memoizedProps, s !== null) {
          var r = n.type;
          V1(n.pendingProps.value, s.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === Be.current) {
        if (s = n.alternate, s === null) throw Error(u(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(J0) : e = [J0]);
      }
      n = n.return;
    }
    e !== null && ya(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function N4(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!V1(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function lt(e) {
    at = e, Q2 = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function b1(e) {
    return il(at, e);
  }
  function O4(e, t) {
    return at === null && lt(e), il(e, t);
  }
  function il(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Q2 === null) {
      if (e === null) throw Error(u(308));
      Q2 = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Q2 = Q2.next = t;
    return a;
  }
  var k7 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, _7 = c.unstable_scheduleCallback, z7 = c.unstable_NormalPriority, n1 = {
    $$typeof: re,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ba() {
    return {
      controller: new k7(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function A0(e) {
    e.refCount--, e.refCount === 0 && _7(z7, function() {
      e.controller.abort();
    });
  }
  var S0 = null, xa = 0, zt = 0, Tt = null;
  function T7(e, t) {
    if (S0 === null) {
      var a = S0 = [];
      xa = 0, zt = S5(), Tt = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return xa++, t.then(sl, sl), t;
  }
  function sl() {
    if (--xa === 0 && S0 !== null) {
      Tt !== null && (Tt.status = "fulfilled");
      var e = S0;
      S0 = null, zt = 0, Tt = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function j7(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        a.push(n);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var n = 0; n < a.length; n++) (0, a[n])(t);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
          (0, a[n])(void 0);
      }
    ), l;
  }
  var cl = z.S;
  z.S = function(e, t) {
    Gn = S1(), typeof t == "object" && t !== null && typeof t.then == "function" && T7(e, t), cl !== null && cl(e, t);
  };
  var nt = h(null);
  function wa() {
    var e = nt.current;
    return e !== null ? e : Fe.pooledCache;
  }
  function U4(e, t) {
    t === null ? V(nt, nt.current) : V(nt, t.pool);
  }
  function ul() {
    var e = wa();
    return e === null ? null : { parent: n1._currentValue, pool: e };
  }
  var jt = Error(u(460)), Aa = Error(u(474)), R4 = Error(u(542)), Z4 = { then: function() {
  } };
  function rl(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function ol(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(h2, h2), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, dl(e), e;
      default:
        if (typeof t.status == "string") t.then(h2, h2);
        else {
          if (e = Fe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, dl(e), e;
        }
        throw st = t, jt;
    }
  }
  function it(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (st = a, jt) : a;
    }
  }
  var st = null;
  function fl() {
    if (st === null) throw Error(u(459));
    var e = st;
    return st = null, e;
  }
  function dl(e) {
    if (e === jt || e === R4)
      throw Error(u(483));
  }
  var Nt = null, L0 = 0;
  function q4(e) {
    var t = L0;
    return L0 += 1, Nt === null && (Nt = []), ol(Nt, e, t);
  }
  function E0(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function H4(e, t) {
    throw t.$$typeof === Y ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function pl(e) {
    function t(S, x) {
      if (e) {
        var L = S.deletions;
        L === null ? (S.deletions = [x], S.flags |= 16) : L.push(x);
      }
    }
    function a(S, x) {
      if (!e) return null;
      for (; x !== null; )
        t(S, x), x = x.sibling;
      return null;
    }
    function l(S) {
      for (var x = /* @__PURE__ */ new Map(); S !== null; )
        S.key !== null ? x.set(S.key, S) : x.set(S.index, S), S = S.sibling;
      return x;
    }
    function n(S, x) {
      return S = H2(S, x), S.index = 0, S.sibling = null, S;
    }
    function i(S, x, L) {
      return S.index = L, e ? (L = S.alternate, L !== null ? (L = L.index, L < x ? (S.flags |= 67108866, x) : L) : (S.flags |= 67108866, x)) : (S.flags |= 1048576, x);
    }
    function s(S) {
      return e && S.alternate === null && (S.flags |= 67108866), S;
    }
    function r(S, x, L, R) {
      return x === null || x.tag !== 6 ? (x = fa(L, S.mode, R), x.return = S, x) : (x = n(x, L), x.return = S, x);
    }
    function v(S, x, L, R) {
      var fe = L.type;
      return fe === ne ? N(
        S,
        x,
        L.props.children,
        R,
        L.key
      ) : x !== null && (x.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === O && it(fe) === x.type) ? (x = n(x, L.props), E0(x, L), x.return = S, x) : (x = T4(
        L.type,
        L.key,
        L.props,
        null,
        S.mode,
        R
      ), E0(x, L), x.return = S, x);
    }
    function E(S, x, L, R) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== L.containerInfo || x.stateNode.implementation !== L.implementation ? (x = da(L, S.mode, R), x.return = S, x) : (x = n(x, L.children || []), x.return = S, x);
    }
    function N(S, x, L, R, fe) {
      return x === null || x.tag !== 7 ? (x = et(
        L,
        S.mode,
        R,
        fe
      ), x.return = S, x) : (x = n(x, L), x.return = S, x);
    }
    function q(S, x, L) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = fa(
          "" + x,
          S.mode,
          L
        ), x.return = S, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case U:
            return L = T4(
              x.type,
              x.key,
              x.props,
              null,
              S.mode,
              L
            ), E0(L, x), L.return = S, L;
          case $:
            return x = da(
              x,
              S.mode,
              L
            ), x.return = S, x;
          case O:
            return x = it(x), q(S, x, L);
        }
        if (we(x) || J(x))
          return x = et(
            x,
            S.mode,
            L,
            null
          ), x.return = S, x;
        if (typeof x.then == "function")
          return q(S, q4(x), L);
        if (x.$$typeof === re)
          return q(
            S,
            O4(S, x),
            L
          );
        H4(S, x);
      }
      return null;
    }
    function B(S, x, L, R) {
      var fe = x !== null ? x.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return fe !== null ? null : r(S, x, "" + L, R);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case U:
            return L.key === fe ? v(S, x, L, R) : null;
          case $:
            return L.key === fe ? E(S, x, L, R) : null;
          case O:
            return L = it(L), B(S, x, L, R);
        }
        if (we(L) || J(L))
          return fe !== null ? null : N(S, x, L, R, null);
        if (typeof L.then == "function")
          return B(
            S,
            x,
            q4(L),
            R
          );
        if (L.$$typeof === re)
          return B(
            S,
            x,
            O4(S, L),
            R
          );
        H4(S, L);
      }
      return null;
    }
    function _(S, x, L, R, fe) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return S = S.get(L) || null, r(x, S, "" + R, fe);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case U:
            return S = S.get(
              R.key === null ? L : R.key
            ) || null, v(x, S, R, fe);
          case $:
            return S = S.get(
              R.key === null ? L : R.key
            ) || null, E(x, S, R, fe);
          case O:
            return R = it(R), _(
              S,
              x,
              L,
              R,
              fe
            );
        }
        if (we(R) || J(R))
          return S = S.get(L) || null, N(x, S, R, fe, null);
        if (typeof R.then == "function")
          return _(
            S,
            x,
            L,
            q4(R),
            fe
          );
        if (R.$$typeof === re)
          return _(
            S,
            x,
            L,
            O4(x, R),
            fe
          );
        H4(x, R);
      }
      return null;
    }
    function ie(S, x, L, R) {
      for (var fe = null, ke = null, ue = x, xe = x = 0, De = null; ue !== null && xe < L.length; xe++) {
        ue.index > xe ? (De = ue, ue = null) : De = ue.sibling;
        var _e = B(
          S,
          ue,
          L[xe],
          R
        );
        if (_e === null) {
          ue === null && (ue = De);
          break;
        }
        e && ue && _e.alternate === null && t(S, ue), x = i(_e, x, xe), ke === null ? fe = _e : ke.sibling = _e, ke = _e, ue = De;
      }
      if (xe === L.length)
        return a(S, ue), Me && F2(S, xe), fe;
      if (ue === null) {
        for (; xe < L.length; xe++)
          ue = q(S, L[xe], R), ue !== null && (x = i(
            ue,
            x,
            xe
          ), ke === null ? fe = ue : ke.sibling = ue, ke = ue);
        return Me && F2(S, xe), fe;
      }
      for (ue = l(ue); xe < L.length; xe++)
        De = _(
          ue,
          S,
          xe,
          L[xe],
          R
        ), De !== null && (e && De.alternate !== null && ue.delete(
          De.key === null ? xe : De.key
        ), x = i(
          De,
          x,
          xe
        ), ke === null ? fe = De : ke.sibling = De, ke = De);
      return e && ue.forEach(function(U3) {
        return t(S, U3);
      }), Me && F2(S, xe), fe;
    }
    function pe(S, x, L, R) {
      if (L == null) throw Error(u(151));
      for (var fe = null, ke = null, ue = x, xe = x = 0, De = null, _e = L.next(); ue !== null && !_e.done; xe++, _e = L.next()) {
        ue.index > xe ? (De = ue, ue = null) : De = ue.sibling;
        var U3 = B(S, ue, _e.value, R);
        if (U3 === null) {
          ue === null && (ue = De);
          break;
        }
        e && ue && U3.alternate === null && t(S, ue), x = i(U3, x, xe), ke === null ? fe = U3 : ke.sibling = U3, ke = U3, ue = De;
      }
      if (_e.done)
        return a(S, ue), Me && F2(S, xe), fe;
      if (ue === null) {
        for (; !_e.done; xe++, _e = L.next())
          _e = q(S, _e.value, R), _e !== null && (x = i(_e, x, xe), ke === null ? fe = _e : ke.sibling = _e, ke = _e);
        return Me && F2(S, xe), fe;
      }
      for (ue = l(ue); !_e.done; xe++, _e = L.next())
        _e = _(ue, S, xe, _e.value, R), _e !== null && (e && _e.alternate !== null && ue.delete(_e.key === null ? xe : _e.key), x = i(_e, x, xe), ke === null ? fe = _e : ke.sibling = _e, ke = _e);
      return e && ue.forEach(function(Gs) {
        return t(S, Gs);
      }), Me && F2(S, xe), fe;
    }
    function Ze(S, x, L, R) {
      if (typeof L == "object" && L !== null && L.type === ne && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case U:
            e: {
              for (var fe = L.key; x !== null; ) {
                if (x.key === fe) {
                  if (fe = L.type, fe === ne) {
                    if (x.tag === 7) {
                      a(
                        S,
                        x.sibling
                      ), R = n(
                        x,
                        L.props.children
                      ), R.return = S, S = R;
                      break e;
                    }
                  } else if (x.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === O && it(fe) === x.type) {
                    a(
                      S,
                      x.sibling
                    ), R = n(x, L.props), E0(R, L), R.return = S, S = R;
                    break e;
                  }
                  a(S, x);
                  break;
                } else t(S, x);
                x = x.sibling;
              }
              L.type === ne ? (R = et(
                L.props.children,
                S.mode,
                R,
                L.key
              ), R.return = S, S = R) : (R = T4(
                L.type,
                L.key,
                L.props,
                null,
                S.mode,
                R
              ), E0(R, L), R.return = S, S = R);
            }
            return s(S);
          case $:
            e: {
              for (fe = L.key; x !== null; ) {
                if (x.key === fe)
                  if (x.tag === 4 && x.stateNode.containerInfo === L.containerInfo && x.stateNode.implementation === L.implementation) {
                    a(
                      S,
                      x.sibling
                    ), R = n(x, L.children || []), R.return = S, S = R;
                    break e;
                  } else {
                    a(S, x);
                    break;
                  }
                else t(S, x);
                x = x.sibling;
              }
              R = da(L, S.mode, R), R.return = S, S = R;
            }
            return s(S);
          case O:
            return L = it(L), Ze(
              S,
              x,
              L,
              R
            );
        }
        if (we(L))
          return ie(
            S,
            x,
            L,
            R
          );
        if (J(L)) {
          if (fe = J(L), typeof fe != "function") throw Error(u(150));
          return L = fe.call(L), pe(
            S,
            x,
            L,
            R
          );
        }
        if (typeof L.then == "function")
          return Ze(
            S,
            x,
            q4(L),
            R
          );
        if (L.$$typeof === re)
          return Ze(
            S,
            x,
            O4(S, L),
            R
          );
        H4(S, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, x !== null && x.tag === 6 ? (a(S, x.sibling), R = n(x, L), R.return = S, S = R) : (a(S, x), R = fa(L, S.mode, R), R.return = S, S = R), s(S)) : a(S, x);
    }
    return function(S, x, L, R) {
      try {
        L0 = 0;
        var fe = Ze(
          S,
          x,
          L,
          R
        );
        return Nt = null, fe;
      } catch (ue) {
        if (ue === jt || ue === R4) throw ue;
        var ke = X1(29, ue, null, S.mode);
        return ke.lanes = R, ke.return = S, ke;
      } finally {
      }
    };
  }
  var ct = pl(!0), ml = pl(!1), b3 = !1;
  function Sa(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function La(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function x3(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function w3(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Te & 2) !== 0) {
      var n = l.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = z4(e), W8(e, null, a), t;
    }
    return _4(e, l, t, a), z4(e);
  }
  function D0(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, r3(e, a);
    }
  }
  function Ea(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, i = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var s = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, a = a.next;
        } while (a !== null);
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Da = !1;
  function B0() {
    if (Da) {
      var e = Tt;
      if (e !== null) throw e;
    }
  }
  function M0(e, t, a, l) {
    Da = !1;
    var n = e.updateQueue;
    b3 = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var v = r, E = v.next;
      v.next = null, s === null ? i = E : s.next = E, s = v;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, r = N.lastBaseUpdate, r !== s && (r === null ? N.firstBaseUpdate = E : r.next = E, N.lastBaseUpdate = v));
    }
    if (i !== null) {
      var q = n.baseState;
      s = 0, N = E = v = null, r = i;
      do {
        var B = r.lane & -536870913, _ = B !== r.lane;
        if (_ ? (Ee & B) === B : (l & B) === B) {
          B !== 0 && B === zt && (Da = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var ie = e, pe = r;
            B = t;
            var Ze = a;
            switch (pe.tag) {
              case 1:
                if (ie = pe.payload, typeof ie == "function") {
                  q = ie.call(Ze, q, B);
                  break e;
                }
                q = ie;
                break e;
              case 3:
                ie.flags = ie.flags & -65537 | 128;
              case 0:
                if (ie = pe.payload, B = typeof ie == "function" ? ie.call(Ze, q, B) : ie, B == null) break e;
                q = T({}, q, B);
                break e;
              case 2:
                b3 = !0;
            }
          }
          B = r.callback, B !== null && (e.flags |= 64, _ && (e.flags |= 8192), _ = n.callbacks, _ === null ? n.callbacks = [B] : _.push(B));
        } else
          _ = {
            lane: B,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, N === null ? (E = N = _, v = q) : N = N.next = _, s |= B;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          _ = r, r = _.next, _.next = null, n.lastBaseUpdate = _, n.shared.pending = null;
        }
      } while (!0);
      N === null && (v = q), n.baseState = v, n.firstBaseUpdate = E, n.lastBaseUpdate = N, i === null && (n.shared.lanes = 0), D3 |= s, e.lanes = s, e.memoizedState = q;
    }
  }
  function hl(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function gl(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        hl(a[e], t);
  }
  var Ot = h(null), F4 = h(0);
  function Cl(e, t) {
    e = P2, V(F4, e), V(Ot, t), P2 = e | t.baseLanes;
  }
  function Ba() {
    V(F4, P2), V(Ot, Ot.current);
  }
  function Ma() {
    P2 = F4.current, D(Ot), D(F4);
  }
  var K1 = h(null), u2 = null;
  function A3(e) {
    var t = e.alternate;
    V(e1, e1.current & 1), V(K1, e), u2 === null && (t === null || Ot.current !== null || t.memoizedState !== null) && (u2 = e);
  }
  function ka(e) {
    V(e1, e1.current), V(K1, e), u2 === null && (u2 = e);
  }
  function vl(e) {
    e.tag === 22 ? (V(e1, e1.current), V(K1, e), u2 === null && (u2 = e)) : S3();
  }
  function S3() {
    V(e1, e1.current), V(K1, K1.current);
  }
  function J1(e) {
    D(K1), u2 === e && (u2 = null), D(e1);
  }
  var e1 = h(0);
  function Q4(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || O5(a) || U5(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var G2 = 0, be = null, Ue = null, i1 = null, Y4 = !1, Ut = !1, ut = !1, G4 = 0, k0 = 0, Rt = null, N7 = 0;
  function $e() {
    throw Error(u(321));
  }
  function _a(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!V1(e[a], t[a])) return !1;
    return !0;
  }
  function za(e, t, a, l, n, i) {
    return G2 = i, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? tn : Xa, ut = !1, i = a(l, n), ut = !1, Ut && (i = bl(
      t,
      a,
      l,
      n
    )), yl(e), i;
  }
  function yl(e) {
    z.H = T0;
    var t = Ue !== null && Ue.next !== null;
    if (G2 = 0, i1 = Ue = be = null, Y4 = !1, k0 = 0, Rt = null, t) throw Error(u(300));
    e === null || s1 || (e = e.dependencies, e !== null && N4(e) && (s1 = !0));
  }
  function bl(e, t, a, l) {
    be = e;
    var n = 0;
    do {
      if (Ut && (Rt = null), k0 = 0, Ut = !1, 25 <= n) throw Error(u(301));
      if (n += 1, i1 = Ue = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      z.H = an, i = t(a, l);
    } while (Ut);
    return i;
  }
  function O7() {
    var e = z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? _0(t) : t, e = e.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function Ta() {
    var e = G4 !== 0;
    return G4 = 0, e;
  }
  function ja(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Na(e) {
    if (Y4) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Y4 = !1;
    }
    G2 = 0, i1 = Ue = be = null, Ut = !1, k0 = G4 = 0, Rt = null;
  }
  function k1() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return i1 === null ? be.memoizedState = i1 = e : i1 = i1.next = e, i1;
  }
  function t1() {
    if (Ue === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = i1 === null ? be.memoizedState : i1.next;
    if (t !== null)
      i1 = t, Ue = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(u(467)) : Error(u(310));
      Ue = e, e = {
        memoizedState: Ue.memoizedState,
        baseState: Ue.baseState,
        baseQueue: Ue.baseQueue,
        queue: Ue.queue,
        next: null
      }, i1 === null ? be.memoizedState = i1 = e : i1 = i1.next = e;
    }
    return i1;
  }
  function V4() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function _0(e) {
    var t = k0;
    return k0 += 1, Rt === null && (Rt = []), e = ol(Rt, e, t), t = be, (i1 === null ? t.memoizedState : i1.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? tn : Xa), e;
  }
  function X4(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return _0(e);
      if (e.$$typeof === re) return b1(e);
    }
    throw Error(u(438, String(e)));
  }
  function Oa(e) {
    var t = null, a = be.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = be.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = V4(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = F;
    return t.index++, a;
  }
  function V2(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function K4(e) {
    var t = t1();
    return Ua(t, Ue, e);
  }
  function Ua(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = a;
    var n = e.baseQueue, i = l.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, l.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var r = s = null, v = null, E = t, N = !1;
      do {
        var q = E.lane & -536870913;
        if (q !== E.lane ? (Ee & q) === q : (G2 & q) === q) {
          var B = E.revertLane;
          if (B === 0)
            v !== null && (v = v.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }), q === zt && (N = !0);
          else if ((G2 & B) === B) {
            E = E.next, B === zt && (N = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: E.revertLane,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }, v === null ? (r = v = q, s = i) : v = v.next = q, be.lanes |= B, D3 |= B;
          q = E.action, ut && a(i, q), i = E.hasEagerState ? E.eagerState : a(i, q);
        } else
          B = {
            lane: q,
            revertLane: E.revertLane,
            gesture: E.gesture,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          }, v === null ? (r = v = B, s = i) : v = v.next = B, be.lanes |= q, D3 |= q;
        E = E.next;
      } while (E !== null && E !== t);
      if (v === null ? s = i : v.next = r, !V1(i, e.memoizedState) && (s1 = !0, N && (a = Tt, a !== null)))
        throw a;
      e.memoizedState = i, e.baseState = s, e.baseQueue = v, l.lastRenderedState = i;
    }
    return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Ra(e) {
    var t = t1(), a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, n = a.pending, i = t.memoizedState;
    if (n !== null) {
      a.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      V1(i, t.memoizedState) || (s1 = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), a.lastRenderedState = i;
    }
    return [i, l];
  }
  function xl(e, t, a) {
    var l = be, n = t1(), i = Me;
    if (i) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var s = !V1(
      (Ue || n).memoizedState,
      a
    );
    if (s && (n.memoizedState = a, s1 = !0), n = n.queue, Ha(Sl.bind(null, l, n, e), [
      e
    ]), n.getSnapshot !== t || s || i1 !== null && i1.memoizedState.tag & 1) {
      if (l.flags |= 2048, Zt(
        9,
        { destroy: void 0 },
        Al.bind(
          null,
          l,
          n,
          a,
          t
        ),
        null
      ), Fe === null) throw Error(u(349));
      i || (G2 & 127) !== 0 || wl(l, t, a);
    }
    return a;
  }
  function wl(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = V4(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Al(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Ll(t) && El(e);
  }
  function Sl(e, t, a) {
    return a(function() {
      Ll(t) && El(e);
    });
  }
  function Ll(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !V1(e, a);
    } catch {
      return !0;
    }
  }
  function El(e) {
    var t = P3(e, 2);
    t !== null && H1(t, e, 2);
  }
  function Za(e) {
    var t = k1();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), ut) {
        w2(!0);
        try {
          a();
        } finally {
          w2(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: V2,
      lastRenderedState: e
    }, t;
  }
  function Dl(e, t, a, l) {
    return e.baseState = a, Ua(
      e,
      Ue,
      typeof l == "function" ? l : V2
    );
  }
  function U7(e, t, a, l, n) {
    if (W4(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      z.T !== null ? a(!0) : i.isTransition = !1, l(i), a = t.pending, a === null ? (i.next = t.pending = i, Bl(t, i)) : (i.next = a.next, t.pending = a.next = i);
    }
  }
  function Bl(e, t) {
    var a = t.action, l = t.payload, n = e.state;
    if (t.isTransition) {
      var i = z.T, s = {};
      z.T = s;
      try {
        var r = a(n, l), v = z.S;
        v !== null && v(s, r), Ml(e, t, r);
      } catch (E) {
        qa(e, t, E);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), z.T = i;
      }
    } else
      try {
        i = a(n, l), Ml(e, t, i);
      } catch (E) {
        qa(e, t, E);
      }
  }
  function Ml(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        kl(e, t, l);
      },
      function(l) {
        return qa(e, t, l);
      }
    ) : kl(e, t, a);
  }
  function kl(e, t, a) {
    t.status = "fulfilled", t.value = a, _l(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Bl(e, a)));
  }
  function qa(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, _l(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function _l(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function zl(e, t) {
    return t;
  }
  function Tl(e, t) {
    if (Me) {
      var a = Fe.formState;
      if (a !== null) {
        e: {
          var l = be;
          if (Me) {
            if (Ye) {
              t: {
                for (var n = Ye, i = c2; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = r2(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Ye = r2(
                  n.nextSibling
                ), l = n.data === "F!";
                break e;
              }
            }
            v3(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = k1(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: zl,
      lastRenderedState: t
    }, a.queue = l, a = Il.bind(
      null,
      be,
      l
    ), l.dispatch = a, l = Za(!1), i = Va.bind(
      null,
      be,
      !1,
      l.queue
    ), l = k1(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = n, a = U7.bind(
      null,
      be,
      n,
      i,
      a
    ), n.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function jl(e) {
    var t = t1();
    return Nl(t, Ue, e);
  }
  function Nl(e, t, a) {
    if (t = Ua(
      e,
      t,
      zl
    )[0], e = K4(V2)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = _0(t);
      } catch (s) {
        throw s === jt ? R4 : s;
      }
    else l = t;
    t = t1();
    var n = t.queue, i = n.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, Zt(
      9,
      { destroy: void 0 },
      R7.bind(null, n, a),
      null
    )), [l, i, e];
  }
  function R7(e, t) {
    e.action = t;
  }
  function Ol(e) {
    var t = t1(), a = Ue;
    if (a !== null)
      return Nl(t, a, e);
    t1(), t = t.memoizedState, a = t1();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Zt(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = be.updateQueue, t === null && (t = V4(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Ul() {
    return t1().memoizedState;
  }
  function J4(e, t, a, l) {
    var n = k1();
    be.flags |= e, n.memoizedState = Zt(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function $4(e, t, a, l) {
    var n = t1();
    l = l === void 0 ? null : l;
    var i = n.memoizedState.inst;
    Ue !== null && l !== null && _a(l, Ue.memoizedState.deps) ? n.memoizedState = Zt(t, i, a, l) : (be.flags |= e, n.memoizedState = Zt(
      1 | t,
      i,
      a,
      l
    ));
  }
  function Rl(e, t) {
    J4(8390656, 8, e, t);
  }
  function Ha(e, t) {
    $4(2048, 8, e, t);
  }
  function Z7(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = V4(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Zl(e) {
    var t = t1().memoizedState;
    return Z7({ ref: t, nextImpl: e }), function() {
      if ((Te & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ql(e, t) {
    return $4(4, 2, e, t);
  }
  function Hl(e, t) {
    return $4(4, 4, e, t);
  }
  function Fl(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Ql(e, t, a) {
    a = a != null ? a.concat([e]) : null, $4(4, 4, Fl.bind(null, t, e), a);
  }
  function Fa() {
  }
  function Yl(e, t) {
    var a = t1();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && _a(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Gl(e, t) {
    var a = t1();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && _a(t, l[1]))
      return l[0];
    if (l = e(), ut) {
      w2(!0);
      try {
        e();
      } finally {
        w2(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function Qa(e, t, a) {
    return a === void 0 || (G2 & 1073741824) !== 0 && (Ee & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Xn(), be.lanes |= e, D3 |= e, a);
  }
  function Vl(e, t, a, l) {
    return V1(a, t) ? a : Ot.current !== null ? (e = Qa(e, a, l), V1(e, t) || (s1 = !0), e) : (G2 & 42) === 0 || (G2 & 1073741824) !== 0 && (Ee & 261930) === 0 ? (s1 = !0, e.memoizedState = a) : (e = Xn(), be.lanes |= e, D3 |= e, t);
  }
  function Xl(e, t, a, l, n) {
    var i = j.p;
    j.p = i !== 0 && 8 > i ? i : 8;
    var s = z.T, r = {};
    z.T = r, Va(e, !1, t, a);
    try {
      var v = n(), E = z.S;
      if (E !== null && E(r, v), v !== null && typeof v == "object" && typeof v.then == "function") {
        var N = j7(
          v,
          l
        );
        z0(
          e,
          t,
          N,
          I1(e)
        );
      } else
        z0(
          e,
          t,
          l,
          I1(e)
        );
    } catch (q) {
      z0(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        I1()
      );
    } finally {
      j.p = i, s !== null && r.types !== null && (s.types = r.types), z.T = s;
    }
  }
  function q7() {
  }
  function Ya(e, t, a, l) {
    if (e.tag !== 5) throw Error(u(476));
    var n = Kl(e).queue;
    Xl(
      e,
      n,
      t,
      G,
      a === null ? q7 : function() {
        return Jl(e), a(l);
      }
    );
  }
  function Kl(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: G,
      baseState: G,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: V2,
        lastRenderedState: G
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: V2,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Jl(e) {
    var t = Kl(e);
    t.next === null && (t = e.alternate.memoizedState), z0(
      e,
      t.next.queue,
      {},
      I1()
    );
  }
  function Ga() {
    return b1(J0);
  }
  function $l() {
    return t1().memoizedState;
  }
  function Wl() {
    return t1().memoizedState;
  }
  function H7(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = I1();
          e = x3(a);
          var l = w3(t, e, a);
          l !== null && (H1(l, t, a), D0(l, t, a)), t = { cache: ba() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function F7(e, t, a) {
    var l = I1();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, W4(e) ? Pl(t, a) : (a = ra(e, t, a, l), a !== null && (H1(a, e, l), en(a, t, l)));
  }
  function Il(e, t, a) {
    var l = I1();
    z0(e, t, a, l);
  }
  function z0(e, t, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (W4(e)) Pl(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, r = i(s, a);
          if (n.hasEagerState = !0, n.eagerState = r, V1(r, s))
            return _4(e, t, n, 0), Fe === null && k4(), !1;
        } catch {
        } finally {
        }
      if (a = ra(e, t, n, l), a !== null)
        return H1(a, e, l), en(a, t, l), !0;
    }
    return !1;
  }
  function Va(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: S5(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, W4(e)) {
      if (t) throw Error(u(479));
    } else
      t = ra(
        e,
        a,
        l,
        2
      ), t !== null && H1(t, e, 2);
  }
  function W4(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function Pl(e, t) {
    Ut = Y4 = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function en(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, r3(e, a);
    }
  }
  var T0 = {
    readContext: b1,
    use: X4,
    useCallback: $e,
    useContext: $e,
    useEffect: $e,
    useImperativeHandle: $e,
    useLayoutEffect: $e,
    useInsertionEffect: $e,
    useMemo: $e,
    useReducer: $e,
    useRef: $e,
    useState: $e,
    useDebugValue: $e,
    useDeferredValue: $e,
    useTransition: $e,
    useSyncExternalStore: $e,
    useId: $e,
    useHostTransitionStatus: $e,
    useFormState: $e,
    useActionState: $e,
    useOptimistic: $e,
    useMemoCache: $e,
    useCacheRefresh: $e
  };
  T0.useEffectEvent = $e;
  var tn = {
    readContext: b1,
    use: X4,
    useCallback: function(e, t) {
      return k1().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: b1,
    useEffect: Rl,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, J4(
        4194308,
        4,
        Fl.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return J4(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      J4(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = k1();
      t = t === void 0 ? null : t;
      var l = e();
      if (ut) {
        w2(!0);
        try {
          e();
        } finally {
          w2(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = k1();
      if (a !== void 0) {
        var n = a(t);
        if (ut) {
          w2(!0);
          try {
            a(t);
          } finally {
            w2(!1);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, l.queue = e, e = e.dispatch = F7.bind(
        null,
        be,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = k1();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Za(e);
      var t = e.queue, a = Il.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Fa,
    useDeferredValue: function(e, t) {
      var a = k1();
      return Qa(a, e, t);
    },
    useTransition: function() {
      var e = Za(!1);
      return e = Xl.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), k1().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = be, n = k1();
      if (Me) {
        if (a === void 0)
          throw Error(u(407));
        a = a();
      } else {
        if (a = t(), Fe === null)
          throw Error(u(349));
        (Ee & 127) !== 0 || wl(l, t, a);
      }
      n.memoizedState = a;
      var i = { value: a, getSnapshot: t };
      return n.queue = i, Rl(Sl.bind(null, l, i, e), [
        e
      ]), l.flags |= 2048, Zt(
        9,
        { destroy: void 0 },
        Al.bind(
          null,
          l,
          i,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = k1(), t = Fe.identifierPrefix;
      if (Me) {
        var a = B2, l = D2;
        a = (l & ~(1 << 32 - Ie(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = G4++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = N7++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ga,
    useFormState: Tl,
    useActionState: Tl,
    useOptimistic: function(e) {
      var t = k1();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Va.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Oa,
    useCacheRefresh: function() {
      return k1().memoizedState = H7.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = k1(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Te & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Xa = {
    readContext: b1,
    use: X4,
    useCallback: Yl,
    useContext: b1,
    useEffect: Ha,
    useImperativeHandle: Ql,
    useInsertionEffect: ql,
    useLayoutEffect: Hl,
    useMemo: Gl,
    useReducer: K4,
    useRef: Ul,
    useState: function() {
      return K4(V2);
    },
    useDebugValue: Fa,
    useDeferredValue: function(e, t) {
      var a = t1();
      return Vl(
        a,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = K4(V2)[0], t = t1().memoizedState;
      return [
        typeof e == "boolean" ? e : _0(e),
        t
      ];
    },
    useSyncExternalStore: xl,
    useId: $l,
    useHostTransitionStatus: Ga,
    useFormState: jl,
    useActionState: jl,
    useOptimistic: function(e, t) {
      var a = t1();
      return Dl(a, Ue, e, t);
    },
    useMemoCache: Oa,
    useCacheRefresh: Wl
  };
  Xa.useEffectEvent = Zl;
  var an = {
    readContext: b1,
    use: X4,
    useCallback: Yl,
    useContext: b1,
    useEffect: Ha,
    useImperativeHandle: Ql,
    useInsertionEffect: ql,
    useLayoutEffect: Hl,
    useMemo: Gl,
    useReducer: Ra,
    useRef: Ul,
    useState: function() {
      return Ra(V2);
    },
    useDebugValue: Fa,
    useDeferredValue: function(e, t) {
      var a = t1();
      return Ue === null ? Qa(a, e, t) : Vl(
        a,
        Ue.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ra(V2)[0], t = t1().memoizedState;
      return [
        typeof e == "boolean" ? e : _0(e),
        t
      ];
    },
    useSyncExternalStore: xl,
    useId: $l,
    useHostTransitionStatus: Ga,
    useFormState: Ol,
    useActionState: Ol,
    useOptimistic: function(e, t) {
      var a = t1();
      return Ue !== null ? Dl(a, Ue, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Oa,
    useCacheRefresh: Wl
  };
  an.useEffectEvent = Zl;
  function Ka(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : T({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Ja = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = I1(), n = x3(l);
      n.payload = t, a != null && (n.callback = a), t = w3(e, n, l), t !== null && (H1(t, e, l), D0(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = I1(), n = x3(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = w3(e, n, l), t !== null && (H1(t, e, l), D0(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = I1(), l = x3(a);
      l.tag = 2, t != null && (l.callback = t), t = w3(e, l, a), t !== null && (H1(t, e, a), D0(t, e, a));
    }
  };
  function ln(e, t, a, l, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, i, s) : t.prototype && t.prototype.isPureReactComponent ? !y0(a, l) || !y0(n, i) : !0;
  }
  function nn(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && Ja.enqueueReplaceState(t, t.state, null);
  }
  function rt(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = T({}, a));
      for (var n in e)
        a[n] === void 0 && (a[n] = e[n]);
    }
    return a;
  }
  function sn(e) {
    M4(e);
  }
  function cn(e) {
    console.error(e);
  }
  function un(e) {
    M4(e);
  }
  function I4(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function rn(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function $a(e, t, a) {
    return a = x3(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      I4(e, t);
    }, a;
  }
  function on(e) {
    return e = x3(e), e.tag = 3, e;
  }
  function fn(e, t, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = l.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        rn(t, a, l);
      };
    }
    var s = a.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      rn(t, a, l), typeof n != "function" && (B3 === null ? B3 = /* @__PURE__ */ new Set([this]) : B3.add(this));
      var r = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function Q7(e, t, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && _t(
        t,
        a,
        n,
        !0
      ), a = K1.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return u2 === null ? o6() : a.alternate === null && We === 0 && (We = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === Z4 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), x5(e, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === Z4 ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), x5(e, l, n)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return x5(e, l, n), o6(), !1;
    }
    if (Me)
      return t = K1.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== ha && (e = Error(u(422), { cause: l }), w0(n2(e, a)))) : (l !== ha && (t = Error(u(423), {
        cause: l
      }), w0(
        n2(t, a)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = n2(l, a), n = $a(
        e.stateNode,
        l,
        n
      ), Ea(e, n), We !== 4 && (We = 2)), !1;
    var i = Error(u(520), { cause: l });
    if (i = n2(i, a), H0 === null ? H0 = [i] : H0.push(i), We !== 4 && (We = 2), t === null) return !0;
    l = n2(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = n & -n, a.lanes |= e, e = $a(a.stateNode, l, e), Ea(a, e), !1;
        case 1:
          if (t = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (B3 === null || !B3.has(i))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = on(n), fn(
              n,
              e,
              a,
              l
            ), Ea(a, n), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Wa = Error(u(461)), s1 = !1;
  function x1(e, t, a, l) {
    t.child = e === null ? ml(t, null, a, l) : ct(
      t,
      e.child,
      a,
      l
    );
  }
  function dn(e, t, a, l, n) {
    a = a.render;
    var i = t.ref;
    if ("ref" in l) {
      var s = {};
      for (var r in l)
        r !== "ref" && (s[r] = l[r]);
    } else s = l;
    return lt(t), l = za(
      e,
      t,
      a,
      s,
      i,
      n
    ), r = Ta(), e !== null && !s1 ? (ja(e, t, n), X2(e, t, n)) : (Me && r && pa(t), t.flags |= 1, x1(e, t, l, n), t.child);
  }
  function pn(e, t, a, l, n) {
    if (e === null) {
      var i = a.type;
      return typeof i == "function" && !oa(i) && i.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = i, mn(
        e,
        t,
        i,
        l,
        n
      )) : (e = T4(
        a.type,
        null,
        l,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !i5(e, n)) {
      var s = i.memoizedProps;
      if (a = a.compare, a = a !== null ? a : y0, a(s, l) && e.ref === t.ref)
        return X2(e, t, n);
    }
    return t.flags |= 1, e = H2(i, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function mn(e, t, a, l, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (y0(i, l) && e.ref === t.ref)
        if (s1 = !1, t.pendingProps = l = i, i5(e, n))
          (e.flags & 131072) !== 0 && (s1 = !0);
        else
          return t.lanes = e.lanes, X2(e, t, n);
    }
    return Ia(
      e,
      t,
      a,
      l,
      n
    );
  }
  function hn(e, t, a, l) {
    var n = l.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~i;
        } else l = 0, t.child = null;
        return gn(
          e,
          t,
          i,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && U4(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Cl(t, i) : Ba(), vl(t);
      else
        return l = t.lanes = 536870912, gn(
          e,
          t,
          i !== null ? i.baseLanes | a : a,
          a,
          l
        );
    } else
      i !== null ? (U4(t, i.cachePool), Cl(t, i), S3(), t.memoizedState = null) : (e !== null && U4(t, null), Ba(), S3());
    return x1(e, t, n, a), t.child;
  }
  function j0(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function gn(e, t, a, l, n) {
    var i = wa();
    return i = i === null ? null : { parent: n1._currentValue, pool: i }, t.memoizedState = {
      baseLanes: a,
      cachePool: i
    }, e !== null && U4(t, null), Ba(), vl(t), e !== null && _t(e, t, l, !0), t.childLanes = n, null;
  }
  function P4(e, t) {
    return t = t6(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Cn(e, t, a) {
    return ct(t, e.child, null, a), e = P4(t, t.pendingProps), e.flags |= 2, J1(t), t.memoizedState = null, e;
  }
  function Y7(e, t, a) {
    var l = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Me) {
        if (l.mode === "hidden")
          return e = P4(t, l), t.lanes = 536870912, j0(null, e);
        if (ka(t), (e = Ye) ? (e = M9(
          e,
          c2
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: g3 !== null ? { id: D2, overflow: B2 } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = P8(e), a.return = t, t.child = a, y1 = t, Ye = null)) : e = null, e === null) throw v3(t);
        return t.lanes = 536870912, null;
      }
      return P4(t, l);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (ka(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Cn(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (s1 || _t(e, t, a, !1), n = (a & e.childLanes) !== 0, s1 || n) {
        if (l = Fe, l !== null && (s = n0(l, a), s !== 0 && s !== i.retryLane))
          throw i.retryLane = s, P3(e, s), H1(l, e, s), Wa;
        o6(), t = Cn(
          e,
          t,
          a
        );
      } else
        e = i.treeContext, Ye = r2(s.nextSibling), y1 = t, Me = !0, C3 = null, c2 = !1, e !== null && al(t, e), t = P4(t, l), t.flags |= 4096;
      return t;
    }
    return e = H2(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function e6(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Ia(e, t, a, l, n) {
    return lt(t), a = za(
      e,
      t,
      a,
      l,
      void 0,
      n
    ), l = Ta(), e !== null && !s1 ? (ja(e, t, n), X2(e, t, n)) : (Me && l && pa(t), t.flags |= 1, x1(e, t, a, n), t.child);
  }
  function vn(e, t, a, l, n, i) {
    return lt(t), t.updateQueue = null, a = bl(
      t,
      l,
      a,
      n
    ), yl(e), l = Ta(), e !== null && !s1 ? (ja(e, t, i), X2(e, t, i)) : (Me && l && pa(t), t.flags |= 1, x1(e, t, a, i), t.child);
  }
  function yn(e, t, a, l, n) {
    if (lt(t), t.stateNode === null) {
      var i = Dt, s = a.contextType;
      typeof s == "object" && s !== null && (i = b1(s)), i = new a(l, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ja, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = l, i.state = t.memoizedState, i.refs = {}, Sa(t), s = a.contextType, i.context = typeof s == "object" && s !== null ? b1(s) : Dt, i.state = t.memoizedState, s = a.getDerivedStateFromProps, typeof s == "function" && (Ka(
        t,
        a,
        s,
        l
      ), i.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Ja.enqueueReplaceState(i, i.state, null), M0(t, l, i, n), B0(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      i = t.stateNode;
      var r = t.memoizedProps, v = rt(a, r);
      i.props = v;
      var E = i.context, N = a.contextType;
      s = Dt, typeof N == "object" && N !== null && (s = b1(N));
      var q = a.getDerivedStateFromProps;
      N = typeof q == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, N || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || E !== s) && nn(
        t,
        i,
        l,
        s
      ), b3 = !1;
      var B = t.memoizedState;
      i.state = B, M0(t, l, i, n), B0(), E = t.memoizedState, r || B !== E || b3 ? (typeof q == "function" && (Ka(
        t,
        a,
        q,
        l
      ), E = t.memoizedState), (v = b3 || ln(
        t,
        a,
        v,
        l,
        B,
        E,
        s
      )) ? (N || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = E), i.props = l, i.state = E, i.context = s, l = v) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      i = t.stateNode, La(e, t), s = t.memoizedProps, N = rt(a, s), i.props = N, q = t.pendingProps, B = i.context, E = a.contextType, v = Dt, typeof E == "object" && E !== null && (v = b1(E)), r = a.getDerivedStateFromProps, (E = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== q || B !== v) && nn(
        t,
        i,
        l,
        v
      ), b3 = !1, B = t.memoizedState, i.state = B, M0(t, l, i, n), B0();
      var _ = t.memoizedState;
      s !== q || B !== _ || b3 || e !== null && e.dependencies !== null && N4(e.dependencies) ? (typeof r == "function" && (Ka(
        t,
        a,
        r,
        l
      ), _ = t.memoizedState), (N = b3 || ln(
        t,
        a,
        N,
        l,
        B,
        _,
        v
      ) || e !== null && e.dependencies !== null && N4(e.dependencies)) ? (E || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, _, v), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        l,
        _,
        v
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = _), i.props = l, i.state = _, i.context = v, l = N) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && B === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return i = l, e6(e, t), l = (t.flags & 128) !== 0, i || l ? (i = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && l ? (t.child = ct(
      t,
      e.child,
      null,
      n
    ), t.child = ct(
      t,
      null,
      a,
      n
    )) : x1(e, t, a, n), t.memoizedState = i.state, e = t.child) : e = X2(
      e,
      t,
      n
    ), e;
  }
  function bn(e, t, a, l) {
    return tt(), t.flags |= 256, x1(e, t, a, l), t.child;
  }
  var Pa = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function e5(e) {
    return { baseLanes: e, cachePool: ul() };
  }
  function t5(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= W1), e;
  }
  function xn(e, t, a) {
    var l = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (e1.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Me) {
        if (n ? A3(t) : S3(), (e = Ye) ? (e = M9(
          e,
          c2
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: g3 !== null ? { id: D2, overflow: B2 } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = P8(e), a.return = t, t.child = a, y1 = t, Ye = null)) : e = null, e === null) throw v3(t);
        return U5(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var r = l.children;
      return l = l.fallback, n ? (S3(), n = t.mode, r = t6(
        { mode: "hidden", children: r },
        n
      ), l = et(
        l,
        n,
        a,
        null
      ), r.return = t, l.return = t, r.sibling = l, t.child = r, l = t.child, l.memoizedState = e5(a), l.childLanes = t5(
        e,
        s,
        a
      ), t.memoizedState = Pa, j0(null, l)) : (A3(t), a5(t, r));
    }
    var v = e.memoizedState;
    if (v !== null && (r = v.dehydrated, r !== null)) {
      if (i)
        t.flags & 256 ? (A3(t), t.flags &= -257, t = l5(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (S3(), t.child = e.child, t.flags |= 128, t = null) : (S3(), r = l.fallback, n = t.mode, l = t6(
          { mode: "visible", children: l.children },
          n
        ), r = et(
          r,
          n,
          a,
          null
        ), r.flags |= 2, l.return = t, r.return = t, l.sibling = r, t.child = l, ct(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = e5(a), l.childLanes = t5(
          e,
          s,
          a
        ), t.memoizedState = Pa, t = j0(null, l));
      else if (A3(t), U5(r)) {
        if (s = r.nextSibling && r.nextSibling.dataset, s) var E = s.dgst;
        s = E, l = Error(u(419)), l.stack = "", l.digest = s, w0({ value: l, source: null, stack: null }), t = l5(
          e,
          t,
          a
        );
      } else if (s1 || _t(e, t, a, !1), s = (a & e.childLanes) !== 0, s1 || s) {
        if (s = Fe, s !== null && (l = n0(s, a), l !== 0 && l !== v.retryLane))
          throw v.retryLane = l, P3(e, l), H1(s, e, l), Wa;
        O5(r) || o6(), t = l5(
          e,
          t,
          a
        );
      } else
        O5(r) ? (t.flags |= 192, t.child = e.child, t = null) : (e = v.treeContext, Ye = r2(
          r.nextSibling
        ), y1 = t, Me = !0, C3 = null, c2 = !1, e !== null && al(t, e), t = a5(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (S3(), r = l.fallback, n = t.mode, v = e.child, E = v.sibling, l = H2(v, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = v.subtreeFlags & 65011712, E !== null ? r = H2(
      E,
      r
    ) : (r = et(
      r,
      n,
      a,
      null
    ), r.flags |= 2), r.return = t, l.return = t, l.sibling = r, t.child = l, j0(null, l), l = t.child, r = e.child.memoizedState, r === null ? r = e5(a) : (n = r.cachePool, n !== null ? (v = n1._currentValue, n = n.parent !== v ? { parent: v, pool: v } : n) : n = ul(), r = {
      baseLanes: r.baseLanes | a,
      cachePool: n
    }), l.memoizedState = r, l.childLanes = t5(
      e,
      s,
      a
    ), t.memoizedState = Pa, j0(e.child, l)) : (A3(t), a = e.child, e = a.sibling, a = H2(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function a5(e, t) {
    return t = t6(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function t6(e, t) {
    return e = X1(22, e, null, t), e.lanes = 0, e;
  }
  function l5(e, t, a) {
    return ct(t, e.child, null, a), e = a5(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function wn(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), va(e.return, t, a);
  }
  function n5(e, t, a, l, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = l, s.tail = a, s.tailMode = n, s.treeForkCount = i);
  }
  function An(e, t, a) {
    var l = t.pendingProps, n = l.revealOrder, i = l.tail;
    l = l.children;
    var s = e1.current, r = (s & 2) !== 0;
    if (r ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, V(e1, s), x1(e, t, l, a), l = Me ? x0 : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && wn(e, a, t);
        else if (e.tag === 19)
          wn(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "forwards":
        for (a = t.child, n = null; a !== null; )
          e = a.alternate, e !== null && Q4(e) === null && (n = a), a = a.sibling;
        a = n, a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), n5(
          t,
          !1,
          n,
          a,
          i,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Q4(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = a, a = n, n = e;
        }
        n5(
          t,
          !0,
          a,
          null,
          i,
          l
        );
        break;
      case "together":
        n5(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function X2(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), D3 |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (_t(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, a = H2(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = H2(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function i5(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && N4(e)));
  }
  function G7(e, t, a) {
    switch (t.tag) {
      case 3:
        qe(t, t.stateNode.containerInfo), y3(t, n1, e.memoizedState.cache), tt();
        break;
      case 27:
      case 5:
        p1(t);
        break;
      case 4:
        qe(t, t.stateNode.containerInfo);
        break;
      case 10:
        y3(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ka(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (A3(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? xn(e, t, a) : (A3(t), e = X2(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        A3(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (_t(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), n) {
          if (l)
            return An(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), V(e1, e1.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, hn(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        y3(t, n1, e.memoizedState.cache);
    }
    return X2(e, t, a);
  }
  function Sn(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        s1 = !0;
      else {
        if (!i5(e, a) && (t.flags & 128) === 0)
          return s1 = !1, G7(
            e,
            t,
            a
          );
        s1 = (e.flags & 131072) !== 0;
      }
    else
      s1 = !1, Me && (t.flags & 1048576) !== 0 && tl(t, x0, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = it(t.elementType), t.type = e, typeof e == "function")
            oa(e) ? (l = rt(e, l), t.tag = 1, t = yn(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = Ia(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === ve) {
                t.tag = 11, t = dn(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (n === P) {
                t.tag = 14, t = pn(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = oe(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ia(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, n = rt(
          l,
          t.pendingProps
        ), yn(
          e,
          t,
          l,
          n,
          a
        );
      case 3:
        e: {
          if (qe(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          l = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, La(e, t), M0(t, l, null, a);
          var s = t.memoizedState;
          if (l = s.cache, y3(t, n1, l), l !== i.cache && ya(
            t,
            [n1],
            a,
            !0
          ), B0(), l = s.element, i.isDehydrated)
            if (i = {
              element: l,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = bn(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== n) {
              n = n2(
                Error(u(424)),
                t
              ), w0(n), t = bn(
                e,
                t,
                l,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Ye = r2(e.firstChild), y1 = t, Me = !0, C3 = null, c2 = !0, a = ml(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (tt(), l === n) {
              t = X2(
                e,
                t,
                a
              );
              break e;
            }
            x1(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return e6(e, t), e === null ? (a = N9(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Me || (a = t.type, e = t.pendingProps, l = C6(
          ge.current
        ).createElement(a), l[ze] = t, l[g1] = e, w1(l, a, e), Pe(l), t.stateNode = l) : t.memoizedState = N9(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return p1(t), e === null && Me && (l = t.stateNode = z9(
          t.type,
          t.pendingProps,
          ge.current
        ), y1 = t, c2 = !0, n = Ye, z3(t.type) ? (R5 = n, Ye = r2(l.firstChild)) : Ye = n), x1(
          e,
          t,
          t.pendingProps.children,
          a
        ), e6(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Me && ((n = l = Ye) && (l = xs(
          l,
          t.type,
          t.pendingProps,
          c2
        ), l !== null ? (t.stateNode = l, y1 = t, Ye = r2(l.firstChild), c2 = !1, n = !0) : n = !1), n || v3(t)), p1(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, l = i.children, T5(n, i) ? l = null : s !== null && T5(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = za(
          e,
          t,
          O7,
          null,
          null,
          a
        ), J0._currentValue = n), e6(e, t), x1(e, t, l, a), t.child;
      case 6:
        return e === null && Me && ((e = a = Ye) && (a = ws(
          a,
          t.pendingProps,
          c2
        ), a !== null ? (t.stateNode = a, y1 = t, Ye = null, e = !0) : e = !1), e || v3(t)), null;
      case 13:
        return xn(e, t, a);
      case 4:
        return qe(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ct(
          t,
          null,
          l,
          a
        ) : x1(e, t, l, a), t.child;
      case 11:
        return dn(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return x1(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return x1(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return x1(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, y3(t, t.type, l.value), x1(e, t, l.children, a), t.child;
      case 9:
        return n = t.type._context, l = t.pendingProps.children, lt(t), n = b1(n), l = l(n), t.flags |= 1, x1(e, t, l, a), t.child;
      case 14:
        return pn(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return mn(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return An(e, t, a);
      case 31:
        return Y7(e, t, a);
      case 22:
        return hn(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return lt(t), l = b1(n1), e === null ? (n = wa(), n === null && (n = Fe, i = ba(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= a), n = i), t.memoizedState = { parent: l, cache: n }, Sa(t), y3(t, n1, n)) : ((e.lanes & a) !== 0 && (La(e, t), M0(t, null, null, a), B0()), n = e.memoizedState, i = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), y3(t, n1, l)) : (l = i.cache, y3(t, n1, l), l !== n.cache && ya(
          t,
          [n1],
          a,
          !0
        ))), x1(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function K2(e) {
    e.flags |= 4;
  }
  function s5(e, t, a, l, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Wn()) e.flags |= 8192;
        else
          throw st = Z4, Aa;
    } else e.flags &= -16777217;
  }
  function Ln(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !q9(t))
      if (Wn()) e.flags |= 8192;
      else
        throw st = Z4, Aa;
  }
  function a6(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? l0() : 536870912, e.lanes |= t, Qt |= t);
  }
  function N0(e, t) {
    if (!Me)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
      }
  }
  function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 65011712, l |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function V7(e, t, a) {
    var l = t.pendingProps;
    switch (ma(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ge(t), null;
      case 1:
        return Ge(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Y2(n1), je(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (kt(t) ? K2(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ga())), Ge(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (K2(t), i !== null ? (Ge(t), Ln(t, i)) : (Ge(t), s5(
          t,
          n,
          null,
          l,
          a
        ))) : i ? i !== e.memoizedState ? (K2(t), Ge(t), Ln(t, i)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && K2(t), Ge(t), s5(
          t,
          n,
          e,
          l,
          a
        )), null;
      case 27:
        if (Y1(t), a = ge.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && K2(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Ge(t), null;
          }
          e = ee.current, kt(t) ? ll(t) : (e = z9(n, l, a), t.stateNode = e, K2(t));
        }
        return Ge(t), null;
      case 5:
        if (Y1(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && K2(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Ge(t), null;
          }
          if (i = ee.current, kt(t))
            ll(t);
          else {
            var s = C6(
              ge.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof l.is == "string" ? s.createElement("select", {
                      is: l.is
                    }) : s.createElement("select"), l.multiple ? i.multiple = !0 : l.size && (i.size = l.size);
                    break;
                  default:
                    i = typeof l.is == "string" ? s.createElement(n, { is: l.is }) : s.createElement(n);
                }
            }
            i[ze] = t, i[g1] = l;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (w1(i, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && K2(t);
          }
        }
        return Ge(t), s5(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && K2(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = ge.current, kt(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, n = y1, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            e[ze] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || x9(e.nodeValue, a)), e || v3(t, !0);
          } else
            e = C6(e).createTextNode(
              l
            ), e[ze] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = kt(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[ze] = t;
            } else
              tt(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            a = ga(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (J1(t), t) : (J1(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Ge(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = kt(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(u(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(u(317));
              n[ze] = t;
            } else
              tt(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), n = !1;
          } else
            n = ga(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (J1(t), t) : (J1(t), null);
        }
        return J1(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), a6(t, t.updateQueue), Ge(t), null);
      case 4:
        return je(), e === null && B5(t.stateNode.containerInfo), Ge(t), null;
      case 10:
        return Y2(t.type), Ge(t), null;
      case 19:
        if (D(e1), l = t.memoizedState, l === null) return Ge(t), null;
        if (n = (t.flags & 128) !== 0, i = l.rendering, i === null)
          if (n) N0(l, !1);
          else {
            if (We !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = Q4(e), i !== null) {
                  for (t.flags |= 128, N0(l, !1), e = i.updateQueue, t.updateQueue = e, a6(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    I8(a, e), a = a.sibling;
                  return V(
                    e1,
                    e1.current & 1 | 2
                  ), Me && F2(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && S1() > c6 && (t.flags |= 128, n = !0, N0(l, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Q4(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, a6(t, e), N0(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !Me)
                return Ge(t), null;
            } else
              2 * S1() - l.renderingStartTime > c6 && a !== 536870912 && (t.flags |= 128, n = !0, N0(l, !1), t.lanes = 4194304);
          l.isBackwards ? (i.sibling = t.child, t.child = i) : (e = l.last, e !== null ? e.sibling = i : t.child = i, l.last = i);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = S1(), e.sibling = null, a = e1.current, V(
          e1,
          n ? a & 1 | 2 : a & 1
        ), Me && F2(t, l.treeForkCount), e) : (Ge(t), null);
      case 22:
      case 23:
        return J1(t), Ma(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), a = t.updateQueue, a !== null && a6(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && D(nt), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Y2(n1), Ge(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function X7(e, t) {
    switch (ma(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Y2(n1), je(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Y1(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (J1(t), t.alternate === null)
            throw Error(u(340));
          tt();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (J1(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          tt();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return D(e1), null;
      case 4:
        return je(), null;
      case 10:
        return Y2(t.type), null;
      case 22:
      case 23:
        return J1(t), Ma(), e !== null && D(nt), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Y2(n1), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function En(e, t) {
    switch (ma(t), t.tag) {
      case 3:
        Y2(n1), je();
        break;
      case 26:
      case 27:
      case 5:
        Y1(t);
        break;
      case 4:
        je();
        break;
      case 31:
        t.memoizedState !== null && J1(t);
        break;
      case 13:
        J1(t);
        break;
      case 19:
        D(e1);
        break;
      case 10:
        Y2(t.type);
        break;
      case 22:
      case 23:
        J1(t), Ma(), e !== null && D(nt);
        break;
      case 24:
        Y2(n1);
    }
  }
  function O0(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var i = a.create, s = a.inst;
            l = i(), s.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (r) {
      Oe(t, t.return, r);
    }
  }
  function L3(e, t, a) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            var s = l.inst, r = s.destroy;
            if (r !== void 0) {
              s.destroy = void 0, n = t;
              var v = a, E = r;
              try {
                E();
              } catch (N) {
                Oe(
                  n,
                  v,
                  N
                );
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (N) {
      Oe(t, t.return, N);
    }
  }
  function Dn(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        gl(t, a);
      } catch (l) {
        Oe(e, e.return, l);
      }
    }
  }
  function Bn(e, t, a) {
    a.props = rt(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Oe(e, t, l);
    }
  }
  function U0(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (n) {
      Oe(e, t, n);
    }
  }
  function M2(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Oe(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          Oe(e, t, n);
        }
      else a.current = null;
  }
  function Mn(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function c5(e, t, a) {
    try {
      var l = e.stateNode;
      hs(l, e.type, a, t), l[g1] = t;
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function kn(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && z3(e.type) || e.tag === 4;
  }
  function u5(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || kn(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && z3(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function r5(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = h2));
    else if (l !== 4 && (l === 27 && z3(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (r5(e, t, a), e = e.sibling; e !== null; )
        r5(e, t, a), e = e.sibling;
  }
  function l6(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && z3(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (l6(e, t, a), e = e.sibling; e !== null; )
        l6(e, t, a), e = e.sibling;
  }
  function _n(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      w1(t, l, a), t[ze] = e, t[g1] = a;
    } catch (i) {
      Oe(e, e.return, i);
    }
  }
  var J2 = !1, c1 = !1, o5 = !1, zn = typeof WeakSet == "function" ? WeakSet : Set, d1 = null;
  function K7(e, t) {
    if (e = e.containerInfo, _5 = S6, e = Q8(e), la(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var n = l.anchorOffset, i = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break e;
            }
            var s = 0, r = -1, v = -1, E = 0, N = 0, q = e, B = null;
            t: for (; ; ) {
              for (var _; q !== a || n !== 0 && q.nodeType !== 3 || (r = s + n), q !== i || l !== 0 && q.nodeType !== 3 || (v = s + l), q.nodeType === 3 && (s += q.nodeValue.length), (_ = q.firstChild) !== null; )
                B = q, q = _;
              for (; ; ) {
                if (q === e) break t;
                if (B === a && ++E === n && (r = s), B === i && ++N === l && (v = s), (_ = q.nextSibling) !== null) break;
                q = B, B = q.parentNode;
              }
              q = _;
            }
            a = r === -1 || v === -1 ? null : { start: r, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (z5 = { focusedElem: e, selectionRange: a }, S6 = !1, d1 = t; d1 !== null; )
      if (t = d1, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, d1 = e;
      else
        for (; d1 !== null; ) {
          switch (t = d1, i = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  n = e[a], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                e = void 0, a = t, n = i.memoizedProps, i = i.memoizedState, l = a.stateNode;
                try {
                  var ie = rt(
                    a.type,
                    n
                  );
                  e = l.getSnapshotBeforeUpdate(
                    ie,
                    i
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (pe) {
                  Oe(
                    a,
                    a.return,
                    pe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  N5(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      N5(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(u(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, d1 = e;
            break;
          }
          d1 = t.return;
        }
  }
  function Tn(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        W2(e, a), l & 4 && O0(5, a);
        break;
      case 1:
        if (W2(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Oe(a, a.return, s);
            }
          else {
            var n = rt(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              Oe(
                a,
                a.return,
                s
              );
            }
          }
        l & 64 && Dn(a), l & 512 && U0(a, a.return);
        break;
      case 3:
        if (W2(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            gl(e, t);
          } catch (s) {
            Oe(a, a.return, s);
          }
        }
        break;
      case 27:
        t === null && l & 4 && _n(a);
      case 26:
      case 5:
        W2(e, a), t === null && l & 4 && Mn(a), l & 512 && U0(a, a.return);
        break;
      case 12:
        W2(e, a);
        break;
      case 31:
        W2(e, a), l & 4 && On(e, a);
        break;
      case 13:
        W2(e, a), l & 4 && Un(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = ls.bind(
          null,
          a
        ), As(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || J2, !l) {
          t = t !== null && t.memoizedState !== null || c1, n = J2;
          var i = c1;
          J2 = l, (c1 = t) && !i ? I2(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : W2(e, a), J2 = n, c1 = i;
        }
        break;
      case 30:
        break;
      default:
        W2(e, a);
    }
  }
  function jn(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, jn(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && T1(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, U1 = !1;
  function $2(e, t, a) {
    for (a = a.child; a !== null; )
      Nn(e, t, a), a = a.sibling;
  }
  function Nn(e, t, a) {
    if (E1 && typeof E1.onCommitFiberUnmount == "function")
      try {
        E1.onCommitFiberUnmount(Ve, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        c1 || M2(a, t), $2(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        c1 || M2(a, t);
        var l = Xe, n = U1;
        z3(a.type) && (Xe = a.stateNode, U1 = !1), $2(
          e,
          t,
          a
        ), V0(a.stateNode), Xe = l, U1 = n;
        break;
      case 5:
        c1 || M2(a, t);
      case 6:
        if (l = Xe, n = U1, Xe = null, $2(
          e,
          t,
          a
        ), Xe = l, U1 = n, Xe !== null)
          if (U1)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(a.stateNode);
            } catch (i) {
              Oe(
                a,
                t,
                i
              );
            }
          else
            try {
              Xe.removeChild(a.stateNode);
            } catch (i) {
              Oe(
                a,
                t,
                i
              );
            }
        break;
      case 18:
        Xe !== null && (U1 ? (e = Xe, D9(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Wt(e)) : D9(Xe, a.stateNode));
        break;
      case 4:
        l = Xe, n = U1, Xe = a.stateNode.containerInfo, U1 = !0, $2(
          e,
          t,
          a
        ), Xe = l, U1 = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        L3(2, a, t), c1 || L3(4, a, t), $2(
          e,
          t,
          a
        );
        break;
      case 1:
        c1 || (M2(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Bn(
          a,
          t,
          l
        )), $2(
          e,
          t,
          a
        );
        break;
      case 21:
        $2(
          e,
          t,
          a
        );
        break;
      case 22:
        c1 = (l = c1) || a.memoizedState !== null, $2(
          e,
          t,
          a
        ), c1 = l;
        break;
      default:
        $2(
          e,
          t,
          a
        );
    }
  }
  function On(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Wt(e);
      } catch (a) {
        Oe(t, t.return, a);
      }
    }
  }
  function Un(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Wt(e);
      } catch (a) {
        Oe(t, t.return, a);
      }
  }
  function J7(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new zn()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new zn()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function n6(e, t) {
    var a = J7(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = ns.bind(null, e, l);
        l.then(n, n);
      }
    });
  }
  function R1(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l], i = e, s = t, r = s;
        e: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (z3(r.type)) {
                Xe = r.stateNode, U1 = !1;
                break e;
              }
              break;
            case 5:
              Xe = r.stateNode, U1 = !1;
              break e;
            case 3:
            case 4:
              Xe = r.stateNode.containerInfo, U1 = !0;
              break e;
          }
          r = r.return;
        }
        if (Xe === null) throw Error(u(160));
        Nn(i, s, n), Xe = null, U1 = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Rn(t, e), t = t.sibling;
  }
  var v2 = null;
  function Rn(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        R1(t, e), Z1(e), l & 4 && (L3(3, e, e.return), O0(3, e), L3(5, e, e.return));
        break;
      case 1:
        R1(t, e), Z1(e), l & 512 && (c1 || a === null || M2(a, a.return)), l & 64 && J2 && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var n = v2;
        if (R1(t, e), Z1(e), l & 512 && (c1 || a === null || M2(a, a.return)), l & 4) {
          var i = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (l) {
                    case "title":
                      i = n.getElementsByTagName("title")[0], (!i || i[V3] || i[ze] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = n.createElement(l), n.head.insertBefore(
                        i,
                        n.querySelector("head > title")
                      )), w1(i, l, a), i[ze] = e, Pe(i), l = i;
                      break e;
                    case "link":
                      var s = R9(
                        "link",
                        "href",
                        n
                      ).get(l + (a.href || ""));
                      if (s) {
                        for (var r = 0; r < s.length; r++)
                          if (i = s[r], i.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && i.getAttribute("rel") === (a.rel == null ? null : a.rel) && i.getAttribute("title") === (a.title == null ? null : a.title) && i.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            s.splice(r, 1);
                            break t;
                          }
                      }
                      i = n.createElement(l), w1(i, l, a), n.head.appendChild(i);
                      break;
                    case "meta":
                      if (s = R9(
                        "meta",
                        "content",
                        n
                      ).get(l + (a.content || ""))) {
                        for (r = 0; r < s.length; r++)
                          if (i = s[r], i.getAttribute("content") === (a.content == null ? null : "" + a.content) && i.getAttribute("name") === (a.name == null ? null : a.name) && i.getAttribute("property") === (a.property == null ? null : a.property) && i.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && i.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            s.splice(r, 1);
                            break t;
                          }
                      }
                      i = n.createElement(l), w1(i, l, a), n.head.appendChild(i);
                      break;
                    default:
                      throw Error(u(468, l));
                  }
                  i[ze] = e, Pe(i), l = i;
                }
                e.stateNode = l;
              } else
                Z9(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = U9(
                n,
                l,
                e.memoizedProps
              );
          else
            i !== l ? (i === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : i.count--, l === null ? Z9(
              n,
              e.type,
              e.stateNode
            ) : U9(
              n,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && c5(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        R1(t, e), Z1(e), l & 512 && (c1 || a === null || M2(a, a.return)), a !== null && l & 4 && c5(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (R1(t, e), Z1(e), l & 512 && (c1 || a === null || M2(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            m2(n, "");
          } catch (ie) {
            Oe(e, e.return, ie);
          }
        }
        l & 4 && e.stateNode != null && (n = e.memoizedProps, c5(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), l & 1024 && (o5 = !0);
        break;
      case 6:
        if (R1(t, e), Z1(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (ie) {
            Oe(e, e.return, ie);
          }
        }
        break;
      case 3:
        if (b6 = null, n = v2, v2 = v6(t.containerInfo), R1(t, e), v2 = n, Z1(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Wt(t.containerInfo);
          } catch (ie) {
            Oe(e, e.return, ie);
          }
        o5 && (o5 = !1, Zn(e));
        break;
      case 4:
        l = v2, v2 = v6(
          e.stateNode.containerInfo
        ), R1(t, e), Z1(e), v2 = l;
        break;
      case 12:
        R1(t, e), Z1(e);
        break;
      case 31:
        R1(t, e), Z1(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, n6(e, l)));
        break;
      case 13:
        R1(t, e), Z1(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (s6 = S1()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, n6(e, l)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var v = a !== null && a.memoizedState !== null, E = J2, N = c1;
        if (J2 = E || n, c1 = N || v, R1(t, e), c1 = N, J2 = E, Z1(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (a === null || v || J2 || c1 || ot(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                v = a = t;
                try {
                  if (i = v.stateNode, n)
                    s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                  else {
                    r = v.stateNode;
                    var q = v.memoizedProps.style, B = q != null && q.hasOwnProperty("display") ? q.display : null;
                    r.style.display = B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (ie) {
                  Oe(v, v.return, ie);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = n ? "" : v.memoizedProps;
                } catch (ie) {
                  Oe(v, v.return, ie);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                v = t;
                try {
                  var _ = v.stateNode;
                  n ? B9(_, !0) : B9(v.stateNode, !1);
                } catch (ie) {
                  Oe(v, v.return, ie);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, n6(e, a))));
        break;
      case 19:
        R1(t, e), Z1(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, n6(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        R1(t, e), Z1(e);
    }
  }
  function Z1(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (kn(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var n = a.stateNode, i = u5(e);
            l6(e, i, n);
            break;
          case 5:
            var s = a.stateNode;
            a.flags & 32 && (m2(s, ""), a.flags &= -33);
            var r = u5(e);
            l6(e, r, s);
            break;
          case 3:
          case 4:
            var v = a.stateNode.containerInfo, E = u5(e);
            r5(
              e,
              E,
              v
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (N) {
        Oe(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Zn(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Zn(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function W2(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Tn(e, t.alternate, t), t = t.sibling;
  }
  function ot(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          L3(4, t, t.return), ot(t);
          break;
        case 1:
          M2(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Bn(
            t,
            t.return,
            a
          ), ot(t);
          break;
        case 27:
          V0(t.stateNode);
        case 26:
        case 5:
          M2(t, t.return), ot(t);
          break;
        case 22:
          t.memoizedState === null && ot(t);
          break;
        case 30:
          ot(t);
          break;
        default:
          ot(t);
      }
      e = e.sibling;
    }
  }
  function I2(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, n = e, i = t, s = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          I2(
            n,
            i,
            a
          ), O0(4, i);
          break;
        case 1:
          if (I2(
            n,
            i,
            a
          ), l = i, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (E) {
              Oe(l, l.return, E);
            }
          if (l = i, n = l.updateQueue, n !== null) {
            var r = l.stateNode;
            try {
              var v = n.shared.hiddenCallbacks;
              if (v !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < v.length; n++)
                  hl(v[n], r);
            } catch (E) {
              Oe(l, l.return, E);
            }
          }
          a && s & 64 && Dn(i), U0(i, i.return);
          break;
        case 27:
          _n(i);
        case 26:
        case 5:
          I2(
            n,
            i,
            a
          ), a && l === null && s & 4 && Mn(i), U0(i, i.return);
          break;
        case 12:
          I2(
            n,
            i,
            a
          );
          break;
        case 31:
          I2(
            n,
            i,
            a
          ), a && s & 4 && On(n, i);
          break;
        case 13:
          I2(
            n,
            i,
            a
          ), a && s & 4 && Un(n, i);
          break;
        case 22:
          i.memoizedState === null && I2(
            n,
            i,
            a
          ), U0(i, i.return);
          break;
        case 30:
          break;
        default:
          I2(
            n,
            i,
            a
          );
      }
      t = t.sibling;
    }
  }
  function f5(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && A0(a));
  }
  function d5(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && A0(e));
  }
  function y2(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        qn(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function qn(e, t, a, l) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        y2(
          e,
          t,
          a,
          l
        ), n & 2048 && O0(9, t);
        break;
      case 1:
        y2(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        y2(
          e,
          t,
          a,
          l
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && A0(e)));
        break;
      case 12:
        if (n & 2048) {
          y2(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var i = t.memoizedProps, s = i.id, r = i.onPostCommit;
            typeof r == "function" && r(
              s,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (v) {
            Oe(t, t.return, v);
          }
        } else
          y2(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        y2(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        y2(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, s = t.alternate, t.memoizedState !== null ? i._visibility & 2 ? y2(
          e,
          t,
          a,
          l
        ) : R0(e, t) : i._visibility & 2 ? y2(
          e,
          t,
          a,
          l
        ) : (i._visibility |= 2, qt(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && f5(s, t);
        break;
      case 24:
        y2(
          e,
          t,
          a,
          l
        ), n & 2048 && d5(t.alternate, t);
        break;
      default:
        y2(
          e,
          t,
          a,
          l
        );
    }
  }
  function qt(e, t, a, l, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, r = a, v = l, E = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          qt(
            i,
            s,
            r,
            v,
            n
          ), O0(8, s);
          break;
        case 23:
          break;
        case 22:
          var N = s.stateNode;
          s.memoizedState !== null ? N._visibility & 2 ? qt(
            i,
            s,
            r,
            v,
            n
          ) : R0(
            i,
            s
          ) : (N._visibility |= 2, qt(
            i,
            s,
            r,
            v,
            n
          )), n && E & 2048 && f5(
            s.alternate,
            s
          );
          break;
        case 24:
          qt(
            i,
            s,
            r,
            v,
            n
          ), n && E & 2048 && d5(s.alternate, s);
          break;
        default:
          qt(
            i,
            s,
            r,
            v,
            n
          );
      }
      t = t.sibling;
    }
  }
  function R0(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            R0(a, l), n & 2048 && f5(
              l.alternate,
              l
            );
            break;
          case 24:
            R0(a, l), n & 2048 && d5(l.alternate, l);
            break;
          default:
            R0(a, l);
        }
        t = t.sibling;
      }
  }
  var Z0 = 8192;
  function Ht(e, t, a) {
    if (e.subtreeFlags & Z0)
      for (e = e.child; e !== null; )
        Hn(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Hn(e, t, a) {
    switch (e.tag) {
      case 26:
        Ht(
          e,
          t,
          a
        ), e.flags & Z0 && e.memoizedState !== null && Ns(
          a,
          v2,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Ht(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = v2;
        v2 = v6(e.stateNode.containerInfo), Ht(
          e,
          t,
          a
        ), v2 = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Z0, Z0 = 16777216, Ht(
          e,
          t,
          a
        ), Z0 = l) : Ht(
          e,
          t,
          a
        ));
        break;
      default:
        Ht(
          e,
          t,
          a
        );
    }
  }
  function Fn(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function q0(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          d1 = l, Yn(
            l,
            e
          );
        }
      Fn(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Qn(e), e = e.sibling;
  }
  function Qn(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        q0(e), e.flags & 2048 && L3(9, e, e.return);
        break;
      case 3:
        q0(e);
        break;
      case 12:
        q0(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, i6(e)) : q0(e);
        break;
      default:
        q0(e);
    }
  }
  function i6(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          d1 = l, Yn(
            l,
            e
          );
        }
      Fn(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          L3(8, t, t.return), i6(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, i6(t));
          break;
        default:
          i6(t);
      }
      e = e.sibling;
    }
  }
  function Yn(e, t) {
    for (; d1 !== null; ) {
      var a = d1;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          L3(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          A0(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, d1 = l;
      else
        e: for (a = e; d1 !== null; ) {
          l = d1;
          var n = l.sibling, i = l.return;
          if (jn(l), l === a) {
            d1 = null;
            break e;
          }
          if (n !== null) {
            n.return = i, d1 = n;
            break e;
          }
          d1 = i;
        }
    }
  }
  var $7 = {
    getCacheForType: function(e) {
      var t = b1(n1), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return b1(n1).controller.signal;
    }
  }, W7 = typeof WeakMap == "function" ? WeakMap : Map, Te = 0, Fe = null, Ae = null, Ee = 0, Ne = 0, $1 = null, E3 = !1, Ft = !1, p5 = !1, P2 = 0, We = 0, D3 = 0, ft = 0, m5 = 0, W1 = 0, Qt = 0, H0 = null, q1 = null, h5 = !1, s6 = 0, Gn = 0, c6 = 1 / 0, u6 = null, B3 = null, u1 = 0, M3 = null, Yt = null, e3 = 0, g5 = 0, C5 = null, Vn = null, F0 = 0, v5 = null;
  function I1() {
    return (Te & 2) !== 0 && Ee !== 0 ? Ee & -Ee : z.T !== null ? S5() : C4();
  }
  function Xn() {
    if (W1 === 0)
      if ((Ee & 536870912) === 0 || Me) {
        var e = s3;
        s3 <<= 1, (s3 & 3932160) === 0 && (s3 = 262144), W1 = e;
      } else W1 = 536870912;
    return e = K1.current, e !== null && (e.flags |= 32), W1;
  }
  function H1(e, t, a) {
    (e === Fe && (Ne === 2 || Ne === 9) || e.cancelPendingCommit !== null) && (Gt(e, 0), k3(
      e,
      Ee,
      W1,
      !1
    )), G1(e, a), ((Te & 2) === 0 || e !== Fe) && (e === Fe && ((Te & 2) === 0 && (ft |= a), We === 4 && k3(
      e,
      Ee,
      W1,
      !1
    )), k2(e));
  }
  function Kn(e, t, a) {
    if ((Te & 6) !== 0) throw Error(u(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || R2(e, t), n = l ? es(e, t) : b5(e, t, !0), i = l;
    do {
      if (n === 0) {
        Ft && !l && k3(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, i && !I7(a)) {
          n = b5(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var r = e;
              n = H0;
              var v = r.current.memoizedState.isDehydrated;
              if (v && (Gt(r, s).flags |= 256), s = b5(
                r,
                s,
                !1
              ), s !== 2) {
                if (p5 && !v) {
                  r.errorRecoveryDisabledLanes |= i, ft |= i, n = 4;
                  break e;
                }
                i = q1, q1 = n, i !== null && (q1 === null ? q1 = i : q1.push.apply(
                  q1,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Gt(e, 0), k3(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, i = n, i) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              k3(
                l,
                t,
                W1,
                !E3
              );
              break e;
            case 2:
              q1 = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (n = s6 + 300 - S1(), 10 < n)) {
            if (k3(
              l,
              t,
              W1,
              !E3
            ), Y3(l, 0, !0) !== 0) break e;
            e3 = t, l.timeoutHandle = L9(
              Jn.bind(
                null,
                l,
                a,
                q1,
                u6,
                h5,
                t,
                W1,
                ft,
                Qt,
                E3,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Jn(
            l,
            a,
            q1,
            u6,
            h5,
            t,
            W1,
            ft,
            Qt,
            E3,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    k2(e);
  }
  function Jn(e, t, a, l, n, i, s, r, v, E, N, q, B, _) {
    if (e.timeoutHandle = -1, q = t.subtreeFlags, q & 8192 || (q & 16785408) === 16785408) {
      q = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: h2
      }, Hn(
        t,
        i,
        q
      );
      var ie = (i & 62914560) === i ? s6 - S1() : (i & 4194048) === i ? Gn - S1() : 0;
      if (ie = Os(
        q,
        ie
      ), ie !== null) {
        e3 = i, e.cancelPendingCommit = ie(
          l9.bind(
            null,
            e,
            t,
            i,
            a,
            l,
            n,
            s,
            r,
            v,
            N,
            q,
            null,
            B,
            _
          )
        ), k3(e, i, s, !E);
        return;
      }
    }
    l9(
      e,
      t,
      i,
      a,
      l,
      n,
      s,
      r,
      v
    );
  }
  function I7(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], i = n.getSnapshot;
          n = n.value;
          try {
            if (!V1(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function k3(e, t, a, l) {
    t &= ~m5, t &= ~ft, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - Ie(n), s = 1 << i;
      l[i] = -1, n &= ~s;
    }
    a !== 0 && yt(e, a, t);
  }
  function r6() {
    return (Te & 6) === 0 ? (Q0(0), !1) : !0;
  }
  function y5() {
    if (Ae !== null) {
      if (Ne === 0)
        var e = Ae.return;
      else
        e = Ae, Q2 = at = null, Na(e), Nt = null, L0 = 0, e = Ae;
      for (; e !== null; )
        En(e.alternate, e), e = e.return;
      Ae = null;
    }
  }
  function Gt(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, vs(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), e3 = 0, y5(), Fe = e, Ae = a = H2(e.current, null), Ee = t, Ne = 0, $1 = null, E3 = !1, Ft = R2(e, t), p5 = !1, Qt = W1 = m5 = ft = D3 = We = 0, q1 = H0 = null, h5 = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var n = 31 - Ie(l), i = 1 << n;
        t |= e[n], l &= ~i;
      }
    return P2 = t, k4(), a;
  }
  function $n(e, t) {
    be = null, z.H = T0, t === jt || t === R4 ? (t = fl(), Ne = 3) : t === Aa ? (t = fl(), Ne = 4) : Ne = t === Wa ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, $1 = t, Ae === null && (We = 1, I4(
      e,
      n2(t, e.current)
    ));
  }
  function Wn() {
    var e = K1.current;
    return e === null ? !0 : (Ee & 4194048) === Ee ? u2 === null : (Ee & 62914560) === Ee || (Ee & 536870912) !== 0 ? e === u2 : !1;
  }
  function In() {
    var e = z.H;
    return z.H = T0, e === null ? T0 : e;
  }
  function Pn() {
    var e = z.A;
    return z.A = $7, e;
  }
  function o6() {
    We = 4, E3 || (Ee & 4194048) !== Ee && K1.current !== null || (Ft = !0), (D3 & 134217727) === 0 && (ft & 134217727) === 0 || Fe === null || k3(
      Fe,
      Ee,
      W1,
      !1
    );
  }
  function b5(e, t, a) {
    var l = Te;
    Te |= 2;
    var n = In(), i = Pn();
    (Fe !== e || Ee !== t) && (u6 = null, Gt(e, t)), t = !1;
    var s = We;
    e: do
      try {
        if (Ne !== 0 && Ae !== null) {
          var r = Ae, v = $1;
          switch (Ne) {
            case 8:
              y5(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              K1.current === null && (t = !0);
              var E = Ne;
              if (Ne = 0, $1 = null, Vt(e, r, v, E), a && Ft) {
                s = 0;
                break e;
              }
              break;
            default:
              E = Ne, Ne = 0, $1 = null, Vt(e, r, v, E);
          }
        }
        P7(), s = We;
        break;
      } catch (N) {
        $n(e, N);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Q2 = at = null, Te = l, z.H = n, z.A = i, Ae === null && (Fe = null, Ee = 0, k4()), s;
  }
  function P7() {
    for (; Ae !== null; ) e9(Ae);
  }
  function es(e, t) {
    var a = Te;
    Te |= 2;
    var l = In(), n = Pn();
    Fe !== e || Ee !== t ? (u6 = null, c6 = S1() + 500, Gt(e, t)) : Ft = R2(
      e,
      t
    );
    e: do
      try {
        if (Ne !== 0 && Ae !== null) {
          t = Ae;
          var i = $1;
          t: switch (Ne) {
            case 1:
              Ne = 0, $1 = null, Vt(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (rl(i)) {
                Ne = 0, $1 = null, t9(t);
                break;
              }
              t = function() {
                Ne !== 2 && Ne !== 9 || Fe !== e || (Ne = 7), k2(e);
              }, i.then(t, t);
              break e;
            case 3:
              Ne = 7;
              break e;
            case 4:
              Ne = 5;
              break e;
            case 7:
              rl(i) ? (Ne = 0, $1 = null, t9(t)) : (Ne = 0, $1 = null, Vt(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Ae.tag) {
                case 26:
                  s = Ae.memoizedState;
                case 5:
                case 27:
                  var r = Ae;
                  if (s ? q9(s) : r.stateNode.complete) {
                    Ne = 0, $1 = null;
                    var v = r.sibling;
                    if (v !== null) Ae = v;
                    else {
                      var E = r.return;
                      E !== null ? (Ae = E, f6(E)) : Ae = null;
                    }
                    break t;
                  }
              }
              Ne = 0, $1 = null, Vt(e, t, i, 5);
              break;
            case 6:
              Ne = 0, $1 = null, Vt(e, t, i, 6);
              break;
            case 8:
              y5(), We = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        ts();
        break;
      } catch (N) {
        $n(e, N);
      }
    while (!0);
    return Q2 = at = null, z.H = l, z.A = n, Te = a, Ae !== null ? 0 : (Fe = null, Ee = 0, k4(), We);
  }
  function ts() {
    for (; Ae !== null && !Ct(); )
      e9(Ae);
  }
  function e9(e) {
    var t = Sn(e.alternate, e, P2);
    e.memoizedProps = e.pendingProps, t === null ? f6(e) : Ae = t;
  }
  function t9(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = vn(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ee
        );
        break;
      case 11:
        t = vn(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ee
        );
        break;
      case 5:
        Na(t);
      default:
        En(a, t), t = Ae = I8(t, P2), t = Sn(a, t, P2);
    }
    e.memoizedProps = e.pendingProps, t === null ? f6(e) : Ae = t;
  }
  function Vt(e, t, a, l) {
    Q2 = at = null, Na(t), Nt = null, L0 = 0;
    var n = t.return;
    try {
      if (Q7(
        e,
        n,
        t,
        a,
        Ee
      )) {
        We = 1, I4(
          e,
          n2(a, e.current)
        ), Ae = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Ae = n, i;
      We = 1, I4(
        e,
        n2(a, e.current)
      ), Ae = null;
      return;
    }
    t.flags & 32768 ? (Me || l === 1 ? e = !0 : Ft || (Ee & 536870912) !== 0 ? e = !1 : (E3 = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = K1.current, l !== null && l.tag === 13 && (l.flags |= 16384))), a9(t, e)) : f6(t);
  }
  function f6(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        a9(
          t,
          E3
        );
        return;
      }
      e = t.return;
      var a = V7(
        t.alternate,
        t,
        P2
      );
      if (a !== null) {
        Ae = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    We === 0 && (We = 5);
  }
  function a9(e, t) {
    do {
      var a = X7(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ae = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ae = e;
        return;
      }
      Ae = e = a;
    } while (e !== null);
    We = 6, Ae = null;
  }
  function l9(e, t, a, l, n, i, s, r, v) {
    e.cancelPendingCommit = null;
    do
      d6();
    while (u1 !== 0);
    if ((Te & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (i = t.lanes | t.childLanes, i |= ua, G3(
        e,
        a,
        i,
        s,
        r,
        v
      ), e === Fe && (Ae = Fe = null, Ee = 0), Yt = t, M3 = e, e3 = a, g5 = i, C5 = n, Vn = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, is(L1, function() {
        return u9(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null, n = j.p, j.p = 2, s = Te, Te |= 4;
        try {
          K7(e, t, a);
        } finally {
          Te = s, j.p = n, z.T = l;
        }
      }
      u1 = 1, n9(), i9(), s9();
    }
  }
  function n9() {
    if (u1 === 1) {
      u1 = 0;
      var e = M3, t = Yt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null;
        var l = j.p;
        j.p = 2;
        var n = Te;
        Te |= 4;
        try {
          Rn(t, e);
          var i = z5, s = Q8(e.containerInfo), r = i.focusedElem, v = i.selectionRange;
          if (s !== r && r && r.ownerDocument && F8(
            r.ownerDocument.documentElement,
            r
          )) {
            if (v !== null && la(r)) {
              var E = v.start, N = v.end;
              if (N === void 0 && (N = E), "selectionStart" in r)
                r.selectionStart = E, r.selectionEnd = Math.min(
                  N,
                  r.value.length
                );
              else {
                var q = r.ownerDocument || document, B = q && q.defaultView || window;
                if (B.getSelection) {
                  var _ = B.getSelection(), ie = r.textContent.length, pe = Math.min(v.start, ie), Ze = v.end === void 0 ? pe : Math.min(v.end, ie);
                  !_.extend && pe > Ze && (s = Ze, Ze = pe, pe = s);
                  var S = H8(
                    r,
                    pe
                  ), x = H8(
                    r,
                    Ze
                  );
                  if (S && x && (_.rangeCount !== 1 || _.anchorNode !== S.node || _.anchorOffset !== S.offset || _.focusNode !== x.node || _.focusOffset !== x.offset)) {
                    var L = q.createRange();
                    L.setStart(S.node, S.offset), _.removeAllRanges(), pe > Ze ? (_.addRange(L), _.extend(x.node, x.offset)) : (L.setEnd(x.node, x.offset), _.addRange(L));
                  }
                }
              }
            }
            for (q = [], _ = r; _ = _.parentNode; )
              _.nodeType === 1 && q.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < q.length; r++) {
              var R = q[r];
              R.element.scrollLeft = R.left, R.element.scrollTop = R.top;
            }
          }
          S6 = !!_5, z5 = _5 = null;
        } finally {
          Te = n, j.p = l, z.T = a;
        }
      }
      e.current = t, u1 = 2;
    }
  }
  function i9() {
    if (u1 === 2) {
      u1 = 0;
      var e = M3, t = Yt, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = z.T, z.T = null;
        var l = j.p;
        j.p = 2;
        var n = Te;
        Te |= 4;
        try {
          Tn(e, t.alternate, t);
        } finally {
          Te = n, j.p = l, z.T = a;
        }
      }
      u1 = 3;
    }
  }
  function s9() {
    if (u1 === 4 || u1 === 3) {
      u1 = 0, _1();
      var e = M3, t = Yt, a = e3, l = Vn;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? u1 = 5 : (u1 = 0, Yt = M3 = null, c9(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (B3 = null), h1(a), t = t.stateNode, E1 && typeof E1.onCommitFiberRoot == "function")
        try {
          E1.onCommitFiberRoot(
            Ve,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = z.T, n = j.p, j.p = 2, z.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < l.length; s++) {
            var r = l[s];
            i(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          z.T = t, j.p = n;
        }
      }
      (e3 & 3) !== 0 && d6(), k2(e), n = e.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? e === v5 ? F0++ : (F0 = 0, v5 = e) : F0 = 0, Q0(0);
    }
  }
  function c9(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, A0(t)));
  }
  function d6() {
    return n9(), i9(), s9(), u9();
  }
  function u9() {
    if (u1 !== 5) return !1;
    var e = M3, t = g5;
    g5 = 0;
    var a = h1(e3), l = z.T, n = j.p;
    try {
      j.p = 32 > a ? 32 : a, z.T = null, a = C5, C5 = null;
      var i = M3, s = e3;
      if (u1 = 0, Yt = M3 = null, e3 = 0, (Te & 6) !== 0) throw Error(u(331));
      var r = Te;
      if (Te |= 4, Qn(i.current), qn(
        i,
        i.current,
        s,
        a
      ), Te = r, Q0(0, !1), E1 && typeof E1.onPostCommitFiberRoot == "function")
        try {
          E1.onPostCommitFiberRoot(Ve, i);
        } catch {
        }
      return !0;
    } finally {
      j.p = n, z.T = l, c9(e, t);
    }
  }
  function r9(e, t, a) {
    t = n2(a, t), t = $a(e.stateNode, t, 2), e = w3(e, t, 2), e !== null && (G1(e, 2), k2(e));
  }
  function Oe(e, t, a) {
    if (e.tag === 3)
      r9(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          r9(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (B3 === null || !B3.has(l))) {
            e = n2(a, e), a = on(2), l = w3(t, a, 2), l !== null && (fn(
              a,
              l,
              t,
              e
            ), G1(l, 2), k2(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function x5(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new W7();
      var n = /* @__PURE__ */ new Set();
      l.set(t, n);
    } else
      n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
    n.has(a) || (p5 = !0, n.add(a), e = as.bind(null, e, t, a), t.then(e, e));
  }
  function as(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Fe === e && (Ee & a) === a && (We === 4 || We === 3 && (Ee & 62914560) === Ee && 300 > S1() - s6 ? (Te & 2) === 0 && Gt(e, 0) : m5 |= a, Qt === Ee && (Qt = 0)), k2(e);
  }
  function o9(e, t) {
    t === 0 && (t = l0()), e = P3(e, t), e !== null && (G1(e, t), k2(e));
  }
  function ls(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), o9(e, a);
  }
  function ns(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, n = e.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    l !== null && l.delete(t), o9(e, a);
  }
  function is(e, t) {
    return F3(e, t);
  }
  var p6 = null, Xt = null, w5 = !1, m6 = !1, A5 = !1, _3 = 0;
  function k2(e) {
    e !== Xt && e.next === null && (Xt === null ? p6 = Xt = e : Xt = Xt.next = e), m6 = !0, w5 || (w5 = !0, cs());
  }
  function Q0(e, t) {
    if (!A5 && m6) {
      A5 = !0;
      do
        for (var a = !1, l = p6; l !== null; ) {
          if (e !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = l.suspendedLanes, r = l.pingedLanes;
              i = (1 << 31 - Ie(42 | e) + 1) - 1, i &= n & ~(s & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (a = !0, m9(l, i));
          } else
            i = Ee, i = Y3(
              l,
              l === Fe ? i : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (i & 3) === 0 || R2(l, i) || (a = !0, m9(l, i));
          l = l.next;
        }
      while (a);
      A5 = !1;
    }
  }
  function ss() {
    f9();
  }
  function f9() {
    m6 = w5 = !1;
    var e = 0;
    _3 !== 0 && Cs() && (e = _3);
    for (var t = S1(), a = null, l = p6; l !== null; ) {
      var n = l.next, i = d9(l, t);
      i === 0 ? (l.next = null, a === null ? p6 = n : a.next = n, n === null && (Xt = a)) : (a = l, (e !== 0 || (i & 3) !== 0) && (m6 = !0)), l = n;
    }
    u1 !== 0 && u1 !== 5 || Q0(e), _3 !== 0 && (_3 = 0);
  }
  function d9(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - Ie(i), r = 1 << s, v = n[s];
      v === -1 ? ((r & a) === 0 || (r & l) !== 0) && (n[s] = V6(r, t)) : v <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = Fe, a = Ee, a = Y3(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ne === 2 || Ne === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Q3(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || R2(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Q3(l), h1(a)) {
        case 2:
        case 8:
          a = f2;
          break;
        case 32:
          a = L1;
          break;
        case 268435456:
          a = i3;
          break;
        default:
          a = L1;
      }
      return l = p9.bind(null, e), a = F3(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Q3(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function p9(e, t) {
    if (u1 !== 0 && u1 !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (d6() && e.callbackNode !== a)
      return null;
    var l = Ee;
    return l = Y3(
      e,
      e === Fe ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Kn(e, l, t), d9(e, S1()), e.callbackNode != null && e.callbackNode === a ? p9.bind(null, e) : null);
  }
  function m9(e, t) {
    if (d6()) return null;
    Kn(e, t, !0);
  }
  function cs() {
    ys(function() {
      (Te & 6) !== 0 ? F3(
        vt,
        ss
      ) : f9();
    });
  }
  function S5() {
    if (_3 === 0) {
      var e = zt;
      e === 0 && (e = d2, d2 <<= 1, (d2 & 261888) === 0 && (d2 = 256)), _3 = e;
    }
    return _3;
  }
  function h9(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : wt("" + e);
  }
  function g9(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function us(e, t, a, l, n) {
    if (t === "submit" && a && a.stateNode === n) {
      var i = h9(
        (n[g1] || null).action
      ), s = l.submitter;
      s && (t = (t = s[g1] || null) ? h9(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var r = new E4(
        "action",
        "action",
        null,
        l,
        n
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (_3 !== 0) {
                  var v = s ? g9(n, s) : new FormData(n);
                  Ya(
                    a,
                    {
                      pending: !0,
                      data: v,
                      method: n.method,
                      action: i
                    },
                    null,
                    v
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), v = s ? g9(n, s) : new FormData(n), Ya(
                  a,
                  {
                    pending: !0,
                    data: v,
                    method: n.method,
                    action: i
                  },
                  i,
                  v
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var L5 = 0; L5 < ca.length; L5++) {
    var E5 = ca[L5], rs = E5.toLowerCase(), os = E5[0].toUpperCase() + E5.slice(1);
    C2(
      rs,
      "on" + os
    );
  }
  C2(V8, "onAnimationEnd"), C2(X8, "onAnimationIteration"), C2(K8, "onAnimationStart"), C2("dblclick", "onDoubleClick"), C2("focusin", "onFocus"), C2("focusout", "onBlur"), C2(E7, "onTransitionRun"), C2(D7, "onTransitionStart"), C2(B7, "onTransitionCancel"), C2(J8, "onTransitionEnd"), l1("onMouseEnter", ["mouseout", "mouseover"]), l1("onMouseLeave", ["mouseout", "mouseover"]), l1("onPointerEnter", ["pointerout", "pointerover"]), l1("onPointerLeave", ["pointerout", "pointerover"]), Z2(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Z2(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Z2("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Z2(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Z2(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Z2(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Y0 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fs = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Y0)
  );
  function C9(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], n = l.event;
      l = l.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = l.length - 1; 0 <= s; s--) {
            var r = l[s], v = r.instance, E = r.currentTarget;
            if (r = r.listener, v !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = E;
            try {
              i(n);
            } catch (N) {
              M4(N);
            }
            n.currentTarget = null, i = v;
          }
        else
          for (s = 0; s < l.length; s++) {
            if (r = l[s], v = r.instance, E = r.currentTarget, r = r.listener, v !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = E;
            try {
              i(n);
            } catch (N) {
              M4(N);
            }
            n.currentTarget = null, i = v;
          }
      }
    }
  }
  function Se(e, t) {
    var a = t[S2];
    a === void 0 && (a = t[S2] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (v9(t, e, 2, !1), a.add(l));
  }
  function D5(e, t, a) {
    var l = 0;
    t && (l |= 4), v9(
      a,
      e,
      l,
      t
    );
  }
  var h6 = "_reactListening" + Math.random().toString(36).slice(2);
  function B5(e) {
    if (!e[h6]) {
      e[h6] = !0, Ke.forEach(function(a) {
        a !== "selectionchange" && (fs.has(a) || D5(a, !1, e), D5(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[h6] || (t[h6] = !0, D5("selectionchange", !1, t));
    }
  }
  function v9(e, t, a, l) {
    switch (X9(t)) {
      case 2:
        var n = Zs;
        break;
      case 8:
        n = qs;
        break;
      default:
        n = Q5;
    }
    a = n.bind(
      null,
      t,
      a,
      e
    ), n = void 0, !he || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), l ? n !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, a, !0) : n !== void 0 ? e.addEventListener(t, a, {
      passive: n
    }) : e.addEventListener(t, a, !1);
  }
  function M5(e, t, a, l, n) {
    var i = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var s = l.tag;
        if (s === 3 || s === 4) {
          var r = l.stateNode.containerInfo;
          if (r === n) break;
          if (s === 4)
            for (s = l.return; s !== null; ) {
              var v = s.tag;
              if ((v === 3 || v === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; r !== null; ) {
            if (s = t2(r), s === null) return;
            if (v = s.tag, v === 5 || v === 6 || v === 26 || v === 27) {
              l = i = s;
              continue e;
            }
            r = r.parentNode;
          }
        }
        l = l.return;
      }
    Q(function() {
      var E = i, N = p0(a), q = [];
      e: {
        var B = $8.get(e);
        if (B !== void 0) {
          var _ = E4, ie = e;
          switch (e) {
            case "keypress":
              if (S4(a) === 0) break e;
            case "keydown":
            case "keyup":
              _ = n7;
              break;
            case "focusin":
              ie = "focus", _ = I6;
              break;
            case "focusout":
              ie = "blur", _ = I6;
              break;
            case "beforeblur":
            case "afterblur":
              _ = I6;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              _ = L8;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = Vi;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = c7;
              break;
            case V8:
            case X8:
            case K8:
              _ = Ji;
              break;
            case J8:
              _ = r7;
              break;
            case "scroll":
            case "scrollend":
              _ = Yi;
              break;
            case "wheel":
              _ = f7;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = Wi;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = D8;
              break;
            case "toggle":
            case "beforetoggle":
              _ = p7;
          }
          var pe = (t & 4) !== 0, Ze = !pe && (e === "scroll" || e === "scrollend"), S = pe ? B !== null ? B + "Capture" : null : B;
          pe = [];
          for (var x = E, L; x !== null; ) {
            var R = x;
            if (L = R.stateNode, R = R.tag, R !== 5 && R !== 26 && R !== 27 || L === null || S === null || (R = I(x, S), R != null && pe.push(
              G0(x, R, L)
            )), Ze) break;
            x = x.return;
          }
          0 < pe.length && (B = new _(
            B,
            ie,
            null,
            a,
            N
          ), q.push({ event: B, listeners: pe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", _ = e === "mouseout" || e === "pointerout", B && a !== d0 && (ie = a.relatedTarget || a.fromElement) && (t2(ie) || ie[p2]))
            break e;
          if ((_ || B) && (B = N.window === N ? N : (B = N.ownerDocument) ? B.defaultView || B.parentWindow : window, _ ? (ie = a.relatedTarget || a.toElement, _ = E, ie = ie ? t2(ie) : null, ie !== null && (Ze = y(ie), pe = ie.tag, ie !== Ze || pe !== 5 && pe !== 27 && pe !== 6) && (ie = null)) : (_ = null, ie = E), _ !== ie)) {
            if (pe = L8, R = "onMouseLeave", S = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (pe = D8, R = "onPointerLeave", S = "onPointerEnter", x = "pointer"), Ze = _ == null ? B : L2(_), L = ie == null ? B : L2(ie), B = new pe(
              R,
              x + "leave",
              _,
              a,
              N
            ), B.target = Ze, B.relatedTarget = L, R = null, t2(N) === E && (pe = new pe(
              S,
              x + "enter",
              ie,
              a,
              N
            ), pe.target = L, pe.relatedTarget = Ze, R = pe), Ze = R, _ && ie)
              t: {
                for (pe = ds, S = _, x = ie, L = 0, R = S; R; R = pe(R))
                  L++;
                R = 0;
                for (var fe = x; fe; fe = pe(fe))
                  R++;
                for (; 0 < L - R; )
                  S = pe(S), L--;
                for (; 0 < R - L; )
                  x = pe(x), R--;
                for (; L--; ) {
                  if (S === x || x !== null && S === x.alternate) {
                    pe = S;
                    break t;
                  }
                  S = pe(S), x = pe(x);
                }
                pe = null;
              }
            else pe = null;
            _ !== null && y9(
              q,
              B,
              _,
              pe,
              !1
            ), ie !== null && Ze !== null && y9(
              q,
              Ze,
              ie,
              pe,
              !0
            );
          }
        }
        e: {
          if (B = E ? L2(E) : window, _ = B.nodeName && B.nodeName.toLowerCase(), _ === "select" || _ === "input" && B.type === "file")
            var ke = N8;
          else if (T8(B))
            if (O8)
              ke = A7;
            else {
              ke = x7;
              var ue = b7;
            }
          else
            _ = B.nodeName, !_ || _.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? E && m3(E.elementType) && (ke = N8) : ke = w7;
          if (ke && (ke = ke(e, E))) {
            j8(
              q,
              ke,
              a,
              N
            );
            break e;
          }
          ue && ue(e, B, E), e === "focusout" && E && B.type === "number" && E.memoizedProps.value != null && K3(B, "number", B.value);
        }
        switch (ue = E ? L2(E) : window, e) {
          case "focusin":
            (T8(ue) || ue.contentEditable === "true") && (St = ue, na = E, b0 = null);
            break;
          case "focusout":
            b0 = na = St = null;
            break;
          case "mousedown":
            ia = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ia = !1, Y8(q, a, N);
            break;
          case "selectionchange":
            if (L7) break;
          case "keydown":
          case "keyup":
            Y8(q, a, N);
        }
        var xe;
        if (ea)
          e: {
            switch (e) {
              case "compositionstart":
                var De = "onCompositionStart";
                break e;
              case "compositionend":
                De = "onCompositionEnd";
                break e;
              case "compositionupdate":
                De = "onCompositionUpdate";
                break e;
            }
            De = void 0;
          }
        else
          At ? _8(e, a) && (De = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (De = "onCompositionStart");
        De && (B8 && a.locale !== "ko" && (At || De !== "onCompositionStart" ? De === "onCompositionEnd" && At && (xe = g2()) : (Le = N, v1 = "value" in Le ? Le.value : Le.textContent, At = !0)), ue = g6(E, De), 0 < ue.length && (De = new E8(
          De,
          e,
          null,
          a,
          N
        ), q.push({ event: De, listeners: ue }), xe ? De.data = xe : (xe = z8(a), xe !== null && (De.data = xe)))), (xe = h7 ? g7(e, a) : C7(e, a)) && (De = g6(E, "onBeforeInput"), 0 < De.length && (ue = new E8(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          N
        ), q.push({
          event: ue,
          listeners: De
        }), ue.data = xe)), us(
          q,
          e,
          E,
          a,
          N
        );
      }
      C9(q, t);
    });
  }
  function G0(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function g6(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = I(e, a), n != null && l.unshift(
        G0(e, n, i)
      ), n = I(e, t), n != null && l.push(
        G0(e, n, i)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function ds(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function y9(e, t, a, l, n) {
    for (var i = t._reactName, s = []; a !== null && a !== l; ) {
      var r = a, v = r.alternate, E = r.stateNode;
      if (r = r.tag, v !== null && v === l) break;
      r !== 5 && r !== 26 && r !== 27 || E === null || (v = E, n ? (E = I(a, i), E != null && s.unshift(
        G0(a, E, v)
      )) : n || (E = I(a, i), E != null && s.push(
        G0(a, E, v)
      ))), a = a.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var ps = /\r\n?/g, ms = /\u0000|\uFFFD/g;
  function b9(e) {
    return (typeof e == "string" ? e : "" + e).replace(ps, `
`).replace(ms, "");
  }
  function x9(e, t) {
    return t = b9(t), b9(e) === t;
  }
  function Re(e, t, a, l, n, i) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || m2(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && m2(e, "" + l);
        break;
      case "className":
        q2(e, "class", l);
        break;
      case "tabIndex":
        q2(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        q2(e, a, l);
        break;
      case "style":
        w4(e, l, i);
        break;
      case "data":
        if (t !== "object") {
          q2(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = wt("" + l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (a === "formAction" ? (t !== "input" && Re(e, t, "name", n.name, n, null), Re(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Re(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Re(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Re(e, t, "encType", n.encType, n, null), Re(e, t, "method", n.method, n, null), Re(e, t, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = wt("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = h2);
        break;
      case "onScroll":
        l != null && Se("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Se("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(u(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = wt("" + l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "" + l) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        Se("beforetoggle", e), Se("toggle", e), X3(e, "popover", l);
        break;
      case "xlinkActuate":
        C1(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        C1(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        C1(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        C1(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        C1(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        C1(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        C1(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        C1(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        C1(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        X3(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = J6.get(a) || a, X3(e, a, l));
    }
  }
  function k5(e, t, a, l, n, i) {
    switch (a) {
      case "style":
        w4(e, l, i);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(u(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? m2(e, l) : (typeof l == "number" || typeof l == "bigint") && m2(e, "" + l);
        break;
      case "onScroll":
        l != null && Se("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Se("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = h2);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!He.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), t = a.slice(2, n ? a.length - 7 : void 0), i = e[g1] || null, i = i != null ? i[a] : null, typeof i == "function" && e.removeEventListener(t, i, n), typeof l == "function")) {
              typeof i != "function" && i !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, n);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : X3(e, a, l);
          }
    }
  }
  function w1(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Se("error", e), Se("load", e);
        var l = !1, n = !1, i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var s = a[i];
            if (s != null)
              switch (i) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Re(e, t, i, s, a, null);
              }
          }
        n && Re(e, t, "srcSet", a.srcSet, a, null), l && Re(e, t, "src", a.src, a, null);
        return;
      case "input":
        Se("invalid", e);
        var r = i = s = n = null, v = null, E = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var N = a[l];
            if (N != null)
              switch (l) {
                case "name":
                  n = N;
                  break;
                case "type":
                  s = N;
                  break;
                case "checked":
                  v = N;
                  break;
                case "defaultChecked":
                  E = N;
                  break;
                case "value":
                  i = N;
                  break;
                case "defaultValue":
                  r = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Re(e, t, l, N, a, null);
              }
          }
        x4(
          e,
          i,
          r,
          v,
          E,
          s,
          n,
          !1
        );
        return;
      case "select":
        Se("invalid", e), l = s = i = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (r = a[n], r != null))
            switch (n) {
              case "value":
                i = r;
                break;
              case "defaultValue":
                s = r;
                break;
              case "multiple":
                l = r;
              default:
                Re(e, t, n, r, a, null);
            }
        t = i, a = s, e.multiple = !!l, t != null ? p3(e, !!l, t, !1) : a != null && p3(e, !!l, a, !0);
        return;
      case "textarea":
        Se("invalid", e), i = n = l = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (r = a[s], r != null))
            switch (s) {
              case "value":
                l = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                i = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(u(91));
                break;
              default:
                Re(e, t, s, r, a, null);
            }
        xt(e, l, n, i);
        return;
      case "option":
        for (v in a)
          if (a.hasOwnProperty(v) && (l = a[v], l != null))
            switch (v) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Re(e, t, v, l, a, null);
            }
        return;
      case "dialog":
        Se("beforetoggle", e), Se("toggle", e), Se("cancel", e), Se("close", e);
        break;
      case "iframe":
      case "object":
        Se("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Y0.length; l++)
          Se(Y0[l], e);
        break;
      case "image":
        Se("error", e), Se("load", e);
        break;
      case "details":
        Se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Se("error", e), Se("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (E in a)
          if (a.hasOwnProperty(E) && (l = a[E], l != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Re(e, t, E, l, a, null);
            }
        return;
      default:
        if (m3(t)) {
          for (N in a)
            a.hasOwnProperty(N) && (l = a[N], l !== void 0 && k5(
              e,
              t,
              N,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (r in a)
      a.hasOwnProperty(r) && (l = a[r], l != null && Re(e, t, r, l, a, null));
  }
  function hs(e, t, a, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, i = null, s = null, r = null, v = null, E = null, N = null;
        for (_ in a) {
          var q = a[_];
          if (a.hasOwnProperty(_) && q != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = q;
              default:
                l.hasOwnProperty(_) || Re(e, t, _, null, l, q);
            }
        }
        for (var B in l) {
          var _ = l[B];
          if (q = a[B], l.hasOwnProperty(B) && (_ != null || q != null))
            switch (B) {
              case "type":
                i = _;
                break;
              case "name":
                n = _;
                break;
              case "checked":
                E = _;
                break;
              case "defaultChecked":
                N = _;
                break;
              case "value":
                s = _;
                break;
              case "defaultValue":
                r = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(u(137, t));
                break;
              default:
                _ !== q && Re(
                  e,
                  t,
                  B,
                  _,
                  l,
                  q
                );
            }
        }
        o0(
          e,
          s,
          r,
          v,
          E,
          N,
          i,
          n
        );
        return;
      case "select":
        _ = s = r = B = null;
        for (i in a)
          if (v = a[i], a.hasOwnProperty(i) && v != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                _ = v;
              default:
                l.hasOwnProperty(i) || Re(
                  e,
                  t,
                  i,
                  null,
                  l,
                  v
                );
            }
        for (n in l)
          if (i = l[n], v = a[n], l.hasOwnProperty(n) && (i != null || v != null))
            switch (n) {
              case "value":
                B = i;
                break;
              case "defaultValue":
                r = i;
                break;
              case "multiple":
                s = i;
              default:
                i !== v && Re(
                  e,
                  t,
                  n,
                  i,
                  l,
                  v
                );
            }
        t = r, a = s, l = _, B != null ? p3(e, !!a, B, !1) : !!l != !!a && (t != null ? p3(e, !!a, t, !0) : p3(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        _ = B = null;
        for (r in a)
          if (n = a[r], a.hasOwnProperty(r) && n != null && !l.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Re(e, t, r, null, l, n);
            }
        for (s in l)
          if (n = l[s], i = a[s], l.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                B = n;
                break;
              case "defaultValue":
                _ = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(u(91));
                break;
              default:
                n !== i && Re(e, t, s, n, l, i);
            }
        J3(e, B, _);
        return;
      case "option":
        for (var ie in a)
          if (B = a[ie], a.hasOwnProperty(ie) && B != null && !l.hasOwnProperty(ie))
            switch (ie) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Re(
                  e,
                  t,
                  ie,
                  null,
                  l,
                  B
                );
            }
        for (v in l)
          if (B = l[v], _ = a[v], l.hasOwnProperty(v) && B !== _ && (B != null || _ != null))
            switch (v) {
              case "selected":
                e.selected = B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                Re(
                  e,
                  t,
                  v,
                  B,
                  l,
                  _
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var pe in a)
          B = a[pe], a.hasOwnProperty(pe) && B != null && !l.hasOwnProperty(pe) && Re(e, t, pe, null, l, B);
        for (E in l)
          if (B = l[E], _ = a[E], l.hasOwnProperty(E) && B !== _ && (B != null || _ != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(u(137, t));
                break;
              default:
                Re(
                  e,
                  t,
                  E,
                  B,
                  l,
                  _
                );
            }
        return;
      default:
        if (m3(t)) {
          for (var Ze in a)
            B = a[Ze], a.hasOwnProperty(Ze) && B !== void 0 && !l.hasOwnProperty(Ze) && k5(
              e,
              t,
              Ze,
              void 0,
              l,
              B
            );
          for (N in l)
            B = l[N], _ = a[N], !l.hasOwnProperty(N) || B === _ || B === void 0 && _ === void 0 || k5(
              e,
              t,
              N,
              B,
              l,
              _
            );
          return;
        }
    }
    for (var S in a)
      B = a[S], a.hasOwnProperty(S) && B != null && !l.hasOwnProperty(S) && Re(e, t, S, null, l, B);
    for (q in l)
      B = l[q], _ = a[q], !l.hasOwnProperty(q) || B === _ || B == null && _ == null || Re(e, t, q, B, l, _);
  }
  function w9(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function gs() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], i = n.transferSize, s = n.initiatorType, r = n.duration;
        if (i && r && w9(s)) {
          for (s = 0, r = n.responseEnd, l += 1; l < a.length; l++) {
            var v = a[l], E = v.startTime;
            if (E > r) break;
            var N = v.transferSize, q = v.initiatorType;
            N && w9(q) && (v = v.responseEnd, s += N * (v < r ? 1 : (r - E) / (v - E)));
          }
          if (--l, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var _5 = null, z5 = null;
  function C6(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function A9(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function S9(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function T5(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var j5 = null;
  function Cs() {
    var e = window.event;
    return e && e.type === "popstate" ? e === j5 ? !1 : (j5 = e, !0) : (j5 = null, !1);
  }
  var L9 = typeof setTimeout == "function" ? setTimeout : void 0, vs = typeof clearTimeout == "function" ? clearTimeout : void 0, E9 = typeof Promise == "function" ? Promise : void 0, ys = typeof queueMicrotask == "function" ? queueMicrotask : typeof E9 < "u" ? function(e) {
    return E9.resolve(null).then(e).catch(bs);
  } : L9;
  function bs(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function z3(e) {
    return e === "head";
  }
  function D9(e, t) {
    var a = t, l = 0;
    do {
      var n = a.nextSibling;
      if (e.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), Wt(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          V0(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, V0(a);
          for (var i = a.firstChild; i; ) {
            var s = i.nextSibling, r = i.nodeName;
            i[V3] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = s;
          }
        } else
          a === "body" && V0(e.ownerDocument.body);
      a = n;
    } while (a);
    Wt(t);
  }
  function B9(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function N5(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          N5(a), T1(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function xs(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var n = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[V3])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = r2(e.nextSibling), e === null) break;
    }
    return null;
  }
  function ws(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = r2(e.nextSibling), e === null)) return null;
    return e;
  }
  function M9(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = r2(e.nextSibling), e === null)) return null;
    return e;
  }
  function O5(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function U5(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function As(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function r2(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var R5 = null;
  function k9(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return r2(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function _9(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function z9(e, t, a) {
    switch (t = C6(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function V0(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    T1(e);
  }
  var o2 = /* @__PURE__ */ new Map(), T9 = /* @__PURE__ */ new Set();
  function v6(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var t3 = j.d;
  j.d = {
    f: Ss,
    r: Ls,
    D: Es,
    C: Ds,
    L: Bs,
    m: Ms,
    X: _s,
    S: ks,
    M: zs
  };
  function Ss() {
    var e = t3.f(), t = r6();
    return e || t;
  }
  function Ls(e) {
    var t = a1(e);
    t !== null && t.tag === 5 && t.type === "form" ? Jl(t) : t3.r(e);
  }
  var Kt = typeof document > "u" ? null : document;
  function j9(e, t, a) {
    var l = Kt;
    if (l && typeof t == "string" && t) {
      var n = N1(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), T9.has(n) || (T9.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), w1(t, "link", e), Pe(t), l.head.appendChild(t)));
    }
  }
  function Es(e) {
    t3.D(e), j9("dns-prefetch", e, null);
  }
  function Ds(e, t) {
    t3.C(e, t), j9("preconnect", e, t);
  }
  function Bs(e, t, a) {
    t3.L(e, t, a);
    var l = Kt;
    if (l && e && t) {
      var n = 'link[rel="preload"][as="' + N1(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + N1(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + N1(
        a.imageSizes
      ) + '"]')) : n += '[href="' + N1(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = Jt(e);
          break;
        case "script":
          i = $t(e);
      }
      o2.has(i) || (e = T(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), o2.set(i, e), l.querySelector(n) !== null || t === "style" && l.querySelector(X0(i)) || t === "script" && l.querySelector(K0(i)) || (t = l.createElement("link"), w1(t, "link", e), Pe(t), l.head.appendChild(t)));
    }
  }
  function Ms(e, t) {
    t3.m(e, t);
    var a = Kt;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + N1(l) + '"][href="' + N1(e) + '"]', i = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = $t(e);
      }
      if (!o2.has(i) && (e = T({ rel: "modulepreload", href: e }, t), o2.set(i, e), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(K0(i)))
              return;
        }
        l = a.createElement("link"), w1(l, "link", e), Pe(l), a.head.appendChild(l);
      }
    }
  }
  function ks(e, t, a) {
    t3.S(e, t, a);
    var l = Kt;
    if (l && e) {
      var n = E2(l).hoistableStyles, i = Jt(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var r = { loading: 0, preload: null };
        if (s = l.querySelector(
          X0(i)
        ))
          r.loading = 5;
        else {
          e = T(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = o2.get(i)) && Z5(e, a);
          var v = s = l.createElement("link");
          Pe(v), w1(v, "link", e), v._p = new Promise(function(E, N) {
            v.onload = E, v.onerror = N;
          }), v.addEventListener("load", function() {
            r.loading |= 1;
          }), v.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, y6(s, t, l);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: r
        }, n.set(i, s);
      }
    }
  }
  function _s(e, t) {
    t3.X(e, t);
    var a = Kt;
    if (a && e) {
      var l = E2(a).hoistableScripts, n = $t(e), i = l.get(n);
      i || (i = a.querySelector(K0(n)), i || (e = T({ src: e, async: !0 }, t), (t = o2.get(n)) && q5(e, t), i = a.createElement("script"), Pe(i), w1(i, "link", e), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function zs(e, t) {
    t3.M(e, t);
    var a = Kt;
    if (a && e) {
      var l = E2(a).hoistableScripts, n = $t(e), i = l.get(n);
      i || (i = a.querySelector(K0(n)), i || (e = T({ src: e, async: !0, type: "module" }, t), (t = o2.get(n)) && q5(e, t), i = a.createElement("script"), Pe(i), w1(i, "link", e), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function N9(e, t, a, l) {
    var n = (n = ge.current) ? v6(n) : null;
    if (!n) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Jt(a.href), a = E2(
          n
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Jt(a.href);
          var i = E2(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            X0(e)
          )) && !i._p && (s.instance = i, s.state.loading = 5), o2.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, o2.set(e, a), i || Ts(
            n,
            e,
            a,
            s.state
          ))), t && l === null)
            throw Error(u(528, ""));
          return s;
        }
        if (t && l !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = $t(a), a = E2(
          n
        ).hoistableScripts, l = a.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function Jt(e) {
    return 'href="' + N1(e) + '"';
  }
  function X0(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function O9(e) {
    return T({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ts(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), w1(t, "link", a), Pe(t), e.head.appendChild(t));
  }
  function $t(e) {
    return '[src="' + N1(e) + '"]';
  }
  function K0(e) {
    return "script[async]" + e;
  }
  function U9(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + N1(a.href) + '"]'
          );
          if (l)
            return t.instance = l, Pe(l), l;
          var n = T({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Pe(l), w1(l, "style", n), y6(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = Jt(a.href);
          var i = e.querySelector(
            X0(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, Pe(i), i;
          l = O9(a), (n = o2.get(n)) && Z5(l, n), i = (e.ownerDocument || e).createElement("link"), Pe(i);
          var s = i;
          return s._p = new Promise(function(r, v) {
            s.onload = r, s.onerror = v;
          }), w1(i, "link", l), t.state.loading |= 4, y6(i, a.precedence, e), t.instance = i;
        case "script":
          return i = $t(a.src), (n = e.querySelector(
            K0(i)
          )) ? (t.instance = n, Pe(n), n) : (l = a, (n = o2.get(i)) && (l = T({}, a), q5(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), Pe(n), w1(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, y6(l, a.precedence, e));
    return t.instance;
  }
  function y6(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, i = n, s = 0; s < l.length; s++) {
      var r = l[s];
      if (r.dataset.precedence === t) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Z5(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function q5(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var b6 = null;
  function R9(e, t, a) {
    if (b6 === null) {
      var l = /* @__PURE__ */ new Map(), n = b6 = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = b6, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
      var i = a[n];
      if (!(i[V3] || i[ze] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var r = l.get(s);
        r ? r.push(i) : l.set(s, [i]);
      }
    }
    return l;
  }
  function Z9(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function js(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function q9(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ns(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = Jt(l.href), i = t.querySelector(
          X0(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = x6.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = i, Pe(i);
          return;
        }
        i = t.ownerDocument || t, l = O9(l), (n = o2.get(n)) && Z5(l, n), i = i.createElement("link"), Pe(i);
        var s = i;
        s._p = new Promise(function(r, v) {
          s.onload = r, s.onerror = v;
        }), w1(i, "link", l), a.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = x6.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var H5 = 0;
  function Os(e, t) {
    return e.stylesheets && e.count === 0 && A6(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && A6(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && H5 === 0 && (H5 = 62500 * gs());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && A6(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > H5 ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function x6() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) A6(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var w6 = null;
  function A6(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, w6 = /* @__PURE__ */ new Map(), t.forEach(Us, e), w6 = null, x6.call(e));
  }
  function Us(e, t) {
    if (!(t.state.loading & 4)) {
      var a = w6.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), w6.set(e, a);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (a.set(s.dataset.precedence, s), l = s);
        }
        l && a.set(null, l);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = a.get(s) || l, i === l && a.set(null, n), a.set(s, n), this.count++, l = x6.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var J0 = {
    $$typeof: re,
    Provider: null,
    Consumer: null,
    _currentValue: G,
    _currentValue2: G,
    _threadCount: 0
  };
  function Rs(e, t, a, l, n, i, s, r, v) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = u3(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = u3(0), this.hiddenUpdates = u3(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function H9(e, t, a, l, n, i, s, r, v, E, N, q) {
    return e = new Rs(
      e,
      t,
      a,
      s,
      v,
      E,
      N,
      q,
      r
    ), t = 1, i === !0 && (t |= 24), i = X1(3, null, null, t), e.current = i, i.stateNode = e, t = ba(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Sa(i), e;
  }
  function F9(e) {
    return e ? (e = Dt, e) : Dt;
  }
  function Q9(e, t, a, l, n, i) {
    n = F9(n), l.context === null ? l.context = n : l.pendingContext = n, l = x3(t), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = w3(e, l, t), a !== null && (H1(a, e, t), D0(a, e, t));
  }
  function Y9(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function F5(e, t) {
    Y9(e, t), (e = e.alternate) && Y9(e, t);
  }
  function G9(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = P3(e, 67108864);
      t !== null && H1(t, e, 67108864), F5(e, 67108864);
    }
  }
  function V9(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = I1();
      t = i0(t);
      var a = P3(e, t);
      a !== null && H1(a, e, t), F5(e, t);
    }
  }
  var S6 = !0;
  function Zs(e, t, a, l) {
    var n = z.T;
    z.T = null;
    var i = j.p;
    try {
      j.p = 2, Q5(e, t, a, l);
    } finally {
      j.p = i, z.T = n;
    }
  }
  function qs(e, t, a, l) {
    var n = z.T;
    z.T = null;
    var i = j.p;
    try {
      j.p = 8, Q5(e, t, a, l);
    } finally {
      j.p = i, z.T = n;
    }
  }
  function Q5(e, t, a, l) {
    if (S6) {
      var n = Y5(l);
      if (n === null)
        M5(
          e,
          t,
          l,
          L6,
          a
        ), K9(e, l);
      else if (Fs(
        n,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (K9(e, l), t & 4 && -1 < Hs.indexOf(e)) {
        for (; n !== null; ) {
          var i = a1(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = A2(i.pendingLanes);
                  if (s !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var v = 1 << 31 - Ie(s);
                      r.entanglements[1] |= v, s &= ~v;
                    }
                    k2(i), (Te & 6) === 0 && (c6 = S1() + 500, Q0(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = P3(i, 2), r !== null && H1(r, i, 2), r6(), F5(i, 2);
            }
          if (i = Y5(l), i === null && M5(
            e,
            t,
            l,
            L6,
            a
          ), i === n) break;
          n = i;
        }
        n !== null && l.stopPropagation();
      } else
        M5(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function Y5(e) {
    return e = p0(e), G5(e);
  }
  var L6 = null;
  function G5(e) {
    if (L6 = null, e = t2(e), e !== null) {
      var t = y(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = b(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = A(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return L6 = e, null;
  }
  function X9(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (P1()) {
          case vt:
            return 2;
          case f2:
            return 8;
          case L1:
          case e2:
            return 32;
          case i3:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var V5 = !1, T3 = null, j3 = null, N3 = null, $0 = /* @__PURE__ */ new Map(), W0 = /* @__PURE__ */ new Map(), O3 = [], Hs = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function K9(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        T3 = null;
        break;
      case "dragenter":
      case "dragleave":
        j3 = null;
        break;
      case "mouseover":
      case "mouseout":
        N3 = null;
        break;
      case "pointerover":
      case "pointerout":
        $0.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        W0.delete(t.pointerId);
    }
  }
  function I0(e, t, a, l, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = a1(t), t !== null && G9(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Fs(e, t, a, l, n) {
    switch (t) {
      case "focusin":
        return T3 = I0(
          T3,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return j3 = I0(
          j3,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return N3 = I0(
          N3,
          e,
          t,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return $0.set(
          i,
          I0(
            $0.get(i) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, W0.set(
          i,
          I0(
            W0.get(i) || null,
            e,
            t,
            a,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function J9(e) {
    var t = t2(e.target);
    if (t !== null) {
      var a = y(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = b(a), t !== null) {
            e.blockedOn = t, z1(e.priority, function() {
              V9(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = A(a), t !== null) {
            e.blockedOn = t, z1(e.priority, function() {
              V9(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function E6(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Y5(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        d0 = l, a.target.dispatchEvent(l), d0 = null;
      } else
        return t = a1(a), t !== null && G9(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function $9(e, t, a) {
    E6(e) && a.delete(t);
  }
  function Qs() {
    V5 = !1, T3 !== null && E6(T3) && (T3 = null), j3 !== null && E6(j3) && (j3 = null), N3 !== null && E6(N3) && (N3 = null), $0.forEach($9), W0.forEach($9);
  }
  function D6(e, t) {
    e.blockedOn === t && (e.blockedOn = null, V5 || (V5 = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Qs
    )));
  }
  var B6 = null;
  function W9(e) {
    B6 !== e && (B6 = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        B6 === e && (B6 = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (G5(l || a) === null)
              continue;
            break;
          }
          var i = a1(a);
          i !== null && (e.splice(t, 3), t -= 3, Ya(
            i,
            {
              pending: !0,
              data: n,
              method: a.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function Wt(e) {
    function t(v) {
      return D6(v, e);
    }
    T3 !== null && D6(T3, e), j3 !== null && D6(j3, e), N3 !== null && D6(N3, e), $0.forEach(t), W0.forEach(t);
    for (var a = 0; a < O3.length; a++) {
      var l = O3[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < O3.length && (a = O3[0], a.blockedOn === null); )
      J9(a), a.blockedOn === null && O3.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], i = a[l + 1], s = n[g1] || null;
        if (typeof i == "function")
          s || W9(a);
        else if (s) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[g1] || null)
              r = s.formAction;
            else if (G5(n) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? a[l + 1] = r : (a.splice(l, 3), l -= 3), W9(a);
        }
      }
  }
  function I9() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function X5(e) {
    this._internalRoot = e;
  }
  M6.prototype.render = X5.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var a = t.current, l = I1();
    Q9(a, l, e, t, null, null);
  }, M6.prototype.unmount = X5.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Q9(e.current, 2, null, e, null, null), r6(), t[p2] = null;
    }
  };
  function M6(e) {
    this._internalRoot = e;
  }
  M6.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = C4();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < O3.length && t !== 0 && t < O3[a].priority; a++) ;
      O3.splice(a, 0, e), a === 0 && J9(e);
    }
  };
  var P9 = f.version;
  if (P9 !== "19.2.0")
    throw Error(
      u(
        527,
        P9,
        "19.2.0"
      )
    );
  j.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = C(t), e = e !== null ? M(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ys = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var k6 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!k6.isDisabled && k6.supportsFiber)
      try {
        Ve = k6.inject(
          Ys
        ), E1 = k6;
      } catch {
      }
  }
  return e4.createRoot = function(e, t) {
    if (!m(e)) throw Error(u(299));
    var a = !1, l = "", n = sn, i = cn, s = un;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = H9(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      i,
      s,
      I9
    ), e[p2] = t.current, B5(e), new X5(t);
  }, e4.hydrateRoot = function(e, t, a) {
    if (!m(e)) throw Error(u(299));
    var l = !1, n = "", i = sn, s = cn, r = un, v = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (s = a.onCaughtError), a.onRecoverableError !== void 0 && (r = a.onRecoverableError), a.formState !== void 0 && (v = a.formState)), t = H9(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      n,
      v,
      i,
      s,
      r,
      I9
    ), t.context = F9(null), a = t.current, l = I1(), l = i0(l), n = x3(l), n.callback = null, w3(a, n, l), a = l, t.current.lanes = a, G1(t, a), k2(t), e[p2] = t.current, B5(e), new M6(t);
  }, e4.version = "19.2.0", e4;
}
var ri;
function tc() {
  if (ri) return $5.exports;
  ri = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), $5.exports = ec(), $5.exports;
}
var ac = tc();
const e0 = { v: "vehicle", m: "map", s: "media" }, lc = { vvv: "single", mvv: "dual", vms: "triple", mmm: "map", sss: "music" }, Di = {}, Bi = {}, d8 = [0, 637, 1283, 1920], nc = [0, 628, 1274, 1920], Mi = (c) => lc[c] ?? c, oi = (c, f, p, u) => ({ x: c, y: 0, width: f, height: 980, opacity: p, radius: u });
for (const c of Object.keys(e0)) for (const f of Object.keys(e0)) for (const p of Object.keys(e0)) {
  if (c === p && c !== f) continue;
  const u = c + f + p, m = Mi(u), y = c === p, b = {};
  for (const [Y, U] of Object.entries(e0)) {
    const $ = u.indexOf(Y), ne = u.split(Y).length - 1;
    b[U] = $ < 0 ? oi(Y === "m" ? -646 : 1938, 628, 0, y ? 0 : 24) : oi($ * 646, nc[ne], 1, y ? 0 : 24);
  }
  const A = b.vehicle, g = +(A.opacity === 1 && A.width === 628), C = +(m === "single"), M = +(m === "map");
  let T = d8[1];
  y ? T = m === "map" ? 1920 : 0 : c === f && (T = d8[2]), Di[m] = u, Bi[m] = {
    panes: b,
    split: { position: T, second: f !== p && c !== f ? 1283 : 1920 },
    weights: { single: C, dual: 1 - g - C - M, triple: g, map: M },
    camera: { homeWeight: 1 - g, topWeight: g, framingWidth: A.width }
  };
}
const M1 = Object.freeze(Bi);
function ki(c, f = "main") {
  const p = Di[c], u = [...new Set(p)], [m, y, b] = u;
  let A, g, C;
  if (b)
    A = u, f === "second" ? (C = 2, g = [b + b + b, y + b + b, p, m + y + y]) : (C = 1, g = [y + y + b, p, m + m + y, m + m + m]);
  else if (f === "left" || f === "right" || !y) {
    const T = f === "left" || f === "main" && M1[c].split.position === 0, Y = y ? Object.keys(e0).find((U) => !u.includes(U)) : m === "m" ? T ? "s" : "v" : "m";
    C = T ? 0 : 3, A = T ? [Y, ...u] : [...u, Y], T ? g = [p, Y + m + (y ?? m), Y + Y + m, Y.repeat(3)] : g = [Y.repeat(3), (y ?? m) + Y + Y, m + (y ?? m) + Y, p];
  } else
    C = p[0] === p[1] ? 2 : 1, A = u, g = [y + y + y, m + y + y, m + m + y, m + m + m];
  return { frames: g.map((T, Y) => {
    const U = Mi(T), $ = M1[U], ne = { ...$.panes };
    for (const X of A) {
      if (T.includes(X)) continue;
      const H = e0[X], K = A.indexOf(X) < A.indexOf(T[0]);
      ne[H] = { ...ne[H], x: K ? -646 : 1938 };
    }
    return { mode: U, position: d8[Y], layout: { ...$, panes: ne } };
  }), start: C, fromThreePanes: u.length === 3 };
}
function ic(c, f, p = 0, u = c.frames[c.start].position) {
  const m = (A) => c.frames.reduce((g, C) => Math.abs(A - C.position) < Math.abs(A - g.position) ? C : g), y = m(f), b = Math.abs(f - y.position) < 96 ? y : m(f + Math.max(-240, Math.min(240, p * 0.16)));
  return c.fromThreePanes && b === c.frames[c.start] && u - f >= 64 ? c.frames[c.start - 1] : b;
}
const R3 = (c) => JSON.parse(JSON.stringify(c)), Pt = (c) => Math.max(0, Math.min(1, c));
function _i(c, f, p = []) {
  for (const [u, m] of Object.entries(c))
    typeof m == "number" ? f([...p, u], m) : _i(m, f, [...p, u]);
}
function B1(c, f) {
  return f.reduce((p, u) => p[u], c);
}
function b2(c, f, p) {
  const u = f.slice(0, -1).reduce((m, y) => m[y], c);
  u[f[f.length - 1]] = p;
}
function fi(c, f) {
  const p = f <= 637 ? 0 : f <= 1283 ? 1 : 2, u = c.frames[p], m = c.frames[p + 1];
  return { from: u.layout, to: m.layout, t: Pt((f - u.position) / (m.position - u.position)) };
}
function b8(c, f, p, u, m = 13) {
  const y = c - p, b = f + m * y, A = Math.exp(-m * u);
  return {
    position: p + (y + b * u) * A,
    velocity: (f - m * b * u) * A
  };
}
function sc({
  onFrame: c = () => {
  },
  initialMode: f = "single",
  reducedMotion: p = !1,
  continuous: u = !1,
  frequency: m = 12,
  requestFrame: y = (g) => requestAnimationFrame(g),
  cancelFrame: b = (g) => cancelAnimationFrame(g),
  now: A = () => performance.now()
} = {}) {
  if (!M1[f]) throw new RangeError(`Unknown HMI layout: ${f}`);
  let g = f, C = M1[g], M = R3(M1[g]);
  const T = R3(M), Y = [];
  _i(T, (F) => {
    Y.push(F), b2(T, F, 0);
  });
  let U = null, $ = null, ne = !1, X = !1, H = !0, K = !1, re = A(), ve = 0, W = null;
  function ye() {
    const F = R3(M);
    for (const le of Object.values(F.panes))
      le.opacity = Pt(le.opacity), le.width = Math.max(1, le.width), le.radius = Math.max(0, le.radius);
    F.split.position = Math.max(0, Math.min(1920, F.split.position));
    for (const le of Object.keys(F.weights)) F.weights[le] = Pt(F.weights[le]);
    const k = Object.values(F.weights).reduce((le, oe) => le + oe, 0) || 1;
    for (const le of Object.keys(F.weights)) F.weights[le] /= k;
    F.camera.topWeight = Pt(F.camera.topWeight);
    const J = Pt((F.camera.topWeight - 0.28) / 0.72);
    return F.camera.topWeight = J * J * (3 - 2 * J), F.camera.homeWeight = 1 - F.camera.topWeight, { ...F, mode: g, settled: H, time: re, delta: ve, dragging: !!W, grab: W && { handle: W.handle, position: W.previous } };
  }
  function P() {
    !ne && !X && U === null && (!H && !W || u || K) && (U = y(O));
  }
  function O(F) {
    if (U = null, ne || X) return;
    if (K = !1, re = F, ve = $ === null ? 0 : Math.max(0, Math.min(64, F - $)), $ = F, W) {
      c(ye()), P();
      return;
    }
    const k = C;
    let J = 0, le = 0;
    for (const oe of Y) {
      const we = p ? { position: B1(k, oe), velocity: 0 } : b8(B1(M, oe), B1(T, oe), B1(k, oe), ve / 1e3, m);
      b2(M, oe, we.position), b2(T, oe, we.velocity), J = Math.max(J, Math.abs(we.position - B1(k, oe))), le = Math.max(le, Math.abs(we.velocity));
    }
    H = J < 0.18 && le < 2, H && (C = M1[g], M = R3(C), Y.forEach((oe) => b2(T, oe, 0))), c(ye()), P();
  }
  const se = {
    setMode(F, k = M1[F]) {
      if (!ne) {
        if (!M1[F]) throw new RangeError(`Unknown HMI layout: ${F}`);
        F === g && !W && H || (W = null, g = F, C = k, H = !1, U === null && ($ = A()), p && (C = M1[g], M = R3(C), Y.forEach((J) => b2(T, J, 0)), H = !0), c(ye()), P());
      }
    },
    /** Freeze the exact live sample, even if a previous snap is still moving. */
    beginSplitDrag(F, k = A(), J = "main", le) {
      if (ne || W || !Number.isFinite(F)) return !1;
      const oe = ki(g, J);
      let we = oe.frames[oe.start].position;
      J === "main" && (we = M.split.position), J === "second" && (we = M.split.second), we = Math.max(0, Math.min(1920, le ?? we));
      const { from: z, to: j, t: G } = fi(oe, we), te = R3(z);
      for (const ae of Y) b2(te, ae, B1(z, ae) + (B1(j, ae) - B1(z, ae)) * G);
      W = { pointerX: F, base: we, previous: we, timestamp: k, velocity: 0, handle: J, track: oe, startMode: g, start: R3(M), pathStart: te };
      for (const ae of Object.keys(M.panes))
        M.panes[ae].opacity === 0 && te.panes[ae].opacity === 0 && (W.start.panes[ae] = { ...te.panes[ae] });
      return Y.forEach((ae) => b2(T, ae, 0)), H = !1, U !== null && b(U), U = null, $ = k, c(ye()), P(), !0;
    },
    /** Pointer positions are unscaled design pixels; pointer capture belongs to UI. */
    updateSplitDrag(F, k = A()) {
      if (!W || ne || !Number.isFinite(F)) return;
      const J = Math.max(0, Math.min(1920, W.base + F - W.pointerX));
      if (J === W.previous) return;
      const le = Math.max(1, k - W.timestamp), oe = (J - W.previous) / le * 1e3, we = 1 - Math.exp(-le / 40);
      W.velocity += (oe - W.velocity) * we, W.velocity = Math.max(-4500, Math.min(4500, W.velocity));
      const { from: z, to: j, t: G } = fi(W.track, J), te = J >= W.base ? 1920 - W.base : W.base, ae = 1 - Pt(Math.abs(J - W.base) / Math.max(1, te));
      for (const h of Y) {
        const D = B1(z, h), V = D + (B1(j, h) - D) * G + (B1(W.start, h) - B1(W.pathStart, h)) * ae, ee = B1(M, h);
        b2(M, h, V);
        const me = J - W.previous, ge = Math.abs(me) > 1e-3 ? (V - ee) / me : 0;
        b2(T, h, ge * W.velocity);
      }
      if (W.handle === "main" || W.handle === "second") {
        const h = W.handle === "main" ? "position" : "second";
        M.split[h] = J, T.split[h] = W.velocity;
      }
      W.previous = J, W.timestamp = k, re = k, ve = le, p ? c(ye()) : (K = !0, P());
    },
    /** Project the last velocity and snap to a real source layout. */
    endSplitDrag({ cancel: F = !1 } = {}) {
      if (!W || ne) return g;
      const k = Math.max(0, A() - W.timestamp), J = W.velocity * Math.exp(-k / 80), le = F ? W.track.frames[W.track.start] : ic(W.track, W.previous, J, W.base), oe = le.mode, we = Math.exp(-k / 80);
      for (const z of Y) {
        const j = B1(le.layout, z) - B1(M, z), G = Math.sign(j), te = B1(T, z) * we * G, ae = Math.min(Math.max(0, te), m * Math.abs(j));
        b2(T, z, G * ae);
      }
      return $ = A(), W = null, se.setMode(oe, le.layout), oe;
    },
    getSnapshot: ye,
    // State, pointer or environment changes at rest can request one render on
    // this clock without starting a permanent background animation loop.
    invalidate() {
      ne || (K = !0, P());
    },
    setReducedMotion(F) {
      ne || (p = !!F, p && !H && !W && (C = M1[g], M = R3(C), Y.forEach((k) => b2(T, k, 0)), H = !0, c(ye())), P());
    },
    setContinuous(F) {
      u = !!F, P();
    },
    pause() {
      X = !0, U !== null && b(U), U = null, $ = null;
    },
    resume() {
      ne || (X = !1, $ = A(), P());
    },
    dispose() {
      ne = !0, W = null, U !== null && b(U), U = null;
    }
  };
  return c(ye()), P(), se;
}
const cc = 1080, e8 = (c) => Math.max(0, Math.min(1, c));
function uc({
  onFrame: c = () => {
  },
  reducedMotion: f = !1,
  requestFrame: p = (b) => requestAnimationFrame(b),
  cancelFrame: u = (b) => cancelAnimationFrame(b),
  now: m = () => performance.now(),
  initialOpen: y = !1
} = {}) {
  let b = y ? 1 : 0, A = b, g = 0, C = !1, M = !0, T = !1, Y = !1, U = null, $ = m(), ne = 0, X = b, H = A, K = 0, re = 0;
  const ve = () => ({ progress: e8(b), target: A, dragging: C, settled: M }), W = () => c(ve()), ye = () => {
    U !== null && u(U), U = null;
  }, P = () => {
    !T && !Y && !C && !M && U === null && (U = p(O));
  };
  function O(F) {
    if (U = null, T || Y || C) return;
    const k = b8(b, g, A, Math.min(64, Math.max(0, F - $)) / 1e3, 17);
    $ = F, b = e8(k.position), g = k.velocity, (b === 0 && g < 0 || b === 1 && g > 0) && (g = 0), M = Math.abs(b - A) < 15e-5 && Math.abs(g) < 2e-3, M && (b = A, g = 0), W(), P();
  }
  function se(F, k = !1) {
    A = F, C = !1, k || (g = 0), M = f || Math.abs(b - A) < 15e-5 && Math.abs(g) < 2e-3, M && (b = A, g = 0), $ = m(), W(), P();
  }
  return {
    getSnapshot: ve,
    setOpen(F) {
      T || se(F ? 1 : 0, !0);
    },
    begin(F, k = m()) {
      T || (ye(), C = !0, M = !1, ne = K = F, re = k, X = b, H = A, g = 0, W());
    },
    move(F, k = m()) {
      if (!C || T) return;
      const J = e8(X + (F - ne) / cc);
      if (J === b) return;
      const le = Math.max(1, k - re), oe = (J - b) / (le / 1e3);
      g += (oe - g) * (1 - Math.exp(-le / 40)), b = J, K = F, re = k, W();
    },
    release(F = m()) {
      if (!C || T) return A === 1;
      g *= Math.exp(-Math.max(0, F - re) / 80), g = Math.max(-3, Math.min(3, g));
      const k = Math.abs(K - ne), J = b + g * 0.18, le = k <= 24 ? H : Math.abs(g) > 0.65 ? +(g > 0) : +(J > (H ? 0.65 : 0.35));
      return se(le, !0), le === 1;
    },
    cancel() {
      C && !T && se(H);
    },
    setReducedMotion(F) {
      f = !!F, f && !C && se(A);
    },
    pause() {
      Y = !0, ye();
    },
    resume() {
      Y = !1, $ = m(), P();
    },
    dispose() {
      T = !0, ye();
    }
  };
}
const rc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EC9FA0BD-D7FD-5906-A29D-C9FCD1C67855</title>
    <g id="icon/图标库/泊车/俯视备份" stroke="none" fill="none">
        <g id="commond_icon_settings_control_lock_close_40px">
            <path d="M40,24 C40,15.163444 32.836556,8 24,8 C15.163444,8 8,15.163444 8,24 C8,32.836556 15.163444,40 24,40" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
            <g id="P" stroke-width="1" fill-rule="evenodd" transform="translate(17, 12)" fill="color(display-p3 1.000 1.000 1.000)">
                <path d="M8.24,5.9 C9.97333333,5.9 11.3233333,6.34333333 12.29,7.23 C13.2566667,8.11666667 13.74,9.35333333 13.74,10.94 C13.74,12.5266667 13.2733333,13.7633333 12.34,14.65 C11.4066667,15.5366667 10.1,15.98 8.42,15.98 L5.18,15.98 L5.18,19.82 C5.18,20.582153 4.56215295,21.2 3.8,21.2 C3.03784705,21.2 2.42,20.582153 2.42,19.82 L2.42,7.9 C2.42,6.7954305 3.3154305,5.9 4.42,5.9 L8.24,5.9 Z M7.88,13.46 C8.85333333,13.46 9.60333333,13.2433333 10.13,12.81 C10.6566667,12.3766667 10.92,11.7533333 10.92,10.94 C10.92,10.14 10.6566667,9.52 10.13,9.08 C9.60333333,8.64 8.85333333,8.42 7.88,8.42 L5.18,8.42 L5.18,13.46 L7.88,13.46 Z" id="形状" fill-rule="nonzero"></path>
            </g>
        </g>
        <g id="A" stroke-width="1" fill-rule="evenodd" transform="translate(29.5549, 23.78)" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M10.4936505,13.9270601 L7.30141005,5.46440918 C7.01895256,4.71561249 6.30229914,4.22 5.502,4.22 C4.70170086,4.22 3.98504744,4.71561249 3.70258995,5.46440918 L0.510349475,13.9270601 C0.263633672,14.5811054 0.746964806,15.28 1.44599548,15.28 L2.04831354,15.28 C2.47335769,15.28 2.85195828,15.0113123 2.99226215,14.6100925 L3.556,12.998 L7.448,12.998 L8.01173785,14.6100925 C8.15204172,15.0113123 8.53064231,15.28 8.95568646,15.28 L9.55800452,15.28 C10.2570352,15.28 10.7403663,14.5811054 10.4936505,13.9270601 Z M5.46,7.608 L5.544,7.608 L6.58,10.562 L4.424,10.562 L5.46,7.608 Z" id="形状" fill-rule="nonzero"></path>
        </g>
    </g>
</svg>`, oc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>06782B96-286F-55D9-A813-203F7F3A1973</title>
    <defs>
        <rect id="path-1" x="0" y="0" width="40.0000021" height="39.9999979"></rect>
    </defs>
    <g id="surround-icon-camera-front-selected" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="master_svg1_21_06939" transform="translate(24, 24) scale(-1, 1) translate(-24, -24)translate(4, 4)">
            <mask id="mask-2" fill="white">
                <use xlink:href="#path-1"></use>
            </mask>
            <g id="矩形"></g>
            <g id="编组" mask="url(#mask-2)" fill="color(display-p3 0.000 0.000 0.000)">
                <g transform="translate(5.0863, 5.5132)">
                    <path d="M23.3868174,23.8887926 L23.3869624,25.7819806 C23.3870344,26.7025345 24.1332054,27.4486465 25.0536304,27.4486465 C25.9741055,27.4486465 26.7202965,26.7024545 26.7202965,25.7818536 L26.7202965,23.8885347 L26.7202965,18.2184249 L26.7202965,14.3096741 L26.7202965,13.5385542 C26.7202965,11.2117996 25.8975178,9.22579021 24.2522544,7.5805259 C22.6069917,5.93526165 20.6209819,5.11262953 18.2942251,5.11262953 L11.5349747,5.11262953 C9.20821982,5.11262953 7.22221015,5.93526165 5.57694573,7.5805259 C3.93168138,9.22579021 3.10904921,11.2117996 3.10904921,13.5385542 L3.10904921,14.3097921 L3.10904921,18.2184249 L3.10904921,25.7819806 C3.10904921,26.7024545 3.85524114,27.4486465 4.77571579,27.4486465 C5.69619034,27.4486465 6.44238238,26.7024545 6.44238238,25.7819806 L6.44238238,13.5385542 C6.44238238,12.1322736 6.93957797,10.9319383 7.93396916,9.93754838 C8.92835901,8.94315776 10.1286942,8.44596246 11.5349747,8.44596246 L18.2942251,8.44596246 C19.7005065,8.44596246 20.9008422,8.9431581 21.8952323,9.93754938 C22.8896223,10.9319387 23.3868174,12.1322736 23.3868174,13.5385542 L23.3868174,23.8887926 Z" id="形状"></path>
                    <path d="M2.51367729,13.4868167 L4.31367729,13.4868167 C4.87372979,13.4868167 5.15375605,13.4868167 5.36766779,13.5958102 C5.55582988,13.6916835 5.70881044,13.8446641 5.80468381,14.0328262 C5.91367729,14.2467379 5.91367729,14.5267642 5.91367729,15.0868167 L5.91367729,15.8868167 C5.91367729,16.4468692 5.91367729,16.7268955 5.80468381,16.9408072 C5.70881044,17.1289693 5.55582988,17.2819498 5.36766779,17.3778232 C5.15375605,17.4868167 4.87372979,17.4868167 4.31367729,17.4868167 L2.51367729,17.4868167 C1.95362478,17.4868167 1.67359853,17.4868167 1.45968679,17.3778232 C1.2715247,17.2819498 1.11854414,17.1289693 1.02267076,16.9408072 C0.913677288,16.7268955 0.913677288,16.4468692 0.913677288,15.8868167 L0.913677288,15.0868167 C0.913677288,14.5267642 0.913677288,14.2467379 1.02267076,14.0328262 C1.11854414,13.8446641 1.2715247,13.6916835 1.45968679,13.5958102 C1.67359853,13.4868167 1.95362478,13.4868167 2.51367729,13.4868167 Z" id="矩形"></path>
                    <path d="M25.5136773,13.4868167 L27.3136773,13.4868167 C27.8737298,13.4868167 28.153756,13.4868167 28.3676678,13.5958102 C28.5558299,13.6916835 28.7088104,13.8446641 28.8046838,14.0328262 C28.9136773,14.2467379 28.9136773,14.5267642 28.9136773,15.0868167 L28.9136773,15.8868167 C28.9136773,16.4468692 28.9136773,16.7268955 28.8046838,16.9408072 C28.7088104,17.1289693 28.5558299,17.2819498 28.3676678,17.3778232 C28.153756,17.4868167 27.8737298,17.4868167 27.3136773,17.4868167 L25.5136773,17.4868167 C24.9536248,17.4868167 24.6735985,17.4868167 24.4596868,17.3778232 C24.2715247,17.2819498 24.1185441,17.1289693 24.0226708,16.9408072 C23.9136773,16.7268955 23.9136773,16.4468692 23.9136773,15.8868167 L23.9136773,15.0868167 C23.9136773,14.5267642 23.9136773,14.2467379 24.0226708,14.0328262 C24.1185441,13.8446641 24.2715247,13.6916835 24.4596868,13.5958102 C24.6735985,13.4868167 24.9536248,13.4868167 25.5136773,13.4868167 Z" id="矩形-2"></path>
                    <path d="M11.4751297,17.5999475 C11.5358813,17.7079475 11.6401908,17.7579475 11.747939,17.7189475 C12.1777857,17.5629475 13.3022647,17.2999475 14.7408183,17.2999475 C16.1873957,17.2999475 17.2751944,17.5579475 17.6901397,17.7129475 C17.7944492,17.7529475 17.8953199,17.6959475 17.9572178,17.5939475 L19.705261,14.9109475 C19.7637202,14.7829475 19.7155774,14.6349475 19.584904,14.5829475 C18.9567547,14.3309475 17.1674462,13.7129475 14.7442571,13.7129475 C12.3245067,13.7129475 10.5099806,14.3289475 9.87609998,14.5779475 C9.74542658,14.6289475 9.6961375,14.7759475 9.75345039,14.9049475 L11.4751297,17.5999475 Z" id="Fill-3"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, fc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>D626EFD4-954B-543F-8D93-D98994433BEB</title>
    <defs>
        <rect id="path-1" x="0" y="0" width="40.0000021" height="39.9999979"></rect>
    </defs>
    <g id="surround-icon-camera-front" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="master_svg1_21_06939" transform="translate(24, 24) scale(-1, 1) translate(-24, -24)translate(4, 4)">
            <mask id="mask-2" fill="white">
                <use xlink:href="#path-1"></use>
            </mask>
            <g id="矩形"></g>
            <g id="编组" mask="url(#mask-2)" fill="color(display-p3 1.000 1.000 1.000)">
                <g transform="translate(5.0863, 5.5132)">
                    <path d="M23.3868174,23.8887926 L23.3869624,25.7819806 C23.3870344,26.7025345 24.1332054,27.4486465 25.0536304,27.4486465 C25.9741055,27.4486465 26.7202965,26.7024545 26.7202965,25.7818536 L26.7202965,23.8885347 L26.7202965,18.2184249 L26.7202965,14.3096741 L26.7202965,13.5385542 C26.7202965,11.2117996 25.8975178,9.22579021 24.2522544,7.5805259 C22.6069917,5.93526165 20.6209819,5.11262953 18.2942251,5.11262953 L11.5349747,5.11262953 C9.20821982,5.11262953 7.22221015,5.93526165 5.57694573,7.5805259 C3.93168138,9.22579021 3.10904921,11.2117996 3.10904921,13.5385542 L3.10904921,14.3097921 L3.10904921,18.2184249 L3.10904921,25.7819806 C3.10904921,26.7024545 3.85524114,27.4486465 4.77571579,27.4486465 C5.69619034,27.4486465 6.44238238,26.7024545 6.44238238,25.7819806 L6.44238238,13.5385542 C6.44238238,12.1322736 6.93957797,10.9319383 7.93396916,9.93754838 C8.92835901,8.94315776 10.1286942,8.44596246 11.5349747,8.44596246 L18.2942251,8.44596246 C19.7005065,8.44596246 20.9008422,8.9431581 21.8952323,9.93754938 C22.8896223,10.9319387 23.3868174,12.1322736 23.3868174,13.5385542 L23.3868174,23.8887926 Z" id="形状"></path>
                    <path d="M2.51367729,13.4868167 L4.31367729,13.4868167 C4.87372979,13.4868167 5.15375605,13.4868167 5.36766779,13.5958102 C5.55582988,13.6916835 5.70881044,13.8446641 5.80468381,14.0328262 C5.91367729,14.2467379 5.91367729,14.5267642 5.91367729,15.0868167 L5.91367729,15.8868167 C5.91367729,16.4468692 5.91367729,16.7268955 5.80468381,16.9408072 C5.70881044,17.1289693 5.55582988,17.2819498 5.36766779,17.3778232 C5.15375605,17.4868167 4.87372979,17.4868167 4.31367729,17.4868167 L2.51367729,17.4868167 C1.95362478,17.4868167 1.67359853,17.4868167 1.45968679,17.3778232 C1.2715247,17.2819498 1.11854414,17.1289693 1.02267076,16.9408072 C0.913677288,16.7268955 0.913677288,16.4468692 0.913677288,15.8868167 L0.913677288,15.0868167 C0.913677288,14.5267642 0.913677288,14.2467379 1.02267076,14.0328262 C1.11854414,13.8446641 1.2715247,13.6916835 1.45968679,13.5958102 C1.67359853,13.4868167 1.95362478,13.4868167 2.51367729,13.4868167 Z" id="矩形"></path>
                    <path d="M25.5136773,13.4868167 L27.3136773,13.4868167 C27.8737298,13.4868167 28.153756,13.4868167 28.3676678,13.5958102 C28.5558299,13.6916835 28.7088104,13.8446641 28.8046838,14.0328262 C28.9136773,14.2467379 28.9136773,14.5267642 28.9136773,15.0868167 L28.9136773,15.8868167 C28.9136773,16.4468692 28.9136773,16.7268955 28.8046838,16.9408072 C28.7088104,17.1289693 28.5558299,17.2819498 28.3676678,17.3778232 C28.153756,17.4868167 27.8737298,17.4868167 27.3136773,17.4868167 L25.5136773,17.4868167 C24.9536248,17.4868167 24.6735985,17.4868167 24.4596868,17.3778232 C24.2715247,17.2819498 24.1185441,17.1289693 24.0226708,16.9408072 C23.9136773,16.7268955 23.9136773,16.4468692 23.9136773,15.8868167 L23.9136773,15.0868167 C23.9136773,14.5267642 23.9136773,14.2467379 24.0226708,14.0328262 C24.1185441,13.8446641 24.2715247,13.6916835 24.4596868,13.5958102 C24.6735985,13.4868167 24.9536248,13.4868167 25.5136773,13.4868167 Z" id="矩形-2"></path>
                    <path d="M11.4751297,17.5999475 C11.5358813,17.7079475 11.6401908,17.7579475 11.747939,17.7189475 C12.1777857,17.5629475 13.3022647,17.2999475 14.7408183,17.2999475 C16.1873957,17.2999475 17.2751944,17.5579475 17.6901397,17.7129475 C17.7944492,17.7529475 17.8953199,17.6959475 17.9572178,17.5939475 L19.705261,14.9109475 C19.7637202,14.7829475 19.7155774,14.6349475 19.584904,14.5829475 C18.9567547,14.3309475 17.1674462,13.7129475 14.7442571,13.7129475 C12.3245067,13.7129475 10.5099806,14.3289475 9.87609998,14.5779475 C9.74542658,14.6289475 9.6961375,14.7759475 9.75345039,14.9049475 L11.4751297,17.5999475 Z" id="Fill-3"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, dc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>23457955-75C9-55AB-AE4B-7803681FC95B</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, pc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>F016533D-638E-5FE8-8E3B-969778BE20B9</title>
    <g id="icon/图标库/泊车/车尾" stroke="none" fill="none">
        <path d="M34,8 L34,18 C34,23.5228475 29.5228475,28 24,28 C18.4771525,28 14,23.5228475 14,18 L14,8" id="路径" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3.5" stroke-linecap="round"></path>
        <path d="M33.7677221,29.3841826 L42.2659513,37.8837407 C37.4585291,42.302336 31.0443011,45 24,45 C16.9552083,45 10.5405776,42.3019603 5.73304445,37.8828177 L14.2312811,29.3833264 C16.8558228,31.6376859 20.2688186,33 24,33 C27.730709,33 31.143313,31.6380308 33.7677221,29.3841826 Z" id="形状结合" fill-opacity="0.3" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
    </g>
</svg>`, mc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="32px" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>772AE724-98EA-53E6-90BB-D9F9502797A6</title>
    <defs>
        <path d="M23.5208119,11.529531 C24,12.0905882 24,12.9365345 24,14.6284271 L24,20.8 C24,21.920105 24,22.4801575 23.782013,22.907981 C23.5902663,23.2843052 23.2843052,23.5902663 22.907981,23.782013 C22.4801575,24 21.920105,24 20.8,24 L14.6284271,24 C12.9365345,24 12.0905882,24 11.529531,23.5208119 C11.0427115,23.1050288 10.7843622,22.4813183 10.8345925,21.8430818 C10.8924826,21.1075174 11.490657,20.509343 12.6870058,19.3129942 L19.3129942,12.6870058 C20.509343,11.490657 21.1075174,10.8924826 21.8430818,10.8345925 C22.4813183,10.7843622 23.1050288,11.0427115 23.5208119,11.529531 Z" id="path-1"></path>
    </defs>
    <g id="surround-icon-corner" stroke="none" fill="none" fill-opacity="0.2" fill-rule="evenodd">
        <g id="icon/图标库/负一屏/角标" transform="translate(16, 16) scale(1, -1) translate(-16, -16)" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M24,14.6284271 L24,20.8 C24,21.920105 24,22.4801575 23.782013,22.907981 C23.5902663,23.2843052 23.2843052,23.5902663 22.907981,23.782013 C22.4801575,24 21.920105,24 20.8,24 L14.6284271,24 C12.9365345,24 12.0905882,24 11.529531,23.5208119 C11.0427115,23.1050288 10.7843622,22.4813183 10.8345925,21.8430818 C10.8924826,21.1075174 11.490657,20.509343 12.6870058,19.3129942 L19.3129942,12.6870058 C20.509343,11.490657 21.1075174,10.8924826 21.8430818,10.8345925 C22.4813183,10.7843622 23.1050288,11.0427115 23.5208119,11.529531 C24,12.0905882 24,12.9365345 24,14.6284271 Z" id="矩形"></path>
        </g>
    </g>
</svg>`, hc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>51B729D3-BB97-597A-BD74-DE7CFA525D31</title>
    <defs>
        <path d="M44,44 L4,44 L4,4 L44,4 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="surround-icon-mirror" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/图标库/车控/后视镜调节" xlink:href="#path-1">
            <g id="后视镜" transform="translate(4, 4)">
                <g id="Clipped" transform="translate(20, 20) scale(-1, 1) translate(-20, -20)">
                    <mask id="mask-3" fill="white">
                        <use xlink:href="#path-2"></use>
                    </mask>
                    <g id="矩形"></g>
                    <path d="M2.64430155,18.5065043 L3.36366035,15.1094843 C4.22888928,16.0704443 5.19632581,16.9087083 6.26596995,17.6242763 L5.93697715,19.1779373 C5.72005341,20.202336 5.94804085,21.120333 6.62093945,21.9319283 C7.29383811,22.743527 8.16340935,23.1493263 9.22965315,23.1493263 L28.2517203,23.1493263 C28.7160737,23.1493263 29.1124037,22.988217 29.4407103,22.6659983 C29.7690817,22.3438497 29.9332673,21.954949 29.9332673,21.4992963 L29.9332673,9.94932224 C29.9332673,9.4936843 29.7690817,9.10477704 29.4407103,8.78260044 C29.1124037,8.46041857 28.7160737,8.29932764 28.2517203,8.29932764 L13.7126573,8.29932764 C12.1190585,8.29932764 10.7041631,8.79276674 9.46797105,9.77964494 C9.09928565,10.0739737 8.77115858,10.392509 8.48358985,10.7352509 C7.72590865,9.93928607 7.08413845,8.99840147 6.55827925,7.91259714 C6.80537151,7.6725122 7.06781365,7.44158784 7.34560565,7.21982404 C9.19989278,5.73949757 11.3222433,4.99933434 13.7126573,4.99933434 L28.2517203,4.99933434 C29.644713,4.99933434 30.8337353,5.48260777 31.8187873,6.44915464 C32.8037713,7.41569637 33.2962633,8.5824189 33.2962633,9.94932224 L33.2962633,19.4684363 L36.9904993,21.0219973 C37.2995663,21.1519893 37.5000179,21.4503133 37.5000179,21.7802603 L37.5000179,34.5860843 C37.5000179,34.9188363 37.1191843,35.1146793 36.8403383,34.9252623 L24.3634533,26.4492763 L9.22965315,26.4492763 C8.18828848,26.4492763 7.20458565,26.227205 6.27854465,25.7830623 C5.39311318,25.358395 4.63767368,24.768871 4.01222615,24.0144903 C3.38678335,23.260111 2.95226195,22.4143857 2.70866195,21.4773143 C2.45389598,20.497285 2.43244251,19.507015 2.64430155,18.5065043 Z M18.8866843,17.8662903 C19.1491723,18.1287783 18.9632763,18.5775733 18.5920703,18.5775733 L13.3307153,18.5775733 C13.0674233,18.5775733 12.7980123,18.5534803 12.5405403,18.4981713 C7.57220675,17.4296403 3.56070065,14.314002 1.39281384,8.54369994 C1.2309558,8.11286354 1.4704766,7.64584164 1.90706826,7.50020194 L3.48810005,6.97282114 C3.92468405,6.82719104 4.39374685,7.06181814 4.55979395,7.49105784 C6.12962688,11.548936 8.92013268,14.1022642 12.9313113,15.1510423 L12.9313113,12.9168305 C12.9313113,12.5456295 13.3801033,12.3597202 13.6425993,12.6222086 L18.8866843,17.8662903 Z M33.0833533,22.9692443 C32.8514147,23.7230217 32.4298927,24.399742 31.8187873,24.9994053 C31.2467627,25.5607253 30.6059773,25.9590623 29.8964313,26.1944163 L34.1370373,29.0751873 L34.1370373,23.4123153 L33.0833533,22.9692443 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, gc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C88CCD3C-1619-5ECE-BDB8-7BEF544AEA3B</title>
    <defs>
        <path d="M45.5,45.5 L2.5,45.5 L2.5,2.5 L45.5,2.5 Z" id="path-1"></path>
        <rect id="path-2" x="2.5" y="2.5" width="43" height="43"></rect>
    </defs>
    <g id="icon/图标库/通用/设置" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M21.2500003,7.85566223 L11.3935933,13.5462618 C9.56025998,14.6047367 8.64359341,16.1924497 8.64359341,18.309401 L8.64359341,29.690599 C8.64359341,31.8075503 9.56026038,33.3952637 11.3935935,34.453739 L21.2500003,40.144337 C23.0833336,41.202811 24.916667,41.202811 26.7500003,40.144337 L36.6064053,34.453739 C38.4397386,33.3952637 39.3564053,31.8075503 39.3564053,29.690599 L39.3564053,18.309401 C39.3564053,16.1924503 38.4397386,14.6047371 36.6064053,13.5462613 L26.7500003,7.85566258 C24.916667,6.79718679 23.0833336,6.79718668 21.2500003,7.85566223 Z M11.6435934,18.309401 C11.6435934,17.3471516 12.0602597,16.6254648 12.8935923,16.1443405 L22.7500003,10.4537382 C23.5833336,9.97261307 24.416667,9.97261317 25.2500003,10.4537385 L35.1064053,16.1443377 C35.9397386,16.6254626 36.3564053,17.3471503 36.3564053,18.309401 L36.3564053,29.690599 C36.3564053,30.6528503 35.9397386,31.3745383 35.1064053,31.855663 L25.2500003,37.546261 C24.416667,38.0273857 23.5833336,38.0273857 22.7500003,37.546261 L12.8935931,31.855663 C12.0602603,31.3745383 11.6435934,30.6528503 11.6435934,29.690599 L11.6435934,18.309401 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" mask="url(#mask-3)"></path>
        <circle id="椭圆形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" mask="url(#mask-3)" cx="24" cy="24" r="5.25"></circle>
    </g>
</svg>`, Cc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A5935DFD-51A6-5BD6-9B1C-62CEB80084C3</title>
    <g id="surround-icon-top-view" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/泊车/俯视" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="commond_icon_settings_control_lock_close_40px">
                <path d="M12.6,16 L14.4,16 C14.9600525,16 15.2400788,16 15.4539905,16.1089935 C15.6421526,16.2048669 15.7951331,16.3578474 15.8910065,16.5460095 C16,16.7599212 16,17.0399475 16,17.6 L16,18.4 C16,18.9600525 16,19.2400788 15.8910065,19.4539905 C15.7951331,19.6421526 15.6421526,19.7951331 15.4539905,19.8910065 C15.2400788,20 14.9600525,20 14.4,20 L12.6,20 C12.0399475,20 11.7599212,20 11.5460095,19.8910065 C11.3578474,19.7951331 11.2048669,19.6421526 11.1089935,19.4539905 C11,19.2400788 11,18.9600525 11,18.4 L11,17.6 C11,17.0399475 11,16.7599212 11.1089935,16.5460095 C11.2048669,16.3578474 11.3578474,16.2048669 11.5460095,16.1089935 C11.7599212,16 12.0399475,16 12.6,16 Z" id="矩形"></path>
                <path d="M33.6,16 L35.4,16 C35.9600525,16 36.2400788,16 36.4539905,16.1089935 C36.6421526,16.2048669 36.7951331,16.3578474 36.8910065,16.5460095 C37,16.7599212 37,17.0399475 37,17.6 L37,18.4 C37,18.9600525 37,19.2400788 36.8910065,19.4539905 C36.7951331,19.6421526 36.6421526,19.7951331 36.4539905,19.8910065 C36.2400788,20 35.9600525,20 35.4,20 L33.6,20 C33.0399475,20 32.7599212,20 32.5460095,19.8910065 C32.3578474,19.7951331 32.2048669,19.6421526 32.1089935,19.4539905 C32,19.2400788 32,18.9600525 32,18.4 L32,17.6 C32,17.0399475 32,16.7599212 32.1089935,16.5460095 C32.2048669,16.3578474 32.3578474,16.2048669 32.5460095,16.1089935 C32.7599212,16 33.0399475,16 33.6,16 Z" id="矩形-2"></path>
            </g>
            <path d="M30.8124811,6 C37.5907232,6 40.8307119,7.79485556 40.8307119,12.1842308 L40.8307119,36.1292308 C40.8307119,38.9700996 38.6258759,41.2884615 35.8994811,41.2884615 L25.7254811,41.2884615 C22.9990862,41.2884615 20.7942503,38.9700996 20.7942503,36.1292308 L20.7942503,12.2102308 C20.7942376,12.1985705 20.7942332,12.1946061 20.7950299,12.1850103 C20.7942503,7.86616274 23.9359875,6.05820416 30.4824203,6.00141513 L30.8124811,6 Z M30.8124811,8.28846154 C25.4655179,8.28846154 23.0827119,9.44175675 23.0827119,12.1842308 C23.0827289,12.1946061 23.0827246,12.1985704 23.0827119,12.2102308 L23.0827119,36.1292308 C23.0827119,37.7166468 24.2764743,39 25.7254811,39 L35.8994811,39 C37.3484878,39 38.5422503,37.7166468 38.5422503,36.1292308 L38.5422503,12.1842308 C38.5422503,9.44175675 36.1594443,8.28846154 30.8124811,8.28846154 Z M34.1015811,31.4292308 C34.3025811,31.4292308 34.4645811,31.6212308 34.4645811,31.8582308 L34.4645811,34.2152308 C34.4645811,34.4522308 34.3025811,34.6442308 34.1015811,34.6442308 L27.5585811,34.6442308 C27.3575811,34.6442308 27.1955811,34.4522308 27.1955811,34.2152308 L27.1955811,31.8582308 C27.1955811,31.6212308 27.3575811,31.4292308 27.5585811,31.4292308 L34.1015811,31.4292308 Z M30.8253811,16.2261308 C32.9393811,16.2261308 34.5003811,16.8441308 35.0483811,17.0961308 C35.1623811,17.1481308 35.2043811,17.2961308 35.1533811,17.4241308 L33.6283811,20.1071308 C33.5743811,20.2091308 33.4863811,20.2661308 33.3953811,20.2261308 C33.0333811,20.0711308 32.0843811,19.8131308 30.8223811,19.8131308 C29.5673811,19.8131308 28.5863811,20.0761308 28.2113811,20.2321308 C28.1173811,20.2711308 28.0263811,20.2211308 27.9733811,20.1131308 L26.4713811,17.4181308 C26.4213811,17.2891308 26.4643811,17.1421308 26.5783811,17.0911308 C27.1313811,16.8421308 28.7143811,16.2261308 30.8253811,16.2261308 Z M21.9384811,11.3544615 C21.5248129,11.3544615 21.1788534,11.6483023 21.1011582,12.04 L22.7758041,12.04 C22.6981087,11.6483023 22.3521493,11.3544615 21.9384811,11.3544615 Z" id="形状结合" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="0.8" transform="translate(27.4154, 23.6442) scale(-1, 1) translate(-27.4154, -23.6442)"></path>
        </g>
    </g>
</svg>`, vc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A7C5FE70-2345-5CF0-8C21-BC8F739B2CBD</title>
    <g id="surround-icon-wheel-front-selected" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 0.000 0.000 0.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.3317056,7.50002556 C23.4728411,7.50002556 23.6057833,7.53949778 23.7222839,7.60916389 C23.5673676,5.61736422 22.7630141,3.89456854 21.3092233,2.44077683 C19.68204,0.813592278 17.7178544,0 15.4166667,0 L8.75000111,0 C6.44881393,0 4.48462806,0.813592278 2.8574435,2.44077683 C1.40390714,3.89431317 0.599580872,5.61676033 0.444464683,7.60811833 C0.560555456,7.53908778 0.692887306,7.5 0.833333333,7.5 L3.33333333,7.5 C3.50252789,7.5 3.65994772,7.55672778 3.79137994,7.65419778 C3.92790691,6.56212963 4.40226909,5.60999663 5.2144665,4.79779878 C6.19077735,3.82148848 7.36928889,3.33333333 8.75000111,3.33333333 L15.4166667,3.33333333 C16.7973793,3.33333333 17.9758904,3.82148848 18.9522,4.79779878 C19.76413,5.60972959 20.2384467,6.56150296 20.37515,7.65311889 C20.5062822,7.55632389 20.6631511,7.50002556 20.8317056,7.50002556 L23.3317056,7.50002556 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M23.3317056,15.0000256 C23.4841644,15.0000256 23.6270606,14.9539661 23.75,14.8735428 L23.75,28.3333333 C23.75,29.7140448 23.261843,30.8925559 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C0.904822352,30.8925559 0.416666667,29.7140448 0.416666667,28.3333333 L0.416666667,14.8745789 C0.53923925,14.9543467 0.681546528,15 0.833333333,15 L3.33333333,15 C3.48512011,15 3.62742744,14.9543467 3.75,14.8745789 L3.75,28.3333333 C3.75,29.4444444 4.30555556,30 5.41666667,30 L18.75,30 C19.8611111,30 20.4166667,29.4444444 20.4166667,28.3333333 L20.4166667,14.8756622 C20.5388706,14.9547744 20.6805906,15.0000256 20.8317056,15.0000256 L23.3317056,15.0000256 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,13.4374989 L0,9.0625 C0,8.65979238 0.373096467,8.33333333 0.833333333,8.33333333 L3.33333333,8.33333333 C3.79357022,8.33333333 4.16666667,8.65979238 4.16666667,9.06250006 L4.16666667,13.4374994 C4.16666667,13.8402075 3.79357022,14.1666667 3.33333333,14.1666667 L0.833333333,14.1666667 C0.373096467,14.1666667 0,13.8402075 0,13.4374989 Z M19.9983722,13.4374989 L19.9983722,9.0625 C19.9983722,8.65979238 20.3714689,8.33333333 20.8317056,8.33333333 L23.3317056,8.33333333 C23.7919428,8.33333333 24.1650389,8.65979238 24.1650389,9.06250006 L24.1650389,13.4374994 C24.1650389,13.8402075 23.7919428,14.1666667 23.3317056,14.1666667 L20.8317056,14.1666667 C20.3714689,14.1666667 19.9983722,13.8402075 19.9983722,13.4374989 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, yc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>12511747-CAED-55C6-8C6C-C032015BE5DD</title>
    <g id="surround-icon-wheel-front" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 1.000 1.000 1.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.3317056,7.50002556 C23.4728411,7.50002556 23.6057833,7.53949778 23.7222839,7.60916389 C23.5673676,5.61736422 22.7630141,3.89456854 21.3092233,2.44077683 C19.68204,0.813592278 17.7178544,0 15.4166667,0 L8.75000111,0 C6.44881393,0 4.48462806,0.813592278 2.8574435,2.44077683 C1.40390714,3.89431317 0.599580872,5.61676033 0.444464683,7.60811833 C0.560555456,7.53908778 0.692887306,7.5 0.833333333,7.5 L3.33333333,7.5 C3.50252789,7.5 3.65994772,7.55672778 3.79137994,7.65419778 C3.92790691,6.56212963 4.40226909,5.60999663 5.2144665,4.79779878 C6.19077735,3.82148848 7.36928889,3.33333333 8.75000111,3.33333333 L15.4166667,3.33333333 C16.7973793,3.33333333 17.9758904,3.82148848 18.9522,4.79779878 C19.76413,5.60972959 20.2384467,6.56150296 20.37515,7.65311889 C20.5062822,7.55632389 20.6631511,7.50002556 20.8317056,7.50002556 L23.3317056,7.50002556 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M23.3317056,15.0000256 C23.4841644,15.0000256 23.6270606,14.9539661 23.75,14.8735428 L23.75,28.3333333 C23.75,29.7140448 23.261843,30.8925559 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C0.904822352,30.8925559 0.416666667,29.7140448 0.416666667,28.3333333 L0.416666667,14.8745789 C0.53923925,14.9543467 0.681546528,15 0.833333333,15 L3.33333333,15 C3.48512011,15 3.62742744,14.9543467 3.75,14.8745789 L3.75,28.3333333 C3.75,29.4444444 4.30555556,30 5.41666667,30 L18.75,30 C19.8611111,30 20.4166667,29.4444444 20.4166667,28.3333333 L20.4166667,14.8756622 C20.5388706,14.9547744 20.6805906,15.0000256 20.8317056,15.0000256 L23.3317056,15.0000256 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,13.4374989 L0,9.0625 C0,8.65979238 0.373096467,8.33333333 0.833333333,8.33333333 L3.33333333,8.33333333 C3.79357022,8.33333333 4.16666667,8.65979238 4.16666667,9.06250006 L4.16666667,13.4374994 C4.16666667,13.8402075 3.79357022,14.1666667 3.33333333,14.1666667 L0.833333333,14.1666667 C0.373096467,14.1666667 0,13.8402075 0,13.4374989 Z M19.9983722,13.4374989 L19.9983722,9.0625 C19.9983722,8.65979238 20.3714689,8.33333333 20.8317056,8.33333333 L23.3317056,8.33333333 C23.7919428,8.33333333 24.1650389,8.65979238 24.1650389,9.06250006 L24.1650389,13.4374994 C24.1650389,13.8402075 23.7919428,14.1666667 23.3317056,14.1666667 L20.8317056,14.1666667 C20.3714689,14.1666667 19.9983722,13.8402075 19.9983722,13.4374989 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, bc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>60781D46-3328-5CF6-A430-83115A02D322</title>
    <g id="surround-icon-wheel-rear-selected" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 0.000 0.000 0.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.75,8.33333333 L23.75,21.7931494 C23.6270606,21.7127272 23.4841644,21.6666667 23.3317056,21.6666667 L20.8317056,21.6666667 C20.6805906,21.6666667 20.5388706,21.7119172 20.4166667,21.79103 L20.4166667,8.33333333 C20.4166667,6.95262185 19.9285111,5.77411033 18.9522,4.79779878 C17.9758904,3.82148848 16.7973793,3.33333333 15.4166667,3.33333333 L8.75000111,3.33333333 C7.36928889,3.33333333 6.19077735,3.82148848 5.2144665,4.79779878 C4.2381555,5.77411033 3.75,6.95262185 3.75,8.33333333 L3.75,21.7920878 C3.62742744,21.71232 3.48512011,21.6666667 3.33333333,21.6666667 L0.833333333,21.6666667 C0.681546528,21.6666667 0.53923925,21.71232 0.416666667,21.7920878 L0.416666667,8.33333333 C0.416666667,6.03214689 1.23025894,4.06796139 2.8574435,2.44077683 C4.48462806,0.813592278 6.44881393,0 8.75000111,0 L15.4166667,0 C17.7178544,0 19.68204,0.813592278 21.3092233,2.44077683 C22.9364078,4.06796139 23.75,6.03214689 23.75,8.33333333 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z M23.3317056,29.1666667 C23.4643722,29.1666667 23.5897956,29.1317917 23.7011294,29.0697439 C23.5553657,30.1378576 23.0835004,31.0708985 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C1.08341058,31.0711444 0.611588688,30.1384298 0.465668043,29.0707228 C0.576564472,29.1321606 0.701367061,29.1666667 0.833333333,29.1666667 L3.33333333,29.1666667 C3.51927917,29.1666667 3.69100094,29.0981544 3.82963817,28.9823406 C4.01942572,29.6607802 4.54843522,30 5.41666667,30 L18.75,30 C19.6177604,30 20.1466667,29.6611469 20.3367189,28.9834406 C20.4751267,29.0985872 20.6463494,29.1666667 20.8317056,29.1666667 L23.3317056,29.1666667 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,27.6041656 L0,23.2291667 C0,22.826459 0.373096467,22.5 0.833333333,22.5 L3.33333333,22.5 C3.79357022,22.5 4.16666667,22.826459 4.16666667,23.2291667 L4.16666667,27.6041661 C4.16666667,28.0068742 3.79357022,28.3333333 3.33333333,28.3333333 L0.833333333,28.3333333 C0.373096467,28.3333333 0,28.0068742 0,27.6041656 Z M19.9983722,27.6041656 L19.9983722,23.2291667 C19.9983722,22.826459 20.3714689,22.5 20.8317056,22.5 L23.3317056,22.5 C23.7919428,22.5 24.1650389,22.826459 24.1650389,23.2291667 L24.1650389,27.6041661 C24.1650389,28.0068742 23.7919428,28.3333333 23.3317056,28.3333333 L20.8317056,28.3333333 C20.3714689,28.3333333 19.9983722,28.0068742 19.9983722,27.6041656 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, xc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>11D8870D-62C1-5F2A-9DE0-110A92507160</title>
    <g id="surround-icon-wheel-rear" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="车轮毂视角" fill="color(display-p3 1.000 1.000 1.000)" transform="translate(4, 4)">
            <g id="编组" transform="translate(7.9167, 3.3333)">
                <path d="M23.75,8.33333333 L23.75,21.7931494 C23.6270606,21.7127272 23.4841644,21.6666667 23.3317056,21.6666667 L20.8317056,21.6666667 C20.6805906,21.6666667 20.5388706,21.7119172 20.4166667,21.79103 L20.4166667,8.33333333 C20.4166667,6.95262185 19.9285111,5.77411033 18.9522,4.79779878 C17.9758904,3.82148848 16.7973793,3.33333333 15.4166667,3.33333333 L8.75000111,3.33333333 C7.36928889,3.33333333 6.19077735,3.82148848 5.2144665,4.79779878 C4.2381555,5.77411033 3.75,6.95262185 3.75,8.33333333 L3.75,21.7920878 C3.62742744,21.71232 3.48512011,21.6666667 3.33333333,21.6666667 L0.833333333,21.6666667 C0.681546528,21.6666667 0.53923925,21.71232 0.416666667,21.7920878 L0.416666667,8.33333333 C0.416666667,6.03214689 1.23025894,4.06796139 2.8574435,2.44077683 C4.48462806,0.813592278 6.44881393,0 8.75000111,0 L15.4166667,0 C17.7178544,0 19.68204,0.813592278 21.3092233,2.44077683 C22.9364078,4.06796139 23.75,6.03214689 23.75,8.33333333 Z M17.9150389,10.8138022 L6.24837222,10.8138022 L6.24837222,9.14713556 C6.24837222,7.30618611 7.74075667,5.81380222 9.58170556,5.81380222 L14.5817056,5.81380222 C16.4226556,5.81380222 17.9150389,7.30618611 17.9150389,9.14713556 L17.9150389,10.8138022 Z M17.9150389,22.4804689 L17.9150389,26.6471356 C17.9150389,27.1073722 17.5419428,27.4804689 17.0817056,27.4804689 L7.08170556,27.4804689 C6.62146778,27.4804689 6.24837222,27.1073722 6.24837222,26.6471356 L6.24837222,22.4804689 L17.9150389,22.4804689 Z M23.3317056,29.1666667 C23.4643722,29.1666667 23.5897956,29.1317917 23.7011294,29.0697439 C23.5553657,30.1378576 23.0835004,31.0708985 22.2855333,31.8688667 C21.3092237,32.8451778 20.1307126,33.3333333 18.75,33.3333333 L5.41666667,33.3333333 C4.03595396,33.3333333 2.85744298,32.8451778 1.88113372,31.8688667 C1.08341058,31.0711444 0.611588688,30.1384298 0.465668043,29.0707228 C0.576564472,29.1321606 0.701367061,29.1666667 0.833333333,29.1666667 L3.33333333,29.1666667 C3.51927917,29.1666667 3.69100094,29.0981544 3.82963817,28.9823406 C4.01942572,29.6607802 4.54843522,30 5.41666667,30 L18.75,30 C19.6177604,30 20.1466667,29.6611469 20.3367189,28.9834406 C20.4751267,29.0985872 20.6463494,29.1666667 20.8317056,29.1666667 L23.3317056,29.1666667 Z" id="形状" fill-opacity="0.3"></path>
                <path d="M0,27.6041656 L0,23.2291667 C0,22.826459 0.373096467,22.5 0.833333333,22.5 L3.33333333,22.5 C3.79357022,22.5 4.16666667,22.826459 4.16666667,23.2291667 L4.16666667,27.6041661 C4.16666667,28.0068742 3.79357022,28.3333333 3.33333333,28.3333333 L0.833333333,28.3333333 C0.373096467,28.3333333 0,28.0068742 0,27.6041656 Z M19.9983722,27.6041656 L19.9983722,23.2291667 C19.9983722,22.826459 20.3714689,22.5 20.8317056,22.5 L23.3317056,22.5 C23.7919428,22.5 24.1650389,22.826459 24.1650389,23.2291667 L24.1650389,27.6041661 C24.1650389,28.0068742 23.7919428,28.3333333 23.3317056,28.3333333 L20.8317056,28.3333333 C20.3714689,28.3333333 19.9983722,28.0068742 19.9983722,27.6041656 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, wc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4F5FD3D2-75E1-52E9-B901-FE4E880AAEDC</title>
    <g id="weather-asset-air" stroke="none" fill="none" fill-rule="nonzero">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M23.9620911,11.9389764 C23.1504002,11.9389764 22.4923977,11.2810642 22.4923977,10.4694883 C22.4923977,9.65791223 23.1504002,9 23.9620911,9 C24.773782,9 25.4317845,9.65791223 25.4317845,10.4694883 C25.4317845,11.2810642 24.773782,11.9389764 23.9620911,11.9389764 Z M23.9620911,18.5516735 C22.9474788,18.5516735 22.1249735,17.7292827 22.1249735,16.7148129 C22.1249735,15.7003436 22.9474788,14.8779529 23.9620911,14.8779529 C24.9767034,14.8779529 25.7992087,15.7003436 25.7992087,16.7148129 C25.7992087,17.7292827 24.9767034,18.5516735 23.9620911,18.5516735 Z M23.9620911,25.8991148 C22.7445575,25.8991148 21.7575505,24.9122458 21.7575505,23.6948825 C21.7575505,22.4775181 22.7445575,21.4906502 23.9620911,21.4906502 C25.1796247,21.4906502 26.1666318,22.4775181 26.1666318,23.6948825 C26.1666318,24.9122458 25.1796247,25.8991148 23.9620911,25.8991148 Z M23.9620911,32.5118116 C22.9474788,32.5118116 22.1249735,31.6894224 22.1249735,30.6749521 C22.1249735,29.6604817 22.9474788,28.8380904 23.9620911,28.8380904 C24.9767034,28.8380904 25.7992087,29.6604817 25.7992087,30.6749521 C25.7992087,31.6894224 24.9767034,32.5118116 23.9620911,32.5118116 Z M23.9620911,38.389765 C23.1504002,38.389765 22.4923977,37.7318524 22.4923977,36.9202761 C22.4923977,36.1086998 23.1504002,35.4507872 23.9620911,35.4507872 C24.773782,35.4507872 25.4317845,36.1086998 25.4317845,36.9202761 C25.4317845,37.7318524 24.773782,38.389765 23.9620911,38.389765 Z M17.3484692,14.143209 C16.5367798,14.143209 15.8787752,13.4852965 15.8787752,12.6737206 C15.8787752,11.8621448 16.5367798,11.2042323 17.3484692,11.2042323 C18.1601586,11.2042323 18.8181626,11.8621448 18.8181626,12.6737206 C18.8181626,13.4852965 18.1601586,14.143209 17.3484692,14.143209 Z M17.3484692,21.4906502 C16.3338575,21.4906502 15.5113516,20.6682589 15.5113516,19.6537896 C15.5113516,18.6393203 16.3338575,17.8169291 17.3484692,17.8169291 C18.3630804,17.8169291 19.1855868,18.6393203 19.1855868,19.6537896 C19.1855868,20.6682589 18.3630804,21.4906502 17.3484692,21.4906502 Z M17.3484692,28.8380904 C16.3338575,28.8380904 15.5113516,28.0157012 15.5113516,27.0012309 C15.5113516,25.9867606 16.3338575,25.1643703 17.3484692,25.1643703 C18.3630804,25.1643703 19.1855868,25.9867606 19.1855868,27.0012309 C19.1855868,28.0157012 18.3630804,28.8380904 17.3484692,28.8380904 Z M17.3484692,36.1855327 C16.5367798,36.1855327 15.8787752,35.5276201 15.8787752,34.7160438 C15.8787752,33.9044675 16.5367798,33.2465549 17.3484692,33.2465549 C18.1601586,33.2465549 18.8181626,33.9044675 18.8181626,34.7160438 C18.8181626,35.5276201 18.1601586,36.1855327 17.3484692,36.1855327 Z M30.5757141,14.143209 C29.7640221,14.143209 29.1060197,13.4852965 29.1060197,12.6737206 C29.1060197,11.8621448 29.7640221,11.2042323 30.5757141,11.2042323 C31.387404,11.2042323 32.0454064,11.8621448 32.0454064,12.6737206 C32.0454064,13.4852965 31.387404,14.143209 30.5757141,14.143209 Z M30.5757141,21.4906502 C29.5611019,21.4906502 28.7385955,20.6682589 28.7385955,19.6537896 C28.7385955,18.6393203 29.5611019,17.8169291 30.5757141,17.8169291 C31.5903264,17.8169291 32.4128306,18.6393203 32.4128306,19.6537896 C32.4128306,20.6682589 31.5903264,21.4906502 30.5757141,21.4906502 Z M30.5757141,28.8380904 C29.5611019,28.8380904 28.7385955,28.0157012 28.7385955,27.0012309 C28.7385955,25.9867606 29.5611019,25.1643703 30.5757141,25.1643703 C31.5903264,25.1643703 32.4128306,25.9867606 32.4128306,27.0012309 C32.4128306,28.0157012 31.5903264,28.8380904 30.5757141,28.8380904 Z M30.5757141,36.1855327 C29.7640221,36.1855327 29.1060197,35.5276201 29.1060197,34.7160438 C29.1060197,33.9044675 29.7640221,33.2465549 30.5757141,33.2465549 C31.387404,33.2465549 32.0454064,33.9044675 32.0454064,34.7160438 C32.0454064,35.5276201 31.387404,36.1855327 30.5757141,36.1855327 Z M36.4544877,17.0821852 C35.6428001,17.0821852 34.9847954,16.4242726 34.9847954,15.6126968 C34.9847954,14.801121 35.6428001,14.143209 36.4544877,14.143209 C37.2661775,14.143209 37.9241822,14.801121 37.9241822,15.6126968 C37.9241822,16.4242726 37.2661775,17.0821852 36.4544877,17.0821852 Z M36.4544877,25.1643703 C35.6428001,25.1643703 34.9847954,24.5064588 34.9847954,23.6948825 C34.9847954,22.8833051 35.6428001,22.2253936 36.4544877,22.2253936 C37.2661775,22.2253936 37.9241822,22.8833051 37.9241822,23.6948825 C37.9241822,24.5064588 37.2661775,25.1643703 36.4544877,25.1643703 Z M36.4544877,33.2465549 C35.6428001,33.2465549 34.9847954,32.5886423 34.9847954,31.7770682 C34.9847954,30.9654897 35.6428001,30.3075793 36.4544877,30.3075793 C37.2661775,30.3075793 37.9241822,30.9654897 37.9241822,31.7770682 C37.9241822,32.5886423 37.2661775,33.2465549 36.4544877,33.2465549 Z M11.4696938,17.0821852 C10.6580043,17.0821852 10,16.4242726 10,15.6126968 C10,14.801121 10.6580043,14.143209 11.4696938,14.143209 C12.2813833,14.143209 12.9393876,14.801121 12.9393876,15.6126968 C12.9393876,16.4242726 12.2813833,17.0821852 11.4696938,17.0821852 Z M11.4696938,25.1643703 C10.6580043,25.1643703 10,24.5064588 10,23.6948825 C10,22.8833051 10.6580043,22.2253936 11.4696938,22.2253936 C12.2813833,22.2253936 12.9393876,22.8833051 12.9393876,23.6948825 C12.9393876,24.5064588 12.2813833,25.1643703 11.4696938,25.1643703 Z M11.4696938,33.2465549 C10.6580043,33.2465549 10,32.5886423 10,31.7770682 C10,30.9654897 10.6580043,30.3075793 11.4696938,30.3075793 C12.2813833,30.3075793 12.9393876,30.9654897 12.9393876,31.7770682 C12.9393876,32.5886423 12.2813833,33.2465549 11.4696938,33.2465549 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Ac = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532FBFD7-17EE-5F41-B419-E6DCC39D9748</title>
    <g id="weather-asset-car-wash" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/洗车指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M18.5448251,11.5694012 C18.5448251,10.8936673 17.9329773,10.0372002 16.7092815,9 C15.4855862,10.0372002 14.8737385,10.8936673 14.8737385,11.5694012 C14.8737385,12.5830019 15.6955396,13.4046875 16.7092815,13.4046875 C17.7230245,13.4046875 18.5448251,12.5830019 18.5448251,11.5694012 Z M25.519889,11.5694012 C25.519889,10.8936673 24.9080415,10.0372002 23.6843465,9 C22.4606508,10.0372002 21.8488029,10.8936673 21.8488029,11.5694012 C21.8488029,12.5830019 22.6706035,13.4046875 23.6843465,13.4046875 C24.6980895,13.4046875 25.519889,12.5830019 25.519889,11.5694012 Z M32.494954,11.5694012 C32.494954,10.8936673 31.8831065,10.0372002 30.6594115,9 C29.435715,10.0372002 28.8238668,10.8936673 28.8238668,11.5694012 C28.8238668,12.5830019 29.6456685,13.4046875 30.6594115,13.4046875 C31.6731545,13.4046875 32.494954,12.5830019 32.494954,11.5694012 Z M25.9154511,34.6940134 L27.9705435,37.262516 C28.5583957,37.9972285 29.3228317,38.3645848 30.2638515,38.3645848 L33.9633893,38.3645848 C35.9213016,38.3645848 36.9002577,37.3857649 36.9002577,35.428125 L36.9002577,26.6996542 C37.0592557,26.6471786 37.2180824,26.5937317 37.3767375,26.5393137 C37.9701479,26.3357775 38.368693,25.7777905 38.368693,25.1505267 C38.368693,24.3396458 37.7112515,23.6822974 36.9002577,23.6822974 C36.7381343,23.6822974 36.5771309,23.7091406 36.4237778,23.7617403 C36.2918706,23.8069838 36.1598387,23.8515045 36.0276821,23.8953025 L33.7073161,17.3218488 C33.1310172,15.6892275 31.9770843,14.8729169 30.2455172,14.8729169 L17.1231752,14.8729169 C15.39161,14.8729169 14.2376772,15.6892275 13.6613768,17.3218488 L11.3410111,23.8952992 C11.208888,23.8515119 11.0768563,23.8069908 10.9449162,23.7617359 C10.7915641,23.7091368 10.6305589,23.6822924 10.4684346,23.6822924 C9.65744054,23.6822924 9,24.3396397 9,25.1505212 C9,25.7777856 9.3985458,26.3357698 9.99195309,26.5393065 C10.1506211,26.5937294 10.3094482,26.6471766 10.4684346,26.6996481 L10.4684346,35.428125 C10.4684346,37.3857649 11.447391,38.3645848 13.4053037,38.3645848 L17.1048426,38.3645848 C18.0458632,38.3645848 18.8102992,37.9972285 19.3981506,37.262516 L21.4532441,34.6940134 L25.9154511,34.6940134 Z M30.9378768,18.2991608 L33.2031627,24.7165774 C30.096403,25.4952832 26.9234646,25.8846362 23.6843476,25.8846362 C20.4452247,25.8846362 17.2722853,25.4952825 14.1655296,24.7165752 L16.4308157,18.2991608 C16.546076,17.9726369 16.7768626,17.809375 17.1231752,17.809375 L30.2455172,17.809375 C30.5918314,17.809375 30.8226179,17.9726369 30.9378768,18.2991608 Z M23.6843476,28.8210938 C20.186267,28.8210938 16.759919,28.3985565 13.4053037,27.5534819 L13.4053037,35.428125 L17.1048426,35.428125 L19.1599349,32.8596201 C19.7477864,32.1249105 20.5122227,31.7575558 21.4532441,31.7575558 L25.91545,31.7575558 C26.8564692,31.7575558 27.6209055,32.1249105 28.2087592,32.8596201 L30.2638515,35.428125 L33.9633893,35.428125 L33.9633893,27.5534819 C30.608767,28.3985572 27.1824198,28.8210938 23.6843476,28.8210938 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Sc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EDC8F7DA-9A03-5A5C-9200-A4DAF7482098</title>
    <g id="weather-asset-clothing" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/穿衣指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M24.2216245,13.0470871 C25.4350342,13.0470871 26.5003618,12.6500529 27.4176073,11.8559845 C28.5142673,10.906597 29.6548748,10.7537485 30.8394298,11.397439 L37.9735003,15.2741122 C39.1260254,15.9003978 39.6007233,16.8614055 39.3975941,18.1571353 L38.7606191,22.2203907 C38.5218395,23.743586 37.6318127,24.529026 36.0905386,24.5767108 L34.8561119,24.6149027 L34.8568008,32.6742173 C34.8569014,33.8302987 34.4480459,34.8169676 33.6302343,35.634224 C32.8124253,36.4514789 31.8253984,36.8597472 30.6691538,36.8590298 L17.768876,36.8509886 C16.6136493,36.8502703 15.6277464,36.4413886 14.8111672,35.6243437 C13.9945876,34.8072988 13.5863469,33.8212447 13.5864453,32.6661815 L13.5871327,24.6033751 L12.3527114,24.5651843 C10.8114411,24.5175006 9.92141401,23.7320609 9.68263024,22.2088653 L9.04565345,18.1456083 C8.84252784,16.849876 9.31722637,15.8888682 10.469749,15.2625848 L17.5957272,11.3903084 C18.7819859,10.7456922 19.923702,10.8995408 21.0208756,11.8518541 C21.9389001,12.6486761 23.0058164,13.0470871 24.2216245,13.0470871 Z M24.2216245,15.8367224 C22.3111048,15.8367224 20.6345248,15.2106351 19.1918843,13.9584605 C19.0688332,13.8516575 18.9808727,13.8126207 18.9280028,13.8413501 L11.8020243,17.7136268 L12.4390017,21.7768833 L16.3773898,21.8987307 L16.3764707,32.6664188 C16.3763918,33.5957972 16.8411062,34.0607764 17.7706139,34.0613563 L30.6708933,34.0693941 C31.0563082,34.0696349 31.3853174,33.9335455 31.6579209,33.6611255 C31.9305244,33.3887073 32.0668092,33.059817 32.0667755,32.6744546 L32.0658553,21.9102594 L36.0042453,21.7884109 L36.6412208,17.7251539 L29.5071541,13.8484804 C29.4544245,13.8198277 29.3666637,13.8586523 29.2438717,13.9649541 C27.8024607,15.2127997 26.1283783,15.8367224 24.2216245,15.8367224 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Lc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>532D06BC-44A2-5FE8-A1D7-D175E2347CE7</title>
    <g id="weather-asset-cold" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/感冒指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M14,29.5552072 L14,19.2776036 C14,13.6014395 18.6020827,9 24.2790404,9 C29.9559983,9 34.5580808,13.6014395 34.5580808,19.2776036 L34.5580808,29.5552072 C34.5580808,35.231371 29.9559983,39.8328098 24.2790404,39.8328098 C18.6020827,39.8328098 14,35.231371 14,29.5552072 Z M31.6212124,19.2776036 L31.6212124,22.9481827 L16.9368689,22.9481827 L16.9368689,19.2776036 C16.9368689,17.250402 17.653693,15.5200775 19.087341,14.0866299 C20.5209891,12.6531822 22.2515556,11.9364581 24.2790404,11.9364581 C26.3065249,11.9364581 28.0370913,12.653182 29.4707398,14.0866299 C30.9043882,15.5200782 31.6212124,17.2504028 31.6212124,19.2776036 Z M25.0118247,15.3000266 C25.0118247,15.8415202 24.6209222,16.291726 24.1058773,16.3839233 L24.1061504,16.3855701 C22.8460375,16.5943192 21.8209949,17.5100312 21.4701246,18.7343801 C21.36697,19.2355708 20.9232117,19.6124342 20.3914188,19.6124342 C19.7831725,19.6124342 19.2900926,19.1194236 19.2900926,18.5112623 C19.2900926,18.4141258 19.3026711,18.3199266 19.3262894,18.2302053 L19.3245091,18.2297318 C19.3328743,18.1982785 19.3415146,18.1669121 19.350428,18.1356394 C19.6241361,17.1749732 20.1468094,16.3278995 20.8422527,15.6636325 C20.8743392,15.6329858 20.9068003,15.6027184 20.9396308,15.5728414 L20.9431495,15.5696425 L20.9464133,15.5666792 C21.6941971,14.8884323 22.6282498,14.4154227 23.6604163,14.2277351 C23.7402459,14.2088448 23.8239142,14.1988547 23.9104987,14.1988547 C24.5187445,14.1988547 25.0118247,14.6918654 25.0118247,15.3000266 Z M16.9368689,29.5552072 C16.9368689,31.5824081 17.653693,33.3127325 19.087341,34.7461804 C20.5209898,36.1796283 22.2515563,36.8963522 24.2790404,36.8963522 C26.3065249,36.8963522 28.0370913,36.1796283 29.4707398,34.7461804 C30.9043882,33.3127325 31.6212124,31.5824081 31.6212124,29.5552072 L31.6212124,25.8846408 L16.9368689,25.8846408 L16.9368689,29.5552072 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Ec = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14E2F1AA-77B0-5C1D-ACDC-1BD8E97F7674</title>
    <g id="weather-asset-daily" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/15天天气" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M16.3694521,15.8947369 L16.3694521,17.3684212 C16.3694521,18.1823144 17.029335,18.842105 17.8433421,18.842105 C18.6573492,18.842105 19.3172332,18.1823144 19.3172332,17.3684212 L19.3172332,15.8947369 L28.1605752,15.8947369 L28.1605752,17.3684212 C28.1605752,18.1823144 28.8204566,18.842105 29.6344663,18.842105 C30.4484716,18.842105 31.1083552,18.1823144 31.1083552,17.3684212 L31.1083552,15.8947369 L34.0561373,15.8947369 C35.0387299,15.8947369 35.5300262,16.385965 35.5300262,17.3684212 L35.5300262,20.3157899 L11.9477807,20.3157899 L11.9477807,17.3684212 C11.9477807,16.385965 12.4390775,15.8947369 13.421671,15.8947369 L16.3694521,15.8947369 Z M16.3694521,12.9473684 L13.421671,12.9473684 C12.2006603,12.9473684 11.1584625,13.3790005 10.2950775,14.2422648 C9.4316925,15.1055292 9,16.1475813 9,17.3684212 L9,33.5789475 C9,34.7997865 9.4316925,35.8418374 10.2950775,36.7051002 C11.1584634,37.5683667 12.2006612,38 13.421671,38 L34.0561373,38 C35.2771442,38 36.3193409,37.5683667 37.1827275,36.7051002 C38.0461147,35.8418389 38.4778084,34.799788 38.4778084,33.5789475 L38.4778084,17.3684212 C38.4778084,16.1475817 38.0461147,15.1055296 37.1827275,14.2422648 C36.3193409,13.3790005 35.2771442,12.9473684 34.0561373,12.9473684 L31.1083552,12.9473684 L31.1083552,11.4736842 C31.1083552,10.6597908 30.4484716,10 29.6344663,10 C28.8204566,10 28.1605752,10.6597908 28.1605752,11.4736842 L28.1605752,12.9473684 L19.3172332,12.9473684 L19.3172332,11.4736842 C19.3172332,10.6597908 18.6573492,10 17.8433421,10 C17.029335,10 16.3694521,10.6597908 16.3694521,11.4736842 L16.3694521,12.9473684 Z M11.9477807,23.2631575 L11.9477807,33.5789475 C11.9477807,34.5614041 12.4390775,35.0526324 13.421671,35.0526324 L34.0561373,35.0526324 C35.0387299,35.0526324 35.5300262,34.5614041 35.5300262,33.5789475 L35.5300262,23.2631575 L11.9477807,23.2631575 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Dc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>480F7A5B-877F-5A63-9B50-69206A61B0C7</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
    </defs>
    <g id="weather-asset-dropdown" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/图标库/听服务/下拉" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M38.93563,20.3503004 C41.219372,17.996372 39.585058,14 36.338668,14 L11.6613016,14 C8.41500596,14 6.78066052,17.996372 9.06424654,20.3503004 L21.1144114,32.771635 C22.7032546,34.409434 25.2967472,34.409434 26.8855896,32.771635 L38.93563,20.3503004 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, Bc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E870B9A-AA6F-5494-9A64-8EF947164A0E</title>
    <g id="weather-asset-exercise" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/运动指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M35.1249141,14.4437492 C34.7999981,14.0412047 34.4523866,13.6541769 34.0829749,13.2848183 C31.2122902,10.4145333 27.2811871,8.8605917 23.2344541,9.00984184 C23.1176569,9.01369866 23.0016652,9.00437053 22.8847788,9.01109755 C19.2678273,9.20340063 15.8618645,10.7202987 13.2969863,13.2848183 C10.7321082,15.8493385 9.21499779,19.2548243 9.02410311,22.8640935 C8.99414126,23.3846758 8.99225743,23.9040022 9.01764427,24.4200086 C9.17005501,27.516859 10.3051965,30.4934329 12.2550491,32.908974 C12.579965,33.3115167 12.9275765,33.6985445 13.2969863,34.0679045 C16.054194,36.8247263 19.7931465,38.3645852 23.6598385,38.3645852 L23.6626199,38.3645852 L23.6641469,38.3645852 C23.6884559,38.3645852 23.7129461,38.3625227 23.7372568,38.3624346 C23.989869,38.3612685 24.2425716,38.3559757 24.4951838,38.3416247 C28.1121347,38.1493215 31.5180997,36.6324231 34.0829749,34.0679045 C36.6478562,31.5033837 38.164963,28.0978957 38.355858,24.4886243 C38.3858212,23.968042 38.3877078,23.4487161 38.3623173,22.9327103 C38.2099053,19.8358593 37.0746756,16.8592871 35.1249141,14.4437492 Z M24.673429,11.9746644 C24.8304153,11.9876698 24.9866841,12.0059671 25.1426841,12.0251616 C25.3531327,12.051083 25.5625977,12.0816686 25.7708061,12.1188915 C25.9288673,12.1472345 26.0862121,12.1787169 26.2427496,12.2134281 C26.4461139,12.2584548 26.6476824,12.3097592 26.8480874,12.3655487 C27.0034569,12.4087809 27.1583793,12.4531795 27.3116883,12.5026901 C27.5096687,12.5666416 27.7046899,12.6384864 27.8989037,12.7128427 C28.0486229,12.7701565 28.1985228,12.8266634 28.3458196,12.890077 C28.539496,12.973492 28.7289549,13.0664145 28.9180559,13.1602339 C29.0588934,13.2301052 29.2009898,13.2971963 29.339046,13.3727184 C29.5320043,13.4783771 29.7188619,13.5950687 29.9059887,13.7115807 C30.0319375,13.789973 30.1604864,13.8637908 30.2835635,13.9470264 C30.4864762,14.0843468 30.6810518,14.234674 30.8756231,14.3849108 C30.9746587,14.4613299 31.0778199,14.5315595 31.1746138,14.6113873 C31.4614921,14.8479983 31.7393154,15.0975261 32.0046644,15.3628396 C32.2818571,15.640172 32.5406566,15.9321246 32.7866345,16.2329576 C32.8636006,16.3271359 32.9325871,16.4267848 33.0064129,16.5230261 C33.1691409,16.7350617 33.3280083,16.9494296 33.4753073,17.1712419 C33.5538892,17.2896377 33.6263751,17.4114416 33.7005604,17.5323487 C33.8291055,17.7421417 33.9525438,17.9544466 34.0674578,18.1714149 C34.1360847,18.3009319 34.2018377,18.4318844 34.2655285,18.5638246 C34.3723698,18.785278 34.4709561,19.0102292 34.5637125,19.2377809 C34.6166373,19.3676586 34.6704635,19.4969962 34.718723,19.6286661 C34.8102234,19.8786431 34.889526,20.1327446 34.9638898,20.3885512 C34.9967225,20.501565 35.0345795,20.6129645 35.0640933,20.7270542 C35.1583773,21.0920183 35.2382108,21.4612864 35.2970618,21.8350396 C35.2979588,21.8407805 35.2995717,21.8464306 35.3004665,21.8521716 C35.3560868,22.2093306 35.3886486,22.5707969 35.4110743,22.9335163 C32.5780643,22.7566411 29.8784495,21.5518776 27.8466051,19.5203168 C25.8161962,17.490193 24.6118015,14.7932855 24.4335547,11.9628244 C24.5133931,11.9677578 24.5937695,11.9681162 24.673429,11.9746644 Z M22.0330193,35.3055843 C21.8328842,35.2773309 21.6354423,35.2378682 21.4373716,35.19939 C21.2192942,35.1570543 21.0006805,35.1168709 20.7858338,35.0623381 C20.6014884,35.0154255 20.4208202,34.9562298 20.239075,34.9005298 C20.0567924,34.8446486 19.87442,34.7894898 19.6951863,34.7248213 C19.5154163,34.6600619 19.3389647,34.5871412 19.1626016,34.5135923 C18.9837281,34.4388756 18.8061988,34.3613822 18.6310929,34.2778732 C18.464867,34.1987667 18.3004363,34.1158881 18.1379781,34.0289748 C17.9542599,33.9304931 17.7741303,33.8253703 17.5956147,33.7170255 C17.4501119,33.6288557 17.3042496,33.5414932 17.1624247,33.4468673 C16.9604052,33.3118757 16.7651153,33.166124 16.5710809,33.0183099 C16.4608316,32.934356 16.3473537,32.8554262 16.2398858,32.7674376 C15.9412541,32.522662 15.650965,32.2655097 15.3752981,31.9898809 C15.0978372,31.7123674 14.8389452,31.4201461 14.5928815,31.1191369 C14.5165414,31.0257652 14.4483648,30.9271905 14.3750745,30.8317586 C14.2118989,30.6190953 14.052402,30.4038294 13.9046559,30.1813905 C13.8261629,30.063172 13.7536802,29.9415492 13.679673,29.8207325 C13.550855,29.6104885 13.4270602,29.3976441 13.3119671,29.1802276 C13.2437906,29.0513376 13.1783051,28.9212815 13.1149727,28.7901523 C13.0078632,28.5681588 12.9090073,28.3425788 12.8160718,28.1144881 C12.7632346,27.9848819 12.7094111,27.8556324 12.6612388,27.7242323 C12.5694696,27.4733595 12.4899002,27.2182697 12.4153542,26.9615689 C12.3828806,26.8497185 12.3452936,26.7394851 12.3161391,26.6266519 C12.2216788,26.2612385 12.1417505,25.8916108 12.0829034,25.5174987 C12.0820064,25.511848 12.0803916,25.5062871 12.0794944,25.5005473 C12.0238767,25.1433877 11.9914031,24.7819209 11.9689767,24.419202 C14.8019864,24.5960783 17.5015125,25.8008423 19.5333575,27.8324026 C21.5659184,29.8646814 22.7711219,32.5650004 22.9473935,35.3988678 C22.640508,35.3802107 22.3357782,35.3481011 22.0330193,35.3055843 Z M32.0046644,31.9898809 C30.3219562,33.6711881 28.1841714,34.7785452 25.8714546,35.2110492 C25.6500617,31.6689581 24.1515194,28.2938762 21.6116686,25.7543801 C19.0714603,23.2145266 15.7016485,21.7015759 12.1549376,21.4890013 C12.5871413,19.1814548 13.6942948,17.0447745 15.3752981,15.3628396 C17.0580058,13.681533 19.1958837,12.5741762 21.5085068,12.1416736 C21.7299031,15.6837635 23.2284431,19.0588432 25.7682934,21.5983377 C28.308771,24.138461 31.6848631,25.6288096 35.2277162,25.8499937 C34.7974855,28.1628334 33.688986,30.3046271 32.0046644,31.9898809 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Mc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>5C4308C0-431E-51E5-824A-67A140953705</title>
    <g id="weather-asset-hourly" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/24小时" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M38.3967371,23.6963125 C38.3967371,31.8128628 31.8160544,38.392625 23.6983686,38.392625 C15.5806836,38.392625 9,31.8128628 9,23.6963125 C9,15.579763 15.5806836,9 23.6983686,9 C31.8160544,9 38.3967371,15.579763 38.3967371,23.6963125 Z M35.4570621,23.6963125 C35.4570621,17.2030727 30.1925157,11.9392624 23.6983686,11.9392624 C17.2042203,11.9392624 11.9396736,17.2030727 11.9396736,23.6963125 C11.9396736,30.1895512 17.2042203,35.4533612 23.6983686,35.4533612 C30.1925157,35.4533612 35.4570621,30.1895512 35.4570621,23.6963125 Z M22.228531,16.3481563 L22.228531,23.676208 C22.2233267,24.0589925 22.3667824,24.4434216 22.6588993,24.7354975 L27.8555579,29.9314304 C28.4295648,30.5053559 29.3602151,30.5053559 29.934222,29.9314304 C30.5082278,29.3575037 30.5082278,28.4269836 29.934222,27.8530548 L25.168205,23.0877077 L25.168205,16.3481563 C25.168205,15.5365014 24.5101363,14.8785249 23.6983686,14.8785249 C22.8865987,14.8785249 22.228531,15.5365014 22.228531,16.3481563 Z" id="形状"></path>
        </g>
    </g>
</svg>`, kc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C0FCF94A-447F-52F4-BA8C-00CEA6F9744F</title>
    <g id="weather-asset-lifestyle" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/生活指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.8558474,19.5604939 C38.5225483,20.0272199 38.684592,20.9459781 38.2177742,21.6125694 C37.7738045,22.2465346 36.9209277,22.4240848 36.265009,22.0384002 L36.265009,25.4771785 C36.265009,26.2907322 35.605402,26.9502448 34.7917378,26.9502448 C33.9780713,26.9502448 33.3184643,26.2907322 33.3184643,25.4771785 L33.3184643,19.9812041 L23.7429725,13.2773125 L14.1659198,19.9828341 L14.1659198,35.0538675 L19.3230938,35.0538675 C20.13676,35.0538675 20.7963659,35.7133822 20.7963659,36.5269326 C20.7963659,37.3404852 20.13676,38 19.3230938,38 L14.1659198,38 C12.5385877,38 11.2193742,36.6576725 11.2193742,35.0305695 L11.2193742,22.0401811 C10.5634534,22.425827 9.71059508,22.2482724 9.26662914,21.6143095 C8.79982871,20.9477419 8.96182921,20.0290195 9.62847161,19.5622597 L22.7607033,10.3675273 C23.0700861,10.0946162 23.4771436,9.96823335 23.8773858,10.0067893 C24.1805024,10.033537 24.4738601,10.1535257 24.7113193,10.3586212 L37.8558474,19.5604939 Z M35.7970475,32.4486983 C36.0959808,32.1700733 36.2657294,31.7798149 36.2657294,31.371198 C36.2657294,30.5576465 35.6061224,29.8981328 34.792456,29.8981328 C34.4195979,29.8981328 34.0606026,30.0394886 33.7874048,30.2941296 L30.8451683,33.0365094 L28.6691184,30.9930647 C28.1062159,30.4644665 27.2306178,30.4601567 26.6625386,30.98319 L24.2182035,33.2337084 C23.9152692,33.5126251 23.7429117,33.9055826 23.7429117,34.3173327 C23.7429117,35.1308853 24.4025187,35.7904001 25.2161841,35.7904001 C25.5859339,35.7904001 25.9421668,35.6513831 26.2141646,35.4009548 L27.6506177,34.0784009 L29.8328079,36.1276148 C30.3982407,36.6585883 31.2785934,36.6602279 31.8459975,36.1313656 L35.7970475,32.4486983 Z" id="形状"></path>
        </g>
    </g>
</svg>`, _c = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>6926FE53-260B-59D6-A827-0B66BA12C2EF</title>
    <defs>
        <path d="M33.546,12.95406 C38.81805,18.22614 38.81805,26.7738 33.546,32.046 L25.2728022,40.3190678 C24.5698592,41.0219997 23.4301426,41.021998 22.7272018,40.3190638 L14.45406,32.046 C9.18198,26.7738 9.18198,18.22614 14.45406,12.95406 C19.72614,7.68198 28.2738,7.68198 33.546,12.95406 Z M16.575375,15.075375 C12.47487,19.17588 12.47487,25.82415 16.575375,29.92455 L23.9999962,37.34925 L31.42455,29.92455 C35.5251,25.82415 35.5251,19.17588 31.42455,15.075375 C27.32415,10.97487 20.67588,10.97487 16.575375,15.075375 Z M30,22.5 C30,25.81365 27.31365,28.5 24,28.5 C20.68629,28.5 18,25.81365 18,22.5 C18,19.18629 20.68629,16.5 24,16.5 C27.31365,16.5 30,19.18629 30,22.5 Z M21,22.5 C21,24.1569 22.3431,25.5 24,25.5 C25.6569,25.5 27,24.1569 27,22.5 C27,20.843145 25.6569,19.5 24,19.5 C22.3431,19.5 21,20.843145 21,22.5 Z" id="path-1"></path>
    </defs>
    <g id="weather-asset-location" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/定位" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="图形" transform="translate(6, 6)">
                <path d="M17.9999962,31.34925 L25.42455,23.92455 C29.5251,19.82415 29.5251,13.17588 25.42455,9.075375 C21.32415,4.97487 14.67588,4.97487 10.575375,9.075375 C6.47487,13.17588 6.47487,19.82415 10.575375,23.92455 L17.9999962,31.34925 Z M16.7272018,34.3190638 L8.45406,26.046 C3.18198,20.7738 3.18198,12.22614 8.45406,6.95406 C13.72614,1.68198 22.2738,1.68198 27.546,6.95406 C32.81805,12.22614 32.81805,20.7738 27.546,26.046 L19.2728022,34.3190678 C18.5698592,35.0219997 17.4301426,35.021998 16.7272018,34.3190638 Z M18,19.5 C19.6569,19.5 21,18.1569 21,16.5 C21,14.843145 19.6569,13.5 18,13.5 C16.3431,13.5 15,14.843145 15,16.5 C15,18.1569 16.3431,19.5 18,19.5 Z M18,22.5 C14.68629,22.5 12,19.81365 12,16.5 C12,13.18629 14.68629,10.5 18,10.5 C21.31365,10.5 24,13.18629 24,16.5 C24,19.81365 21.31365,22.5 18,22.5 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, zc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC5445E3-3AB3-50A2-BFEE-C7D4BFD101FA</title>
    <g id="weather-asset-pm" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M15.529436,12.8368603 C15.529436,13.8513304 14.7069307,14.6737206 13.6923185,14.6737206 C12.6777062,14.6737206 11.8552014,13.8513304 11.8552014,12.8368603 C11.8552014,11.8223906 12.6777062,11 13.6923185,11 C14.7069307,11 15.529436,11.8223906 15.529436,12.8368603 Z M29.4915272,13.2042323 C29.4915272,14.4215966 28.5045212,15.4084645 27.2869865,15.4084645 C26.0694518,15.4084645 25.0824459,14.4215966 25.0824459,13.2042323 C25.0824459,11.9868681 26.0694518,11 27.2869865,11 C28.5045212,11 29.4915272,11.9868681 29.4915272,13.2042323 Z M36.1051491,20.9190452 C36.1051491,22.3393037 34.9536426,23.4906502 33.5331843,23.4906502 C32.1127282,23.4906502 30.9612216,22.3393037 30.9612216,20.9190452 C30.9612216,19.4987875 32.1127282,18.3474413 33.5331843,18.3474413 C34.9536426,18.3474413 36.1051491,19.4987875 36.1051491,20.9190452 Z M24.3475986,20.9190452 C24.3475986,21.9335155 23.5250922,22.7559058 22.510481,22.7559058 C21.495871,22.7559058 20.6733646,21.9335155 20.6733646,20.9190452 C20.6733646,19.9045748 21.495871,19.0821852 22.510481,19.0821852 C23.5250922,19.0821852 24.3475986,19.9045748 24.3475986,20.9190452 Z M16.2642827,22.7559058 C16.2642827,23.9732691 15.2772767,24.960138 14.0597421,24.960138 C12.8422075,24.960138 11.8552014,23.9732691 11.8552014,22.7559058 C11.8552014,21.5385419 12.8422075,20.5516735 14.0597421,20.5516735 C15.2772767,20.5516735 16.2642827,21.5385419 16.2642827,22.7559058 Z M30.2263733,27.1643703 C30.2263733,28.3817336 29.2393674,29.3686037 28.0218327,29.3686037 C26.8043001,29.3686037 25.817292,28.3817336 25.817292,27.1643703 C25.817292,25.947007 26.8043001,24.960138 28.0218327,24.960138 C29.2393674,24.960138 30.2263733,25.947007 30.2263733,27.1643703 Z M24.6232555,32.6739635 C19.4550946,30.0564237 14.480735,30.2163125 9.70017672,33.1536298 C9.26508216,33.4209756 9,33.8950012 9,34.4056183 C9,35.2171923 9.65800367,35.875105 10.4696938,35.875105 C10.7413692,35.875105 11.0077492,35.7998304 11.239211,35.6576079 C15.085904,33.2939868 19.1045084,33.1733826 23.2950241,35.2957953 C29.7575035,38.5688722 34.9022088,38.1478955 38.72914,34.032865 L38.7309796,34.0308911 C38.9842869,33.7589186 39.1250898,33.4010493 39.1250898,33.029407 C39.1250898,32.217834 38.4670851,31.5599202 37.6553953,31.5599202 C37.2469138,31.5599202 36.8568897,31.7299062 36.5788255,32.02909 C33.7561412,35.0661657 29.7709512,35.2811235 24.6232555,32.6739635 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Tc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>B6135D04-1638-5886-B14F-5127C8CEC7C8</title>
    <defs>
        <path d="M11.1688773,15.9039791 L14.8413095,22.5143571 C15.2116046,23.1808883 14.7296365,24 13.9671522,24 L10.6666667,24 C10.6666667,31.3638333 16.6362,37.3333333 24,37.3333333 C26.9974712,37.3333333 29.7638385,36.3442041 31.9907172,34.6746229 C32.6725443,34.1634296 33.6488767,34.3679614 34.0627096,35.1129105 L34.065957,35.1187562 C34.5345251,35.962235 34.3271842,37.00666 33.6012518,37.615295 L33.4491974,37.7310227 C30.763806,39.5825176 27.5085388,40.6666667 24,40.6666667 C14.79525,40.6666667 7.33333333,33.2046667 7.33333333,24 C7.33333333,21.0638505 8.09258683,18.3050367 9.42545815,15.9091661 C9.80611993,15.2249167 10.7886153,15.2195075 11.1688773,15.9039791 Z M40.6666667,24 C40.6666667,26.9360945 39.9074018,29.6948987 38.5745359,32.0908424 C38.1938818,32.7751016 37.2113851,32.7805543 36.8311227,32.0960773 L33.1586833,25.4856403 C32.7883908,24.8191092 33.2703591,24 34.032842,24 L37.3333333,24 C37.3333333,16.6362 31.3638333,10.6666667 24,10.6666667 C21.0025567,10.6666667 18.2361356,11.6557609 16.0092971,13.3253794 C15.3274794,13.8365864 14.3511428,13.6320619 13.9372905,12.8871229 L13.9340429,12.8812771 C13.4343356,11.9817981 13.7036235,10.853063 14.5507504,10.268986 C17.2361467,8.41745879 20.4914612,7.33333333 24,7.33333333 C33.2046667,7.33333333 40.6666667,14.79525 40.6666667,24 Z" id="path-1"></path>
    </defs>
    <g id="weather-asset-refresh" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/图标库/天气/刷新" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="图形" transform="translate(4, 4)">
                <path d="M10.5507504,6.26898597 C13.2361467,4.41745879 16.4914612,3.33333333 20,3.33333333 C29.2046667,3.33333333 36.6666667,10.79525 36.6666667,20 C36.6666667,22.9360945 35.9074018,25.6948987 34.5745359,28.0908424 C34.1938818,28.7751016 33.2113851,28.7805543 32.8311227,28.0960773 L29.1586833,21.4856403 C28.7883908,20.8191092 29.2703591,20 30.032842,20 L33.3333333,20 C33.3333333,12.6362 27.3638333,6.66666667 20,6.66666667 C17.0025567,6.66666667 14.2361356,7.65576092 12.0092971,9.32537941 C11.3274794,9.83658641 10.3511428,9.63206195 9.93729046,8.88712285 L9.93404287,8.88127715 C9.43433561,7.98179807 9.70362348,6.85306304 10.5507504,6.26898597 Z M29.4491974,33.7310228 C26.763806,35.5825176 23.5085388,36.6666667 20,36.6666667 C10.79525,36.6666667 3.33333333,29.2046667 3.33333333,20 C3.33333333,17.0638505 4.09258683,14.3050367 5.42545815,11.9091661 C5.80611993,11.2249167 6.78861526,11.2195075 7.16887728,11.9039791 L10.8413095,18.5143571 C11.2116046,19.1808883 10.7296365,20 9.96715221,20 L6.66666667,20 C6.66666667,27.3638333 12.6362,33.3333333 20,33.3333333 C22.9974712,33.3333333 25.7638385,32.3442041 27.9907172,30.6746229 C28.6725443,30.1634296 29.6488767,30.3679614 30.0627096,31.1129105 L30.065957,31.1187562 C30.5657629,32.0184669 30.2965347,33.1468097 29.4491974,33.7310228 Z" id="形状"></path>
            </g>
        </g>
    </g>
</svg>`, jc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>75168435-CE4E-5820-AB53-6D22A93FAC14</title>
    <g id="weather-asset-search" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, Nc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>AC4202AB-B0B1-5668-8206-239865F17FD5</title>
    <g id="weather-asset-sunrise" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日出" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.9634498,16.0167364 L21.3138288,17.6649161 C21.0382124,17.9402927 20.6645174,18.0949802 20.2748787,18.0949802 C19.4631106,18.0949802 18.8050426,17.4370036 18.8050426,16.6253488 C18.8050426,16.2353919 18.9600486,15.861422 19.235929,15.5857815 L23.3620067,11.4633075 C23.6398158,11.1676732 24.0274845,11 24.4331969,11 C24.8230484,11 25.1969318,11.1548574 25.4725847,11.4305011 L29.6294664,15.5872505 C29.9050818,15.8628553 30.0599162,16.2366375 30.0599162,16.6263805 C30.0599162,17.4380354 29.4018475,18.0960119 28.5900787,18.0960119 C28.2002284,18.0960119 27.8263449,17.9411546 27.550691,17.6655105 L25.9031237,16.0179957 L25.9031237,19.8219139 C25.9031237,20.6335687 25.245055,21.2915447 24.4332862,21.2915447 C23.6215185,21.2915447 22.9634498,20.6335687 22.9634498,19.8219139 L22.9634498,16.0167364 Z M12.3701793,22.1346463 L14.448842,24.2130185 C15.0228489,24.7869451 15.9534978,24.7869451 16.5275052,24.2130185 C17.1015121,23.639093 17.1015121,22.7085729 16.5275052,22.1346463 L14.448842,20.0562737 C13.8748351,19.4823475 12.944186,19.4823475 12.3701793,20.0562737 C11.796172,20.6302009 11.796172,21.560719 12.3701793,22.1346463 Z M33.6828118,24.2130185 L35.7614771,22.1346463 C36.335484,21.560719 36.335484,20.6302009 35.7614771,20.0562737 C35.187469,19.4823475 34.2568198,19.4823475 33.6828118,20.0562737 L31.6041488,22.1346463 C31.0301419,22.7085729 31.0301419,23.639093 31.6041488,24.2130185 C32.1781568,24.7869451 33.1088049,24.7869451 33.6828118,24.2130185 Z M31.4439623,32.8525133 C31.6683204,32.1391984 31.7824716,31.3958225 31.7824716,30.6480665 C31.7824716,26.5897902 28.4921303,23.2999091 24.4332862,23.2999091 C20.3744444,23.2999091 17.0841025,26.5897902 17.0841025,30.6480665 C17.0841025,31.3958225 17.1982536,32.1391984 17.4226115,32.8525133 L20.6145389,32.8525133 C20.2275239,32.1822755 20.0237759,31.4219882 20.0237759,30.6480665 C20.0237759,28.2130996 21.9979809,26.2391719 24.4332862,26.2391719 C26.8685938,26.2391719 28.8427966,28.2130996 28.8427966,30.6480665 C28.8427966,31.4219882 28.6390507,32.1822755 28.2520346,32.8525133 L31.4439623,32.8525133 Z M13.4095103,28.4436186 L10.4698369,28.4436186 C9.65806843,28.4436186 9,29.1015964 9,29.9132494 C9,30.7249058 9.65806843,31.3828813 10.4698369,31.3828813 L13.4095103,31.3828813 C14.2212787,31.3828813 14.8793473,30.7249058 14.8793473,29.9132494 C14.8793473,29.1015964 14.2212787,28.4436186 13.4095103,28.4436186 Z M38.3967371,28.4436186 L35.4570621,28.4436186 C34.6452955,28.4436186 33.9872268,29.1015964 33.9872268,29.9132494 C33.9872268,30.7249058 34.6452955,31.3828813 35.4570621,31.3828813 L38.3967371,31.3828813 C39.2085037,31.3828813 39.8665724,30.7249058 39.8665724,29.9132494 C39.8665724,29.1015964 39.2085037,28.4436186 38.3967371,28.4436186 Z M39.8665724,35.7917749 C39.8665724,34.9801196 39.2085037,34.322143 38.3967371,34.322143 L10.4698369,34.322143 C9.65806843,34.322143 9,34.9801196 9,35.7917749 C9,36.603429 9.65806843,37.2614068 10.4698369,37.2614068 L38.3967371,37.2614068 C39.2085037,37.2614068 39.8665724,36.603429 39.8665724,35.7917749 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Oc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4DC70388-4A3B-5838-9246-6D2002F5C17E</title>
    <g id="weather-asset-sunset" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/日落" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M25.9031237,16.9842355 L27.5493461,15.3380662 C27.8249989,15.0624226 28.1988824,14.9075649 28.5887327,14.9075649 C29.4005015,14.9075649 30.0585702,15.5655414 30.0585702,16.3771962 C30.0585702,16.7669393 29.9037358,17.140722 29.6281204,17.4163262 L25.5388155,21.5055025 C25.259753,21.8230133 24.8574712,22.0050116 24.4347226,22.0050116 C24.2059958,22.0050116 23.980424,21.9516398 23.7759561,21.84914 C23.6176558,21.7702177 23.4749034,21.6633713 23.3545657,21.533742 L19.2386182,17.4179271 C18.9628388,17.1421563 18.808003,16.7683741 18.808003,16.3786316 C18.808003,15.5669767 19.466071,14.9090003 20.2778397,14.9090003 C20.6676923,14.9090003 21.0415757,15.0638575 21.3172264,15.3395011 L22.9634498,16.9856714 L22.9634498,12.4696313 C22.9634498,11.6579764 23.6215185,11 24.4332862,11 C25.245055,11 25.9031237,11.6579764 25.9031237,12.4696313 L25.9031237,16.9842355 Z M12.4962691,22.8653366 L14.5749318,24.9437078 C15.1489387,25.5176344 16.0795876,25.5176344 16.6535951,24.9437078 C17.227602,24.3697812 17.227602,23.4392621 16.6535951,22.8653366 L14.5749318,20.7869627 C14.0009249,20.2130367 13.0702757,20.2130367 12.4962691,20.7869627 C11.9222619,21.3608899 11.9222619,22.2914089 12.4962691,22.8653366 Z M36.3703048,22.8653366 L34.2916395,24.9437078 C33.7176337,25.5176344 32.7869845,25.5176344 32.2129787,24.9437078 C31.6389718,24.3697812 31.6389718,23.4392621 32.2129787,22.8653366 L34.2916395,20.7869627 C34.8656498,20.2130367 35.7962968,20.2130367 36.3703048,20.7869627 C36.9443117,21.3608899 36.9443117,22.2914089 36.3703048,22.8653366 Z M31.4439623,33.5832014 C31.6683204,32.8698865 31.7824716,32.1265129 31.7824716,31.3787546 C31.7824716,27.3204794 28.4921303,24.0305995 24.4332862,24.0305995 C20.3744444,24.0305995 17.0841025,27.3204794 17.0841025,31.3787546 C17.0841025,32.1265129 17.1982536,32.8698865 17.4226115,33.5832014 L20.6145389,33.5832014 C20.2275239,32.9129647 20.0237759,32.1526786 20.0237759,31.3787546 C20.0237759,28.94379 21.9979809,26.9698611 24.4332862,26.9698611 C26.8685938,26.9698611 28.8427966,28.94379 28.8427966,31.3787546 C28.8427966,32.1526786 28.6390507,32.9129647 28.2520346,33.5832014 L31.4439623,33.5832014 Z M10.4698369,29.1743078 L13.4095103,29.1743078 C14.2212787,29.1743078 14.8793473,29.8322845 14.8793473,30.6439398 C14.8793473,31.4555939 14.2212787,32.1135706 13.4095103,32.1135706 L10.4698369,32.1135706 C9.65806843,32.1135706 9,31.4555939 9,30.6439398 C9,29.8322845 9.65806843,29.1743078 10.4698369,29.1743078 Z M35.4570621,29.1743078 L38.3967371,29.1743078 C39.2085037,29.1743078 39.8665724,29.8322845 39.8665724,30.6439398 C39.8665724,31.4555939 39.2085037,32.1135706 38.3967371,32.1135706 L35.4570621,32.1135706 C34.6452955,32.1135706 33.9872268,31.4555939 33.9872268,30.6439398 C33.9872268,29.8322845 34.6452955,29.1743078 35.4570621,29.1743078 Z M38.3967371,35.0528333 C39.2085037,35.0528333 39.8665724,35.7108099 39.8665724,36.5224641 C39.8665724,37.3341172 39.2085037,37.9920949 38.3967371,37.9920949 L10.4698369,37.9920949 C9.65806843,37.9920949 9,37.3341172 9,36.5224641 C9,35.7108099 9.65806843,35.0528333 10.4698369,35.0528333 L38.3967371,35.0528333 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Uc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1733px" height="80px" viewBox="0 0 1733 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>76E8495A-9CFD-5B86-B2A4-BC511EE2832E</title>
    <g id="weather-asset-temperature-curve" stroke="none" fill="none" fill-opacity="0.159999996" fill-rule="evenodd">
        <path d="M1702.05444,67.2629555 C1717.87443,71.4467145 1727.46807,73.8408221 1730.83537,74.4452784 C1730.94387,74.4645092 1731.05322,74.4741246 1731.16343,74.4741246 C1731.22368,74.4741246 1731.28371,74.4712098 1731.34353,74.4653802 C1731.40335,74.4595506 1731.46271,74.4508313 1731.52162,74.4392223 C1731.5807,74.4276181 1731.63902,74.4131821 1731.69658,74.3959143 C1731.75413,74.3786513 1731.81061,74.3586375 1731.86602,74.3358731 C1731.92174,74.3131171 1731.97614,74.287719 1732.02923,74.259679 C1732.08219,74.2316383 1732.13362,74.2010942 1732.18352,74.1680468 C1732.23355,74.1350079 1732.28185,74.0996202 1732.32845,74.0618839 C1732.37492,74.0241518 1732.4194,73.9842554 1732.4619,73.9421947 C1732.50451,73.9001388 1732.54489,73.8561197 1732.58304,73.8101373 C1732.62112,73.7641597 1732.65688,73.7164428 1732.69031,73.6669867 C1732.72374,73.6175348 1732.75466,73.5665792 1732.78307,73.5141199 C1732.81136,73.4616702 1732.83698,73.4079663 1732.85994,73.3530082 C1732.88302,73.2980597 1732.90329,73.242127 1732.92074,73.1852101 C1732.93819,73.1282932 1732.95279,73.0706651 1732.96455,73.0123259 C1732.97637,72.9539952 1733,72.8952328 1733,72.8360386 L1733,72.6580266 L1733,72.5003035 C1733,72.4478351 1732.98139,72.3956624 1732.97226,72.3437856 C1732.96302,72.2919087 1732.95151,72.240526 1732.93773,72.1896373 C1732.92402,72.1387492 1732.90807,72.0885447 1732.88988,72.0390238 C1732.8717,71.9895029 1732.8514,71.9408572 1732.82899,71.8930868 C1732.80658,71.8453169 1732.78215,71.7986 1732.7557,71.7529361 C1732.72906,71.7072727 1732.70059,71.6628355 1732.67029,71.6196244 C1732.63973,71.5764139 1732.60744,71.5345914 1732.57339,71.494157 C1732.53917,71.4537227 1732.50329,71.4148311 1732.46575,71.3774823 C1732.42816,71.3401335 1732.38903,71.3044664 1732.34838,71.270481 C1732.30766,71.2364951 1732.26551,71.2043226 1732.22191,71.1739635 C1732.17832,71.1436044 1732.13356,71.1151714 1732.08764,71.0886644 C1732.0416,71.0621581 1731.99448,71.037677 1731.94629,71.0152214 C1731.89811,70.9927663 1731.84906,70.9724244 1731.79916,70.9541956 C1731.74914,70.9359675 1731.69841,70.9199148 1731.64698,70.9060377 C1731.59567,70.8921696 1731.54381,70.8805307 1731.4914,70.8711208 C1728.22292,70.2841679 1718.727,67.9115826 1703.00362,63.7533649 C1676.05525,56.6265766 1654.09019,51.1114513 1637.10846,47.2079889 C1607.05747,40.3004006 1580.27698,35.2767099 1556.76698,32.136917 C1521.1533,27.704899 1479.9456,28.393408 1433.1439,34.2024439 C1405.48343,37.6356718 1364.90131,44.7927253 1311.39751,55.6736043 C1273.25982,63.4295321 1245.52809,68.6103894 1228.20232,71.2161762 C1199.75593,75.494497 1176.11552,77.1078619 1157.28109,76.056271 C1157.26731,76.0554996 1157.25357,76.0545735 1157.23985,76.0534927 C1131.94978,74.0687319 1107.00322,69.9729208 1082.40018,63.7660592 C1067.67311,60.0507232 1047.15769,53.7845249 1020.85392,44.9674644 C989.822917,34.5658186 965.628822,27.5044931 948.27164,23.7834878 C919.463494,17.6076296 889.363167,14.8605075 857.970658,15.5421215 C845.505299,15.4707758 830.12376,16.2174593 811.82604,17.7821719 C800.621453,18.7403217 782.389337,20.599838 757.12969,23.3607207 C710.350556,28.4736879 673.310797,31.8859118 646.010411,33.5973924 C599.262223,36.5280704 554.501761,36.9691038 511.729026,34.9204927 C498.064631,34.4188873 482.578799,33.0661331 465.27153,30.8622299 C454.602505,29.5036399 437.575528,27.0033067 414.1906,23.3612302 C375.435223,17.3252908 343.789747,12.9017011 319.254171,10.0904612 C277.188902,5.27070142 233.502846,2.00213999 188.196004,0.284776931 C142.008339,-1.31090217 79.7960603,3.79917205 1.55916604,15.6149996 L1.55922144,15.6153584 C1.50550836,15.6234695 1.45226422,15.6339177 1.399489,15.6467032 C1.34671379,15.6594886 1.29461499,15.674561 1.2431926,15.6919203 C1.19177024,15.7092784 1.14122646,15.7288552 1.09156126,15.7506509 C1.04189605,15.7724454 0.993304692,15.7963733 0.945787172,15.8224347 C0.898269738,15.8484954 0.852012914,15.8765857 0.807016699,15.9067056 C0.762020546,15.9368267 0.718461906,15.9688594 0.676340779,16.0028035 C0.634219774,16.0367471 0.593701904,16.0724693 0.554787169,16.1099701 C0.515872496,16.1474709 0.478713905,16.1866025 0.443311397,16.2273651 C0.407909011,16.2681264 0.374401941,16.3103591 0.342790186,16.354063 C0.311178493,16.3977664 0.281586407,16.4427689 0.254013931,16.4890704 C0.226441515,16.5353701 0.200997051,16.582787 0.177680539,16.6313209 C0.154364149,16.6798543 0.13326743,16.7293146 0.114390382,16.779702 C0.0955134573,16.8300863 0.0789303812,16.8811996 0.0646411541,16.933042 C0.0503519882,16.9848843 0.0384128482,17.0372504 0.0288237339,17.0901402 C0.0192347421,17.14303 0,17.1962356 0,17.249757 L0,17.410638 L0,17.5886473 C0,17.6478403 0.0235533121,17.7066042 0.0352874911,17.7649392 C0.0470215477,17.8232766 0.0616184153,17.880904 0.079078094,17.9378215 C0.0965377726,17.9947396 0.116776227,18.0506742 0.139793456,18.1056251 C0.162810625,18.160579 0.188495746,18.2142835 0.216848819,18.2667386 C0.24520177,18.3191943 0.276086166,18.3701496 0.309502006,18.4196045 C0.342917724,18.46906 0.378703949,18.5167771 0.41686068,18.562756 C0.455017472,18.6087348 0.495360995,18.6527527 0.537891248,18.6948098 C0.580421502,18.7368693 0.624933677,18.7767657 0.671427776,18.814499 C0.717921874,18.8522322 0.766174076,18.8876211 0.816184381,18.9206655 C0.866194563,18.9537105 0.917722069,18.9842522 0.9707669,19.0122904 C1.02381167,19.0403287 1.07811828,19.0657285 1.13368673,19.0884899 C1.18925511,19.111252 1.24581775,19.1312657 1.30337466,19.1485312 C1.36093161,19.1657966 1.41920565,19.1802314 1.47819678,19.1918355 C1.53718788,19.2034397 1.59661203,19.2121569 1.65646925,19.2179871 C1.71632646,19.2238179 1.77632848,19.2267333 1.83647531,19.2267333 C1.92942596,19.2267333 2.02184392,19.2197948 2.11372919,19.2059176 L2.11378459,19.2062764 C80.1242926,7.4246392 142.104798,2.3275565 188.055301,3.91502827 C233.267822,5.62881521 276.859838,8.89021812 318.831348,13.699237 C343.317201,16.504781 374.913101,20.9216736 413.619048,26.9499149 C437.038007,30.59729 454.099106,33.102451 464.802345,34.4653981 C482.22015,36.6833758 497.803142,38.0446284 511.551321,38.5491558 C554.460839,40.6043171 599.358005,40.1622764 646.242818,37.2230338 C673.600384,35.5079687 710.697208,32.0908401 757.53329,26.9716479 C782.764019,24.2139265 800.967098,22.3572375 812.142528,21.4015811 C830.34036,19.8454131 845.617766,19.1032608 857.974745,19.1751241 C857.991827,19.1752234 858.008889,19.1750866 858.025928,19.1747136 C889.138044,18.4973598 918.960524,21.2171009 947.493369,27.333937 C964.714503,31.0257904 988.774876,38.0505098 1019.67449,48.4080949 C1046.06753,57.2550738 1066.67338,63.5477878 1081.49205,67.2862371 C1106.31146,73.5476832 1131.47768,77.6783649 1156.99069,79.6782822 C1157.00446,79.6793582 1157.01824,79.6802843 1157.03201,79.6810605 C1176.12771,80.751591 1200.03522,79.1271693 1228.75456,74.8077954 C1246.14322,72.1925527 1273.93752,67.0006386 1312.13748,59.2320531 C1365.54772,48.3701924 1406.03568,41.2285331 1433.60136,37.8070753 C1480.0976,32.0359452 1520.9889,31.3459697 1556.27526,35.7371489 C1579.67113,38.8617024 1606.33831,43.8648434 1636.27683,50.746572 C1653.21852,54.6408183 1675.14439,60.1462795 1702.05444,67.2629555 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)"></path>
    </g>
</svg>`, Rc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9A0B8A72-6C93-5474-BA13-05861FCF6C7B</title>
    <g id="weather-asset-traffic" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/图标库/天气/交通指数" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M22.2159112,22.7458337 C22.2159112,21.9349533 22.8733516,21.2776049 23.6843465,21.2776049 C24.4953392,21.2776049 25.1527807,21.9349533 25.1527807,22.7458337 L25.1527807,26.4164063 C25.1527807,27.2272866 24.4953392,27.8846362 23.6843465,27.8846362 C22.8733516,27.8846362 22.2159112,27.2272866 22.2159112,26.4164063 L22.2159112,22.7458337 Z M22.2159112,32.2893237 C22.2159112,31.4784433 22.8733516,30.8210938 23.6843465,30.8210938 C24.4953392,30.8210938 25.1527807,31.4784433 25.1527807,32.2893237 L25.1527807,35.9598973 C25.1527807,36.7707755 24.4953392,37.428125 23.6843465,37.428125 C22.8733516,37.428125 22.2159112,36.7707755 22.2159112,35.9598973 L22.2159112,32.2893237 Z M22.2159112,13.2023438 C22.2159112,12.3914632 22.8733516,11.7341146 23.6843465,11.7341146 C24.4953392,11.7341146 25.1527807,12.3914632 25.1527807,13.2023438 L25.1527807,16.8729169 C25.1527807,17.6837972 24.4953392,18.3411462 23.6843465,18.3411462 C22.8733516,18.3411462 22.2159112,17.6837972 22.2159112,16.8729169 L22.2159112,13.2023438 Z M32.494954,12.4682292 C32.494954,12.5286631 32.4986847,12.5890389 32.5061291,12.6490127 L35.4171852,36.1078816 C35.5084339,36.8432155 36.1333725,37.3953266 36.8744454,37.3953266 C37.6854392,37.3953266 38.3428807,36.7379771 38.3428807,35.9270989 C38.3428807,35.8666638 38.3391499,35.8062882 38.3317055,35.7463135 L35.4206472,12.2874457 C35.3294007,11.5521122 34.7044643,11 33.9633893,11 C33.1523954,11 32.494954,11.6573487 32.494954,12.4682292 Z M14.8737385,12.4682292 C14.8737385,12.5291091 14.8699516,12.5899308 14.8623992,12.6503409 L11.9255302,36.1420075 C11.8336737,36.8767534 11.2089999,37.428125 10.4684346,37.428125 C9.65743993,37.428125 9,36.7707755 9,35.9598973 C9,35.8990152 9.0037867,35.8381963 9.01133911,35.7777849 L11.9481761,12.286378 C12.0400647,11.5513736 12.6647386,11 13.4053037,11 C14.2162977,11 14.8737385,11.6573487 14.8737385,12.4682292 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Zc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9E945746-FA85-5A15-AC38-4F0C8D056D6B</title>
    <g id="weather-asset-uv" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M37.3619786,29.1039913 C38.0499122,27.3665574 38.3938767,25.5635215 38.3938767,23.6948836 C38.3938767,21.8262457 38.0499107,20.0232096 37.3619786,18.2857753 C36.6150274,16.3992862 35.5241141,14.738705 34.0892389,13.304032 C32.654357,11.8693523 30.9935446,10.7785926 29.1068017,10.0317528 C27.3691218,9.3439176 25.565834,9 23.6969384,9 C21.8280398,9 20.0247511,9.34391755 18.2870723,10.0317527 C16.4003234,10.7785953 14.7395104,11.8693548 13.3046331,13.3040312 C11.8697564,14.7387076 10.7788444,16.3992889 10.031897,18.2857753 C9.34396567,20.0232118 9,21.8262483 9,23.6948847 C9,25.5635189 9.34396567,27.3665545 10.031897,29.1039913 C10.7788435,30.9904769 11.8697555,32.6510584 13.3046331,34.0857359 C14.7395097,35.5204126 16.4003228,36.6111726 18.2870723,37.3580157 C20.0247452,38.04585 21.8280339,38.3897672 23.6969384,38.3897672 C25.5658414,38.3897672 27.3691292,38.04585 29.1068017,37.3580157 C30.993552,36.6111726 32.6543643,35.5204126 34.0892389,34.0857359 C35.5241192,32.6510562 36.6150325,30.9904747 37.3619786,29.1039913 Z M34.6289688,19.3675976 C35.1793148,20.7575468 35.4544877,22.1999755 35.4544877,23.6948836 C35.4544877,25.189791 35.1793148,26.6322204 34.6289688,28.0221718 C34.0314112,29.5313604 33.1586817,30.8598251 32.0107803,32.0075659 C30.862876,33.1553089 29.5342262,34.027917 28.0248308,34.6253904 C26.6346894,35.1756578 25.1920586,35.4507916 23.6969384,35.4507916 C22.2018167,35.4507916 20.7591859,35.1756578 19.369046,34.6253904 C17.8596467,34.0279126 16.530996,33.1553045 15.3830939,32.0075659 C14.2351917,30.8598236 13.3624622,29.5313589 12.7649054,28.0221718 C12.2145602,26.6322218 11.9393876,25.1897928 11.9393876,23.6948847 C11.9393876,22.1999751 12.2145602,20.7575454 12.7649054,19.3675955 C13.3624632,17.8584067 14.2351927,16.5299419 15.3830939,15.382201 C16.530995,14.2344608 17.8596457,13.3618534 19.369046,12.7643787 C20.7591896,12.2141105 22.2018204,11.9389764 23.6969384,11.9389764 C25.1920549,11.9389764 26.6346857,12.2141105 28.0248308,12.7643787 C29.5342291,13.3618516 30.8628789,14.2344592 32.0107803,15.3822014 C33.1586787,16.5299417 34.0314082,17.8584071 34.6289688,19.3675976 Z M31.8959634,26.9403467 C32.3087218,25.8978859 32.5151009,24.8160645 32.5151009,23.6948825 C32.5151009,22.5736998 32.3087218,21.4918784 31.8959634,20.4494183 C31.4477957,19.3175288 30.7932485,18.3211799 29.9323217,17.4603717 C29.0713942,16.5995649 28.0749059,15.9451092 26.9428566,15.4970046 C25.9002492,15.0843035 24.8182765,14.8779529 23.6969384,14.8779529 C22.5756002,14.8779529 21.4936275,15.0843035 20.4510201,15.4970046 C19.3189701,15.9451099 18.3224819,16.5995656 17.4615553,17.4603717 C16.6006288,18.3211778 15.9460816,19.3175267 15.4979135,20.4494183 C15.0851547,21.4918798 14.8787752,22.5737012 14.8787752,23.6948825 C14.8787752,24.8160638 15.0851547,25.8978852 15.4979135,26.9403467 C15.9460816,28.0722376 16.6006288,29.0685866 17.4615553,29.9293937 C18.3224846,30.7902015 19.3189729,31.4446571 20.4510201,31.8927606 C21.493626,32.3054613 22.5755988,32.5118116 23.6969384,32.5118116 C24.8182772,32.5118116 25.90025,32.3054613 26.9428566,31.8927606 C28.0749029,31.4446571 29.0713913,30.7902015 29.9323217,29.9293937 C30.79325,29.0685836 31.4477972,28.0722347 31.8959634,26.9403467 Z M29.1629558,21.531239 C29.438128,22.2262136 29.5757141,22.9474281 29.5757141,23.6948825 C29.5757141,24.4423362 29.438128,25.1635503 29.1629558,25.8585249 C28.8641773,26.6131203 28.427812,27.2773529 27.8538599,27.8512225 C27.2799099,28.4250944 26.6155845,28.8613987 25.8608835,29.1601353 C25.1658131,29.4352691 24.4444981,29.5728359 23.6969384,29.5728359 C22.9493794,29.5728359 22.228064,29.4352691 21.5329921,29.1601353 C20.7782934,28.8613987 20.1139681,28.4250944 19.5400163,27.8512225 C18.9660658,27.2773529 18.5297007,26.6131203 18.230921,25.8585249 C17.9557487,25.1635503 17.8181626,24.4423362 17.8181626,23.6948825 C17.8181626,22.9474281 17.9557487,22.2262136 18.230921,21.531239 C18.5297,20.776645 18.9660651,20.1124127 19.5400163,19.5385419 C20.1139673,18.9646717 20.7782926,18.5283676 21.5329921,18.2296298 C22.228064,17.954496 22.9493794,17.8169291 23.6969384,17.8169291 C24.4444966,17.8169291 25.1658117,17.954496 25.8608835,18.2296298 C26.6155845,18.5283676 27.2799099,18.9646717 27.8538599,19.5385419 C28.427812,20.1124134 28.8641773,20.7766458 29.1629558,21.531239 Z" id="形状"></path>
        </g>
    </g>
</svg>`, qc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>D6C9BE68-AB6B-5EBB-872D-44C0429DEAB5</title>
    <g id="weather-asset-visibility" stroke="none" fill="none" fill-rule="evenodd">
        <g id="commond_icon_settings_control_lock_close_40px" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M39.4481537,22.9619404 C34.891643,15.6539801 29.7297151,12 23.9623701,12 C18.1950272,12 13.0330989,15.6539801 8.47658509,22.9619404 C7.84113775,23.9811001 7.8411383,25.0002592 8.47658674,26.0194176 C13.0331037,33.3273395 18.1950315,36.9813005 23.9623701,36.9813005 C29.7297034,36.9813005 34.8916313,33.3273391 39.4481537,26.0194165 C40.0836,25.0002625 40.0836,23.9811038 39.4481537,22.9619404 Z M10.9872262,24.4906767 C14.963916,18.1228765 19.2889643,14.9389764 23.9623712,14.9389764 C28.6357791,14.9389764 32.9608258,18.1228761 36.9375115,24.4906756 C32.9608325,30.8584447 28.6357853,34.0423249 23.9623701,34.0423249 C19.2889611,34.0423249 14.9639132,30.8584421 10.9872262,24.4906767 Z M18.81854,24.4906502 C18.81854,27.3311661 21.1215549,29.6338581 23.9624671,29.6338581 C26.8033814,29.6338581 29.1063967,27.3311661 29.1063967,24.4906502 C29.1063967,21.6501336 26.8033814,19.3474413 23.9624671,19.3474413 C21.1215549,19.3474413 18.81854,21.6501336 18.81854,24.4906502 Z M21.7579264,24.4906502 C21.7579264,23.2732858 22.7449334,22.286418 23.9624671,22.286418 C25.1800029,22.286418 26.1670077,23.2732858 26.1670077,24.4906502 C26.1670077,25.7080136 25.1800029,26.6948825 23.9624671,26.6948825 C22.7449334,26.6948825 21.7579264,25.7080136 21.7579264,24.4906502 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Hc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>808D0C83-013B-5071-9FF2-0EC88D2D3280</title>
    <g id="functional-svg-0DC665B8-3664-494B-A5E6-EE61FF44C7BF" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="2.5" cx="15" cy="15" r="13.75"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="2.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, Fc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="32px" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>CF44BB44-1FE4-5D56-9FAE-23E83AC0224A</title>
    <defs>
        <path d="M32,32 L0,32 L0,0 L32,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="32" height="32"></rect>
    </defs>
    <g id="functional-svg-35ABACF6-B1E5-4057-9ED4-CC166C8D75DB" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/下一首" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M22.4000031,18.844444 L22.4000031,25.6 C22.4000031,25.6524027 22.4025716,25.7046792 22.4077087,25.7568296 C22.4128447,25.8089784 22.4205239,25.8607496 22.4307463,25.9121432 C22.4409697,25.9635389 22.4536876,26.0143099 22.4688999,26.064456 C22.4841116,26.1146016 22.5017436,26.1638805 22.5217959,26.2122928 C22.5418497,26.2607056 22.5642276,26.3080189 22.5889295,26.3542328 C22.6136319,26.4004477 22.6405393,26.44534 22.6696519,26.4889096 C22.6987644,26.5324808 22.7299425,26.5745203 22.7631863,26.615028 C22.7964305,26.6555352 22.8315788,26.6943155 22.8686311,26.7313688 C22.9056855,26.7684232 22.9444668,26.8035725 22.9849751,26.8368168 C23.0254807,26.8700595 23.0675185,26.9012371 23.1110887,26.9303496 C23.1546604,26.9594632 23.1995532,26.9863707 23.2457671,27.011072 C23.291982,27.0357749 23.3392956,27.0581523 23.3877079,27.078204 C23.4361207,27.0982584 23.4854004,27.1158915 23.5355471,27.1311032 C23.5856927,27.1463155 23.6364628,27.1590328 23.6878575,27.1692552 C23.7392527,27.1794797 23.7910257,27.1871595 23.8431767,27.1922944 C23.8953271,27.1974315 23.9476025,27.2 24.0000031,27.2 C24.0524057,27.2 24.1046817,27.1974315 24.1568311,27.1922944 C24.2089809,27.1871584 24.2607532,27.1794781 24.3121479,27.1692536 C24.3635431,27.1590323 24.4143135,27.1463155 24.4644591,27.1311032 C24.5146047,27.1158915 24.5638836,27.0982584 24.6122959,27.078204 C24.6607087,27.0581523 24.708022,27.0357749 24.7542359,27.011072 C24.8004519,26.9863707 24.8453441,26.9594632 24.8889127,26.9303496 C24.9324849,26.9012371 24.9745244,26.8700595 25.0150311,26.8368168 C25.0555393,26.8035725 25.0943196,26.7684232 25.1313719,26.7313688 C25.1684263,26.6943155 25.2035756,26.6555349 25.2368199,26.6150272 C25.2700636,26.57452 25.3012412,26.5324803 25.3303527,26.488908 C25.3594663,26.4453384 25.3863737,26.4004467 25.4110751,26.3542328 C25.435778,26.3080179 25.4581553,26.260704 25.4782071,26.2122912 C25.4982615,26.1638789 25.515894,26.1146 25.5311047,26.0644544 C25.546318,26.0143093 25.5590359,25.9635389 25.5692583,25.9121432 C25.5794828,25.8607496 25.5871625,25.8089779 25.5922975,25.756828 C25.5974345,25.7046787 25.6000046,25.6524027 25.6000046,25.6 L25.6000046,6.4 C25.6000046,6.34759808 25.5974351,6.29532229 25.5922991,6.24317264 C25.587162,6.19102293 25.5794812,6.13925053 25.5692567,6.08785544 C25.5590343,6.03646035 25.5463175,5.98569003 25.5311063,5.93554448 C25.5158945,5.88539888 25.4982615,5.83611952 25.4782071,5.7877064 C25.4581553,5.73929328 25.435778,5.69197952 25.4110751,5.64576512 C25.3863737,5.59955076 25.3594663,5.55465824 25.3303527,5.51108756 C25.3012412,5.46751695 25.2700636,5.42547801 25.2368199,5.38497076 C25.2035756,5.34446351 25.1684263,5.30568296 25.1313719,5.26862912 C25.0943196,5.23157534 25.0555399,5.19642673 25.0150327,5.16318328 C24.974526,5.12993982 24.9324865,5.09876159 24.8889143,5.0696486 C24.8453447,5.04053562 24.8004524,5.01362808 24.7542375,4.98892597 C24.7080225,4.96422384 24.6607087,4.9418461 24.6122959,4.92179274 C24.5638836,4.90173937 24.5146047,4.88410695 24.4644591,4.86889546 C24.4143135,4.85368397 24.3635431,4.84096667 24.3121479,4.83074355 C24.2607532,4.82052043 24.2089815,4.81284073 24.1568327,4.80770444 C24.1046823,4.80256815 24.0524057,4.8 24.0000031,4.8 C23.9476025,4.8 23.8953271,4.80256815 23.8431767,4.80770444 C23.7910257,4.81284073 23.7392527,4.82052043 23.6878575,4.83074355 C23.6364628,4.84096667 23.5856921,4.85368397 23.5355455,4.86889546 C23.4853999,4.88410695 23.4361207,4.90173937 23.3877079,4.92179274 C23.3392956,4.9418461 23.2919825,4.96422384 23.2457687,4.98892596 C23.1995537,5.01362808 23.1546609,5.04053562 23.1110903,5.0696486 C23.0675201,5.09876159 23.0254812,5.12993981 22.9849735,5.16318326 C22.9444663,5.19642672 22.9056855,5.23157534 22.8686311,5.26862912 C22.8315788,5.30568296 22.7964305,5.34446351 22.7631863,5.38497076 C22.7299425,5.42547805 22.6987644,5.46751699 22.6696519,5.51108761 C22.6405393,5.55465825 22.6136319,5.59955076 22.5889295,5.64576512 C22.5642276,5.69197952 22.5418497,5.73929328 22.5217959,5.7877064 C22.5017436,5.83611952 22.4841116,5.88539888 22.4688999,5.93554448 C22.4536876,5.98569003 22.4409697,6.03646035 22.4307463,6.08785544 C22.4205239,6.13925053 22.4128447,6.19102293 22.4077087,6.24317264 C22.4025716,6.29532229 22.4000031,6.34759808 22.4000031,6.4 L22.4000031,13.1555552 L10.4313721,6.06303312 C8.29824521,4.79895811 5.60000458,6.33642696 5.60000458,8.8159664 L5.60000458,23.1840336 C5.60000458,25.6635728 8.29824521,27.2010424 10.4313736,25.9369656 L22.4000031,18.844444 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, Qc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="32px" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A90E6D15-9A2F-5554-BC9B-0C77B9B60405</title>
    <defs>
        <path d="M32,32 L0,32 L0,0 L32,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="32" height="32"></rect>
    </defs>
    <g id="functional-svg-3A02D405-99C2-42DF-9CCA-B56804B457F3" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/下一首备份" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M5.39799142,21.6437721 C4.11826446,23.7766497 5.6546267,26.4901585 8.14196918,26.4901585 L25.6383499,26.4901585 C28.1256915,26.4901585 29.6620555,23.7766497 28.3823283,21.6437721 L19.6341371,7.0634557 C18.3912459,4.9919709 15.3890731,4.9919709 14.1461819,7.0634557 L5.39799142,21.6437721 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)" transform="translate(16.8902, 16) rotate(90) translate(-16.8902, -16)"></path>
            </g>
        </g>
    </g>
</svg>`, Yc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>128182DC-8379-545F-833E-9C2A787F275C</title>
    <defs>
        <path d="M80,80 L0,80 L0,0 L80,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="80" height="80"></rect>
    </defs>
    <g id="首页/dock/icon/首页" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M55,58 L25,58 C23.8954401,58 23,57.104599 23,56 L23,38 L22.359417,38 C20.5082541,38 19.650578,35.701677 21.04918,34.488947 L38.6546,19.22325 C39.4174,18.52975 40.5826,18.52975 41.3454,19.22325 L58.950821,34.488948 C60.349422,35.701677 59.491745,38 57.640583,38 L57,38 L57,56 C57,57.104599 56.104599,58 55,58 Z M42,54.000252 L53,54.000252 L53,34.31543 L40,23.4060497 L27,34.31543 L27,54.000252 L38,54.000252 L38,44.00025 C38,42.895679 38.89543,42.00025 40,42.00025 C41.10457,42.00025 42,42.895679 42,44.00025 L42,54.000252 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="nonzero" mask="url(#mask-3)"></path>
    </g>
</svg>`, Gc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>44154751-6296-5F7C-AE8B-4EF8E4A973FA</title>
    <g id="functional-svg-56EDA33C-1AED-4C50-B5A0-018B852EEAA1" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/首页/车模桌面/后尾门控制" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M10.032636,18.5483721 L10.1333743,18.6581758 C10.3871925,18.9242109 10.5712995,19.0843881 11.4759396,19.8252803 L18.6290165,25.0725938 L18.6414581,25.0817206 L18.6534158,25.091463 C20.4752668,26.5757935 21.1397165,27.6394657 21.1397165,29.2447524 C21.1397165,31.3412185 19.4260587,32.5 16.764395,32.5 L7.29066067,32.5 C6.48580101,32.5 5.83333333,31.8528262 5.83333333,31.0544968 C5.83333333,30.2561675 6.48580101,29.6089936 7.29066067,29.6089936 L16.764395,29.6089936 C17.3913035,29.6089936 17.8218161,29.5379174 18.0557734,29.4201666 C18.176483,29.3594134 18.1978436,29.3265895 18.1978436,29.2447524 C18.1978436,28.6454292 17.945435,28.271019 16.8208226,27.3524658 L9.66757598,22.1049467 L9.6547718,22.0955537 L9.6424806,22.0855091 C8.57824734,21.2158023 8.35595182,21.02202 7.98724338,20.6355647 C7.04648262,19.649523 6.63516166,18.6125741 6.63516166,17.2030304 C6.63516166,14.7043378 8.91473466,13.0201751 11.8819855,13.0201751 L14.8244306,13.0200781 C15.5065536,9.83863963 18.3941004,7.5 21.791693,7.5 L28.5896245,7.5 C29.4057635,7.5 30.0671171,8.15614172 30.0669255,8.9656589 L30.0665823,10.4153141 L32.7094603,10.4158351 C33.5143,10.4159938 34.1666667,11.063196 34.1666667,11.8615056 C34.1666667,12.6598548 33.514098,13.3070001 32.7092184,13.3068414 L30.0664395,13.3063204 L30.0664395,15.6241607 L32.7093544,15.6242259 C33.5142116,15.6242457 34.1666667,16.2714231 34.1666667,17.06975 C34.1666667,17.8680818 33.5141864,18.5152521 32.7093242,18.5152322 L30.0665823,18.5151671 L30.0669256,19.9656978 C30.0671171,20.7752149 29.4057634,21.4313567 28.5896245,21.4313567 L21.791693,21.4313567 C18.3940986,21.4313567 15.5065507,19.0927147 14.8244306,15.9112786 L11.8820057,15.9111815 C10.4706633,15.9111815 9.57703456,16.4964052 9.57703456,17.2030304 C9.57703456,17.8242163 9.68534713,18.1528329 10.032636,18.5483721 Z M21.791693,10.3910064 C19.5409397,10.3910064 17.6984151,12.1250109 17.6113927,14.3039916 L17.6081681,14.4673081 C17.608999,16.7146511 19.4797045,18.5403503 21.7916756,18.5403503 L27.1249116,18.5401991 L27.1249116,10.3910064 L21.791693,10.3910064 Z" id="形状"></path>
        </g>
    </g>
</svg>`, Vc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>E9A17D7A-097D-506B-8F9F-7B6A447E5E9F</title>
    <defs>
        <path d="M40,40 L0,40 L0,0 L40,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="40" height="40"></rect>
        <rect id="path-4" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="首页/dock/icon/箭头备份" stroke="none" fill="none" transform="translate(20, 20) scale(-1, 1) translate(-20, -20)" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <mask id="mask-5" fill="white">
            <use xlink:href="#path-4"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M25.1633609,7.27061493 C25.9444095,8.05166351 25.9444095,9.31799347 25.1633609,10.0990421 L15.2632931,19.9976829 L25.1633609,29.8980319 C25.9444095,30.6790805 25.9444095,31.9454105 25.1633609,32.7264591 C24.3823123,33.5075076 23.1159824,33.5075076 22.3349338,32.7264591 L11.0212253,21.4127506 C10.2812845,20.6728098 10.2423403,19.4973256 10.9043925,18.7115382 L11.0212253,18.5843234 L22.3349338,7.27061493 C23.1159824,6.48956634 24.3823123,6.48956634 25.1633609,7.27061493 Z" id="形状结合" fill-opacity="0.6" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" mask="url(#mask-5)"></path>
    </g>
</svg>`, Xc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>5944C1A4-2D63-51B1-9CE3-5D59DEB08843</title>
    <defs>
        <path d="M48,0 L48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
    </defs>
    <g id="icon/状态栏/无线充电/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <rect id="容器" fill-opacity="0" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" x="0" y="0" width="48" height="48"></rect>
        <path d="M18.2282987,25.0725933 C18.2282987,24.9239723 18.2945449,24.758838 18.4435988,24.5606767 L25.9956672,15.1149898 C26.1612827,14.9168285 26.3600214,14.8177479 26.55876,14.8177479 C26.7574986,14.8177479 26.9231142,14.9003151 27.039045,15.0654494 C27.1549759,15.2305838 27.1549759,15.4452585 27.0556066,15.6929601 L24.5382505,22.4304431 L29.2086085,22.4304431 C29.3742241,22.4304431 29.5067165,22.4799834 29.6060858,22.579064 C29.7220167,22.6781447 29.7717013,22.7937388 29.7717013,22.9423597 C29.7717013,23.0909806 29.7054551,23.256115 29.5564012,23.4377629 L22.0043328,32.8834498 C21.8387173,33.0816111 21.6565402,33.1972051 21.4578016,33.1806917 C21.2590629,33.1806917 21.0934474,33.0981245 20.9775165,32.9329901 C20.8615856,32.7678557 20.8615856,32.553181 20.9443934,32.3054794 L23.4617495,25.5679965 L18.7913915,25.5679965 C18.6257759,25.5679965 18.4932835,25.5184561 18.3939142,25.4193755 C18.2779833,25.3202949 18.2282987,25.2047008 18.2282987,25.0560799 L18.2282987,25.0725933 Z" id="闪电" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="nonzero"></path>
        <path d="M15.6753494,17.145068 C14.157392,18.9991114 13.2466038,21.3694998 13.2466038,23.9526142 C13.2466038,26.5597345 14.1743993,28.9501567 15.7178275,30.8117175 M32.300828,30.7891545 C33.8330738,28.9308599 34.7533962,26.5492134 34.7533962,23.9526142 C34.7533962,21.3870428 33.8549371,19.0313179 32.3554939,17.1829143" id="形状" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" stroke-linecap="round"></path>
        <path d="M10.4178486,12.8585237 C7.93970031,15.8842823 6.4527114,19.7531752 6.4527114,23.9693731 C6.4527114,28.2023087 7.95153011,32.0851765 10.4474094,35.1162183 M37.5675669,35.0980061 C40.0544644,32.0696302 41.5472886,28.1938355 41.5472886,23.9693731 C41.5472886,19.7648273 40.0685074,15.9056694 37.6026748,12.8836293" id="形状" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" stroke-linecap="round"></path>
    </g>
</svg>`, Kc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>1AE72C8E-5BAA-58AF-AF21-E55D1366D77A</title>
    <defs>
        <path d="M24,24 L0,24 L0,0 L24,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="24" height="24"></rect>
    </defs>
    <g id="functional-svg-7E594BFB-2DD2-42D3-BE0B-4C42557FE070" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/下拉" xlink:href="#path-1">
            <g id="Clipped">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M19.467815,10.1751502 C20.609686,8.998186 19.792529,7 18.169334,7 L5.8306508,7 C4.20750298,7 3.39033026,8.998186 4.53212327,10.1751502 L10.5572057,16.3858175 C11.3516273,17.204717 12.6483736,17.204717 13.4427948,16.3858175 L19.467815,10.1751502 Z" id="路径" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, Jc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>1054C99C-EF8E-5EB8-B086-B6D3347E87DE</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
        <rect id="path-4" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="icon/状态栏/电量/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <g id="Clipped" stroke-width="1" fill-rule="evenodd" mask="url(#mask-3)">
            <g transform="translate(4, 4)">
                <mask id="mask-5" fill="white">
                    <use xlink:href="#path-4"></use>
                </mask>
                <g id="矩形" stroke="none" fill="none"></g>
                <g id="编组" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" mask="url(#mask-5)">
                    <g transform="translate(3, 11)">
                        <rect id="矩形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" fill="none" x="0" y="0" width="31" height="18" rx="4"></rect>
                        <rect id="矩形" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" x="34" y="5" width="3" height="8" rx="1.5"></rect>
                        <path d="M3,4 L3,14 C3,14.552299 3.44775391,15 4,15 L17,15 L17,3 L4,3 C3.44775391,3 3,3.44771576 3,4 Z" id="路径" stroke="none" fill="color(display-p3 0.071 0.880 0.420)" fill-rule="evenodd"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, $c = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>9691E526-B76C-5ED7-B795-E6CA3A26F390</title>
    <defs>
        <path d="M48,0 L48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-AAF01DB1-486D-491A-B65D-CC16EAFA9DD1" stroke="none" fill="none">
        <g id="icon/状态栏/个人热点/默认_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <rect id="容器" fill-opacity="0" fill-rule="evenodd" x="0" y="0" width="48" height="48"></rect>
            <path d="M24.4545455,13.0909091 C28.7222003,13.0909091 32.1818182,16.5505269 32.1818182,20.8181818 C32.1818182,25.0858367 28.7222003,28.5454545 24.4545455,28.5454545 L20.1736542,28.5460408 C20.0030449,28.1247766 19.9090909,27.6642694 19.9090909,27.1818182 C19.9090909,26.6995789 20.0029624,26.2392644 20.1734294,25.8181508 L24.4545455,25.8181818 C27.2159692,25.8181818 29.4545455,23.5796056 29.4545455,20.8181818 C29.4545455,18.0567581 27.2159692,15.8181818 24.4545455,15.8181818 L15.3636364,15.8181818 C12.6022126,15.8181818 10.3636364,18.0567581 10.3636364,20.8181818 C10.3636364,23.3084005 12.1840948,25.3734284 14.5667761,25.7550299 C14.4926862,26.2186724 14.4545455,26.6957912 14.4545455,27.1818182 C14.4545455,27.6298961 14.4869627,28.0704026 14.5495797,28.5011202 C10.6645816,28.0963425 7.63636364,24.8109012 7.63636364,20.8181818 C7.63636364,16.5505269 11.0959815,13.0909091 15.3636364,13.0909091 L24.4545455,13.0909091 Z" id="形状结合" fill-rule="nonzero"></path>
            <path d="M27.8263891,19.4540662 C27.996971,19.8753014 28.0909091,20.3357714 28.0909091,20.8181818 C28.0909091,21.3006331 27.9969551,21.7611402 27.8263458,22.1824044 L23.5454545,22.1818182 C20.7840308,22.1818182 18.5454545,24.4203944 18.5454545,27.1818182 C18.5454545,29.9432419 20.7840308,32.1818182 23.5454545,32.1818182 L32.6363636,32.1818182 C35.3977874,32.1818182 37.6363636,29.9432419 37.6363636,27.1818182 C37.6363636,24.6915995 35.8159052,22.6265716 33.4332239,22.2449701 C33.5073684,21.780644 33.5454545,21.3038607 33.5454545,20.8181818 C33.5454545,20.369724 33.5129823,19.9288504 33.4502609,19.4977841 C37.3350798,19.9032902 40.3636364,23.1888756 40.3636364,27.1818182 C40.3636364,31.4494731 36.9040185,34.9090909 32.6363636,34.9090909 L23.5454545,34.9090909 C19.2777997,34.9090909 15.8181818,31.4494731 15.8181818,27.1818182 C15.8181818,22.9141633 19.2777997,19.4545455 23.5454545,19.4545455 Z" id="形状结合" fill-rule="nonzero"></path>
        </g>
    </g>
</svg>`, Wc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>0E9A0347-655F-57FB-A363-D2438BC9EB85</title>
    <defs>
        <path d="M44,44 L4,44 L4,4 L44,4 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="functional-svg-AE4351BB-7D2C-468F-8586-58626D7348D2" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/车模桌面/后尾门控制" xlink:href="#path-1">
            <g id="Clipped" transform="translate(4, 4)">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M10.117646,15.9999882 L10.117646,13.6000108 C10.117646,12.298643 10.3767409,11.052893 10.8949307,9.86276068 C11.3950876,8.71404173 12.1008184,7.69704765 13.0121232,6.81177842 C13.923428,5.92651022 14.9703233,5.24094247 16.1528091,4.75507515 C17.3779693,4.25169172 18.6603667,4 20,4 C21.3396362,4 22.6220337,4.25169111 23.8471938,4.75507332 C25.0296977,5.24094185 26.0765996,5.92651022 26.9878993,6.81177842 C27.8991957,7.69704765 28.6049226,8.71404173 29.10508,9.86276068 C29.6232898,11.052893 29.8823947,12.298643 29.8823947,13.6000108 L29.8823947,15.9999882 L30,15.9999886 C32.2091345,15.9999949 34,17.7908655 34,20 L34,32 C34,34.209139 32.209139,36 30,36 L10,36 C7.790861,36 6,34.209139 6,32 L6,20 C6,17.7908655 7.79086546,15.9999949 10,15.9999886 L10.117646,15.9999882 Z M13.4117695,15.9999882 L13.4117695,13.6000108 C13.4117695,11.8326994 14.0549858,10.3242045 15.3414186,9.07452621 C16.627851,7.82484905 18.180712,7.20001046 20.0000015,7.20001046 C21.819291,7.20001046 23.3721683,7.82484156 24.6586333,9.07452621 C25.9450318,10.3242045 26.588231,11.8326994 26.588231,13.6000108 L26.588231,15.9999882 L13.4117695,15.9999882 Z M30.7059361,31.8000467 L30.7059361,20.2000376 C30.7059361,19.6477528 30.2582209,19.2000376 29.7059361,19.2000376 L10.294116,19.2000376 C9.74183121,19.2000376 9.29411596,19.6477528 9.29411596,20.2000376 L9.29411596,31.8000467 C9.29411596,32.3523314 9.74183121,32.8000467 10.294116,32.8000467 L29.7059361,32.8000467 C30.2582209,32.8000467 30.7059361,32.3523314 30.7059361,31.8000467 Z M20.0000015,28.0000725 C21.3644686,28.0000725 22.4706257,26.9255199 22.4706257,25.6000364 C22.4706257,24.274552 21.3644686,23.1999994 20.0000015,23.1999994 C18.6355353,23.1999994 17.5293782,24.274552 17.5293782,25.6000364 C17.5293782,26.9255199 18.6355353,28.0000725 20.0000015,28.0000725 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, Ic = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="10px" height="80px" viewBox="0 0 10 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>DEF6FBDE-29A2-5303-9E53-C175A846E19B</title>
    <defs>
        <path d="M4,0 L6,0 C8.209139,0 10,1.790861 10,4 L10,76 C10,78.209139 8.209139,80 6,80 L4,80 C1.790861,80 0,78.209139 0,76 L0,4 C0,1.790861 1.790861,0 4,0 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A" stroke="none" fill="none" fill-opacity="0.3" fill-rule="evenodd" stroke-opacity="0.3" stroke-width="0.5">
        <g id="首页/分屏/分屏控制器" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)" stroke="color(display-p3 1.000 1.000 1.000)">
            <rect x="0.25" y="0.25" width="9.5" height="79.5" rx="4"></rect>
        </g>
    </g>
</svg>`, Pc = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C31F52CE-00B2-55AC-97F0-36D087C278FA</title>
    <defs>
        <path d="M40,19.3235956 L40,34.4444444 C40,36.4081236 38.4081236,38 36.4444444,38 L17.601056,38 C12.298544,38 8,33.8080889 8,28.6764667 L8,19.3235956 C8,14.1743178 12.282464,10 17.601056,10 L30.39888,10 C35.70144,10 40,14.19188 40,19.3235956 Z M17.601056,13.1111111 C14.055328,13.1111111 11.2,15.8871244 11.2,19.3235956 L11.2,28.6764667 C11.2,32.0960444 14.072192,34.8888889 17.601056,34.8888889 L35.9111111,34.8888889 C36.4020309,34.8888889 36.8,34.4909198 36.8,34 L36.8,19.3235956 C36.8,15.90394 33.92784,13.1111111 30.39888,13.1111111 Z M30.4,23.3333333 L30.4,24.6666667 C30.4,25.1575864 30.0020309,25.5555556 29.5111111,25.5555556 L28.0888889,25.5555556 C27.5979691,25.5555556 27.2,25.1575864 27.2,24.6666667 L27.2,23.3333333 C27.2,22.8424136 27.5979691,22.4444444 28.0888889,22.4444444 L29.5111111,22.4444444 C30.0020309,22.4444444 30.4,22.8424136 30.4,23.3333333 Z M20.8,23.3333333 L20.8,24.6666667 C20.8,25.1575864 20.4020309,25.5555556 19.9111111,25.5555556 L18.4888889,25.5555556 C17.9979691,25.5555556 17.6,25.1575864 17.6,24.6666667 L17.6,23.3333333 C17.6,22.8424136 17.9979691,22.4444444 18.4888889,22.4444444 L19.9111111,22.4444444 C20.4020309,22.4444444 20.8,22.8424136 20.8,23.3333333 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-C11B68B1-4C37-4B2A-8415-673BFE18A4A5" stroke="none" fill="none" fill-rule="nonzero">
        <g id="icon/状态栏/消息/默认_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M8,19.3235956 C8,14.1743178 12.282464,10 17.601056,10 L30.39888,10 C35.70144,10 40,14.19188 40,19.3235956 L40,34.4444444 C40,36.4081236 38.4081236,38 36.4444444,38 L17.601056,38 C12.298544,38 8,33.8080889 8,28.6764667 L8,19.3235956 Z M36.8,34 L36.8,19.3235956 C36.8,15.90394 33.92784,13.1111111 30.39888,13.1111111 L17.601056,13.1111111 C14.055328,13.1111111 11.2,15.8871244 11.2,19.3235956 L11.2,28.6764667 C11.2,32.0960444 14.072192,34.8888889 17.601056,34.8888889 L35.9111111,34.8888889 C36.4020309,34.8888889 36.8,34.4909198 36.8,34 Z M28.0888889,22.4444444 L29.5111111,22.4444444 C30.0020309,22.4444444 30.4,22.8424136 30.4,23.3333333 L30.4,24.6666667 C30.4,25.1575864 30.0020309,25.5555556 29.5111111,25.5555556 L28.0888889,25.5555556 C27.5979691,25.5555556 27.2,25.1575864 27.2,24.6666667 L27.2,23.3333333 C27.2,22.8424136 27.5979691,22.4444444 28.0888889,22.4444444 Z M18.4888889,22.4444444 L19.9111111,22.4444444 C20.4020309,22.4444444 20.8,22.8424136 20.8,23.3333333 L20.8,24.6666667 C20.8,25.1575864 20.4020309,25.5555556 19.9111111,25.5555556 L18.4888889,25.5555556 C17.9979691,25.5555556 17.6,25.1575864 17.6,24.6666667 L17.6,23.3333333 C17.6,22.8424136 17.9979691,22.4444444 18.4888889,22.4444444 Z" id="形状"></path>
        </g>
    </g>
</svg>`, eu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>F5C993C9-B90B-5F04-A3CD-01A46DD5E115</title>
    <defs>
        <path d="M23.7902842,20.0344306 C25.0469174,20.2100307 25.8070184,20.9673117 26.070587,22.3062735 C27.8966946,31.583124 31.2953479,38.4149186 36.2665469,42.8016572 L36.2662839,42.8019562 C36.3726059,42.8957789 36.4678702,42.9997339 36.5520769,43.1138212 C36.6362842,43.2279086 36.7075485,43.3495769 36.7658699,43.4788262 C36.8241912,43.6080762 36.8682669,43.7420142 36.8980969,43.8806402 C36.9279255,44.0192649 36.9428399,44.1594759 36.9428399,44.3012732 C36.9428399,44.3667626 36.9396295,44.4320949 36.9332089,44.4972702 C36.9267902,44.5624436 36.9171925,44.6271449 36.9044159,44.6913742 C36.8916405,44.7556056 36.8757472,44.8190559 36.8567359,44.8817252 C36.8377259,44.9443946 36.8156895,45.0059809 36.7906269,45.0664842 C36.7655655,45.1269909 36.7375995,45.1861226 36.7067289,45.2438792 C36.6758562,45.3016352 36.6422282,45.3577386 36.6058449,45.4121892 C36.5694615,45.4666446 36.5304965,45.5191839 36.4889499,45.5698072 C36.4474052,45.6204306 36.4034782,45.6688956 36.3571689,45.7152022 C36.3108609,45.7615116 36.2623945,45.8054392 36.2117699,45.8469852 C36.1611465,45.8885312 36.1086082,45.9274952 36.0541549,45.9638772 C35.9997035,46.0002612 35.9435992,46.0338889 35.8858419,46.0647602 C35.8280865,46.0956316 35.7689562,46.1235979 35.7084509,46.1486592 C35.6479475,46.1737226 35.5863612,46.1957599 35.5236919,46.2147712 C35.4610225,46.2337826 35.3975722,46.2496752 35.3333409,46.2624492 C35.2691102,46.2752259 35.2044082,46.2848242 35.1392349,46.2912442 C35.0740609,46.2976636 35.0087289,46.3008732 34.9432389,46.3008732 C34.8224295,46.3008719 34.7026045,46.2900119 34.5837639,46.2682932 C34.4649232,46.2465752 34.3490032,46.2143526 34.2360039,46.1716252 C34.1230032,46.1288952 34.0147642,46.0763572 33.9112869,46.0140112 C33.8078089,45.9516652 33.7107785,45.8805256 33.6201959,45.8005922 L33.6199299,45.8008942 C28.7167025,41.4741336 25.1878323,35.1963411 23.0333193,26.9675169 C22.9090893,27.2383891 22.7869027,27.5013996 22.6667593,27.7565484 C22.4260274,28.2677907 22.3499855,28.7811306 22.4386337,29.296568 C24.2861615,40.0389402 26.5901789,47.6358142 29.3506859,52.0871902 C38.7324165,44.7154002 48.7478229,43.3026566 59.3969049,47.8489592 C60.3741969,48.2661852 61.0484712,48.9747266 61.4197279,49.9745832 C61.7822792,50.9509912 61.7464845,51.9145766 61.3123439,52.8653392 L59.6673939,56.4677712 C58.9892779,57.9528379 57.8377642,58.6953712 56.2128529,58.6953712 L31.2505489,58.6953712 C30.2420035,58.6953712 29.3862932,58.3536216 28.6834181,57.6701222 C24.3414641,53.4478629 20.9458282,44.2160069 18.4965104,29.9745541 C18.2654665,28.6311621 18.4492584,27.323813 19.0478862,26.052507 C19.6303943,24.8154331 20.2659347,23.3788126 20.9545074,21.7426455 C21.5121536,20.4175821 22.4574126,19.8481771 23.7902842,20.0344306 Z M32.5238519,54.6953712 L56.0794379,54.6953712 L57.5744029,51.4214042 C48.7399062,47.7366176 40.3897225,48.8279399 32.5238519,54.6953712 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-C626371D-5590-4361-A7E6-47CA6EA72606" stroke="none" fill="none" fill-rule="evenodd">
        <g id="首页/dock/icon/座椅" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M32.5238519,54.6953712 L56.0794379,54.6953712 L57.5744029,51.4214042 C48.7399062,47.7366176 40.3897225,48.8279399 32.5238519,54.6953712 Z M29.3506859,52.0871902 C38.7324165,44.7154002 48.7478229,43.3026566 59.3969049,47.8489592 C60.3741969,48.2661852 61.0484712,48.9747266 61.4197279,49.9745832 C61.7822792,50.9509912 61.7464845,51.9145766 61.3123439,52.8653392 L59.6673939,56.4677712 C58.9892779,57.9528379 57.8377642,58.6953712 56.2128529,58.6953712 L31.2505489,58.6953712 C30.2420035,58.6953712 29.3862932,58.3536216 28.6834181,57.6701222 C24.3414641,53.4478629 20.9458282,44.2160069 18.4965104,29.9745541 C18.2654665,28.6311621 18.4492584,27.323813 19.0478862,26.052507 C19.6303943,24.8154331 20.2659347,23.3788126 20.9545074,21.7426455 C21.5121536,20.4175821 22.4574126,19.8481771 23.7902842,20.0344306 C25.0469174,20.2100307 25.8070184,20.9673117 26.070587,22.3062735 C27.8966946,31.583124 31.2953479,38.4149186 36.2665469,42.8016572 L36.2662839,42.8019562 C36.3726059,42.8957789 36.4678702,42.9997339 36.5520769,43.1138212 C36.6362842,43.2279086 36.7075485,43.3495769 36.7658699,43.4788262 C36.8241912,43.6080762 36.8682669,43.7420142 36.8980969,43.8806402 C36.9279255,44.0192649 36.9428399,44.1594759 36.9428399,44.3012732 C36.9428399,44.3667626 36.9396295,44.4320949 36.9332089,44.4972702 C36.9267902,44.5624436 36.9171925,44.6271449 36.9044159,44.6913742 C36.8916405,44.7556056 36.8757472,44.8190559 36.8567359,44.8817252 C36.8377259,44.9443946 36.8156895,45.0059809 36.7906269,45.0664842 C36.7655655,45.1269909 36.7375995,45.1861226 36.7067289,45.2438792 C36.6758562,45.3016352 36.6422282,45.3577386 36.6058449,45.4121892 C36.5694615,45.4666446 36.5304965,45.5191839 36.4889499,45.5698072 C36.4474052,45.6204306 36.4034782,45.6688956 36.3571689,45.7152022 C36.3108609,45.7615116 36.2623945,45.8054392 36.2117699,45.8469852 C36.1611465,45.8885312 36.1086082,45.9274952 36.0541549,45.9638772 C35.9997035,46.0002612 35.9435992,46.0338889 35.8858419,46.0647602 C35.8280865,46.0956316 35.7689562,46.1235979 35.7084509,46.1486592 C35.6479475,46.1737226 35.5863612,46.1957599 35.5236919,46.2147712 C35.4610225,46.2337826 35.3975722,46.2496752 35.3333409,46.2624492 C35.2691102,46.2752259 35.2044082,46.2848242 35.1392349,46.2912442 C35.0740609,46.2976636 35.0087289,46.3008732 34.9432389,46.3008732 C34.8224295,46.3008719 34.7026045,46.2900119 34.5837639,46.2682932 C34.4649232,46.2465752 34.3490032,46.2143526 34.2360039,46.1716252 C34.1230032,46.1288952 34.0147642,46.0763572 33.9112869,46.0140112 C33.8078089,45.9516652 33.7107785,45.8805256 33.6201959,45.8005922 L33.6199299,45.8008942 C28.7167025,41.4741336 25.1878323,35.1963411 23.0333193,26.9675169 C22.9090893,27.2383891 22.7869027,27.5013996 22.6667593,27.7565484 C22.4260274,28.2677907 22.3499855,28.7811306 22.4386337,29.296568 C24.2861615,40.0389402 26.5901789,47.6358142 29.3506859,52.0871902 Z" id="形状"></path>
        </g>
    </g>
</svg>`, tu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="80px" height="80px" viewBox="0 0 80 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>C1DA117C-0A28-5DAD-B89E-DF67EFC585E7</title>
    <defs>
        <path d="M41.332853,21.1900238 C42.729999,21.8938023 43.428572,23.0278878 43.428572,24.5922804 L43.428572,55.407722 C43.428572,56.9721147 42.729999,58.1062 41.332853,58.809978 C39.935705,59.5137593 38.6085923,59.4000637 37.351515,58.468891 L26.5185089,50.444443 L22.4285722,50.444443 C20.3772292,50.444443 18.626298,49.719183 17.1757785,48.268663 C15.7252595,46.818145 15,45.0672143 15,43.015871 L15,36.984129 C15,34.9327857 15.7252592,33.1818547 17.1757781,31.731336 C18.6262972,30.2808162 20.3772286,29.5555563 22.4285722,29.5555563 L26.5185108,29.5555563 L37.351515,21.5311089 C38.6085937,20.5999398 39.9357063,20.4862448 41.332853,21.1900238 Z M28.728937,32.89607 C28.1353997,33.3357273 27.4693116,33.555556 26.7306728,33.555556 L22.4285722,33.555556 C21.481798,33.555556 20.6736758,33.8902913 20.0042055,34.559762 C19.3347351,35.2292327 19,36.037355 19,36.984129 L19,43.015871 C19,45.3015857 20.1428574,46.444443 22.4285722,46.444443 L26.7306728,46.444443 C27.4693116,46.444443 28.1353997,46.664272 28.728937,47.10393 L39.428572,55.029591 L39.428572,24.9704142 Z M52.781838,28.9238635 C52.847025,28.9302838 52.9117402,28.9398832 52.9759836,28.9526616 C53.0402275,28.9654405 53.1036907,28.9813373 53.1663731,29.0003521 C53.229055,29.0193665 53.2906539,29.0414066 53.3511695,29.0664725 C53.4116866,29.0915399 53.4708292,29.1195124 53.5285972,29.1503901 C53.5863653,29.1812677 53.6424808,29.214902 53.6969438,29.2512928 C53.7514077,29.2876846 53.8039568,29.3266577 53.8545911,29.3682122 C53.9052259,29.4097672 53.9537015,29.4537029 54.000018,29.5000193 C55.3924083,30.8924096 56.4653861,32.4982195 57.2189496,34.3174508 C57.9725163,36.1366855 58.3493078,38.0308593 58.3493242,39.9999722 C58.3493456,41.9690876 57.972591,43.8632546 57.2190605,45.6824733 C56.4655323,47.5016934 55.3925853,49.1074836 54.0002223,50.4998466 C53.9539049,50.546164 53.9054301,50.590101 53.8547952,50.6316548 C53.8041607,50.6732082 53.7516115,50.7121804 53.6971478,50.7485714 C53.642685,50.7849633 53.5865695,50.8185976 53.5288013,50.8494741 C53.4710339,50.8803525 53.4118911,50.9083242 53.3513726,50.9333893 C53.290857,50.9584562 53.2292581,50.9804972 53.1665759,50.9995123 C53.1038947,51.0185264 53.0404318,51.0344221 52.9761874,51.0471995 C52.9119439,51.0599807 52.8472286,51.0695814 52.7820414,51.0760014 C52.7168541,51.0824205 52.6515092,51.0856296 52.5860066,51.0856287 C52.520505,51.0856306 52.4551603,51.0824217 52.3899726,51.0760021 C52.3247858,51.0695825 52.26007,51.0599824 52.1958251,51.0472017 C52.1315816,51.0344242 52.0681195,51.0185282 52.0054387,50.9995137 C51.9427556,50.9804996 51.8811562,50.9584581 51.8206406,50.9333893 C51.760125,50.9083252 51.7009826,50.8803539 51.6432134,50.8494755 C51.5854461,50.818598 51.5293303,50.7849626 51.4748661,50.7485693 C51.4204038,50.7121797 51.3678549,50.6732077 51.3172195,50.6316534 C51.2665873,50.5900986 51.2181123,50.5461623 51.1717945,50.4998445 C51.1254785,50.4535285 51.0815429,50.4050533 51.0399877,50.3544188 C50.9984319,50.3037838 50.959459,50.251234 50.923069,50.1967693 C50.8866784,50.1423079 50.8530444,50.0861931 50.822167,50.0284249 C50.79129,49.9706561 50.763318,49.911513 50.7382511,49.8509955 C50.7131841,49.7904808 50.6911436,49.7288819 50.6721295,49.6661988 C50.6531135,49.6035176 50.6372166,49.5400545 50.6244387,49.4758096 C50.6116599,49.4115685 50.6020602,49.3468541 50.5956397,49.2816664 C50.589221,49.2164796 50.5860112,49.151134 50.5860103,49.0856295 C50.5860103,49.0201278 50.5892201,48.9547836 50.5956397,48.8895969 C50.6020611,48.8244092 50.611661,48.7596931 50.6244394,48.6954487 C50.6372187,48.6312052 50.6531154,48.5677424 50.6721295,48.5050602 C50.6911446,48.442378 50.7131851,48.3807786 50.7382511,48.3202621 C50.7633185,48.2597469 50.7912909,48.2006052 50.8221684,48.142837 C50.8530454,48.0850682 50.8866796,48.0289518 50.9230711,47.9744876 C50.9594626,47.9200253 50.9984355,47.8674773 51.0399898,47.8168438 C51.0815446,47.7662098 51.1254806,47.717734 51.171798,47.6714167 C52.1890791,46.6541375 52.9729894,45.4809215 53.5235291,44.1517687 C54.0740752,42.8226093 54.3493406,41.4386915 54.3493253,40.0000152 C54.3493119,38.5613265 54.0740173,37.1773913 53.5234414,35.8482097 C52.972865,34.5190238 52.1889148,33.3457704 51.1715909,32.3284464 C51.1252758,32.2821314 51.0813398,32.2336556 51.0397842,32.1830206 C50.9982302,32.1323867 50.9592574,32.0798377 50.9228657,32.0253737 C50.8864748,31.9709109 50.8528405,31.9147954 50.8219627,31.8570274 C50.7910851,31.7992593 50.7631126,31.7401167 50.7380453,31.6795996 C50.7129787,31.6190836 50.6909382,31.5574847 50.6719237,31.4948029 C50.6529095,31.4321209 50.6370129,31.3686579 50.624234,31.304414 C50.611455,31.2401703 50.6018551,31.1754547 50.5954343,31.1102672 C50.5890144,31.0450807 50.5858042,30.979736 50.5858037,30.9142329 C50.5858041,30.848731 50.589014,30.7833861 50.5954337,30.7181983 C50.6018538,30.6530111 50.6114533,30.5882954 50.6242323,30.5240513 C50.6370115,30.4598079 50.6529081,30.3963452 50.6719221,30.3336631 C50.6909364,30.2709807 50.7129768,30.2093814 50.7380435,30.1488651 C50.7631106,30.0883493 50.7910833,30.0292078 50.8219618,29.9714405 C50.8528387,29.9136718 50.8864726,29.8575557 50.9228636,29.803092 C50.9592554,29.7486294 50.9982283,29.6960809 51.0397824,29.6454467 C51.081337,29.5948128 51.125273,29.5463372 51.1715909,29.5000193 C51.2179074,29.4537027 51.2663832,29.4097671 51.3170175,29.368213 C51.3676513,29.3266584 51.4201997,29.2876851 51.4746624,29.2512932 C51.529126,29.2149023 51.5852419,29.1812681 51.6430102,29.1503907 C51.700778,29.1195127 51.7599198,29.0915402 51.8204357,29.0664729 C51.8809521,29.0414062 51.9425511,29.0193655 52.0052328,29.000351 C52.0679155,28.9813373 52.1313786,28.9654408 52.1956221,28.9526615 C52.259866,28.9398827 52.3245813,28.930283 52.3897682,28.9238624 C52.454956,28.9174428 52.5203009,28.9142327 52.585803,28.9142323 C52.6513055,28.9142323 52.7166505,28.9174428 52.781838,28.9238635 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="首页/dock/icon/声音" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="编组" transform="translate(15, 20.7356)">
                <path d="M11.5185089,29.7088418 L22.351515,37.7332898 C23.6085923,38.6644625 24.935705,38.7781581 26.332853,38.0743768 C27.729999,37.3705988 28.428572,36.2365135 28.428572,34.6721208 L28.428572,3.85667919 C28.428572,2.29228659 27.729999,1.15820105 26.332853,0.454422571 C24.9357063,-0.249356409 23.6085937,-0.135661383 22.351515,0.795507651 L11.5185108,8.81995509 L7.4285722,8.81995509 C5.3772286,8.81995509 3.62629725,9.54521499 2.17577815,10.9957348 C0.72525925,12.4462535 0,14.1971845 0,16.2485278 L0,22.2802698 C0,24.3316131 0.725259503,26.0825438 2.17577851,27.5330618 C3.62629797,28.9835818 5.3772292,29.7088418 7.4285722,29.7088418 L11.5185089,29.7088418 Z M24.428572,34.2939898 L13.728937,26.3683288 C13.1353997,25.9286708 12.4693116,25.7088418 11.7306728,25.7088418 L7.4285722,25.7088418 C5.1428574,25.7088418 4,24.5659845 4,22.2802698 L4,16.2485278 C4,15.3017538 4.3347351,14.4936315 5.0042055,13.8241608 C5.67367577,13.1546901 6.481798,12.8199548 7.4285722,12.8199548 L11.7306728,12.8199548 C12.4693116,12.8199548 13.1353997,12.6001261 13.728937,12.1604688 L24.428572,4.23481299 L24.428572,34.2939898 Z" id="形状"></path>
                <g transform="translate(37.5859, 19.2643) rotate(45) translate(-37.5859, -19.2643)translate(29.1613, 10.8398)" id="路径">
                    <path d="M12.8492648,14.8489718 C12.8492661,13.4103205 12.5739855,12.0264232 12.0234228,10.6972799 C11.4728601,9.36812735 10.6889245,8.19490764 9.67161583,7.17762072 C8.65429985,6.16032367 7.48104721,5.37639642 6.15185789,4.82583896 C4.82266525,4.27527897 3.43871327,4 2,4 C1.93450063,4 1.86915563,3.99678991 1.80396697,3.99036978 C1.7387803,3.98394931 1.67406464,3.97434954 1.60981997,3.96157048 C1.54557664,3.94879168 1.48211397,3.93289511 1.41943198,3.91388078 C1.35674998,3.89486638 1.29515031,3.87282578 1.23463298,3.84775898 C1.17411698,3.82269245 1.11497498,3.79472045 1.05720698,3.76384298 C0.999438983,3.73296525 0.943323317,3.69933075 0.888859985,3.66293948 C0.834396652,3.62654842 0.781847653,3.58757572 0.731212987,3.54602139 C0.680579655,3.50446712 0.632103989,3.46053135 0.58578599,3.41421409 C0.539469324,3.36789696 0.495533325,3.31942136 0.453977992,3.26878729 C0.412423326,3.21815322 0.373450327,3.16560443 0.337058994,3.11114089 C0.300668328,3.05667769 0.267033995,3.00056216 0.236155996,2.9427943 C0.205277996,2.8850261 0.177305664,2.82588383 0.152238997,2.7653675 C0.127172998,2.7048513 0.105133332,2.6432522 0.0861199985,2.5805702 C0.0671046655,2.51788834 0.0512073325,2.45442544 0.0384279993,2.39018151 C0.0256499996,2.32593771 0.0160506664,2.26122231 0.00962999984,2.19603531 C0.00320999995,2.13084818 0,2.06550338 0,2 C0,1.93449845 0.00321033328,1.86915371 0.00963099984,1.80396672 C0.0160509997,1.73877958 0.0256499996,1.67406405 0.0384279993,1.60982012 C0.0512073325,1.54557625 0.0671043322,1.48211335 0.0861189985,1.41943142 C0.105132998,1.35674942 0.127172998,1.29515022 0.152238997,1.23463383 C0.177305664,1.17411743 0.205277663,1.11497523 0.236154996,1.05720723 C0.267033662,0.999439189 0.300668328,0.943323497 0.337058994,0.888860151 C0.373450327,0.834396885 0.412422993,0.7818482 0.453976992,0.731214094 C0.495532325,0.680579988 0.539468324,0.632104306 0.58578499,0.585787046 C0.632102323,0.539469787 0.680578322,0.495533991 0.731212987,0.453979659 C0.781846987,0.412425313 0.834395319,0.37345251 0.888857985,0.337061251 C0.943321317,0.300670011 0.999437316,0.267035558 1.05720598,0.236157892 C1.11497398,0.205280219 1.17411565,0.177308013 1.23463098,0.152241274 C1.29514831,0.127174541 1.35674798,0.10513398 1.41942998,0.0861195909 C1.48211197,0.0671052005 1.54557464,0.0512085428 1.60981797,0.0384296177 C1.67406264,0.0256506932 1.73877864,0.0160510337 1.80396597,0.00963063896 C1.86915397,0.00321024422 1.93449863,0 2,0 C3.96913727,0 5.86332623,0.376769168 7.68256687,1.13031013 C9.50181217,1.88385118 11.1076271,2.95680246 12.5000118,4.34916397 C13.8924018,5.74152368 14.9653744,7.34730775 15.7189297,9.16651619 C16.4724877,10.985724 16.8492647,12.8798772 16.8492647,14.8489758 C16.8492647,14.9144785 16.846056,14.9798235 16.8396347,15.0450108 C16.8332134,15.1101975 16.823613,15.1749128 16.8108337,15.2391568 C16.7980557,15.3034008 16.782159,15.3668634 16.7631437,15.4295448 C16.7441304,15.4922268 16.722089,15.5538261 16.6970197,15.6143428 C16.6719537,15.6748588 16.643982,15.7340011 16.6131047,15.7917698 C16.5822274,15.8495371 16.5485924,15.9056521 16.5121997,15.9601148 C16.4758104,16.0145794 16.4368384,16.0671288 16.3952837,16.1177628 C16.3537284,16.1683961 16.3097917,16.2168711 16.2634737,16.2631878 C16.2171584,16.3095058 16.1686837,16.3534424 16.1180497,16.3949978 C16.0674164,16.4365524 16.0148671,16.4755251 15.9604017,16.5119158 C15.9059397,16.5483078 15.8498251,16.5819421 15.7920577,16.6128188 C15.7342891,16.6436974 15.6751461,16.6716691 15.6146287,16.6967338 C15.5541147,16.7218018 15.4925161,16.7438431 15.4298327,16.7628578 C15.3671514,16.7818718 15.3036877,16.7977678 15.2394417,16.8105458 C15.1751997,16.8233251 15.1104847,16.8329254 15.0452967,16.8393468 C14.9801107,16.8457654 14.9147661,16.8489748 14.8492627,16.8489748 C14.7837621,16.8489748 14.7184177,16.8457648 14.6532297,16.8393448 C14.5880411,16.8329248 14.5233248,16.8233244 14.4590808,16.8105438 C14.3948388,16.7977658 14.3313768,16.7818694 14.2686948,16.7628548 C14.2060128,16.7438394 14.1444131,16.7217981 14.0838958,16.6967308 C14.0233804,16.6716654 13.9642384,16.6436934 13.9064698,16.6128148 C13.8487011,16.5819388 13.7925851,16.5483044 13.7381218,16.5119118 C13.6836604,16.4755224 13.6311124,16.4365504 13.5804778,16.3949958 C13.5298451,16.3534404 13.4813691,16.3095038 13.4350498,16.2631858 C13.3887331,16.2168691 13.3447974,16.1683941 13.3032428,16.1177608 C13.2616888,16.0671254 13.2227158,16.0145761 13.1863238,15.9601128 C13.1499331,15.9056494 13.1162988,15.8495338 13.0854208,15.7917658 C13.0545434,15.7339971 13.0265711,15.6748548 13.0015038,15.6143388 C12.9764384,15.5538228 12.9543984,15.4922238 12.9353838,15.4295418 C12.9163684,15.3668598 12.9004711,15.3033965 12.8876918,15.2391518 C12.8749138,15.1749085 12.8653148,15.1101935 12.8588948,15.0450068 C12.8524748,14.9798195 12.8492648,14.9144745 12.8492648,14.8489718 Z"></path>
                </g>
            </g>
        </g>
    </g>
</svg>`, au = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>FD4E7427-3D95-551D-A84C-C42722139D73</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
    </defs>
    <g id="icon/状态栏/桌面切换/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <g id="编组" stroke-width="1" fill-rule="evenodd" mask="url(#mask-3)">
            <g transform="translate(6.667, 7.5)">
                <rect id="矩形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" fill="none" x="0" y="8.5" width="24" height="19" rx="3"></rect>
                <path d="M27,19 L24,19 L24,22 L27,22 C28.24264,22 29.3033,21.56066 30.18198,20.68198 C31.06066,19.8033 31.5,18.74264 31.5,17.5 L31.5,4.5 C31.5,3.25735973 31.06066,2.19669961 30.18198,1.31801963 C29.3033,0.439339877 28.24264,0 27,0 L9,0 C7.75735927,0 6.6966991,0.439339877 5.81801951,1.31801963 C4.93933977,2.19669948 4.5,3.25735977 4.5,4.5 L4.5,8.5 L7.5,8.5 L7.5,4.5 C7.5,3.5 8,3 9,3 L27,3 C28,3 28.5,3.5 28.5,4.5 L28.5,17.5 C28.5,18.5 28,19 27,19 Z" id="路径" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
                <path d="M14.852107,18.3278134 L22.999807,25.6178617 L25.000191,23.3821383 L16.852491,16.0920894 C16.1812083,15.491468 15.3951983,15.1942774 14.494461,15.2004215 C13.5937243,15.2067581 12.8119077,15.5148104 12.149011,16.1246748 L0.9844152,26.396104 L3.0155848,28.603897 L14.18018,18.3324687 C14.4027467,18.1277066 14.6267223,18.1261548 14.852107,18.3278134 Z" id="路径" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd"></path>
                <circle id="椭圆形" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" cx="7" cy="14.5" r="2"></circle>
                <path d="M19.5628741,25.0684618 C19.1279299,25.2135519 18.889313,25.6788114 19.0505602,26.1080221 C21.2102663,31.8565497 25.2066347,34.960431 30.1562206,36.02493 C30.4127206,36.080029 30.6811146,36.104032 30.9434136,36.104032 L36.1849136,36.104032 C36.5547176,36.104032 36.7399136,35.65693 36.4784166,35.395432 L31.2541206,30.1711402 C30.9926156,29.9096427 30.5455176,30.0948501 30.5455176,30.4646506 L30.5455176,32.6904306 C26.5494744,31.6456108 23.7694984,29.101918 22.2055894,25.0593523 C22.0401689,24.6317323 21.5728761,24.3979906 21.1379396,24.5430712 L19.5628741,25.0684618 Z" id="路径" stroke="none" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" transform="translate(27.8004, 30.302) scale(-1, 1) translate(-27.8004, -30.302)"></path>
            </g>
        </g>
    </g>
</svg>`, lu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>EDE64869-8CBC-5AC1-B60D-860F2DF3C1EE</title>
    <defs>
        <path d="M48,0 L48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
    </defs>
    <g id="functional-svg-E9F2086B-1BFB-4DA4-8461-E200A0360D10" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/状态栏/wifi/4格_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="icon/statusbar_wlan_56">
                <rect id="容器" fill-opacity="0" x="0" y="0" width="48" height="48"></rect>
                <path d="M23.7857143,30 C24.9115513,30 25.9042999,30.2661769 26.7639601,30.7985307 C27.1317782,31.0263061 27.1964392,31.53208 26.8997522,31.8469587 L24.2921748,34.6144228 C24.0219127,34.9012563 23.5660615,34.9017908 23.2951276,34.6155917 L20.6741662,31.8469587 C20.3758528,31.5318375 20.4446134,31.0224975 20.8138625,30.7945776 C21.6720501,30.2648592 22.6626674,30 23.7857143,30 Z M23.79427,24 C26.4240246,24 28.8564579,24.8082532 30.7733192,26.1686115 C31.1310572,26.4229535 31.1889668,26.9269151 30.8981504,27.2499216 L29.6423184,28.64476 C29.3582343,28.9602889 28.8881885,29.0238933 28.5342539,28.7893884 C28.5178068,28.7784911 28.5020233,28.7681861 28.4869034,28.7584734 C27.1933877,27.9275479 25.571023,27.4285714 23.79427,27.4285714 C22.0275568,27.4285714 20.4134921,27.9219248 19.1235956,28.7444195 C19.1007085,28.7590133 19.0763597,28.7749164 19.0505491,28.7921289 C18.697818,29.0273569 18.229903,28.9598415 17.9462217,28.64476 L16.7173003,27.279811 C16.4134309,26.9423067 16.46634,26.4151668 16.8372054,26.1530511 C18.7537468,24.8010718 21.1762243,24 23.79427,24 Z M23.79427,18 C27.9233758,18 31.718092,19.3887639 34.6818402,21.7052548 C35.0679523,22.0074221 35.1123846,22.5677787 34.7875725,22.9287433 L33.6228622,24.2230892 C33.3240248,24.5551881 32.8200014,24.599357 32.4667358,24.3258668 C32.4468433,24.3104665 32.4279172,24.2959563 32.4099574,24.2823363 C30.0581843,22.4988386 27.0629546,21.4285714 23.79427,21.4285714 C20.5270008,21.4285714 17.5329496,22.497912 15.181638,24.2800199 C15.1635943,24.2936956 15.1445802,24.3082654 15.1245956,24.3237295 C14.7707116,24.5975644 14.2649835,24.5557085 13.9656779,24.2230892 L12.8099269,22.9386998 C12.4806015,22.5727196 12.5228385,22.0053113 12.9107332,21.7021044 C15.8770878,19.3863352 19.6687765,18 23.79427,18 Z M23.79427,12 C29.4390761,12 34.6167141,13.947644 38.6366791,17.1859753 C38.646503,17.1938891 38.6704363,17.2137634 38.708479,17.2455982 C39.0792854,17.5558954 39.1244119,18.1105659 38.8009538,18.4699495 L37.6451384,19.7541377 C37.3406858,20.0924048 36.8248579,20.1316292 36.4716317,19.8446671 C36.4334413,19.813641 36.3982051,19.7853292 36.3659233,19.7597316 C32.955674,17.0556021 28.5761829,15.4285714 23.79427,15.4285714 C19.0121039,15.4285714 14.6324022,17.0557745 11.2220749,19.7601612 C11.1898567,19.7857102 11.1546896,19.8139679 11.1165736,19.8449343 C10.763438,20.13183 10.2486396,20.0915679 9.94425986,19.7533862 L8.78843502,18.4692048 C8.46182684,18.1063262 8.51104586,17.5456254 8.88919321,17.2368239 C8.91131536,17.2187585 8.93233521,17.2017038 8.95225277,17.1856597 C12.9721624,13.9475175 18.1496473,12 23.79427,12 Z" id="形状备份-6" fill-rule="nonzero"></path>
            </g>
        </g>
    </g>
</svg>`, nu = `<?xml version='1.0' encoding='UTF-8'?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="48px" height="48px" viewBox="0 0 48 48" version="1.1">
    <title>DB638D8F-1604-5F4F-9B7C-457880BD01C8</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1" />
    </defs>
    <g id="functional-svg-ED812415-BFAD-4A52-B2BE-2ED601289075" stroke="none" fill="none" fill-rule="evenodd">
        <g id="icon/状态栏/移动数据/5G_5格_48px" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <rect id="容器" fill-opacity="0" x="0" y="0" width="48" height="48" />
            <g id="icon" stroke-width="1" transform="translate(6.8571, 10.2857)">
                <rect id="矩形" x="0" y="18" width="4.28571429" height="7.71428571" rx="1.71428571" />
                <rect id="矩形备份-57" x="7.71428571" y="16.2857143" width="4.28571429" height="9.42857143" rx="1.71428571" />
                <rect id="矩形备份-58" x="15.4285714" y="10.2857143" width="4.28571429" height="15.4285714" rx="1.71428571" />
                <rect id="矩形备份-59" x="23.1428571" y="4.28571429" width="4.28571429" height="21.4285714" rx="1.71428571" />
                <rect id="矩形备份-60" x="30.8571429" y="0" width="4.28571429" height="25.7142857" rx="1.71428571" />
            </g>
            <g id="g" stroke-width="1" transform="translate(4.9286, 7.7143)">
                <path d="M12.2044072,12.9942857 C11.3924072,12.9942857 10.7056929,12.8441429 10.1442644,12.5438571 C9.5828358,12.2435714 9.1528358,11.8182857 8.85426437,11.268 C8.55569294,10.7177143 8.3918358,10.0731429 8.36269294,9.33428571 C8.35355008,8.92971429 8.34897866,8.50057143 8.34897866,8.04685714 C8.34897866,7.59314286 8.35355008,7.16228571 8.36269294,6.75428571 C8.3918358,6.01485714 8.55612151,5.374 8.85555008,4.83171429 C9.15497866,4.28942857 9.58812151,3.86857143 10.1549787,3.56914286 C10.7218358,3.26971429 11.4049787,3.12 12.2044072,3.12 C12.8524072,3.12 13.4124072,3.21114286 13.8844072,3.39342857 C14.3564072,3.57571429 14.7461215,3.80671429 15.0535501,4.08642857 C15.3609787,4.36614286 15.5909787,4.65585714 15.7435501,4.95557143 C15.8961215,5.25528571 15.9769787,5.52171429 15.9861215,5.75485714 C15.9935501,5.83714286 15.9694072,5.90428571 15.9136929,5.95628571 C15.8579787,6.00828571 15.7852644,6.03428571 15.6955501,6.03428571 L14.8821215,6.03428571 C14.7964072,6.03428571 14.7331215,6.015 14.6922644,5.97642857 C14.6514072,5.93785714 14.6118358,5.87342857 14.5735501,5.78314286 C14.4924072,5.54428571 14.3581215,5.31085714 14.1706929,5.08285714 C13.9832644,4.85485714 13.7308358,4.66567857 13.4134072,4.51532143 C13.0959787,4.36496429 12.6929787,4.28978571 12.2044072,4.28978571 C11.4798358,4.28978571 10.8950858,4.48582143 10.4501572,4.87789286 C10.0052287,5.26996429 9.76619294,5.91828571 9.73305008,6.82285714 C9.70562151,7.63371429 9.70562151,8.448 9.73305008,9.26571429 C9.76619294,10.1748571 10.0069429,10.8286071 10.4553001,11.2269643 C10.9036572,11.6253214 11.4901215,11.8245 12.2146929,11.8245 C12.6958358,11.8245 13.1272644,11.7348929 13.5089787,11.5556786 C13.8906929,11.3764643 14.1912644,11.1004286 14.4106929,10.7275714 C14.6301215,10.3547143 14.7398358,9.87942857 14.7398358,9.30171429 L14.7398358,8.73085714 L12.6801215,8.73085714 C12.5869787,8.73085714 12.5112644,8.69985714 12.4529787,8.63785714 C12.3946929,8.57585714 12.3655501,8.49828571 12.3655501,8.40514286 L12.3655501,7.96371429 C12.3655501,7.86314286 12.3946929,7.78371429 12.4529787,7.72542857 C12.5112644,7.66714286 12.5869787,7.638 12.6801215,7.638 L15.7718358,7.638 C15.8724072,7.638 15.9518358,7.66714286 16.0101215,7.72542857 C16.0684072,7.78371429 16.0975501,7.86314286 16.0975501,7.96371429 L16.0975501,9.27857143 C16.0975501,10.0271429 15.9428358,10.6802857 15.6334072,11.238 C15.3239787,11.7957143 14.8781215,12.2278571 14.2958358,12.5344286 C13.7135501,12.841 13.0164072,12.9942857 12.2044072,12.9942857 Z" id="路径" fill-rule="nonzero" />
                <g id="5"><path d="M4.4306208104 13.1422857141375Q3.34462081153125 13.1422857141375 2.599335098021875 12.761714285962501Q1.8540493845125 12.3811428577875 1.461906527778125 11.776428572703125Q1.06976367104375 11.17171428761875 1.0423350996437502 10.50485714545625Q1.0311922425125 10.38142857415625 1.114763670996875 10.309000002803124Q1.19833509948125 10.236571431449999 1.32176367078125 10.236571431449999H2.0529065271625Q2.1831922413125002 10.236571431449999 2.2774779555 10.296571431387498Q2.3717636696875 10.356571431325 2.4240493839187502 10.53400000256875Q2.56976366948125 11.04142857346875 2.8744779548781247 11.3628571445625Q3.179192240275 11.68428571565625 3.585049382709375 11.82828571550625Q3.99090652514375 11.97228571535625 4.43319223896875 11.97228571535625Q5.0203350955 11.97228571535625 5.507620809278125 11.73142857275Q5.99490652305625 11.49057143014375 6.2841922370406245 11.020000002062499Q6.573477951025 10.549428573981249 6.573477951025 9.87400000325625Q6.573477951025 9.253428575331249 6.288049379893749 8.812000004362499Q6.0026208087625 8.37057143339375 5.516620809268749 8.130142862215624Q5.030620809775 7.8897142910374995 4.43319223896875 7.8897142910374995Q3.9797636680125 7.8897142910374995 3.687906525459375 7.999000005209375Q3.39604938290625 8.10828571938125 3.2010493831093747 8.2548571478Q3.0060493833125 8.40142857621875 2.8483350977625 8.510714290390624Q2.6906208122125 8.620000004562499 2.4969065267 8.620000004562499H1.7846208131562502Q1.66119224185625 8.620000004562499 1.566477956240625 8.5308571475125Q1.4717636706250001 8.4417142904625 1.48290652775625 8.3182857191625L1.9200493844437498 3.7437142953562503Q1.9363350987125 3.5774285812437494 2.0271922414750003 3.4887142956218744Q2.1180493842375 3.4000000099999994 2.2654779555125 3.4000000099999994H7.04747795053125Q7.1871922361000005 3.4000000099999994 7.2746208074375005 3.4874285813374994Q7.362049378775 3.5748571526749995 7.362049378775 3.71457143824375V4.255428580537499Q7.362049378775 4.39514286610625 7.2746208074375005 4.48257143744375Q7.1871922361000005 4.57000000878125 7.04747795053125 4.57000000878125H3.0986208117875L2.84404938348125 7.270857148825Q3.03862081185 7.1440000061 3.4573350971281247 6.9742857205625Q3.87604938240625 6.804571435025 4.626049381625 6.804571435025Q5.30147795235 6.804571435025 5.8980493803 7.0098571490968755Q6.49462080825 7.21514286316875 6.957906522053125 7.612428577040625Q7.42119223585625 8.0097142909125 7.68004937844375 8.580142861746875Q7.93890652103125 9.15057143258125 7.93890652103125 9.8920000032375Q7.93890652103125 10.9308571450125 7.484192235790625 11.65685714425625Q7.0294779505500005 12.3828571435 6.239620808515625 12.76257142881875Q5.44976366648125 13.1422857141375 4.4306208104 13.1422857141375Z" fill-rule="nonzero" /></g>
            </g>
        </g>
    </g>
</svg>`, iu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40px" height="40px" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>19E2145B-8C6F-5D12-B30D-6D8C75214D77</title>
    <defs>
        <path d="M36.6666667,36.6666667 L3.33333333,36.6666667 L3.33333333,3.33333333 L36.6666667,3.33333333 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="33.3333333" height="33.3333333"></rect>
    </defs>
    <g id="functional-svg-FA7BB3B0-A69A-4682-810F-68C9180218FD" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/车模桌面/后尾门控制" xlink:href="#path-1">
            <g id="Clipped" transform="translate(3.3333, 3.3333)">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <path d="M26.2063342,8.03182007 L26.1107125,7.93618916 C26.1043433,7.92994224 26.0980367,7.92363449 26.09179,7.91726591 L24.424745,6.25010191 L21.8818683,6.25010191 L18.5028092,8.09336382 L28.7620558,14.2490143 C29.0130633,14.3993135 29.1666667,14.6706652 29.1666667,14.9633793 L29.1666667,18.7503577 C29.1666667,19.691486 28.98458,20.5926024 28.6204033,21.4537068 C28.2688578,22.2848018 27.7729472,23.0204449 27.1326717,23.660636 C26.49231,24.3009965 25.7566669,24.7969071 24.9257425,25.1483677 C24.0699136,25.5103477 23.1743869,25.692429 22.2391625,25.6947152 L22.2222217,25.6947152 C21.4551592,25.6947152 20.8333333,25.0728893 20.8333333,24.3058268 C20.8333333,23.5387643 21.4551592,22.9169368 22.2222217,22.9169368 L22.2358467,22.9170035 C23.3806222,22.9137846 24.3581681,22.5069752 25.1684842,21.6965752 C25.9820308,20.8829429 26.3888042,19.9008704 26.3888042,18.7503577 L26.3888042,16.064301 L16.9764208,10.4167692 L11.9444951,10.4169377 L5.54324683,10.4169377 C4.77618491,10.4169377 4.16666667,9.79980466 4.16666667,9.03274257 L4.16666667,9.02335324 C4.16666667,8.25629116 4.77618491,7.63916016 5.54324717,7.63916016 L11.9444951,7.63916016 L13.5346742,7.63916057 L20.8005283,3.67594408 C21.045305,3.54242967 21.3197092,3.47249353 21.5985633,3.47249353 L24.884925,3.47249353 C25.3269208,3.47249353 25.7508592,3.64796964 26.0634108,3.96052052 L28.0598767,5.95710616 L28.071,5.96822974 L28.1705233,6.06775941 C28.2268478,6.12408285 28.2758625,6.20409241 28.3175675,6.30778807 C28.4191942,6.50471882 28.4722217,6.72310891 28.4722217,6.94471557 C28.4722217,7.71177766 27.8503942,8.33360432 27.0833333,8.33360432 C26.9336142,8.33360432 26.7848775,8.30939607 26.6428867,8.26191666 C26.4829733,8.23224266 26.3300592,8.15554382 26.2063342,8.03182007 Z M13.1944025,29.8612993 C16.2626908,29.8612993 18.7500017,27.3741168 18.7500017,24.3058285 C18.7500017,21.2375402 16.2626908,18.7503577 13.1944025,18.7503577 C10.6057489,18.7503577 8.4306085,20.520886 7.81389908,22.9170243 L5.69449525,22.9169368 C5.67422867,22.9169368 5.654127,22.9175502 5.634223,22.918971 C5.6080255,22.9174852 5.58179517,22.9169368 5.5555555,22.9169368 C4.78849337,22.9169368 4.16666667,23.5387643 4.16666667,24.3058268 C4.16666667,25.0728893 4.78849337,25.6947152 5.5555555,25.6947152 C5.581792,25.6947152 5.60802867,25.6941668 5.634223,25.692681 C5.65413017,25.6941035 5.67422542,25.6947152 5.69449525,25.6947152 L7.81389908,25.6946327 C8.4306085,28.090771 10.6057489,29.8612993 13.1944025,29.8612993 Z M15.15859,22.3415135 C15.7009556,22.8838785 15.9721383,23.5386502 15.9721383,24.3058285 C15.9721383,25.0728368 15.7009556,25.7275235 15.15859,26.2698885 C14.616225,26.8124235 13.9614958,27.083691 13.1944025,27.083691 C12.4273943,27.083691 11.7726652,26.8124235 11.2302153,26.2698885 C10.6878498,25.7275235 10.4166671,25.0728368 10.4166671,24.3058285 C10.4166671,23.5386502 10.6878498,22.8838785 11.2302153,22.3415135 C11.7726652,21.7991485 12.4273943,21.527966 13.1944025,21.527966 C13.9614958,21.527966 14.616225,21.7991485 15.15859,22.3415135 Z" id="形状" fill="color(display-p3 1.000 1.000 1.000)" mask="url(#mask-3)"></path>
            </g>
        </g>
    </g>
</svg>`, su = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>1054C99C-EF8E-5EB8-B086-B6D3347E87DE</title>
    <defs>
        <path d="M48,48 L0,48 L0,0 L48,0 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="48" height="48"></rect>
        <rect id="path-4" x="0" y="0" width="40" height="40"></rect>
    </defs>
    <g id="icon/状态栏/电量/默认_48px" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <g id="Clipped" stroke-width="1" fill-rule="evenodd" mask="url(#mask-3)">
            <g transform="translate(4, 4)">
                <mask id="mask-5" fill="white">
                    <use xlink:href="#path-4"></use>
                </mask>
                <g id="矩形" stroke="none" fill="none"></g>
                <g id="编组" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" mask="url(#mask-5)">
                    <g transform="translate(3, 11)">
                        <rect id="矩形" stroke="#2a2e33" stroke-width="3" fill="none" x="0" y="0" width="31" height="18" rx="4"></rect>
                        <rect id="矩形" stroke="none" fill="#2a2e33" fill-rule="evenodd" x="34" y="5" width="3" height="8" rx="1.5"></rect>
                        <path d="M3,4 L3,14 C3,14.552299 3.44775391,15 4,15 L17,15 L17,3 L4,3 C3.44775391,3 3,3.44771576 3,4 Z" id="路径" stroke="none" fill="color(display-p3 0.071 0.880 0.420)" fill-rule="evenodd"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, cu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="24px" height="26px" viewBox="1 0 24 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>51B5942B-416C-454C-B603-7FB9FFD20950</title>
    <defs>
        <circle id="path-1" cx="60" cy="40" r="16"></circle>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="linearGradient-3">
            <stop stop-color="color(display-p3 0.820 0.859 0.886)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.965 0.992 1.000)" offset="99.9313772%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="linearGradient-4">
            <stop stop-color="color(display-p3 0.820 0.859 0.886)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.941 0.976 1.000)" offset="99.9313772%"></stop>
        </linearGradient>
    </defs>
    <g id="组件库" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="通用/状态栏/默认_88px" transform="translate(-67, -34)">
            <g id="层叠" transform="translate(60, 8)">
                <g id="Clipped" transform="translate(-40, -4)">
                    <mask id="mask-2" fill="white">
                        <use xlink:href="#path-1"></use>
                    </mask>
                    <g id="椭圆形"></g>
                    <g id="编组" mask="url(#mask-2)">
                        <path d="M63.2634356,44.9926414 L63.2635346,45.997261 C63.2636336,46.8298225 63.8741336,47.5364227 64.6979366,47.6573028 C64.8012316,47.6755905 64.9040376,47.6944618 65.0060346,47.7139091 L65.3100356,47.7739791 C65.3603366,47.7842826 65.4105296,47.7947196 65.4604336,47.8053016 L65.7580336,47.870449 C65.8565366,47.8927307 65.9542316,47.9155616 66.0512316,47.9389305 L66.3398366,48.0106697 C66.4352336,48.0351219 66.5299306,48.060112 66.6237336,48.0856208 L66.9029316,48.1637306 C67.0412366,48.2035598 67.1777346,48.2445602 67.3123326,48.2866821 L67.5789336,48.3724403 C67.6669316,48.4015197 67.7540356,48.4310913 67.8403316,48.4611511 L68.0963366,48.5527725 C68.2229306,48.5993003 68.3475346,48.6469001 68.4699326,48.6955413 L68.7120366,48.7941818 C68.7917326,48.8275222 68.8705366,48.8613128 68.9483336,48.8955497 L69.1786346,48.9995727 C69.3681336,49.0873413 69.5512316,49.1778297 69.7278366,49.2708816 L69.9365306,49.3837699 C71.6827316,50.3536491 72.7272336,51.58469 72.7272336,52.9243392 C72.7272336,56.0533404 67.0291366,56.0000006 60.0000346,56.0000006 C52.9709244,56.0000006 47.2727356,56.0533404 47.2727356,52.9243392 C47.2727356,51.4795913 48.4875641,50.1611595 50.4873238,49.1604003 L50.7085648,49.0524902 C50.7459526,49.0347213 50.7835922,49.0170593 50.8214951,48.9995002 L51.0518456,48.8954811 C51.0907326,48.8783721 51.1298752,48.8613624 51.1692543,48.8444709 L51.408432,48.744461 C51.8522339,48.5636024 52.3249321,48.3965606 52.823082,48.2448692 L53.0973053,48.1636695 L53.3764534,48.0855598 C53.4703026,48.0600509 53.5649643,48.0350608 53.6604042,48.0106124 L53.9490242,47.9388694 C53.9975128,47.9271812 54.0461922,47.9156303 54.0950546,47.9042205 L54.3904648,47.8374023 C54.4400635,47.8265419 54.4898453,47.8158226 54.539814,47.8052406 L54.8417244,47.7434692 L55.1478119,47.6851196 C55.199173,47.6756896 55.2507019,47.6664009 55.3023949,47.6572494 C56.126133,47.5363807 56.7366447,46.8297424 56.7366219,45.9971809 L56.7366028,44.9926414 L63.2634356,44.9926414 Z" id="路径" fill="color(display-p3 0.000 0.000 0.000)"></path>
                        <path d="M63.2634356,44.9926414 L63.2635346,45.997261 C63.2636336,46.8298225 63.8741336,47.5364227 64.6979366,47.6573028 C64.8012316,47.6755905 64.9040376,47.6944618 65.0060346,47.7139091 L65.3100356,47.7739791 C65.3603366,47.7842826 65.4105296,47.7947196 65.4604336,47.8053016 L65.7580336,47.870449 C65.8565366,47.8927307 65.9542316,47.9155616 66.0512316,47.9389305 L66.3398366,48.0106697 C66.4352336,48.0351219 66.5299306,48.060112 66.6237336,48.0856208 L66.9029316,48.1637306 C67.0412366,48.2035598 67.1777346,48.2445602 67.3123326,48.2866821 L67.5789336,48.3724403 C67.6669316,48.4015197 67.7540356,48.4310913 67.8403316,48.4611511 L68.0963366,48.5527725 C68.2229306,48.5993003 68.3475346,48.6469001 68.4699326,48.6955413 L68.7120366,48.7941818 C68.7917326,48.8275222 68.8705366,48.8613128 68.9483336,48.8955497 L69.1786346,48.9995727 C69.3681336,49.0873413 69.5512316,49.1778297 69.7278366,49.2708816 L69.9365306,49.3837699 C71.6827316,50.3536491 72.7272336,51.58469 72.7272336,52.9243392 C72.7272336,56.0533404 67.0291366,56.0000006 60.0000346,56.0000006 C52.9709244,56.0000006 47.2727356,56.0533404 47.2727356,52.9243392 C47.2727356,51.4795913 48.4875641,50.1611595 50.4873238,49.1604003 L50.7085648,49.0524902 C50.7459526,49.0347213 50.7835922,49.0170593 50.8214951,48.9995002 L51.0518456,48.8954811 C51.0907326,48.8783721 51.1298752,48.8613624 51.1692543,48.8444709 L51.408432,48.744461 C51.8522339,48.5636024 52.3249321,48.3965606 52.823082,48.2448692 L53.0973053,48.1636695 L53.3764534,48.0855598 C53.4703026,48.0600509 53.5649643,48.0350608 53.6604042,48.0106124 L53.9490242,47.9388694 C53.9975128,47.9271812 54.0461922,47.9156303 54.0950546,47.9042205 L54.3904648,47.8374023 C54.4400635,47.8265419 54.4898453,47.8158226 54.539814,47.8052406 L54.8417244,47.7434692 L55.1478119,47.6851196 C55.199173,47.6756896 55.2507019,47.6664009 55.3023949,47.6572494 C56.126133,47.5363807 56.7366447,46.8297424 56.7366219,45.9971809 L56.7366028,44.9926414 L63.2634356,44.9926414 Z" id="路径" fill="url(#linearGradient-3)"></path>
                        <path d="M64.337479,44.3609655 C64.66378,43.6421665 64.823677,43.4321675 64.968979,43.2877655 C65.765678,42.5120655 66.535378,41.6405675 66.773979,40.5169487 C66.996475,39.4628754 66.77758,38.9097557 66.520981,38.4644661 C66.520981,37.3529969 66.467178,35.7127457 66.196274,34.700428 C64.968979,31.7458172 62.3333359,30.4563103 59.9703674,30.5502377 C57.6074066,30.644165 54.8179856,32.1017762 53.8455277,34.700428 C53.5441017,35.491848 53.4592094,36.7911759 53.4843292,37.8348084 L53.4610024,38.4627266 C53.2295494,38.9010582 53.0016861,39.4576569 53.2259636,40.5152054 C53.4627991,41.6405675 54.2325058,42.5137675 55.0434876,43.2999685 C55.1762581,43.4321675 55.5912857,43.9957655 55.7886467,44.3679655 C56.0416374,44.8445665 57.6857681,47.2918665 60.1234474,47.2918665 C62.5611191,47.2918665 64.011177,45.0798685 64.337479,44.3609655 Z" id="路径" fill="color(display-p3 0.000 0.000 0.000)"></path>
                        <path d="M64.337479,44.3609655 C64.66378,43.6421665 64.823677,43.4321675 64.968979,43.2877655 C65.765678,42.5120655 66.535378,41.6405675 66.773979,40.5169487 C66.996475,39.4628754 66.77758,38.9097557 66.520981,38.4644661 C66.520981,37.3529969 66.467178,35.7127457 66.196274,34.700428 C64.968979,31.7458172 62.3333359,30.4563103 59.9703674,30.5502377 C57.6074066,30.644165 54.8179856,32.1017762 53.8455277,34.700428 C53.5441017,35.491848 53.4592094,36.7911759 53.4843292,37.8348084 L53.4610024,38.4627266 C53.2295494,38.9010582 53.0016861,39.4576569 53.2259636,40.5152054 C53.4627991,41.6405675 54.2325058,42.5137675 55.0434876,43.2999685 C55.1762581,43.4321675 55.5912857,43.9957655 55.7886467,44.3679655 C56.0416374,44.8445665 57.6857681,47.2918665 60.1234474,47.2918665 C62.5611191,47.2918665 64.011177,45.0798685 64.337479,44.3609655 Z" id="路径" fill="url(#linearGradient-4)"></path>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, uu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>DF99A1DD-152A-5A36-A6ED-4A10E1439052</title>
    <defs>
        <path d="M26.568123,5.9078939 C28.1893757,6.42744897 29.000002,7.53846023 29.000002,9.2409277 L29.000002,18.999998 L34.113621,18.999998 C35.537023,18.999998 36.5743853,19.6328193 37.225708,20.898462 C37.8770307,22.1641047 37.7890243,23.3760607 36.961689,24.53433 L25.348067,40.793404 C24.3585257,42.178762 23.053129,42.6116627 21.431877,42.092106 C19.8106257,41.5725493 19,40.4615367 19,38.759068 L19,28.999998 L13.8863795,28.999998 C12.4629768,28.999998 11.4256145,28.3671767 10.7742924,27.101534 C10.1229701,25.8358913 10.2109769,24.6239347 11.0383126,23.465664 L22.651936,7.2065935 C23.6414753,5.82123883 24.946871,5.38833897 26.568123,5.9078939 Z M25.093136,8.9503088 L13.4795132,25.209377 C13.3613219,25.374845 13.3487493,25.547982 13.4417953,25.728788 C13.5348415,25.9095947 13.6830362,25.999998 13.8863795,25.999998 L19.5,25.999998 C21.1666667,25.999998 22,26.8333313 22,28.499998 L22,38.759068 C22,39.00228 22.115804,39.1609967 22.347412,39.235218 C22.5790193,39.3094393 22.7655043,39.2475967 22.906867,39.04969 L34.520489,22.790617 C34.6386797,22.625151 34.6512517,22.4520147 34.558205,22.271208 C34.4651577,22.0904013 34.316963,21.999998 34.113621,21.999998 L28.500002,21.999998 C26.8333353,21.999998 26.000002,21.1666647 26.000002,19.499998 L26.000002,9.2409282 C26.000002,8.99771833 25.8841983,8.83900227 25.652591,8.76478 C25.4209843,8.69055813 25.2344993,8.75240107 25.093136,8.9503088 Z" id="path-1"></path>
    </defs>
    <g id="navigation-charge" stroke="none" fill="none" fill-opacity="0.6" fill-rule="evenodd">
        <g id="icon/首页/卡片/正北" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <path d="M29.000002,18.999998 L29.000002,9.2409277 C29.000002,7.53846023 28.1893757,6.42744897 26.568123,5.9078939 C24.946871,5.38833897 23.6414753,5.82123883 22.651936,7.2065935 L11.0383126,23.465664 C10.2109769,24.6239347 10.1229701,25.8358913 10.7742924,27.101534 C11.4256145,28.3671767 12.4629768,28.999998 13.8863795,28.999998 L19,28.999998 L19,38.759068 C19,40.4615367 19.8106257,41.5725493 21.431877,42.092106 C23.053129,42.6116627 24.3585257,42.178762 25.348067,40.793404 L36.961689,24.53433 C37.7890243,23.3760607 37.8770307,22.1641047 37.225708,20.898462 C36.5743853,19.6328193 35.537023,18.999998 34.113621,18.999998 L29.000002,18.999998 Z M25.652591,8.76478 C25.8841983,8.83900227 26.000002,8.99771833 26.000002,9.2409282 L26.000002,19.499998 C26.000002,21.1666647 26.8333353,21.999998 28.500002,21.999998 L34.113621,21.999998 C34.316963,21.999998 34.4651577,22.0904013 34.558205,22.271208 C34.6512517,22.4520147 34.6386797,22.625151 34.520489,22.790617 L22.906867,39.04969 C22.7655043,39.2475967 22.5790193,39.3094393 22.347412,39.235218 C22.115804,39.1609967 22,39.00228 22,38.759068 L22,28.499998 C22,26.8333313 21.1666667,25.999998 19.5,25.999998 L13.8863795,25.999998 C13.6830362,25.999998 13.5348415,25.9095947 13.4417953,25.728788 C13.3487493,25.547982 13.3613219,25.374845 13.4795132,25.209377 L25.093136,8.9503088 C25.2344993,8.75240107 25.4209843,8.69055813 25.652591,8.76478 Z" id="形状"></path>
        </g>
    </g>
</svg>`, ru = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>CD8FA425-A741-5842-A321-3860AF853E79</title>
    <defs>
        <path d="M19.6363636,7.63636364 C19.6363636,8.72574991 20.0355641,9.72189793 20.69566,10.4865026 C14.6094578,11.9683378 10.0909091,17.4564871 10.0909091,24 C10.0909091,31.6817788 16.3182212,37.9090909 24,37.9090909 C31.6817788,37.9090909 37.9090909,31.6817788 37.9090909,24 C37.9090909,17.4564216 33.3904518,11.9682279 27.3032814,10.4855269 C27.9644359,9.72189793 28.3636364,8.72574991 28.3636364,7.63636364 C28.3636364,7.54886403 28.361061,7.46196593 28.3559819,7.37574101 C35.7354188,9.30293922 41.1818182,16.0154322 41.1818182,24 C41.1818182,33.4892562 33.4892562,41.1818182 24,41.1818182 C14.5107438,41.1818182 6.81818182,33.4892562 6.81818182,24 C6.81818182,16.0377506 12.2341764,9.34047448 19.5831247,7.39121253 L19.6440772,7.37473842 C19.638959,7.46129231 19.6363636,7.54852488 19.6363636,7.63636364 Z M25.9514771,15.9029553 L32.2110273,28.42206 C33.1239807,30.2479669 31.2532844,32.2156429 29.3836036,31.3960604 L29.2556596,31.3399745 C25.9057189,29.8715116 22.0941967,29.8715204 18.7442603,31.3399909 L18.6164132,31.3960331 C16.7467325,32.2156222 14.8760273,30.2479451 15.788982,28.422036 L22.0485212,15.9029553 C22.8525737,14.2948493 25.1474236,14.2948493 25.9514771,15.9029553 Z M26.0898156,7.00746715 L26.1046924,7.06302063 C26.1103439,7.08340468 26.1156947,7.10390926 26.1207416,7.12452951 C26.1304511,7.1619965 26.1384422,7.19959845 26.1454513,7.23754463 C26.1495922,7.26140443 26.1536185,7.28514585 26.1572494,7.30901519 C26.1606424,7.33036833 26.1636062,7.35228753 26.1662421,7.37430753 C26.1698299,7.40478758 26.1728459,7.43519465 26.1752241,7.46577949 C26.1795918,7.52182966 26.1818182,7.57883665 26.1818182,7.63636364 C26.1818182,8.84134855 25.2049849,9.81818182 24,9.81818182 L23.8441835,9.81270365 C22.7119196,9.73280851 21.8181818,8.7889579 21.8181818,7.63636364 L21.8198612,7.54996455 L21.8234287,7.48385998 C21.8248202,7.46370672 21.8264854,7.44362877 21.8284206,7.42362982 C21.8327224,7.37925589 21.8382916,7.33565988 21.8451271,7.29248526 C21.8475713,7.27701423 21.8503045,7.26089822 21.8532134,7.24484338 C21.85978,7.20863247 21.8671637,7.17305956 21.8754018,7.13781524 C21.8799839,7.11823095 21.8847108,7.09920057 21.8896856,7.08027069 C22.1352332,6.14491372 22.9869945,5.45454545 24,5.45454545 C24.9863511,5.45454545 25.8198318,6.10906153 26.0898156,7.00746715 Z" id="path-1"></path>
    </defs>
    <g id="navigation-north" stroke="none" fill="none" fill-opacity="0.6" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/正北" xlink:href="#path-1" fill="color(display-p3 1.000 1.000 1.000)">
            <g id="编组" transform="translate(6.8182, 5.4545)">
                <path d="M12.8258954,1.92019297 C12.8207772,2.00674686 12.8181818,2.09397943 12.8181818,2.18181818 C12.8181818,3.27120446 13.2173823,4.26735247 13.8774781,5.03195716 C7.79127594,6.51379235 3.27272727,12.0019417 3.27272727,18.5454545 C3.27272727,26.2272333 9.50003939,32.4545455 17.1818182,32.4545455 C24.863597,32.4545455 31.0909091,26.2272333 31.0909091,18.5454545 C31.0909091,12.0018761 26.5722699,6.51368244 20.4850996,5.03098146 C21.1462541,4.26735247 21.5454545,3.27120446 21.5454545,2.18181818 C21.5454545,2.09431857 21.5428792,2.00742048 21.5378001,1.92119555 C28.9172369,3.84839376 34.3636364,10.5608868 34.3636364,18.5454545 C34.3636364,28.0347107 26.6710743,35.7272727 17.1818182,35.7272727 C7.69256203,35.7272727 -4.90274488e-13,28.0347107 -4.90274488e-13,18.5454545 C-4.90274488e-13,10.5832051 5.41599459,3.88592902 12.7649429,1.93666707 L12.8258954,1.92019297 Z M17.1818182,3.55271368e-15 C18.1984121,3.55271368e-15 19.0526174,0.695267949 19.2948668,1.63623643 L19.2486829,1.48667826 C19.2693473,1.546639 19.2873364,1.60778525 19.3025598,1.66998406 C19.3122693,1.70745105 19.3202604,1.74505299 19.3272695,1.78299918 C19.3314104,1.80685897 19.3354367,1.8306004 19.3390676,1.85446974 C19.3424606,1.87582287 19.3454244,1.89774208 19.3480603,1.91976208 C19.3516481,1.95024212 19.354664,1.98064919 19.3570423,2.01123404 C19.36141,2.06728421 19.3636364,2.1242912 19.3636364,2.18181818 C19.3636364,3.38680309 18.3868031,4.36363636 17.1818182,4.36363636 L17.0260016,4.3581582 C15.8937378,4.27826305 15,3.33441244 15,2.18181818 C15,2.12394877 15.002253,2.06660557 15.006676,2.00987151 L15,2.18181818 C15,2.11004472 15.0034657,2.03908071 15.0102387,1.96908436 C15.0145406,1.92471044 15.0201098,1.88111443 15.0269453,1.8379398 C15.0293894,1.82246877 15.0321227,1.80635277 15.0350315,1.79029792 C15.0415982,1.75408702 15.0489819,1.7185141 15.05722,1.68326978 C15.0618021,1.6636855 15.066529,1.64465511 15.0715038,1.62572524 C15.3170514,0.690368261 16.1688127,3.55271368e-15 17.1818182,3.55271368e-15 Z" id="形状结合" fill-rule="nonzero"></path>
                <path d="M8.97080018,22.9674905 C8.05784553,24.7933996 9.92855073,26.7610767 11.7982313,25.9414876 L11.9260785,25.8854455 C15.2760148,24.4169749 19.0875371,24.4169662 22.4374778,25.8854291 L22.5654218,25.9415149 C24.4351025,26.7610975 26.3057989,24.7934215 25.3928455,22.9675145 L19.1332953,10.4484098 C18.3292418,8.84030389 16.0343919,8.84030389 15.2303393,10.4484098 L8.97080018,22.9674905 Z" id="路径"></path>
            </g>
        </g>
    </g>
</svg>`, ou = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>6A36D63C-F965-5568-990C-D904A13C5BD7</title>
    <g id="navigation-search" stroke="none" fill="none" fill-rule="evenodd" stroke-opacity="0.6" stroke-width="1">
        <g id="编组" stroke="color(display-p3 1.000 1.000 1.000)" transform="translate(23.8886, 24.3886) rotate(-45) translate(-23.8886, -24.3886)translate(8.8886, 5.731)">
            <circle id="椭圆形" stroke-width="3.5" cx="15" cy="15" r="13.25"></circle>
            <line x1="15" y1="29.4669638" x2="15" y2="37.315113" id="路径" stroke-width="3.5" stroke-linecap="round"></line>
        </g>
    </g>
</svg>`, fu = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>A46B7354-31C5-595C-A480-9E9755442402</title>
    <defs>
        <path d="M45.5,45.5 L2.5,45.5 L2.5,2.5 L45.5,2.5 Z" id="path-1"></path>
        <rect id="path-2" x="2.5" y="2.5" width="43" height="43"></rect>
    </defs>
    <g id="icon/首页/卡片/正北" stroke="none" fill="none" xlink:href="#path-1">
        <mask id="mask-3" fill="white">
            <use xlink:href="#path-2"></use>
        </mask>
        <g id="矩形"></g>
        <path d="M21.2500003,7.85566223 L11.3935933,13.5462618 C9.56025998,14.6047367 8.64359341,16.1924497 8.64359341,18.309401 L8.64359341,29.690599 C8.64359341,31.8075503 9.56026038,33.3952637 11.3935935,34.453739 L21.2500003,40.144337 C23.0833336,41.202811 24.916667,41.202811 26.7500003,40.144337 L36.6064053,34.453739 C38.4397386,33.3952637 39.3564053,31.8075503 39.3564053,29.690599 L39.3564053,18.309401 C39.3564053,16.1924503 38.4397386,14.6047371 36.6064053,13.5462613 L26.7500003,7.85566258 C24.916667,6.79718679 23.0833336,6.79718668 21.2500003,7.85566223 Z M11.6435934,18.309401 C11.6435934,17.3471516 12.0602597,16.6254648 12.8935923,16.1443405 L22.7500003,10.4537382 C23.5833336,9.97261307 24.416667,9.97261317 25.2500003,10.4537385 L35.1064053,16.1443377 C35.9397386,16.6254626 36.3564053,17.3471503 36.3564053,18.309401 L36.3564053,29.690599 C36.3564053,30.6528503 35.9397386,31.3745383 35.1064053,31.855663 L25.2500003,37.546261 C24.416667,38.0273857 23.5833336,38.0273857 22.7500003,37.546261 L12.8935931,31.855663 C12.0602603,31.3745383 11.6435934,30.6528503 11.6435934,29.690599 L11.6435934,18.309401 Z" id="形状" fill-opacity="0.6" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" mask="url(#mask-3)"></path>
        <circle id="椭圆形" stroke-opacity="0.6" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" mask="url(#mask-3)" cx="24" cy="24" r="5.25"></circle>
    </g>
</svg>`, du = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="48px" height="48px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>4B480616-F28D-5D31-A959-976626EF4B6C</title>
    <defs>
        <path d="M47.5,45.5 L0.5,45.5 L0.5,2.5 L47.5,2.5 Z" id="path-1"></path>
        <rect id="path-2" x="0" y="0" width="47" height="43"></rect>
    </defs>
    <g id="navigation-traffic" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="icon/首页/卡片/正北" xlink:href="#path-1">
            <g id="Clipped" transform="translate(0.5, 2.5)">
                <mask id="mask-3" fill="white">
                    <use xlink:href="#path-2"></use>
                </mask>
                <g id="矩形"></g>
                <g id="编组" mask="url(#mask-3)">
                    <g transform="translate(3.5, 9.5)">
                        <g id="编组" stroke-width="1" fill="none" stroke-opacity="0.6">
                            <rect id="矩形" stroke="color(display-p3 1.000 1.000 1.000)" stroke-width="3" x="0" y="0" width="40" height="24" rx="12"></rect>
                        </g>
                        <circle id="椭圆形" fill="color(display-p3 0.894 0.271 0.235)" cx="9" cy="12" r="4"></circle>
                        <circle id="椭圆形" fill="color(display-p3 0.929 0.886 0.082)" cx="20" cy="12" r="4"></circle>
                        <circle id="椭圆形" fill="color(display-p3 0.071 0.880 0.420)" cx="31" cy="12" r="4"></circle>
                    </g>
                </g>
            </g>
        </g>
    </g>
</svg>`, pu = /* @__PURE__ */ Object.assign({
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/auto-park.svg": rc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/camera-front-selected.svg": oc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/camera-front.svg": fc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/camera-rear-selected.svg": dc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/camera-rear.svg": pc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/corner.svg": mc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/mirror.svg": hc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/settings.svg": gc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/top-view.svg": Cc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/wheel-front-selected.svg": vc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/wheel-front.svg": yc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/wheel-rear-selected.svg": bc,
  "../../public/zhuyan/hmi-assets/apps-20261112/surround/wheel-rear.svg": xc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/air.svg": wc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/car-wash.svg": Ac,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/clothing.svg": Sc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/cold.svg": Lc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/daily.svg": Ec,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/dropdown.svg": Dc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/exercise.svg": Bc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/hourly.svg": Mc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/lifestyle.svg": kc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/location.svg": _c,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/pm.svg": zc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/refresh.svg": Tc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/search.svg": jc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/sunrise.svg": Nc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/sunset.svg": Oc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/temperature-curve.svg": Uc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/traffic.svg": Rc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/uv.svg": Zc,
  "../../public/zhuyan/hmi-assets/apps-20261112/weather/visibility.svg": qc,
  "../../public/zhuyan/hmi-assets/icons/0DC665B8-3664-494B-A5E6-EE61FF44C7BF.svg": Hc,
  "../../public/zhuyan/hmi-assets/icons/35ABACF6-B1E5-4057-9ED4-CC166C8D75DB.svg": Fc,
  "../../public/zhuyan/hmi-assets/icons/3A02D405-99C2-42DF-9CCA-B56804B457F3.svg": Qc,
  "../../public/zhuyan/hmi-assets/icons/509A478C-6CDC-491D-AE25-4DC4E4B0E0D3.svg": Yc,
  "../../public/zhuyan/hmi-assets/icons/56EDA33C-1AED-4C50-B5A0-018B852EEAA1.svg": Gc,
  "../../public/zhuyan/hmi-assets/icons/5E89F55E-C012-4530-B245-E48B005016EA.svg": Vc,
  "../../public/zhuyan/hmi-assets/icons/5E948316-B439-45E2-AAF3-511882F33ED0.svg": Xc,
  "../../public/zhuyan/hmi-assets/icons/7E594BFB-2DD2-42D3-BE0B-4C42557FE070.svg": Kc,
  "../../public/zhuyan/hmi-assets/icons/947DCB8D-5B50-4AA1-827A-FC04446DBB4B.svg": Jc,
  "../../public/zhuyan/hmi-assets/icons/AAF01DB1-486D-491A-B65D-CC16EAFA9DD1.svg": $c,
  "../../public/zhuyan/hmi-assets/icons/AE4351BB-7D2C-468F-8586-58626D7348D2.svg": Wc,
  "../../public/zhuyan/hmi-assets/icons/AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A.svg": Ic,
  "../../public/zhuyan/hmi-assets/icons/C11B68B1-4C37-4B2A-8415-673BFE18A4A5.svg": Pc,
  "../../public/zhuyan/hmi-assets/icons/C626371D-5590-4361-A7E6-47CA6EA72606.svg": eu,
  "../../public/zhuyan/hmi-assets/icons/D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25.svg": tu,
  "../../public/zhuyan/hmi-assets/icons/DCA6F526-E052-4D5F-A177-8CEB7AAC38AC.svg": au,
  "../../public/zhuyan/hmi-assets/icons/E9F2086B-1BFB-4DA4-8461-E200A0360D10.svg": lu,
  "../../public/zhuyan/hmi-assets/icons/ED812415-BFAD-4A52-B2BE-2ED601289075.svg": nu,
  "../../public/zhuyan/hmi-assets/icons/FA7BB3B0-A69A-4682-810F-68C9180218FD.svg": iu,
  "../../public/zhuyan/hmi-assets/icons/battery-light.svg": su,
  "../../public/zhuyan/hmi-assets/icons/login-avatar.svg": cu,
  "../../public/zhuyan/hmi-assets/navigation-20261112/charge.svg": uu,
  "../../public/zhuyan/hmi-assets/navigation-20261112/north.svg": ru,
  "../../public/zhuyan/hmi-assets/navigation-20261112/search.svg": ou,
  "../../public/zhuyan/hmi-assets/navigation-20261112/settings.svg": fu,
  "../../public/zhuyan/hmi-assets/navigation-20261112/traffic.svg": du
}), t8 = /* @__PURE__ */ new Map();
function F6(c, f = pu) {
  const p = f["../../public" + c];
  return p ? (t8.has(c) || t8.set(c, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(p)), t8.get(c)) : c;
}
const zi = {
  "/zhuyan/hmi-assets/app-center/background@2x.png": ["/zhuyan/hmi-assets/screen-images/app-center-background@2x-05fda7d11a.webp", 2560],
  "/zhuyan/hmi-assets/apps-20261112/climate/background-light.webp": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-background-light-0596e4e88e.avif", 2880],
  "/zhuyan/hmi-assets/apps-20261112/climate/background-light.webp?size=screen": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-background-light-63395ca61d.avif", 1536],
  "/zhuyan/hmi-assets/apps-20261112/climate/background.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-background-9a8b43c621.avif", 1920],
  "/zhuyan/hmi-assets/apps-20261112/climate/face.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-face-a8d255872d.avif", 2400],
  "/zhuyan/hmi-assets/apps-20261112/climate/face.png?size=screen": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-face-7564c849ca.avif", 1536],
  "/zhuyan/hmi-assets/apps-20261112/climate/foot.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-foot-e03e6a3652.avif", 2400],
  "/zhuyan/hmi-assets/apps-20261112/climate/foot.png?size=screen": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-foot-627c34772a.avif", 1536],
  "/zhuyan/hmi-assets/apps-20261112/climate/overlay-light.webp": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-overlay-light-6fff89ad06.avif", 1920],
  "/zhuyan/hmi-assets/apps-20261112/climate/windshield.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-windshield-1727ac785a.avif", 2400],
  "/zhuyan/hmi-assets/apps-20261112/climate/windshield.png?size=screen": ["/zhuyan/hmi-assets/screen-images/apps-20261112-climate-windshield-287df7f3a6.avif", 1536],
  "/zhuyan/hmi-assets/apps-20261112/music/images/current-cover.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-current-cover-6b9e4335cc.avif", 1080],
  "/zhuyan/hmi-assets/apps-20261112/music/images/current-cover.png?size=dock": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-current-cover-b576d00109.avif", 160],
  "/zhuyan/hmi-assets/apps-20261112/music/images/current-cover.png?size=screen": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-current-cover-a791c69f0b.avif", 480],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-01.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-01-4f8cc9335b.avif", 173],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-02.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-02-79952eab0e.avif", 173],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-03.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-03-c312653772.avif", 173],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-04.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-04-12babb1894.avif", 396],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-05.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-05-db9286c6b1.avif", 182],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-06.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-06-bec1a79740.avif", 184],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-07.jpg": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-07-dd5e4d1c6e.avif", 396],
  "/zhuyan/hmi-assets/apps-20261112/music/images/playlist-08.jpg": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-08-d61711df79.avif", 396],
  "/zhuyan/hmi-assets/apps-20261112/music/immersive/lyric-poster.webp": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-immersive-lyric-poster-ae4b0d5c83.avif", 1920],
  "/zhuyan/hmi-assets/apps-20261112/music/immersive/stupid-love.webp": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-immersive-stupid-love-f9963cbd45.avif", 432],
  "/zhuyan/hmi-assets/apps-20261112/seat/background-light.webp": ["/zhuyan/hmi-assets/screen-images/apps-20261112-seat-background-light-ed42adc3b2.avif", 1672],
  "/zhuyan/hmi-assets/apps-20261112/seat/background.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-seat-background-b30630aeef.avif", 1920],
  "/zhuyan/hmi-assets/apps-20261112/seat/seats-1724.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-seat-seats-1724-3a95db265c.avif", 1724],
  "/zhuyan/hmi-assets/apps-20261112/seat/seats-3840.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-seat-seats-3840-165e67b656.avif", 3e3],
  "/zhuyan/hmi-assets/apps-20261112/seat/seats-light.webp": ["/zhuyan/hmi-assets/screen-images/apps-20261112-seat-seats-light-67d9214174.avif", 1724],
  "/zhuyan/hmi-assets/apps-20261112/surround/camera-front.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-surround-camera-front-b0b7d10a1d.avif", 1406],
  "/zhuyan/hmi-assets/apps-20261112/surround/ground.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-surround-ground-a84dbaca4e.avif", 1464],
  "/zhuyan/hmi-assets/apps-20261112/surround/ground.png?size=screen": ["/zhuyan/hmi-assets/screen-images/apps-20261112-surround-ground-31646c0c1a.avif", 670],
  "/zhuyan/hmi-assets/apps-20261112/surround/wheel-left-ground.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-surround-wheel-left-ground-5b9c343275.avif", 611],
  "/zhuyan/hmi-assets/apps-20261112/surround/wheel-right-ground.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-surround-wheel-right-ground-35f7294206.avif", 632],
  "/zhuyan/hmi-assets/apps-20261112/weather/background-2254.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-background-2254-0ee84b1543.avif", 2254],
  "/zhuyan/hmi-assets/apps-20261112/weather/background-4508.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-background-4508-b7b9006efb.avif", 4508],
  "/zhuyan/hmi-assets/apps-20261112/weather/background.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-background-f73116f6df.avif", 5600],
  "/zhuyan/hmi-assets/apps-20261112/weather/cloudy.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-cloudy-a4700303b6.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/fog.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-fog-206f9d9b69.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/hurricane.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-hurricane-6d0afaa183.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/night-cloudy.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-night-cloudy-ed8661bd81.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/night-heavy-rain.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-night-heavy-rain-a6dfbb872d.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/night-rain.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-night-rain-2fdefce15e.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/rain.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-rain-214ac90a75.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/snow.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-snow-aca31335b7.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/sunny.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-sunny-35367b252f.avif", 224],
  "/zhuyan/hmi-assets/apps-20261112/weather/thunder-hail.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-weather-thunder-hail-94e8103851.avif", 224],
  "/zhuyan/hmi-assets/apps/center-360@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-360@4x-d2efff2268.avif", 400],
  "/zhuyan/hmi-assets/apps/center-360@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-360@8x-70e3948b53.avif", 800],
  "/zhuyan/hmi-assets/apps/center-album@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-album@4x-7b2e2cf827.avif", 400],
  "/zhuyan/hmi-assets/apps/center-album@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-album@8x-cd93ff706b.avif", 800],
  "/zhuyan/hmi-assets/apps/center-dashcam@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-dashcam@4x-ee976f9b68.avif", 400],
  "/zhuyan/hmi-assets/apps/center-dashcam@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-dashcam@8x-52ac665295.avif", 800],
  "/zhuyan/hmi-assets/apps/center-driving-assist@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-driving-assist@4x-57f10ecf6b.avif", 400],
  "/zhuyan/hmi-assets/apps/center-driving-assist@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-driving-assist@8x-047a4bd680.avif", 800],
  "/zhuyan/hmi-assets/apps/center-energy@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-energy@4x-69b9d61632.avif", 400],
  "/zhuyan/hmi-assets/apps/center-energy@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-energy@8x-8abaef1201.avif", 800],
  "/zhuyan/hmi-assets/apps/center-games@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-games@4x-d7e0ced57a.avif", 400],
  "/zhuyan/hmi-assets/apps/center-games@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-games@8x-be6aaea2c5.avif", 800],
  "/zhuyan/hmi-assets/apps/center-karaoke@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-karaoke@4x-a2850edf88.avif", 400],
  "/zhuyan/hmi-assets/apps/center-karaoke@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-karaoke@8x-efd049c5a8.avif", 800],
  "/zhuyan/hmi-assets/apps/center-navigation@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-navigation@4x-0565d4533e.avif", 400],
  "/zhuyan/hmi-assets/apps/center-navigation@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-navigation@8x-b860b5cbdd.avif", 800],
  "/zhuyan/hmi-assets/apps/center-netease-music@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-netease-music@4x-1bdb5d2afc.avif", 400],
  "/zhuyan/hmi-assets/apps/center-netease-music@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-netease-music@8x-cf42a19a96.avif", 800],
  "/zhuyan/hmi-assets/apps/center-phone@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-phone@4x-d5d9356daa.avif", 400],
  "/zhuyan/hmi-assets/apps/center-phone@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-phone@8x-21b55e9528.avif", 800],
  "/zhuyan/hmi-assets/apps/center-qq-music@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-qq-music@4x-2ac62c19c7.avif", 400],
  "/zhuyan/hmi-assets/apps/center-qq-music@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-qq-music@8x-4894c8a114.avif", 800],
  "/zhuyan/hmi-assets/apps/center-scene-mode@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-scene-mode@4x-018c798577.avif", 400],
  "/zhuyan/hmi-assets/apps/center-scene-mode@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-scene-mode@8x-1a8472fce9.avif", 800],
  "/zhuyan/hmi-assets/apps/center-settings@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-settings@4x-6c5b451e07.avif", 400],
  "/zhuyan/hmi-assets/apps/center-settings@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-settings@8x-662d4140c1.avif", 800],
  "/zhuyan/hmi-assets/apps/center-weather@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-weather@4x-45c53bd4b8.avif", 400],
  "/zhuyan/hmi-assets/apps/center-weather@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-weather@8x-6003ca0f45.avif", 800],
  "/zhuyan/hmi-assets/apps/center-wechat@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-wechat@4x-9889f853ab.avif", 400],
  "/zhuyan/hmi-assets/apps/center-wechat@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-center-wechat@8x-16ec5bc665.avif", 800],
  "/zhuyan/hmi-assets/apps/dock-360@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-360@4x-01aa2aa7be.avif", 224],
  "/zhuyan/hmi-assets/apps/dock-360@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-360@8x-8054ab3b51.avif", 448],
  "/zhuyan/hmi-assets/apps/dock-apps@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-apps@4x-a6ec37c922.avif", 224],
  "/zhuyan/hmi-assets/apps/dock-apps@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-apps@8x-10d1c0e36c.avif", 448],
  "/zhuyan/hmi-assets/apps/dock-navigation@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-navigation@4x-20b66fa8ca.avif", 224],
  "/zhuyan/hmi-assets/apps/dock-navigation@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-navigation@8x-d72b5675a0.avif", 448],
  "/zhuyan/hmi-assets/apps/dock-qq-music@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-qq-music@4x-5b338692db.avif", 224],
  "/zhuyan/hmi-assets/apps/dock-qq-music@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-qq-music@8x-d82cf02207.avif", 448],
  "/zhuyan/hmi-assets/apps/dock-settings@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-settings@4x-7feadced19.avif", 224],
  "/zhuyan/hmi-assets/apps/dock-settings@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-settings@8x-fd00ad28ff.avif", 448],
  "/zhuyan/hmi-assets/apps/dock-weather@4x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-weather@4x-2a2ee43fac.avif", 224],
  "/zhuyan/hmi-assets/apps/dock-weather@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-dock-weather@8x-31da0bbc7f.avif", 448],
  "/zhuyan/hmi-assets/apps/media-qq-music@8x.png": ["/zhuyan/hmi-assets/screen-images/apps-media-qq-music@8x-0cb232f7f3.avif", 320],
  "/zhuyan/hmi-assets/bitmaps/album-1.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-01-4f8cc9335b.avif", 173],
  "/zhuyan/hmi-assets/bitmaps/album-2.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-02-79952eab0e.avif", 173],
  "/zhuyan/hmi-assets/bitmaps/album-3.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-03-c312653772.avif", 173],
  "/zhuyan/hmi-assets/bitmaps/album-4.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-04-12babb1894.avif", 396],
  "/zhuyan/hmi-assets/bitmaps/album-5.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-05-db9286c6b1.avif", 182],
  "/zhuyan/hmi-assets/bitmaps/album-6.png": ["/zhuyan/hmi-assets/screen-images/apps-20261112-music-images-playlist-06-bec1a79740.avif", 184],
  "/zhuyan/hmi-assets/bitmaps/album-current.png": ["/zhuyan/hmi-assets/screen-images/bitmaps-album-current-3a8d93d5a5.avif", 256],
  "/zhuyan/hmi-assets/bitmaps/map-light.webp": ["/zhuyan/hmi-assets/screen-images/bitmaps-map-light-e0c54b7e4a.avif", 1672],
  "/zhuyan/hmi-assets/bitmaps/map-position.png": ["/zhuyan/hmi-assets/screen-images/bitmaps-map-position-d971678bc6.avif", 360],
  "/zhuyan/hmi-assets/bitmaps/map.png": ["/zhuyan/hmi-assets/screen-images/bitmaps-map-bc8f1a4baa.avif", 1920],
  "/zhuyan/hmi-assets/control-center/background.png": ["/zhuyan/hmi-assets/screen-images/control-center-background-80ba63921f.avif", 1920],
  "/zhuyan/hmi-assets/control-center/phone-artwork.png": ["/zhuyan/hmi-assets/screen-images/control-center-phone-artwork-934569cfb5.avif", 612],
  "/zhuyan/hmi-assets/settings/cars/charge-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-charge-light-9752616deb.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/charge-light.webp?size=screen": ["/zhuyan/hmi-assets/screen-images/settings-cars-charge-light-40896f0be9.avif", 1200],
  "/zhuyan/hmi-assets/settings/cars/charge.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-charge-5b153f0bb4.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/charge.webp?size=screen": ["/zhuyan/hmi-assets/screen-images/settings-cars-charge-ee70d90250.avif", 1200],
  "/zhuyan/hmi-assets/settings/cars/comfort-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-comfort-light-cb158122c6.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/comfort.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-comfort-ccb903062b.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/discharge-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-discharge-light-11a08405cc.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/discharge-light.webp?size=screen": ["/zhuyan/hmi-assets/screen-images/settings-cars-discharge-light-4eda7381fe.avif", 1200],
  "/zhuyan/hmi-assets/settings/cars/discharge.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-discharge-2a08bc1b2b.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/discharge.webp?size=screen": ["/zhuyan/hmi-assets/screen-images/settings-cars-discharge-cf69434902.avif", 1200],
  "/zhuyan/hmi-assets/settings/cars/eco-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-eco-light-b0c4dd26ea.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/eco.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-eco-d2bd6377fd.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/performance-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-performance-light-9aab938e7e.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/performance.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-performance-e5d7f42045.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/snow-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-snow-light-351e1e1410.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/snow.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-snow-37468ae3b9.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/sport-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-sport-light-300a406516.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/sport.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-sport-07e49f7bb3.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/system-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-system-light-1a7028147c.avif", 2172],
  "/zhuyan/hmi-assets/settings/cars/system.webp": ["/zhuyan/hmi-assets/screen-images/settings-cars-system-0d7c6ab864.avif", 2172],
  "/zhuyan/hmi-assets/settings/detail-driving/emergency-braking-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-emergency-braking-light-743a62b93a.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/emergency-braking.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-emergency-braking-feb73be81c.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/emergency-steering-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-emergency-steering-light-f37cd2add0.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/emergency-steering.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-emergency-steering-095eb92035.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/forward-collision-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-forward-collision-light-e169b856c1.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/forward-collision.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-forward-collision-2b2a33d52e.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/lane-departure-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-lane-departure-light-678eea1d96.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/lane-departure.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-lane-departure-b96671b303.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/lane-keeping-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-lane-keeping-light-38edf5eb3e.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/lane-keeping.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-lane-keeping-a00ad3893b.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/low-speed-braking-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-low-speed-braking-light-1970c6339c.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/low-speed-braking.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-low-speed-braking-8b9771c8d0.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/rear-collision-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-rear-collision-light-2a27b87920.avif", 714],
  "/zhuyan/hmi-assets/settings/detail-driving/rear-collision.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-rear-collision-1a3df88313.avif", 952],
  "/zhuyan/hmi-assets/settings/detail-driving/word-comfort-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-comfort-light-c39a98d0fd.avif", 550],
  "/zhuyan/hmi-assets/settings/detail-driving/word-comfort.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-comfort-4385156147.avif", 330],
  "/zhuyan/hmi-assets/settings/detail-driving/word-eco-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-eco-light-3d7e7e98c5.avif", 380],
  "/zhuyan/hmi-assets/settings/detail-driving/word-eco.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-eco-11af6087df.avif", 196],
  "/zhuyan/hmi-assets/settings/detail-driving/word-performance-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-performance-light-ec6d48d203.avif", 550],
  "/zhuyan/hmi-assets/settings/detail-driving/word-performance.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-performance-a59038ca0b.avif", 266],
  "/zhuyan/hmi-assets/settings/detail-driving/word-snow-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-snow-light-185ca66b0b.avif", 550],
  "/zhuyan/hmi-assets/settings/detail-driving/word-snow.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-snow-b456bcb706.avif", 274],
  "/zhuyan/hmi-assets/settings/detail-driving/word-sport-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-sport-light-132d2ea32b.avif", 550],
  "/zhuyan/hmi-assets/settings/detail-driving/word-sport.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-driving-word-sport-3d57b84baf.avif", 270],
  "/zhuyan/hmi-assets/settings/detail-light-energy/cabin-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-light-energy-cabin-light-c3a840c568.avif", 2172],
  "/zhuyan/hmi-assets/settings/detail-light-energy/cabin.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-light-energy-cabin-66243af083.avif", 2400],
  "/zhuyan/hmi-assets/settings/detail-sound/device-fragrance.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-device-fragrance-a44639140c.avif", 288],
  "/zhuyan/hmi-assets/settings/detail-sound/device-fridge.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-device-fridge-34c623632b.avif", 285],
  "/zhuyan/hmi-assets/settings/detail-sound/device-lamp.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-device-lamp-a1b376383a.avif", 288],
  "/zhuyan/hmi-assets/settings/detail-sound/device-tv.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-device-tv-68c203cd61.avif", 288],
  "/zhuyan/hmi-assets/settings/detail-sound/device-vacuum.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-device-vacuum-b769e56eb5.avif", 288],
  "/zhuyan/hmi-assets/settings/detail-sound/devices-interior-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-devices-interior-light-c577a7bf15.avif", 1820],
  "/zhuyan/hmi-assets/settings/detail-sound/devices-interior.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-devices-interior-d1b16df22b.avif", 2400],
  "/zhuyan/hmi-assets/settings/detail-sound/devices-shadow-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-devices-shadow-light-c98aaa642e.avif", 1820],
  "/zhuyan/hmi-assets/settings/detail-sound/devices-shadow.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-devices-shadow-a3160965cb.avif", 2400],
  "/zhuyan/hmi-assets/settings/detail-sound/sound-glow.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-sound-glow-a2d3467dd0.avif", 742],
  "/zhuyan/hmi-assets/settings/detail-sound/sound-interior-light.webp": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-sound-interior-light-ca45dbc43b.avif", 1632],
  "/zhuyan/hmi-assets/settings/detail-sound/sound-interior.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-sound-interior-4d9c0fea49.avif", 2389],
  "/zhuyan/hmi-assets/settings/detail-sound/sound-wave.png": ["/zhuyan/hmi-assets/screen-images/settings-detail-sound-sound-wave-5675ad8f79.webp", 768]
};
function x8(c, f) {
  var p;
  return ((p = c[f]) == null ? void 0 : p[0]) ?? f;
}
const mu = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAGgAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAIm1kYXQSAAoFGAA2BCAyDxQAAwwwxAAAeUzf04wubQ==";
function hu(c) {
  return new Promise((f) => {
    const p = new Image(), u = (y) => {
      clearTimeout(m), p.onload = p.onerror = null, f(y);
    }, m = setTimeout(() => u(!1), 120);
    p.onload = () => u(p.naturalWidth > 0), p.onerror = () => u(!1), p.src = c;
  });
}
function gu(c) {
  return Object.fromEntries(Object.entries(c).filter(([, [f]]) => !f.endsWith(".avif")));
}
function Ti(c, f) {
  return f == null ? void 0 : f.map(([p, u]) => {
    var m;
    return `${x8(c, p)} ${((m = c[p]) == null ? void 0 : m[1]) ?? u}w`;
  }).join(", ");
}
function Cu(c, { src: f, candidates: p, designWidth: u, sizes: m }) {
  const y = `${f}?size=screen`, b = u && c[y] && c[f] ? [[y, c[y][1]], [f, c[f][1]]] : p;
  return {
    src: x8(c, f),
    srcset: Ti(c, b),
    sizes: m ?? (b && u ? `min(${u / 19.2}vw, ${u / 10.8}vh)` : void 0)
  };
}
const ji = Z.createContext(!1);
let Q6 = zi;
async function vu() {
  await (window.hmiAvifSupport ?? hu(mu)) || (Q6 = gu(zi));
}
function yu(c, f) {
  return Z.useContext(ji) && f ? f : c;
}
function U6(c) {
  return x8(Q6, c);
}
function Ni(c) {
  return Cu(Q6, c);
}
function bu(c) {
  return Ti(Q6, c);
}
function fr(c, f = "high") {
  const p = new Image(), u = () => typeof p.decode == "function" ? p.decode() : p.complete ? p.naturalWidth ? Promise.resolve() : Promise.reject(new Error("图片不可用")) : new Promise((m, y) => {
    p.onload = m, p.onerror = y;
  });
  return p.fetchPriority = f, p.src = U6(c), u().catch((m) => {
    if (U6(c) === c) throw m;
    return p.src = c, u();
  }).then(() => p);
}
const _6 = /* @__PURE__ */ new Map();
function Oi() {
  const c = navigator.connection;
  return (c == null ? void 0 : c.saveData) || ["slow-2g", "2g"].includes(c == null ? void 0 : c.effectiveType);
}
function R6(c, f = "low", p) {
  if (f === "low" && Oi() || p != null && p.aborted) return Promise.resolve();
  const u = f === "low" ? c.slice(0, 1) : c;
  return Promise.all(u.map((m) => {
    const { src: y, srcset: b, sizes: A } = Ni(m), g = JSON.stringify([y, b, A]), C = f === "high" ? m.priority ?? "high" : f, M = _6.get(g);
    if (M)
      return (M.image.fetchPriority === "low" || C === "high") && (M.image.fetchPriority = C), f !== "low" && (M.keep = !0), M.ready;
    const T = new Image();
    T.fetchPriority = C;
    let Y;
    const U = new Promise((X) => {
      Y = X;
    }), $ = () => {
      T.onload = T.onerror = null, p == null || p.removeEventListener("abort", ne), _6.delete(g), Y();
    }, ne = () => {
      var X;
      (X = _6.get(g)) != null && X.keep || ($(), T.removeAttribute("srcset"), T.removeAttribute("src"));
    };
    return T.onload = T.onerror = $, _6.set(g, { image: T, ready: U, keep: f !== "low" }), p == null || p.addEventListener("abort", ne, { once: !0 }), A && (T.sizes = A), b && (T.srcset = b), T.src = y, U;
  }));
}
function t4(c, f, p = 150) {
  var b;
  if (!f.length || document.hidden || navigator.onLine === !1 || Oi() || ((b = navigator.connection) == null ? void 0 : b.effectiveType) === "3g") return;
  const u = new AbortController(), m = () => u.signal.aborted || document.hidden || navigator.onLine === !1;
  let y;
  return R6(c, "auto", u.signal).then(() => {
    m() || (y = setTimeout(async () => {
      for (let A = 0; A < f.length && !m(); A += 2)
        await Promise.all(f.slice(A, A + 2).map((g) => R6([g], "low", u.signal)));
    }, p));
  }), () => {
    clearTimeout(y), u.abort();
  };
}
function j2({ src: c, srcSet: f, sizes: p, candidates: u, designWidth: m, ...y }) {
  const b = Ni({ src: c, sizes: p, candidates: u, designWidth: m }), A = Z.useRef(null);
  Z.useEffect(() => {
    const C = A.current, M = () => {
      !C || C.naturalWidth || !C.complete || ((f ?? b.srcset) && (C.srcset = f ?? b.srcset), C.src = b.src);
    };
    return window.addEventListener("online", M), () => window.removeEventListener("online", M);
  }, [b.src, b.srcset, f]);
  function g({ currentTarget: C }) {
    C.getAttribute("src") === c && !C.srcset || (C.removeAttribute("srcset"), C.src = c);
  }
  return /* @__PURE__ */ o.jsx(
    "img",
    {
      ref: A,
      decoding: "async",
      onError: g,
      src: b.src,
      srcSet: f ?? b.srcset,
      sizes: b.sizes,
      ...y
    }
  );
}
const di = (c) => `/zhuyan/hmi-assets/bitmaps/${c}.png`, a4 = (c) => F6(`/zhuyan/hmi-assets/navigation-20261112/${c}.svg`), pi = (c) => Math.max(0, Math.min(1, c || 0)), xu = Z.memo(function({ pane: f, onFeedback: p }) {
  const [u, m] = Z.useState(""), [y, b] = Z.useState(!0), A = yu(di("map"), "/zhuyan/hmi-assets/bitmaps/map-light.webp"), g = pi((f.width - 628) / 646), C = pi((f.width - 1274) / 646), M = C > 0.98, T = g > 0.98;
  return /* @__PURE__ */ o.jsxs("div", { className: "hmi-navigation-pane", "data-map-full": M, children: [
    /* @__PURE__ */ o.jsx(
      j2,
      {
        className: "hmi-navigation-image",
        src: A,
        alt: "原稿地图视觉参考",
        draggable: "false",
        style: { left: -821 + 399 * g + 422 * C, top: -50 * (g - C), width: 1742 + 178 * g, height: 980 + 100 * g }
      }
    ),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-top" }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-navigation-shade hmi-navigation-shade-bottom", style: { top: 440 + 100 * C } }),
    /* @__PURE__ */ o.jsx(
      j2,
      {
        className: "hmi-navigation-position",
        src: di("map-position"),
        alt: "当前位置",
        draggable: "false",
        style: { left: 363 + 516 * g + 422 * C, top: 589 - 31 * g + 50 * C, width: 100 + 20 * g, height: 100 + 20 * g }
      }
    ),
    /* @__PURE__ */ o.jsxs("form", { className: "hmi-navigation-search", style: { left: 40 + 20 * g, top: 108 + 40 * g }, onSubmit: (Y) => {
      Y.preventDefault(), p(u.trim() ? `已输入目的地「${u.trim()}」；真实导航服务待接入。` : "请输入目的地。");
    }, children: [
      /* @__PURE__ */ o.jsx("img", { src: a4("search"), alt: "" }),
      /* @__PURE__ */ o.jsx("input", { "aria-label": "搜索目的地", placeholder: "搜索目的地", value: u, onChange: (Y) => m(Y.target.value) })
    ] }),
    /* @__PURE__ */ o.jsxs(
      "nav",
      {
        className: "hmi-navigation-tools",
        "aria-label": "地图工具",
        "aria-hidden": !T,
        inert: !T,
        style: { opacity: g, transform: `translateY(${20 * (1 - g)}px)` },
        children: [
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "地图朝向：正北", onClick: () => p("当前地图为正北朝向；真实地图服务待接入。"), children: [
            /* @__PURE__ */ o.jsx("img", { src: a4("north"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "正北" })
          ] }),
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "路况显示", "aria-pressed": y, onClick: () => {
            b(!y), p(y ? "路况显示状态已关闭；实时路况服务待接入。" : "路况显示状态已开启；实时路况服务待接入。");
          }, children: [
            /* @__PURE__ */ o.jsx("img", { src: a4("traffic"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "路况" })
          ] }),
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "查找充电站", onClick: () => p("充电站查询入口已响应；真实地图与充电站数据待接入。"), children: [
            /* @__PURE__ */ o.jsx("img", { src: a4("charge"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "充电" })
          ] }),
          /* @__PURE__ */ o.jsxs("button", { "aria-label": "地图设置", onClick: () => p("地图设置入口已响应；原稿未提供后续设置页面。"), children: [
            /* @__PURE__ */ o.jsx("img", { src: a4("settings"), alt: "" }),
            /* @__PURE__ */ o.jsx("span", { children: "设置" })
          ] })
        ]
      }
    )
  ] });
}), l4 = (c) => `/zhuyan/hmi-assets/control-center/${c}.svg`, mi = /* @__PURE__ */ new WeakMap(), wu = [
  ["lock", "车锁", 200, 128],
  ["charge", "充电口", 432, 128],
  ["windows", "门窗锁", 664, 128, !0],
  ["child-lock", "儿童锁", 896, 128, !0],
  ["trunk", "后尾门调节", 200, 320, !0],
  ["mirror", "后视镜调节", 432, 320, !0],
  ["seat", "座椅舒适", 664, 320, !0],
  ["wireless", "无线充电", 896, 320],
  ["front-defog", "前挡风除雾", 200, 512],
  ["rear-defog", "后挡风除雾", 432, 512],
  ["hud", "HUD调节", 664, 512],
  ["clean", "屏幕清洁", 896, 512],
  ["fragrance", "香氛", 200, 704],
  ["rear-screen", "后排娱乐屏", 432, 704]
], Au = [
  ["off", "关闭车外灯光", "OFF"],
  ["position", "位置灯", null, "position-light"],
  ["lowBeam", "近光灯", null, "low-beam"],
  ["auto", "自动灯光", "AUTO"]
];
function Su({ settings: c, scene: f, vehicle: p, onFeedback: u, onOpenSettings: m, onOpenApp: y, progress: b = 1 }) {
  const { values: A } = Z.useSyncExternalStore(c.subscribe, c.getSnapshot), [g, C] = Z.useState(() => mi.get(c) || {
    "rear-screen": !1
  }), M = (X) => u == null ? void 0 : u(X), T = (X, H) => {
    const K = { ...g, [X]: !g[X] };
    mi.set(c, K), C(K), M(`${H}：${K[X] ? "开启" : "关闭"}。当前为界面状态预览。`);
  }, Y = (X, H) => {
    if (X === "lock")
      f.setState({ locked: !p.locked }), M(`车辆状态：${p.locked ? "已解锁" : "已锁定"}。`);
    else if (X === "charge")
      f.setState({ chargePort: !p.chargePort }), M(`充电口状态：${p.chargePort ? "关闭" : "打开"}。`);
    else if (X === "windows" || X === "child-lock" || X === "trunk")
      m == null || m("doors");
    else if (X === "seat")
      y == null || y("seat");
    else if (["wireless", "fragrance", "front-defog", "rear-defog"].includes(X)) {
      const K = { wireless: "wirelessCharging", fragrance: "fragrancePower", "front-defog": "climateFrontDefog", "rear-defog": "climateRearDefog" }[X];
      c.toggle(K), M(`${H}：${A[K] ? "关闭" : "开启"}。`);
    } else X === "hud" ? m == null || m("display", "hud") : Object.prototype.hasOwnProperty.call(g, X) ? T(X, H) : M(`${H}：原稿未提供展开界面，待后续接入。`);
  }, U = (X) => X === "lock" ? p.locked : X === "charge" ? p.chargePort : X === "wireless" ? A.wirelessCharging : X === "fragrance" ? A.fragrancePower : X === "front-defog" ? A.climateFrontDefog : X === "rear-defog" ? A.climateRearDefog : Object.prototype.hasOwnProperty.call(g, X) ? g[X] : void 0, $ = A.centerBrightness, ne = 48 + 254 * $ / 100;
  return /* @__PURE__ */ o.jsxs("section", { className: "hmi-control-center", "aria-label": "负一屏快捷控制", "data-progress": b, children: [
    /* @__PURE__ */ o.jsx("div", { className: "hmi-control-center-backdrop", "aria-hidden": "true", children: /* @__PURE__ */ o.jsx(j2, { src: "/zhuyan/hmi-assets/control-center/background.png", alt: "", draggable: "false" }) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-center-content", children: [
      wu.map(([X, H, K, re, ve]) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-tile",
          style: { left: K, top: re },
          "aria-label": H,
          "aria-pressed": U(X),
          onClick: () => Y(X, H),
          children: [
            /* @__PURE__ */ o.jsx("span", { children: H }),
            /* @__PURE__ */ o.jsx("img", { className: "hmi-control-tile-icon", src: l4(X), alt: "", draggable: "false" }),
            ve && /* @__PURE__ */ o.jsx("img", { className: "hmi-control-tile-corner", src: l4("corner"), alt: "", draggable: "false" })
          ]
        },
        X
      )),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-phone",
          "aria-label": "手机互联",
          onClick: () => M("手机互联：当前展示原稿示意，设备连接服务待接入。"),
          children: [
            /* @__PURE__ */ o.jsx("span", { children: "手机互联" }),
            /* @__PURE__ */ o.jsx(j2, { src: "/zhuyan/hmi-assets/control-center/phone-artwork.png", alt: "", draggable: "false" })
          ]
        }
      ),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-wide hmi-control-lights", role: "group", "aria-label": "灯光调节", children: [
        /* @__PURE__ */ o.jsx("span", { children: "灯光调节" }),
        /* @__PURE__ */ o.jsx("div", { className: "hmi-control-light-options", children: Au.map(([X, H, K, re], ve) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            style: { left: 8 + 92 * ve },
            "aria-label": H,
            "aria-pressed": p.lights.mode === X,
            onClick: () => f.setState({ lights: { mode: X } }),
            children: re ? /* @__PURE__ */ o.jsx("img", { src: l4(re), alt: "", draggable: "false" }) : K
          },
          X
        )) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-wide hmi-control-brightness", children: [
        /* @__PURE__ */ o.jsx("span", { children: "亮度调节" }),
        /* @__PURE__ */ o.jsx("img", { src: l4("brightness"), alt: "", draggable: "false" }),
        /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-brightness-track", children: [
          /* @__PURE__ */ o.jsx("div", { style: { width: ne }, children: /* @__PURE__ */ o.jsx("i", {}) }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "range",
              "aria-label": "中控屏亮度",
              "aria-valuetext": `${$}%`,
              min: "0",
              max: "100",
              step: "1",
              value: $,
              onChange: (X) => c.set("centerBrightness", Number(X.target.value))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "hmi-control-custom",
          "aria-label": "自定义快捷控制",
          onClick: () => M("自定义快捷控制：原稿未提供编辑界面，当前保持已设计的功能顺序。"),
          children: [
            /* @__PURE__ */ o.jsx("img", { src: l4("custom"), alt: "", draggable: "false" }),
            /* @__PURE__ */ o.jsx("span", { children: "自定义" })
          ]
        }
      ),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-control-pagination", "aria-label": "快捷控制第1页，共2页", children: [
        /* @__PURE__ */ o.jsx("i", {}),
        /* @__PURE__ */ o.jsx("i", {})
      ] })
    ] })
  ] });
}
const Lu = [
  ["frontLeft", "DoorFrLeft", "y", -62, 10],
  ["frontRight", "DoorFrRight", "y", 62, 10],
  ["rearLeft", "DoorRearLeft", "y", -65, 11],
  ["rearRight", "DoorRearRight", "y", 65, 11],
  ["chargePort", "ChargingCover", "z", 100, 14],
  ["trunk", "DoorTrunk", "x", 90, 7]
];
function Eu(c) {
  const f = Lu.map(([m, y, b, A, g]) => ({
    key: m,
    name: y,
    axis: b,
    radians: A * Math.PI / 180,
    frequency: g,
    position: 0,
    velocity: 0,
    target: 0,
    nodes: []
  }));
  function p(m) {
    const y = f.map((b) => Object.entries(m).map(([A, g]) => {
      const C = g.getObjectByName(A + "__" + b.name);
      if (!C) throw new Error("缺少车身活动部件 " + A + "__" + b.name);
      return b.key === "trunk" && C.attach(g.getObjectByName(A + "__TaillightsTrunk")), { node: C, closed: C.rotation[b.axis] };
    }));
    f.forEach((b, A) => {
      b.nodes = y[A];
      for (const { node: g, closed: C } of b.nodes) g.rotation[b.axis] = C + b.radians * b.position;
    });
  }
  p(c);
  let u = null;
  return {
    setGroups: p,
    setTargets(m) {
      for (const y of f) {
        let b = y.key === "chargePort" ? Number(m.chargePort) : m.doors[y.key];
        y.key === "trunk" && (b *= m.trunkHeight), b !== y.target && u === null && (u = performance.now()), y.target = b;
      }
    },
    advance(m) {
      if (u === null) return { changed: !1, moving: !1 };
      const y = Math.max(0, (m - u) / 1e3);
      let b = !1, A = !1;
      for (const g of f) {
        if (g.position === g.target && g.velocity === 0) continue;
        const C = b8(g.position, g.velocity, g.target, y, g.frequency);
        Math.abs(C.position - g.target) < 6e-4 && Math.abs(C.velocity) < 6e-3 ? (g.position = g.target, g.velocity = 0) : (g.position = C.position, g.velocity = C.velocity, b = !0);
        for (const { node: M, closed: T } of g.nodes) M.rotation[g.axis] = T + g.radians * g.position;
        A = !0;
      }
      return u = b ? m : null, { changed: A, moving: b };
    }
  };
}
const H3 = 120, a0 = (c) => (c % H3 + H3) % H3, z6 = (c) => a0(Math.round(c * H3 / (2 * Math.PI))), o4 = (c, f) => Math.min(a0(c - f), a0(f - c)), r4 = [1, 119], Y6 = [3, 117, 16, 104, 40, 80, 56, 64, 9, 111, 24, 96, 32, 88, 48, 72], p8 = [6, 114, 28, 92, 60, 44, 76, 12, 108, 20, 100, 36, 84, 52, 68], a8 = [...r4, ...Y6], l8 = { arcA: Y6, arcB: p8 };
function n8(c, f, p = 0) {
  let u = p;
  for (const m of f)
    o4(m, c) < o4(u, c) && (u = m);
  return u;
}
async function Du(c, f, p = Y6) {
  var y, b;
  if (!c.ok) throw Error("Missing orbit strip");
  const u = (b = (y = c.body) == null ? void 0 : y.getReader) == null ? void 0 : b.call(y);
  let m = u ? new Uint8Array() : new Uint8Array(await c.arrayBuffer());
  for (const A of p) {
    let g;
    for (; ; ) {
      if (m.length >= 4) {
        if (g = 4 + new DataView(m.buffer, m.byteOffset).getUint32(0, !0), g < 16 || g > 512e3) throw Error("Invalid orbit frame");
        if (m.length >= g) break;
      }
      const C = await (u == null ? void 0 : u.read());
      if (!C || C.done) throw Error("Incomplete orbit strip");
      const M = new Uint8Array(m.length + C.value.length);
      M.set(m), M.set(C.value, m.length), m = M;
    }
    f(A, new Blob([m.subarray(4, g)], { type: "image/webp" })), m = m.subarray(g);
  }
}
function Bu(c, f) {
  if (!(!c || c.hidden || f.aborted || !matchMedia("(pointer: coarse)").matches))
    return new Promise((p) => {
      const u = c.parentElement;
      let m = setTimeout(A, 1400);
      function y() {
        clearTimeout(m), m = setTimeout(A, 4e3);
      }
      function b() {
        clearTimeout(m), m = setTimeout(A, 350);
      }
      function A() {
        clearTimeout(m), u.removeEventListener("pointerdown", y), u.removeEventListener("pointermove", g), u.removeEventListener("lostpointercapture", b), f.removeEventListener("abort", A), p();
      }
      function g(C) {
        C.buttons && y();
      }
      u.addEventListener("pointerdown", y), u.addEventListener("pointermove", g), u.addEventListener("lostpointercapture", b), f.addEventListener("abort", A, { once: !0 });
    });
}
function Mu(c, f) {
  var oe, we, z;
  const p = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set();
  let b = 0, A = 1, g = 0, C = !1, M = !1;
  const T = /* @__PURE__ */ new Set();
  let Y = 0, U = 1, $ = !1, ne = !1, X = !1, H = !0;
  const K = ((oe = navigator.connection) == null ? void 0 : oe.saveData) || ((z = (we = navigator.connection) == null ? void 0 : we.effectiveType) == null ? void 0 : z.endsWith("2g")), re = innerWidth * Math.min(devicePixelRatio || 1, 1.5) > 1440 ? 2880 : 1440;
  let ve;
  function W() {
    if (X || !$ || !ne) return;
    const j = z6(b), G = n8(j, [0, ...u.keys()], g);
    if (G === g || ve) return;
    let te = G;
    const ae = a0(j - g) <= H3 / 2 ? 1 : -1;
    if (o4(g, G) > 8) {
      let h;
      for (let D = 8; D > 0; D--) {
        const V = a0(g + D * ae);
        if (!V || p.has(V)) {
          h = V;
          break;
        }
      }
      if (h !== void 0) {
        if (h && !u.has(h)) {
          P(h);
          return;
        }
        te = h, ve = requestAnimationFrame(() => {
          ve = 0, W();
        });
      } else if (m.has("arcA") || m.has("arcB")) return;
    }
    g = te, c.replaceChildren(...te ? [u.get(te)] : []), c.dataset.frame = String(te), H && (H = !1, performance.mark("hmi-orbit-first-turn"));
  }
  const ye = /* @__PURE__ */ new Set();
  function P(j) {
    if (!j || !p.has(j) || u.has(j) || ye.has(j)) return;
    ye.add(j);
    const G = new Image();
    G.draggable = !1, G.alt = "", G.onload = () => {
      if (ye.delete(j), !X && (u.set(j, G), W(), !C && [1, 3, 6].some((te) => u.has(te) && u.has(H3 - te)) && (C = !0, performance.mark("hmi-orbit-ready"), f()), u.size > 6)) {
        const te = z6(b), ae = [...u.keys()].filter((h) => h !== g && (C || h !== 1 && h !== 119));
        ae.sort((h, D) => o4(D, te) - o4(h, te)), u.delete(ae[0]);
      }
    }, G.onerror = () => {
      X || (ye.delete(j), URL.revokeObjectURL(p.get(j)), p.delete(j), y.add(j));
    }, G.src = p.get(j);
  }
  function O() {
    if (X || !$ || document.hidden) return;
    const j = z6(b), G = (D) => a0(j + A * D), te = M ? [j, G(U), G(2 * U), G(1), G(-1), G(2)] : [];
    if (ne && !K)
      for (const D of Object.keys(l8))
        T.has(D) || (T.add(D), se(D, !0));
    const ae = m.has("arcA") || m.has("arcB"), h = M ? [...te, ...a8, ...p8] : ne ? a8 : r4;
    if (C || (P(1), P(119)), M) {
      const D = n8(j, p.keys(), g);
      P(D);
      for (const V of te.slice(0, 3))
        ye.size < 3 && P(n8(V, p.keys(), g));
    } else ne && (P(3), P(117), C || (P(6), P(114)));
    W();
    for (const D of h) {
      if (m.size >= (ae ? 3 : M ? 4 : 2)) break;
      if (!D || p.has(D) || m.has(D) || y.has(D) || m.has("arcA") && Y6.includes(D) || m.has("arcB") && p8.includes(D) || K && (!ne || !r4.includes(D) && !te.includes(D)) || ae && !r4.includes(D) && !te.includes(D)) continue;
      const V = r4.includes(D) || !ae && (te.includes(D) || a8.includes(D));
      if (!V && m.size >= 2) break;
      se(D, V);
    }
  }
  async function se(j, G) {
    var ge, Be;
    const te = l8[j], ae = j + (te ? ".bin" : ".webp"), h = "/zhuyan/hmi-assets/orbit-v1/" + re + "/" + ae, D = (ge = window.hmiOrbitHead) == null ? void 0 : ge.get(h);
    (Be = window.hmiOrbitHead) == null || Be.delete(h);
    const V = (D == null ? void 0 : D.controller) ?? new AbortController();
    m.set(j, V);
    let ee;
    function me() {
      clearTimeout(ee), ee = setTimeout(() => V.abort(), te ? 16e3 : 1e4);
    }
    me();
    try {
      const qe = await ((D == null ? void 0 : D.request) ?? fetch(h, {
        priority: G ? "high" : "low",
        signal: V.signal
      }));
      if (te) {
        await Du(qe, (p1, Y1) => {
          m.get(j) === V && (me(), p.has(p1) || p.set(p1, URL.createObjectURL(Y1)), O());
        }, te);
        return;
      }
      if (!qe.ok) throw Error("Missing orbit frame");
      const je = await qe.blob();
      !X && m.get(j) === V && p.set(j, URL.createObjectURL(je));
    } catch {
      !te && m.get(j) === V && y.add(j);
    } finally {
      clearTimeout(ee), m.get(j) === V && (m.delete(j), O());
    }
  }
  function F() {
    var j;
    if (window.hmiOrbitHead) {
      for (const { controller: G } of window.hmiOrbitHead.values()) G.abort();
      ((j = window.frameElement) == null ? void 0 : j.hmiOrbitHead) === window.hmiOrbitHead && delete window.frameElement.hmiOrbitHead, delete window.hmiOrbitHead;
    }
  }
  function k() {
    for (const [j, G] of m)
      l8[j] && T.delete(j), G.abort();
    m.clear();
  }
  function J() {
    y.clear(), O();
  }
  function le() {
    document.hidden ? k() : J();
  }
  return window.addEventListener("online", J), document.addEventListener("visibilitychange", le), {
    update(j, G) {
      $ = j, ne = G, $ ? J() : k(), ne && $ && !document.hidden && F();
    },
    turn(j, G) {
      if (!$ || !ne || !j) return;
      y.delete(z6(b - Math.PI * j * G));
      const te = performance.now(), ae = te - Y, h = Math.abs(j * G) * H3 / 2;
      U = ae > 0 && ae < 140 ? Math.min(6, Math.max(1, Math.round(h * 90 / ae))) : 1, Y = te, A = -Math.sign(j), b -= Math.PI * j * G, M = !0, O();
    },
    get yaw() {
      return 2 * Math.PI * g / H3;
    },
    dispose() {
      X = !0, cancelAnimationFrame(ve), F(), k(), document.removeEventListener("visibilitychange", le), window.removeEventListener("online", J), c.replaceChildren();
      for (const j of p.values()) URL.revokeObjectURL(j);
      p.clear(), u.clear();
    }
  };
}
let ku = 1;
const r1 = (c) => JSON.parse(JSON.stringify(c)), N6 = (c, f, p) => Math.max(f, Math.min(p, c)), _u = () => ({
  locked: !0,
  doors: { frontLeft: 0, frontRight: 0, rearLeft: 0, rearRight: 0, trunk: 0, hood: 0 },
  windows: { frontLeft: 0, frontRight: 0, rearLeft: 0, rearRight: 0 },
  lights: {
    mode: "off",
    lowBeam: !1,
    highBeam: !1,
    position: !1,
    daytimeRunning: !0,
    hazard: !1,
    cabin: !1,
    rearFog: !1,
    ambientEnabled: !0,
    ambientMode: "static",
    ambientBrightness: 0.5,
    ambientColorMode: "single",
    ambientHuePosition: 0.5
  },
  chargePort: !1,
  // Values are normalized physical-state intents, not a renderer animation.
  // Roof ventilation is distinct from sliding the glass partly open.
  sunroof: 0.5,
  sunroofVent: !1,
  sunshade: 0.5,
  trunkHeight: 0.6
}), Ui = {
  "lights.mode": ["off", "lowBeam", "position", "auto"],
  "lights.ambientMode": ["static", "music"],
  "lights.ambientColorMode": ["single", "multiple"]
};
function m8(c, f, p = "") {
  var u;
  for (const [m, y] of Object.entries(f || {})) {
    if (!Object.prototype.hasOwnProperty.call(c, m)) continue;
    const b = p ? `${p}.${m}` : m;
    c[m] && typeof c[m] == "object" && !Array.isArray(c[m]) ? m8(c[m], y, b) : typeof c[m] == "number" && Number.isFinite(y) ? c[m] = N6(y, 0, 1) : (typeof c[m] == "boolean" && typeof y == "boolean" || typeof c[m] == "string" && ((u = Ui[b]) != null && u.includes(y))) && (c[m] = y);
  }
}
function hi(c, f) {
  if (!(f != null && f.lights)) return;
  const p = c.lights;
  if (Object.prototype.hasOwnProperty.call(f.lights, "mode") && Ui["lights.mode"].includes(f.lights.mode)) {
    if (p.mode === "auto") return;
    p.lowBeam = p.mode === "lowBeam", p.position = p.mode === "position", p.highBeam = !1;
  } else p.mode !== "auto" && (Object.prototype.hasOwnProperty.call(f.lights, "lowBeam") || Object.prototype.hasOwnProperty.call(f.lights, "position")) && (p.mode = p.lowBeam ? "lowBeam" : p.position ? "position" : "off");
}
class gi {
  constructor({ initialState: f, invalidate: p = null } = {}) {
    this.id = `hmi-vehicle-scene-${ku++}`, this.state = _u(), m8(this.state, f), hi(this.state, f), this.environment = {
      sky: null,
      ground: null,
      reflections: null,
      exposure: 1,
      shadows: { enabled: !0, dynamic: !0 }
    }, this.pointerState = { dragging: !1, x: 0, y: 0, deltaX: 0, deltaY: 0, orbit: { yaw: 0, pitch: 0 } }, this.adapter = null, this.frame = null, this.listeners = /* @__PURE__ */ new Set(), this.disposed = !1, this.invalidate = p, this.lastViewport = null, this.lastCamera = null;
  }
  /**
   * Optional real-renderer hooks:
   * initialize(snapshot), setVehicleState(state), setEnvironment(environment),
   * resize(viewport), setCamera(composition), setPointer(pointer), render(frame),
   * dispose(). Adapter owns a persistent model, not one model per layout.
   */
  connect(f) {
    var p, u, m, y, b, A, g, C, M, T;
    if (this.disposed) throw new Error("VehicleScene has been disposed");
    return f === this.adapter ? () => {
    } : ((u = (p = this.adapter) == null ? void 0 : p.dispose) == null || u.call(p), this.adapter = f || null, this.lastViewport = null, this.lastCamera = null, this.adapter && ((y = (m = this.adapter).initialize) == null || y.call(m, this.getSnapshot()), (A = (b = this.adapter).setVehicleState) == null || A.call(b, r1(this.state)), (C = (g = this.adapter).setEnvironment) == null || C.call(g, r1(this.environment)), (T = (M = this.adapter).setPointer) == null || T.call(M, { ...r1(this.pointerState), deltaX: 0, deltaY: 0 }), this.frame && this.updateFrame(this.frame)), this.notify(), () => {
      var Y, U;
      this.adapter === f && ((U = (Y = this.adapter) == null ? void 0 : Y.dispose) == null || U.call(Y), this.adapter = null, this.notify());
    });
  }
  updateFrame(f) {
    var y, b, A, g, C, M, T;
    if (this.disposed) return;
    this.frame = r1(f);
    const p = (y = f.panes) == null ? void 0 : y.vehicle, u = p ? JSON.stringify(p) : null;
    p && u !== this.lastViewport && ((A = (b = this.adapter) == null ? void 0 : b.resize) == null || A.call(b, r1(p)), this.lastViewport = u);
    const m = f.camera ? JSON.stringify(f.camera) : null;
    f.camera && m !== this.lastCamera && ((C = (g = this.adapter) == null ? void 0 : g.setCamera) == null || C.call(g, r1(f.camera)), this.lastCamera = m), (T = (M = this.adapter) == null ? void 0 : M.render) == null || T.call(M, r1(f));
  }
  setState(f) {
    var p, u;
    if (!this.disposed)
      return m8(this.state, f), hi(this.state, f), (u = (p = this.adapter) == null ? void 0 : p.setVehicleState) == null || u.call(p, r1(this.state)), this.notify(), this.requestRender(), r1(this.state);
  }
  setEnvironment(f = {}) {
    var u, m;
    if (this.disposed) return;
    const p = ["sky", "ground", "reflections", "exposure", "shadows"];
    for (const y of p)
      !Object.prototype.hasOwnProperty.call(f, y) || f[y] === void 0 || (y === "shadows" && f.shadows && typeof f.shadows == "object" ? this.environment.shadows = { ...this.environment.shadows, ...r1(f.shadows) } : this.environment[y] = r1(f[y]));
    (m = (u = this.adapter) == null ? void 0 : u.setEnvironment) == null || m.call(u, r1(this.environment)), this.notify(), this.requestRender();
  }
  /** x/y are normalized pane coordinates. No placeholder artwork is rotated. */
  pointer({ phase: f, x: p = this.pointerState.x, y: u = this.pointerState.y } = {}) {
    var A, g;
    if (this.disposed) return;
    const m = this.pointerState, y = N6(Number.isFinite(p) ? p : m.x, -1, 1), b = N6(Number.isFinite(u) ? u : m.y, -1, 1);
    return m.deltaX = f === "move" && m.dragging ? y - m.x : 0, m.deltaY = f === "move" && m.dragging ? b - m.y : 0, f === "start" && (m.dragging = !0), (f === "end" || f === "cancel") && (m.dragging = !1), m.x = y, m.y = b, m.orbit.yaw += m.deltaX, m.orbit.pitch = N6(m.orbit.pitch + m.deltaY, -1, 1), (g = (A = this.adapter) == null ? void 0 : A.setPointer) == null || g.call(A, r1(m)), this.requestRender(), r1(m);
  }
  /** Bind controller.invalidate after creating the shared layout clock. */
  setInvalidator(f) {
    this.invalidate = f;
  }
  requestRender() {
    var f, p;
    this.disposed || (this.invalidate ? this.invalidate() : this.frame && ((p = (f = this.adapter) == null ? void 0 : f.render) == null || p.call(f, r1(this.frame))));
  }
  getSnapshot() {
    return {
      id: this.id,
      status: this.disposed ? "disposed" : this.adapter ? "connected" : "awaiting-vehicle-assets",
      state: r1(this.state),
      environment: r1(this.environment),
      pointer: r1(this.pointerState),
      frame: this.frame ? r1(this.frame) : null
    };
  }
  subscribe(f) {
    return this.listeners.add(f), f(this.getSnapshot()), () => this.listeners.delete(f);
  }
  notify() {
    for (const f of this.listeners) f(this.getSnapshot());
  }
  dispose() {
    var f, p;
    this.disposed || (this.disposed = !0, (p = (f = this.adapter) == null ? void 0 : f.dispose) == null || p.call(f), this.adapter = null, this.notify(), this.listeners.clear(), this.invalidate = null);
  }
}
const zu = /* @__PURE__ */ JSON.parse('{"dock-settings":{"name":"车辆设置","category":"dock","symbolID":"941BD5D6-556F-4A9E-9FD1-20793E26223E","sourceSymbolName":"首页/dock/icon/设置","sourceMasterLayerId":"C00AEBCD-235E-40DF-BFF7-306E43759ABC","sourceInstanceLayerId":"009AD800-A16B-4028-B407-E16DB3169044","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1116C118-8A23-4361-85D9-DD09FD8A2E1A","archiveRef":"images/cca12c120cf619285fd067d72103412ff14d831e.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"71003c36419dca5e4448000c967d0d54a8637306185097b98e54b673ecce253e"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/dock-settings@4x.png","size":[224,224],"scale":4,"bytes":25591,"colorProfile":"Display P3","sha256":"31b63fdee5a0cbd6ff92dff711e0bb7d2b12937b69a7a9d255b1d03cb32d6172"},"8":{"url":"/zhuyan/hmi-assets/apps/dock-settings@8x.png","size":[448,448],"scale":8,"bytes":72013,"colorProfile":"Display P3","sha256":"b0c30fd52a1fa839bac22243ec43ceae645851dcb406bc917046019ebf0250bf"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/dock-settings@4x.png","srcSet":"/zhuyan/hmi-assets/apps/dock-settings@4x.png 4x, /zhuyan/hmi-assets/apps/dock-settings@8x.png 8x"},"dock-navigation":{"name":"导航","category":"dock","symbolID":"BA118CA5-5B6D-4170-95A5-64C0E64B9DBB","sourceSymbolName":"首页/dock/icon/导航","sourceMasterLayerId":"3A23AC17-A8F5-4FDE-856D-E69F94C4A4CB","sourceInstanceLayerId":"6A06EE1E-0F7D-42BA-9688-1F79587D45E7","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":11,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/dock-navigation@4x.png","size":[224,224],"scale":4,"bytes":26642,"colorProfile":"Display P3","sha256":"01dcc63f9308e6e4bfa932ee5e1f53be50a90cfebe10550fa2686330c1b72d57"},"8":{"url":"/zhuyan/hmi-assets/apps/dock-navigation@8x.png","size":[448,448],"scale":8,"bytes":75454,"colorProfile":"Display P3","sha256":"8575ca89a6a3145e4c3a7f52f7a36cb6b9817311233a9e0e4573f416c3575aa1"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/dock-navigation@4x.png","srcSet":"/zhuyan/hmi-assets/apps/dock-navigation@4x.png 4x, /zhuyan/hmi-assets/apps/dock-navigation@8x.png 8x"},"dock-360":{"name":"360全景","category":"dock","symbolID":"6477060D-1E4D-48AE-AEA9-DA77A2890256","sourceSymbolName":"首页/dock/icon/360","sourceMasterLayerId":"163455B2-E48D-44C0-ADC9-AB9BCF147C23","sourceInstanceLayerId":"D87B9023-6541-432E-B987-C36A129CCD63","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":22,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/dock-360@4x.png","size":[224,224],"scale":4,"bytes":38777,"colorProfile":"Display P3","sha256":"0f83697ceb8df399049e3843d90f942d3af0cc5d83de94bbc437b0edf2c8a1e3"},"8":{"url":"/zhuyan/hmi-assets/apps/dock-360@8x.png","size":[448,448],"scale":8,"bytes":118539,"colorProfile":"Display P3","sha256":"d9421917821ab2432defbf374b5e356e17f9752faf644c6afc6855de63dd1e45"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/dock-360@4x.png","srcSet":"/zhuyan/hmi-assets/apps/dock-360@4x.png 4x, /zhuyan/hmi-assets/apps/dock-360@8x.png 8x"},"dock-qq-music":{"name":"QQ音乐","category":"dock","symbolID":"ADE0DF51-5487-426D-8C46-252E17F36DC0","sourceSymbolName":"首页/dock/icon/QQ音乐","sourceMasterLayerId":"C3D61FEA-8492-4813-8140-AD66D690AFFC","sourceInstanceLayerId":"CD58ED0B-6BAA-4D35-9FF0-412E26CB0987","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":5,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/dock-qq-music@4x.png","size":[224,224],"scale":4,"bytes":12132,"colorProfile":"Display P3","sha256":"0cc3c417209a19f1adf73a1e7d98462859224cbbf7e9afdbc58b7658eb332509"},"8":{"url":"/zhuyan/hmi-assets/apps/dock-qq-music@8x.png","size":[448,448],"scale":8,"bytes":26606,"colorProfile":"Display P3","sha256":"f1048df0676157c8e3704b795bd7179af5ee1a0750805f8b094bd29a38a8b588"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/dock-qq-music@4x.png","srcSet":"/zhuyan/hmi-assets/apps/dock-qq-music@4x.png 4x, /zhuyan/hmi-assets/apps/dock-qq-music@8x.png 8x"},"dock-weather":{"name":"天气","category":"dock","symbolID":"491D6CFD-3BFB-4818-896D-6DE17401B5D5","sourceSymbolName":"首页/dock/icon/天气","sourceMasterLayerId":"A926EA74-86B8-4CC2-B942-07F88D4FF8E1","sourceInstanceLayerId":"5570B04A-60D3-4BF6-82A9-DF6C20A80205","nativeSize":[56,56],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"A1341AA1-98A2-420C-879C-BF62BCA939E4","archiveRef":"images/8467a77d90e963e38f1947b75cdd5add8e70aa81.png","pixelSize":[1000,1000],"nativeLayerSize":[56,56],"sha256":"eb7867a51b70bb9c48f36c10b8daf3be16a14408e7e67d3b4c275d34d30ac747"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/dock-weather@4x.png","size":[224,224],"scale":4,"bytes":19032,"colorProfile":"Display P3","sha256":"f2420df95baf567a84c56353f69fa95fcded87ded789c5398db77ba6c5b1541c"},"8":{"url":"/zhuyan/hmi-assets/apps/dock-weather@8x.png","size":[448,448],"scale":8,"bytes":50742,"colorProfile":"Display P3","sha256":"5aab6eaaab8b5e6ed880aa4e93de206e05777b0a47f8bb3ffbe5387c9542ced7"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/dock-weather@4x.png","srcSet":"/zhuyan/hmi-assets/apps/dock-weather@4x.png 4x, /zhuyan/hmi-assets/apps/dock-weather@8x.png 8x"},"dock-apps":{"name":"应用中心","category":"dock","symbolID":"AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4","sourceSymbolName":"首页/dock/icon/融合","sourceMasterLayerId":"0FD87AF1-C496-41DD-A1AF-BA33DEB88C3F","sourceInstanceLayerId":"BCE75B5E-A04E-4992-B41B-1B805690EB07","nativeSize":[56,56],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":28,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/dock-apps@4x.png","size":[224,224],"scale":4,"bytes":25970,"colorProfile":"Display P3","sha256":"0509973e40ec7b590f7d55093a39ad3eccb3e4aed9c5dcdaf654219d7f8a6ea7"},"8":{"url":"/zhuyan/hmi-assets/apps/dock-apps@8x.png","size":[448,448],"scale":8,"bytes":69915,"colorProfile":"Display P3","sha256":"5ef15396b8db5ea60bf9e50e6e821725dee94372e9af76dc337d501c629b4ab0"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/dock-apps@4x.png","srcSet":"/zhuyan/hmi-assets/apps/dock-apps@4x.png 4x, /zhuyan/hmi-assets/apps/dock-apps@8x.png 8x"},"media-qq-music":{"name":"QQ音乐品牌","category":"media","symbolID":"C42661EE-6C64-4E2D-A496-E1057D4C49D7","sourceSymbolName":"icon/图标库/听服务/QQ音乐","sourceMasterLayerId":"39FD11F4-41AD-4A67-BBAD-8517E43F5D3F","sourceInstanceLayerId":"5EE85545-800C-4444-BEB4-05F5912B67EB","nativeSize":[40,40],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":4,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/media-qq-music@4x.png","size":[160,160],"scale":4,"bytes":7637,"colorProfile":"Display P3","sha256":"d5fb4085fb1094ad91e842c4aeccfe9b89677bc189f2ea4473dc1a0de8d56830"},"8":{"url":"/zhuyan/hmi-assets/apps/media-qq-music@8x.png","size":[320,320],"scale":8,"bytes":16486,"colorProfile":"Display P3","sha256":"dd2029bb8aec0370b8ab482d626b8d297a24f664d1db26e3acf2a6456a15c0aa"}},"runtimeStatus":"replacement-for-existing-icon","url":"/zhuyan/hmi-assets/apps/media-qq-music@4x.png","srcSet":"/zhuyan/hmi-assets/apps/media-qq-music@4x.png 4x, /zhuyan/hmi-assets/apps/media-qq-music@8x.png 8x"},"center-settings":{"name":"设置","category":"app-center","symbolID":"6546099E-70B8-4AA7-B660-C44A07CE833E","sourceSymbolName":"首页/应用中心图标/设置","sourceMasterLayerId":"90769081-BB8E-418B-B0AA-50CDD1030E7A","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F882E690-370D-4BDE-867A-420DB1B705D7","archiveRef":"images/6e310096ed3271a0a0d7b1ddc1fedc53633a10e3.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"55c498ea364274d094d8fde285608f3455652a05880ee96d6d23080c86bec813"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-settings@4x.png","size":[400,400],"scale":4,"bytes":59694,"colorProfile":"Display P3","sha256":"9872f1bc8c5b1ae5f0b83aa491aa698a2c590c829d4a30dc8f38e4e9d5a28452"},"8":{"url":"/zhuyan/hmi-assets/apps/center-settings@8x.png","size":[800,800],"scale":8,"bytes":180425,"colorProfile":"Display P3","sha256":"c897adb61adfe5bc64066bbe9448a343a85c1a5d4f38481f474b1c8d9d8f9078"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":0},"url":"/zhuyan/hmi-assets/apps/center-settings@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-settings@4x.png 4x, /zhuyan/hmi-assets/apps/center-settings@8x.png 8x"},"center-navigation":{"name":"导航","category":"app-center","symbolID":"3483D304-7F38-4B9B-B286-33AD42CF3E0B","sourceSymbolName":"首页/应用中心图标/导航","sourceMasterLayerId":"B7D5723D-F39F-4C4A-802C-76320704305E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"vector","sourceBitmaps":[],"vectorLayerCount":10,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-navigation@4x.png","size":[400,400],"scale":4,"bytes":63821,"colorProfile":"Display P3","sha256":"26fcd781249bfcd1d762d44cc08d25a6e93baf40cb7b8b4a567bdb97e96317e1"},"8":{"url":"/zhuyan/hmi-assets/apps/center-navigation@8x.png","size":[800,800],"scale":8,"bytes":190206,"colorProfile":"Display P3","sha256":"8fec5e5f0efe6175cf116bb937810610551305a16bbd3a40e8e88d9a382b24b3"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":1},"url":"/zhuyan/hmi-assets/apps/center-navigation@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-navigation@4x.png 4x, /zhuyan/hmi-assets/apps/center-navigation@8x.png 8x"},"center-phone":{"name":"电话","category":"app-center","symbolID":"DA1ADD93-702C-4BAA-AC00-388CBDA6692D","sourceSymbolName":"首页/应用中心图标/电话","sourceMasterLayerId":"09DB8646-9367-43EC-9BD3-FEDA15AFBD59","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5A607305-2B21-4A87-BD38-E7C43FDF02F5","archiveRef":"images/ab968d0e81d011f779fa9af1278e4a754d3288ce.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"42dfaa6993ab59fae78b6e5bedf28dbfdbc17baaefcab0315e8fff1252c554f2"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-phone@4x.png","size":[400,400],"scale":4,"bytes":25477,"colorProfile":"Display P3","sha256":"cf49c26d72dcfd77f256933370f5c3c5da0cf5e8c5c7f9fb8712551fd1b8c10c"},"8":{"url":"/zhuyan/hmi-assets/apps/center-phone@8x.png","size":[800,800],"scale":8,"bytes":70031,"colorProfile":"Display P3","sha256":"d4512e40d65fde54dab0a9b686d9f5e227bb4ffa4c8a133331c472ed31bcc004"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":2},"url":"/zhuyan/hmi-assets/apps/center-phone@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-phone@4x.png 4x, /zhuyan/hmi-assets/apps/center-phone@8x.png 8x"},"center-weather":{"name":"天气","category":"app-center","symbolID":"89670628-F628-4BC4-99EC-9E5C013208AB","sourceSymbolName":"首页/应用中心图标/天气","sourceMasterLayerId":"11434DAA-9526-46C7-A896-4F22C79474E7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"5E03D3E2-D4AC-4E0E-896C-5C7BD6DA75FF","archiveRef":"images/3c253d0a2e7c1375e691eec71a054ae5e3310baa.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"cdd81bcc5aef11ac7ead546d592ec8cc294dd5a7a0cdc9296fa62b4cd6b56968"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-weather@4x.png","size":[400,400],"scale":4,"bytes":42023,"colorProfile":"Display P3","sha256":"7af3363f93824e0b068dbdbb4011243639bd78bfad0a396b873ee945e49b0519"},"8":{"url":"/zhuyan/hmi-assets/apps/center-weather@8x.png","size":[800,800],"scale":8,"bytes":115815,"colorProfile":"Display P3","sha256":"71cfa585a77527709ae08cf691e009a976ca208269d26a9fd71529b5bf54215b"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":3},"url":"/zhuyan/hmi-assets/apps/center-weather@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-weather@4x.png 4x, /zhuyan/hmi-assets/apps/center-weather@8x.png 8x"},"center-album":{"name":"相册","category":"app-center","symbolID":"B8F1A305-CCE7-4253-B82B-3E5493355702","sourceSymbolName":"首页/应用中心图标/相册","sourceMasterLayerId":"40405BB6-27D9-4A1F-A635-DF97BF00576E","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"39CF9EE9-5780-468B-BD6D-6435940F17BC","archiveRef":"images/f625b6380f3a539ba325952ba2e834bb10baf712.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"bdf9aaa9e7e2a8230af3f8d0d6db3e00ef1ef08b7a5a7ac9c948e0211eab1cc6"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-album@4x.png","size":[400,400],"scale":4,"bytes":90600,"colorProfile":"Display P3","sha256":"cf5a4ac64e6b312f9e12f8a9e1fa2f4576f41b51fa1394fd2b3322329c9b3b82"},"8":{"url":"/zhuyan/hmi-assets/apps/center-album@8x.png","size":[800,800],"scale":8,"bytes":280318,"colorProfile":"Display P3","sha256":"b859d6ebdd38dc0843bcd948914ebc1dac62fcb96762acf6f079a26fd5a44a12"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":0,"column":4},"url":"/zhuyan/hmi-assets/apps/center-album@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-album@4x.png 4x, /zhuyan/hmi-assets/apps/center-album@8x.png 8x"},"center-energy":{"name":"能量中心","category":"app-center","symbolID":"7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1","sourceSymbolName":"首页/应用中心图标/能量中心","sourceMasterLayerId":"80FE737E-56A3-46A2-BD68-DEEB8BCBAA60","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"F96F2BDE-A9FE-4382-978B-3CF13A8E8A15","archiveRef":"images/67c0e5776f83828c81c1a5a4b6a906b4b7f2943c.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"d4bbd19931e544b05531948d696799012a52d971fd1f1c63b03e5d0f439dcae5"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-energy@4x.png","size":[400,400],"scale":4,"bytes":27353,"colorProfile":"Display P3","sha256":"46c5131d6f9b87f264d649b0ac43bd5eaf4cb64c0c7b6b894e9aa676a879b78f"},"8":{"url":"/zhuyan/hmi-assets/apps/center-energy@8x.png","size":[800,800],"scale":8,"bytes":74939,"colorProfile":"Display P3","sha256":"011c715958889122cde00614a950919769006420925d68d2ecfd6097b490be4a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":0},"url":"/zhuyan/hmi-assets/apps/center-energy@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-energy@4x.png 4x, /zhuyan/hmi-assets/apps/center-energy@8x.png 8x"},"center-karaoke":{"name":"全民K歌","category":"app-center","symbolID":"7E348343-BE96-47BD-A776-1542243A99A7","sourceSymbolName":"首页/应用中心图标/全民K歌","sourceMasterLayerId":"D453C095-22C9-4927-9362-BB272CB4310C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"1841D042-B6B3-4156-B597-E4951EB1B77B","archiveRef":"images/b346c43edaf1f052d1768392724101216fe52495.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"b912902d6942e4c4f79f586cdfd1c61567cb9debfc798d314573b5730b009022"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-karaoke@4x.png","size":[400,400],"scale":4,"bytes":62656,"colorProfile":"Display P3","sha256":"690f171473257af08600ef3c0745b2365948380120cf6bc137dd6dce2123ed08"},"8":{"url":"/zhuyan/hmi-assets/apps/center-karaoke@8x.png","size":[800,800],"scale":8,"bytes":167820,"colorProfile":"Display P3","sha256":"9a3f7da69e546470d1c09092e450dccffb7d79f05670ee50d63423ef598a4a34"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":1},"url":"/zhuyan/hmi-assets/apps/center-karaoke@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-karaoke@4x.png 4x, /zhuyan/hmi-assets/apps/center-karaoke@8x.png 8x"},"center-driving-assist":{"name":"全域智驾","category":"app-center","symbolID":"82F87378-7131-415F-8F5F-4D0E12CBD456","sourceSymbolName":"首页/应用中心图标/全域智驾","sourceMasterLayerId":"75B38FDC-6E39-4D03-84A1-95C7346BF068","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"0C9B0BE2-5760-4DB6-AFB3-14ABE13092A3","archiveRef":"images/7b8fe87cb77057cf16e859a0311d9a0de17a9984.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a94dc9a2c65d78e1102f4d49b2fbddadfad0ee8e66c5ec2d69d39de2bad1311a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-driving-assist@4x.png","size":[400,400],"scale":4,"bytes":92386,"colorProfile":"Display P3","sha256":"b07b4fc5cac90ed106204219e34f7cf750cf6edf341c3ad641d4bed6e0a5237e"},"8":{"url":"/zhuyan/hmi-assets/apps/center-driving-assist@8x.png","size":[800,800],"scale":8,"bytes":293738,"colorProfile":"Display P3","sha256":"bb26406329cbbd12fc4e3c242e0f3203fcdd00e67ad5e80c31b8b49b91ee1469"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":2},"url":"/zhuyan/hmi-assets/apps/center-driving-assist@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-driving-assist@4x.png 4x, /zhuyan/hmi-assets/apps/center-driving-assist@8x.png 8x"},"center-games":{"name":"游戏大厅","category":"app-center","symbolID":"4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0","sourceSymbolName":"首页/应用中心图标/游戏大厅","sourceMasterLayerId":"B96FEE68-5F09-4D83-8532-AAA032B7B761","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"13ABBADC-8DAD-49A2-AEC7-9E886EF0AD7E","archiveRef":"images/db152416f209c02ad7b2366342581b5604aef205.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"6c799ef5a6692299aed97af0d610ae4fc4638a4636122793cc365f395bab5d33"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-games@4x.png","size":[400,400],"scale":4,"bytes":70827,"colorProfile":"Display P3","sha256":"12aea92b3de3604e059b91fe1193afa13852007ed349c9daa0ee2d99b6c244e3"},"8":{"url":"/zhuyan/hmi-assets/apps/center-games@8x.png","size":[800,800],"scale":8,"bytes":211617,"colorProfile":"Display P3","sha256":"fc5f3909d02e86c2a71850c2c75a73d796c8bdf339279920aea96949b0f4b7eb"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":3},"url":"/zhuyan/hmi-assets/apps/center-games@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-games@4x.png 4x, /zhuyan/hmi-assets/apps/center-games@8x.png 8x"},"center-netease-music":{"name":"网易云音乐","category":"app-center","symbolID":"7141A2BF-2105-476B-9C0D-EFF6BEBAC60A","sourceSymbolName":"首页/应用中心图标/网易云音乐","sourceMasterLayerId":"1B474B63-946B-4CBB-86BA-4AA13121A246","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"279C4F8A-91B0-4450-90A0-BE464241831E","archiveRef":"images/542db066c88b2a486fdb7b62372fb81a847b7614.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"a626d04ec480c3935b1be487cf228347a7e9fb50ced9a7086f94bb01d97dbb7d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-netease-music@4x.png","size":[400,400],"scale":4,"bytes":60137,"colorProfile":"Display P3","sha256":"019cdd20162b9d42ab3d60b7bf39eefb72c5505da907fb6c7cfc7cab7fa40985"},"8":{"url":"/zhuyan/hmi-assets/apps/center-netease-music@8x.png","size":[800,800],"scale":8,"bytes":184634,"colorProfile":"Display P3","sha256":"8b88ccacb9ea57e6fac23556a3420d16c125d160422439011baee476e293a0b9"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":1,"column":4},"url":"/zhuyan/hmi-assets/apps/center-netease-music@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-netease-music@4x.png 4x, /zhuyan/hmi-assets/apps/center-netease-music@8x.png 8x"},"center-qq-music":{"name":"QQ音乐","category":"app-center","symbolID":"43402E51-DE44-44BD-9C81-D164155E6D7F","sourceSymbolName":"首页/应用中心图标/QQ音乐","sourceMasterLayerId":"D9A5CD48-158F-4D14-AF76-05A127CD05A4","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4E3CBD72-C853-4053-85B0-80FF67216A56","archiveRef":"images/6e1ad8ca362b383d70d200a76b99e80e30ce2a98.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"332ba19cbec87c5e5990777e849687c437e0d747e7964d6990fcc431d6a3129a"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-qq-music@4x.png","size":[400,400],"scale":4,"bytes":32048,"colorProfile":"Display P3","sha256":"a5faa0273b7c2c9ced9eddb5529bc1c5557b228672224f57dabce7a43c8698f2"},"8":{"url":"/zhuyan/hmi-assets/apps/center-qq-music@8x.png","size":[800,800],"scale":8,"bytes":74579,"colorProfile":"Display P3","sha256":"86b9c488a7d9c3871c63bb8f7563fdcd2fbe800ab4b566db02022a6552b70d3a"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":0},"url":"/zhuyan/hmi-assets/apps/center-qq-music@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-qq-music@4x.png 4x, /zhuyan/hmi-assets/apps/center-qq-music@8x.png 8x"},"center-scene-mode":{"name":"情景模式","category":"app-center","symbolID":"D1881AF3-BFC3-496B-8A31-3C501FB70AB6","sourceSymbolName":"首页/应用中心图标/情景模式","sourceMasterLayerId":"C167A7D7-9BC2-48FD-AFF4-CEAB12771AF7","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"834652B9-E088-4177-A45C-F81A680A4663","archiveRef":"images/bdc0d0e5b124f48c85b5dbea2658e796ded0b3df.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"8f2e4f1d2d1f1792be25e9af711ea05faa30b73cd52ae49cf553f6b047134c60"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-scene-mode@4x.png","size":[400,400],"scale":4,"bytes":62108,"colorProfile":"Display P3","sha256":"061a52565d0b24b93866476d9209c2e854301a7e0378e4943e180277c0134c10"},"8":{"url":"/zhuyan/hmi-assets/apps/center-scene-mode@8x.png","size":[800,800],"scale":8,"bytes":187719,"colorProfile":"Display P3","sha256":"9d2bc3b3b8a846d64ebb7d65bdff715d0d2dfe9fe2f1aa496e1d4c8fce6e7e74"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":1},"url":"/zhuyan/hmi-assets/apps/center-scene-mode@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-scene-mode@4x.png 4x, /zhuyan/hmi-assets/apps/center-scene-mode@8x.png 8x"},"center-360":{"name":"360全景","category":"app-center","symbolID":"9F73E896-A87C-4FC1-AF81-4D7366C2621F","sourceSymbolName":"首页/应用中心图标/360","sourceMasterLayerId":"E1B0804F-D5B7-4956-A5DE-9321FABD5C21","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"107DF804-D86E-4117-8309-C0D0736A4729","archiveRef":"images/f77814ed41639fd32a48b8cbc911134c0b461e41.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"c865de5a2385a4dd69690be778fb3575caf321b18c3b1c9ab5457c14f765361d"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-360@4x.png","size":[400,400],"scale":4,"bytes":57910,"colorProfile":"Display P3","sha256":"0ae8e9479c354c0a0c8247dd427fa81ea71c03820ac7520c02221e8352f98539"},"8":{"url":"/zhuyan/hmi-assets/apps/center-360@8x.png","size":[800,800],"scale":8,"bytes":156173,"colorProfile":"Display P3","sha256":"21eac315015577f2251fd14bd133e9d2a660358411821fbefd58cd97cdee3881"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":2},"url":"/zhuyan/hmi-assets/apps/center-360@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-360@4x.png 4x, /zhuyan/hmi-assets/apps/center-360@8x.png 8x"},"center-wechat":{"name":"微信","category":"app-center","symbolID":"9621B9D7-DB91-4639-BDF7-C09DE44216C2","sourceSymbolName":"首页/应用中心图标/微信","sourceMasterLayerId":"D16FC9C4-CB0F-4110-BB28-1E7D3925071C","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"4A688346-6931-4620-B081-6E60EB28DAE5","archiveRef":"images/34967030284b0c892a5772a5b7b4b46e69a356e0.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"967e7ffedb62ff53f36fb2b6eb46d6ad9fce86d29e873859239d0db746961d61"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-wechat@4x.png","size":[400,400],"scale":4,"bytes":31849,"colorProfile":"Display P3","sha256":"c4078664c5d30adbb4542ad9db8b24da6990b6397b2922a398051c257afb3d3d"},"8":{"url":"/zhuyan/hmi-assets/apps/center-wechat@8x.png","size":[800,800],"scale":8,"bytes":83223,"colorProfile":"Display P3","sha256":"5bfb3785e30a35801f4e5b151574fa03eeb4d856c3579a57945f31214019e3ac"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":3},"url":"/zhuyan/hmi-assets/apps/center-wechat@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-wechat@4x.png 4x, /zhuyan/hmi-assets/apps/center-wechat@8x.png 8x"},"center-dashcam":{"name":"行车记录仪","category":"app-center","symbolID":"6E42A1E5-358D-4027-9308-922281979D68","sourceSymbolName":"首页/应用中心图标/行车记录仪","sourceMasterLayerId":"628782C4-281C-4F22-8A94-59DD69794795","sourceInstanceLayerId":null,"nativeSize":[100,100],"sourceType":"bitmap","sourceBitmaps":[{"layerId":"02E91D80-3728-45B4-BFEB-9A6A71BBC0B3","archiveRef":"images/d05f2f460a56bd3302aac711172909fc9842cb38.png","pixelSize":[1000,1000],"nativeLayerSize":[100,100],"sha256":"7a551ac7d51b44383e4916658812809dfad781ef3007a7e3e5e7d2c2c2421afa"}],"vectorLayerCount":0,"variants":{"4":{"url":"/zhuyan/hmi-assets/apps/center-dashcam@4x.png","size":[400,400],"scale":4,"bytes":73804,"colorProfile":"Display P3","sha256":"f6fbbce70c62a4c1d913a66a0213a2406ba304bfa1025198d7de29608b769a3a"},"8":{"url":"/zhuyan/hmi-assets/apps/center-dashcam@8x.png","size":[800,800],"scale":8,"bytes":247568,"colorProfile":"Display P3","sha256":"8583245ce50604e1a8b7882109b189f1090caa927e3295dbfeac2c9a175e17fc"}},"runtimeStatus":"implemented-source-app-center","sourceGrid":{"row":2,"column":4},"url":"/zhuyan/hmi-assets/apps/center-dashcam@4x.png","srcSet":"/zhuyan/hmi-assets/apps/center-dashcam@4x.png 4x, /zhuyan/hmi-assets/apps/center-dashcam@8x.png 8x"}}'), Tu = { "941BD5D6-556F-4A9E-9FD1-20793E26223E": { name: "dock-settings", url: "/zhuyan/hmi-assets/apps/dock-settings@4x.png", srcSet: "/zhuyan/hmi-assets/apps/dock-settings@4x.png 4x, /zhuyan/hmi-assets/apps/dock-settings@8x.png 8x", nativeSize: [56, 56] }, "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB": { name: "dock-navigation", url: "/zhuyan/hmi-assets/apps/dock-navigation@4x.png", srcSet: "/zhuyan/hmi-assets/apps/dock-navigation@4x.png 4x, /zhuyan/hmi-assets/apps/dock-navigation@8x.png 8x", nativeSize: [56, 56] }, "6477060D-1E4D-48AE-AEA9-DA77A2890256": { name: "dock-360", url: "/zhuyan/hmi-assets/apps/dock-360@4x.png", srcSet: "/zhuyan/hmi-assets/apps/dock-360@4x.png 4x, /zhuyan/hmi-assets/apps/dock-360@8x.png 8x", nativeSize: [56, 56] }, "ADE0DF51-5487-426D-8C46-252E17F36DC0": { name: "dock-qq-music", url: "/zhuyan/hmi-assets/apps/dock-qq-music@4x.png", srcSet: "/zhuyan/hmi-assets/apps/dock-qq-music@4x.png 4x, /zhuyan/hmi-assets/apps/dock-qq-music@8x.png 8x", nativeSize: [56, 56] }, "491D6CFD-3BFB-4818-896D-6DE17401B5D5": { name: "dock-weather", url: "/zhuyan/hmi-assets/apps/dock-weather@4x.png", srcSet: "/zhuyan/hmi-assets/apps/dock-weather@4x.png 4x, /zhuyan/hmi-assets/apps/dock-weather@8x.png 8x", nativeSize: [56, 56] }, "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4": { name: "dock-apps", url: "/zhuyan/hmi-assets/apps/dock-apps@4x.png", srcSet: "/zhuyan/hmi-assets/apps/dock-apps@4x.png 4x, /zhuyan/hmi-assets/apps/dock-apps@8x.png 8x", nativeSize: [56, 56] }, "C42661EE-6C64-4E2D-A496-E1057D4C49D7": { name: "media-qq-music", url: "/zhuyan/hmi-assets/apps/media-qq-music@4x.png", srcSet: "/zhuyan/hmi-assets/apps/media-qq-music@4x.png 4x, /zhuyan/hmi-assets/apps/media-qq-music@8x.png 8x", nativeSize: [40, 40] }, "6546099E-70B8-4AA7-B660-C44A07CE833E": { name: "center-settings", url: "/zhuyan/hmi-assets/apps/center-settings@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-settings@4x.png 4x, /zhuyan/hmi-assets/apps/center-settings@8x.png 8x", nativeSize: [100, 100] }, "3483D304-7F38-4B9B-B286-33AD42CF3E0B": { name: "center-navigation", url: "/zhuyan/hmi-assets/apps/center-navigation@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-navigation@4x.png 4x, /zhuyan/hmi-assets/apps/center-navigation@8x.png 8x", nativeSize: [100, 100] }, "DA1ADD93-702C-4BAA-AC00-388CBDA6692D": { name: "center-phone", url: "/zhuyan/hmi-assets/apps/center-phone@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-phone@4x.png 4x, /zhuyan/hmi-assets/apps/center-phone@8x.png 8x", nativeSize: [100, 100] }, "89670628-F628-4BC4-99EC-9E5C013208AB": { name: "center-weather", url: "/zhuyan/hmi-assets/apps/center-weather@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-weather@4x.png 4x, /zhuyan/hmi-assets/apps/center-weather@8x.png 8x", nativeSize: [100, 100] }, "B8F1A305-CCE7-4253-B82B-3E5493355702": { name: "center-album", url: "/zhuyan/hmi-assets/apps/center-album@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-album@4x.png 4x, /zhuyan/hmi-assets/apps/center-album@8x.png 8x", nativeSize: [100, 100] }, "7EA5D0F1-5E42-4D05-9BE8-4F06F1320AA1": { name: "center-energy", url: "/zhuyan/hmi-assets/apps/center-energy@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-energy@4x.png 4x, /zhuyan/hmi-assets/apps/center-energy@8x.png 8x", nativeSize: [100, 100] }, "7E348343-BE96-47BD-A776-1542243A99A7": { name: "center-karaoke", url: "/zhuyan/hmi-assets/apps/center-karaoke@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-karaoke@4x.png 4x, /zhuyan/hmi-assets/apps/center-karaoke@8x.png 8x", nativeSize: [100, 100] }, "82F87378-7131-415F-8F5F-4D0E12CBD456": { name: "center-driving-assist", url: "/zhuyan/hmi-assets/apps/center-driving-assist@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-driving-assist@4x.png 4x, /zhuyan/hmi-assets/apps/center-driving-assist@8x.png 8x", nativeSize: [100, 100] }, "4624BD47-8803-4A1F-A1DB-1C2B83EF3CD0": { name: "center-games", url: "/zhuyan/hmi-assets/apps/center-games@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-games@4x.png 4x, /zhuyan/hmi-assets/apps/center-games@8x.png 8x", nativeSize: [100, 100] }, "7141A2BF-2105-476B-9C0D-EFF6BEBAC60A": { name: "center-netease-music", url: "/zhuyan/hmi-assets/apps/center-netease-music@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-netease-music@4x.png 4x, /zhuyan/hmi-assets/apps/center-netease-music@8x.png 8x", nativeSize: [100, 100] }, "43402E51-DE44-44BD-9C81-D164155E6D7F": { name: "center-qq-music", url: "/zhuyan/hmi-assets/apps/center-qq-music@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-qq-music@4x.png 4x, /zhuyan/hmi-assets/apps/center-qq-music@8x.png 8x", nativeSize: [100, 100] }, "D1881AF3-BFC3-496B-8A31-3C501FB70AB6": { name: "center-scene-mode", url: "/zhuyan/hmi-assets/apps/center-scene-mode@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-scene-mode@4x.png 4x, /zhuyan/hmi-assets/apps/center-scene-mode@8x.png 8x", nativeSize: [100, 100] }, "9F73E896-A87C-4FC1-AF81-4D7366C2621F": { name: "center-360", url: "/zhuyan/hmi-assets/apps/center-360@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-360@4x.png 4x, /zhuyan/hmi-assets/apps/center-360@8x.png 8x", nativeSize: [100, 100] }, "9621B9D7-DB91-4639-BDF7-C09DE44216C2": { name: "center-wechat", url: "/zhuyan/hmi-assets/apps/center-wechat@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-wechat@4x.png 4x, /zhuyan/hmi-assets/apps/center-wechat@8x.png 8x", nativeSize: [100, 100] }, "6E42A1E5-358D-4027-9308-922281979D68": { name: "center-dashcam", url: "/zhuyan/hmi-assets/apps/center-dashcam@4x.png", srcSet: "/zhuyan/hmi-assets/apps/center-dashcam@4x.png 4x, /zhuyan/hmi-assets/apps/center-dashcam@8x.png 8x", nativeSize: [100, 100] } }, Ci = {
  icons: zu,
  symbolMap: Tu
};
function ju(c, f) {
  const p = Number.isFinite(c) && c > 0 ? c : 1, u = Number.isFinite(f) && f > 0 ? f : 1;
  return p * u > 4 ? 8 : 4;
}
const Ri = Z.createContext({ scale: 1, pixelRatio: 1 });
function w8({ name: c, symbolId: f, className: p = "", ...u }) {
  var M;
  const { scale: m, pixelRatio: y } = Z.useContext(Ri), b = c || ((M = Ci.symbolMap[f]) == null ? void 0 : M.name), A = Ci.icons[b];
  if (!A) throw new Error(`Missing source App icon: ${c || f}`);
  const g = ju(m, y), C = A.variants[g];
  return /* @__PURE__ */ o.jsx(
    j2,
    {
      alt: "",
      draggable: "false",
      ...u,
      className: p,
      "data-hmi-app-icon": b,
      "data-icon-design-width": A.nativeSize[0],
      "data-icon-asset-scale": g,
      width: A.nativeSize[0],
      height: A.nativeSize[1],
      src: C.url,
      srcSet: bu([[C.url, C.size[0]]]),
      sizes: `${A.nativeSize[0] * m}px`
    }
  );
}
const t0 = "/zhuyan/hmi-assets/", vi = {
  home: "509A478C-6CDC-491D-AE25-4DC4E4B0E0D3",
  arrow: "5E89F55E-C012-4530-B245-E48B005016EA",
  vehicle: "941BD5D6-556F-4A9E-9FD1-20793E26223E",
  map: "BA118CA5-5B6D-4170-95A5-64C0E64B9DBB",
  surround: "6477060D-1E4D-48AE-AEA9-DA77A2890256",
  music: "ADE0DF51-5487-426D-8C46-252E17F36DC0",
  weather: "491D6CFD-3BFB-4818-896D-6DE17401B5D5",
  apps: "AB9FE2EF-376F-468A-A9C3-5B4B9F7F31A4",
  volume: "D12E0B1E-7EB7-42FA-AAA5-061B6CC78F25",
  seat: "C626371D-5590-4361-A7E6-47CA6EA72606",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB",
  wireless: "5E948316-B439-45E2-AAF3-511882F33ED0",
  hotspot: "AAF01DB1-486D-491A-B65D-CC16EAFA9DD1",
  wifi: "E9F2086B-1BFB-4DA4-8461-E200A0360D10",
  signal: "ED812415-BFAD-4A52-B2BE-2ED601289075",
  battery: "947DCB8D-5B50-4AA1-827A-FC04446DBB4B",
  switch: "DCA6F526-E052-4D5F-A177-8CEB7AAC38AC",
  message: "C11B68B1-4C37-4B2A-8415-673BFE18A4A5"
};
function Z6({ name: c, className: f = "" }) {
  const p = `hmi-source-icon ${f}`;
  return c === "pause" ? /* @__PURE__ */ o.jsx("img", { draggable: "false", className: p, "data-chrome-icon": c, src: "/zhuyan/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "" }) : ["vehicle", "map", "surround", "music", "weather", "apps"].includes(c) ? /* @__PURE__ */ o.jsx(w8, { symbolId: vi[c], className: p }) : /* @__PURE__ */ o.jsx("img", { draggable: "false", className: p, "data-chrome-icon": c, src: F6(`${t0}icons/${vi[c]}.svg`), alt: "" });
}
function z2({ name: c, label: f, x: p, y: u, size: m, onClick: y, children: b, ...A }) {
  return /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-chrome-button", style: { left: p, top: u, width: m, height: m }, "aria-label": f, onClick: y, ...A, children: b || /* @__PURE__ */ o.jsx(Z6, { name: c }) });
}
function Nu({ playing: c = !1, onTogglePlay: f, muted: p = !1, onVolume: u, track: m, progress: y = 55, onNext: b, temperature: A = 23, onTemperatureChange: g, onHome: C, onMap: M, onMedia: T, onSurround: Y, onWeather: U, onVehicle: $, onSeat: ne, onClimate: X, onApps: H, onArtworkIntent: K }) {
  const re = Number.isFinite(Number(A)) ? Number(A) : 23, ve = (m == null ? void 0 : m.id) === 0 ? `${m.image}?size=dock` : (m == null ? void 0 : m.image) || `${t0}bitmaps/album-current.png`, W = (F) => g == null ? void 0 : g(Math.min(30, Math.max(16, re + F))), ye = Z.useRef(), P = () => clearTimeout(ye.current);
  Z.useEffect(() => P, []);
  const O = (F) => ({
    onPointerEnter: (k) => {
      k.pointerType === "mouse" && (P(), ye.current = setTimeout(() => K == null ? void 0 : K(F, "low"), 100));
    },
    onPointerLeave: P,
    onPointerDown: () => {
      P(), K == null || K(F, "high");
    }
  }), se = [
    ["vehicle", "车辆控制", $],
    ["map", "地图", M],
    ["surround", "全景影像", Y],
    ["music", "QQ音乐", T],
    ["weather", "天气", U],
    ["apps", "更多应用", H]
  ];
  return /* @__PURE__ */ o.jsxs("nav", { className: "hmi-dock", "aria-label": "快捷操作", children: [
    /* @__PURE__ */ o.jsx(z2, { name: "home", label: "返回首页", x: 40, y: 10, size: 80, onClick: C }),
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-dock-player", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-dock-cover-button", ...O("music"), onClick: T, "aria-label": "打开音乐", children: /* @__PURE__ */ o.jsx(j2, { src: ve, alt: "", draggable: "false" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-dock-track", ...O("music"), onClick: T, children: m != null && m.id ? m.title : "The Clouds In …" }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-dock-progress", role: "progressbar", "aria-label": "音乐进度", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(y), children: [
        /* @__PURE__ */ o.jsx("span", { style: { width: `${y}%` } }),
        /* @__PURE__ */ o.jsx("i", { style: { left: `calc(${y}% - 4px)` } })
      ] }),
      /* @__PURE__ */ o.jsx(z2, { name: "play", label: c ? "暂停播放" : "播放音乐", x: 285, y: 20, size: 32, onClick: f, "aria-pressed": c, children: /* @__PURE__ */ o.jsx(Z6, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ o.jsx(z2, { name: "next", label: "下一首", x: 357, y: 20, size: 32, onClick: b })
    ] }),
    se.map(([F, k, J], le) => /* @__PURE__ */ o.jsx(
      z2,
      {
        name: F,
        label: k,
        x: 652 + le * 116,
        y: 22,
        size: 56,
        onClick: J,
        ...O(F)
      },
      F
    )),
    /* @__PURE__ */ o.jsx(z2, { label: "降低温度", x: 1348, y: 30, size: 40, onClick: () => W(-0.5), children: /* @__PURE__ */ o.jsx(Z6, { name: "arrow", className: "hmi-arrow-left" }) }),
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-dock-temperature", "aria-label": "空调", "aria-description": `当前温度${re.toFixed(1)}度，点击打开空调界面`, onClick: X, ...O("climate"), children: /* @__PURE__ */ o.jsx("output", { "aria-label": "空调温度", "aria-live": "polite", children: re.toFixed(1) }) }),
    /* @__PURE__ */ o.jsx(z2, { name: "arrow", label: "升高温度", x: 1560, y: 30, size: 40, onClick: () => W(0.5) }),
    /* @__PURE__ */ o.jsx(z2, { name: "seat", label: "座椅", x: 1660, y: 10, size: 80, onClick: ne, ...O("seat") }),
    /* @__PURE__ */ o.jsx(z2, { name: "volume", label: "音量调节", x: 1800, y: 10, size: 80, "aria-haspopup": "dialog", "data-muted": p, onClick: u })
  ] });
}
function Ou({ singleWeight: c = 1, wirelessEnabled: f = !0, darkArtwork: p = !1, onSwitch: u, onFeedback: m }) {
  const y = Math.max(0, Math.min(1, c)), b = y < 0.01, A = y < 0.99, g = (C, M, T, Y = 1) => /* @__PURE__ */ o.jsx("div", { className: "hmi-status-icon", style: { left: M, opacity: Y }, role: "img", "aria-label": T, "aria-hidden": Y < 0.01, children: /* @__PURE__ */ o.jsx(Z6, { name: C }) }, C);
  return /* @__PURE__ */ o.jsxs("header", { className: "hmi-status-bar", "data-dark-artwork": p, "aria-label": "车辆状态", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-status-home", style: { opacity: y, pointerEvents: b ? "none" : "auto" }, inert: b, "aria-hidden": b, children: [
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "hmi-status-login", onClick: () => m == null ? void 0 : m("账户服务待接入"), "aria-label": "登录", children: [
        /* @__PURE__ */ o.jsx("span", { className: "hmi-status-avatar", children: /* @__PURE__ */ o.jsx("img", { src: F6(`${t0}icons/login-avatar.svg`), alt: "", draggable: "false" }) }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-status-login-label", children: "登录" })
      ] }),
      /* @__PURE__ */ o.jsx(z2, { name: "message", label: "消息", x: 200, y: 20, size: 48, onClick: () => m == null ? void 0 : m("暂无新消息") }),
      /* @__PURE__ */ o.jsx(z2, { name: "switch", label: "切换桌面布局", x: 288, y: 20, size: 48, onClick: u }),
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-status-showroom", onClick: () => m == null ? void 0 : m("当前为展车模式"), children: "展车模式" })
    ] }),
    g("wireless", 1305 - 8 * y, f ? "无线充电" : "无线充电已关闭", f ? 1 : 0.35),
    g("hotspot", 1385, "个人热点", y),
    g("wifi", 1393 + 80 * y, "无线网络已连接"),
    g("signal", 1481 + 80 * y, "5G信号"),
    g("battery", 1569 + 80 * y, "电量"),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-status-value", style: { left: 1625 + 80 * y, width: 51 }, children: "50%" }),
    /* @__PURE__ */ o.jsx("time", { className: "hmi-status-value", style: { left: 1716 + 80 * y, width: 64 }, dateTime: "10:30", children: "10:30" }),
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "hmi-status-split-profile", style: { opacity: 1 - y, pointerEvents: y > 0.99 ? "none" : "auto" }, tabIndex: y > 0.99 ? -1 : 0, "aria-label": "账户", "aria-hidden": y > 0.99, onClick: () => m == null ? void 0 : m("账户服务待接入"), children: A && /* @__PURE__ */ o.jsx(
      "img",
      {
        src: `${t0}bitmaps/profile-160.webp`,
        srcSet: `${t0}bitmaps/profile-160.webp 160w, ${t0}bitmaps/profile.webp 400w`,
        sizes: "40px",
        decoding: "async",
        alt: "",
        draggable: "false"
      }
    ) })
  ] });
}
const yi = (c, f = "png") => `/zhuyan/hmi-assets/apps-20261112/music/images/${c}.${f}`, Uu = [
  "华语佳作200首让听歌成为享受",
  `百首精选粤语歌
经典仍依旧`,
  "抖音热歌：超好听的BGM",
  "抖音热门精选：每首都超级好听",
  "车载DJ：假期神曲一路好心情",
  "国语经典|带你回到老歌时代",
  "抖音热歌：超好听的BGM",
  "华语佳作200首让听歌成为享受",
  `百首精选粤语歌
经典仍依旧`,
  "车载DJ：假期神曲一路好心情",
  "国语经典|带你回到老歌时代",
  "抖音热门精选：每首都超级好听"
], Ru = [
  [0, 0, 180, 180],
  [-4.00049425287398, -4, 188, 188],
  [-4, -4, 188, 188],
  [0, 0, 180, 180],
  [-9, -7.94382022471928, 198, 196.887640449438],
  [0, 0, 180, 180]
], F1 = Object.freeze([
  Object.freeze({ id: 0, kind: "track", title: "The Clouds In Camarillo", artist: "Arkins / Epiik / Christopher", image: yi("current-cover"), durationSeconds: 299, vip: !0, artworkSize: 360, artworkRect: Object.freeze([0, 0, 360, 360]) }),
  ...Uu.map((c, f) => Object.freeze({ id: f + 1, kind: "playlist", title: c, artist: "", image: yi(`playlist-${String(f + 1).padStart(2, "0")}`, f < 6 ? "png" : "jpg"), durationSeconds: null, vip: !1, artworkSize: 180, artworkRect: Object.freeze(Ru[f] || [0, 0, 180, 180]) }))
]), h8 = "/zhuyan/hmi-assets/apps-20261112/music/icons/", Zi = "/zhuyan/hmi-assets/", Zu = {
  qq: "C42661EE-6C64-4E2D-A496-E1057D4C49D7",
  dropdown: "7E594BFB-2DD2-42D3-BE0B-4C42557FE070",
  play: "3A02D405-99C2-42DF-9CCA-B56804B457F3",
  next: "35ABACF6-B1E5-4057-9ED4-CC166C8D75DB"
}, qu = [
  { title: "华语佳作200首让听歌成为享受", image: "album-1.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-2.png", rect: [0, 0, 172, 172] },
  { title: "抖音热歌:超好听的BGM", image: "album-3.png", rect: [-3, -3, 178, 178] },
  { title: "华语佳作200首让听歌成为享受", image: "album-4.png", rect: [0, 0, 172, 172] },
  { title: `百首精选粤语歌
经典仍依旧`, image: "album-5.png", rect: [-3, -2, 178, 177] },
  { title: "抖音热歌:超好听的BGM", image: "album-6.png", rect: [-4, -4, 180, 180] }
];
function n4({ name: c, className: f = "" }) {
  const p = `hmi-media-icon ${f}`;
  return c === "pause" ? /* @__PURE__ */ o.jsx("img", { className: p, src: "/zhuyan/hmi-assets/apps-20261112/music/icons/pause.svg", alt: "", draggable: "false" }) : c === "qq" ? /* @__PURE__ */ o.jsx(w8, { name: "media-qq-music", className: p }) : /* @__PURE__ */ o.jsx("img", { className: p, src: `${Zi}icons/${Zu[c]}.svg`, alt: "", draggable: "false" });
}
function Hu({ playing: c = !1, onTogglePlay: f, onSelectTrack: p, trackIndex: u = 0, onExpand: m, onFeedback: y }) {
  const [b, A] = Z.useState("推荐"), g = Math.max(0, Math.min(F1.length - 1, u)), C = F1[g], M = (U) => {
    p == null || p(U), y == null || y("已选择歌单；当前为界面原型，尚未连接音频资源。");
  }, T = (U) => {
    A(U), U !== "推荐" && (y == null || y(`已选择「${U}」；原稿尚未提供此列表，暂保留已有歌单。`));
  }, Y = () => {
    f == null || f();
  };
  return /* @__PURE__ */ o.jsxs("section", { className: "hmi-media", "aria-label": "多媒体", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-header", children: [
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-source", onClick: m, "aria-label": "打开全屏QQ音乐", children: [
        /* @__PURE__ */ o.jsx(n4, { name: "qq" }),
        /* @__PURE__ */ o.jsx("span", { children: "QQ音乐" }),
        /* @__PURE__ */ o.jsx(n4, { name: "dropdown" })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "hmi-media-tabs", role: "tablist", "aria-label": "音乐分类", children: ["我的", "推荐", "音乐馆"].map((U, $) => /* @__PURE__ */ o.jsx(
        "button",
        {
          className: `hmi-media-tab${b === U ? " is-active" : ""}`,
          style: { left: [298, 394, 490][$], width: $ === 2 ? 84 : 56 },
          role: "tab",
          "aria-selected": b === U,
          "aria-controls": "hmi-music-library",
          onClick: () => T(U),
          children: U
        },
        U
      )) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-media-scroll", id: "hmi-music-library", role: "tabpanel", "aria-label": `${b}歌单`, tabIndex: 0, children: /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-library", children: [
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-card hmi-media-card-cyan", onClick: () => M(1), children: [
        /* @__PURE__ */ o.jsx("strong", { children: "猜你喜欢" }),
        /* @__PURE__ */ o.jsx("span", { children: "尽享私人音乐珍藏" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-card hmi-media-card-blue", onClick: () => M(2), children: [
        /* @__PURE__ */ o.jsx("strong", { children: "每日30首" }),
        /* @__PURE__ */ o.jsx("span", { children: "你爱的歌值得反复聆听" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { className: "hmi-media-card hmi-media-card-purple", onClick: () => M(3), children: [
        /* @__PURE__ */ o.jsx("strong", { children: "我的收藏" }),
        /* @__PURE__ */ o.jsx("span", { children: "从你喜欢的音乐开始" }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-media-card-play", children: /* @__PURE__ */ o.jsx(n4, { name: "play" }) })
      ] }),
      /* @__PURE__ */ o.jsx("h2", { className: "hmi-media-heading", children: "推荐歌单" }),
      /* @__PURE__ */ o.jsx("div", { className: "hmi-media-albums", children: qu.map((U, $) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          className: "hmi-media-album",
          onClick: () => M($ + 1),
          "aria-label": `选择歌单：${U.title.replace(`
`, " ")}`,
          "aria-pressed": g === $ + 1,
          children: [
            /* @__PURE__ */ o.jsx("span", { className: "hmi-media-artwork", children: /* @__PURE__ */ o.jsx(j2, { src: `${Zi}bitmaps/${U.image}`, alt: "", draggable: "false", style: { left: U.rect[0], top: U.rect[1], width: U.rect[2], height: U.rect[3] } }) }),
            /* @__PURE__ */ o.jsx("span", { className: "hmi-media-album-title", children: U.title })
          ]
        },
        U.image
      )) })
    ] }) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-player", "aria-label": "当前音乐", children: [
      /* @__PURE__ */ o.jsx(j2, { className: "hmi-media-current-cover", src: C.id === 0 ? `${C.image}?size=dock` : C.image, alt: "当前专辑封面", draggable: "false" }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-media-current-copy", children: [
        /* @__PURE__ */ o.jsx("strong", { children: C.title.replace(`
`, " ") }),
        /* @__PURE__ */ o.jsx("span", { children: C.artist })
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: `hmi-media-play${c ? " is-playing" : ""}`, onClick: Y, "aria-label": c ? "暂停" : "播放", "aria-pressed": c, children: /* @__PURE__ */ o.jsx(n4, { name: c ? "pause" : "play" }) }),
      /* @__PURE__ */ o.jsx("button", { className: "hmi-media-next", onClick: () => M((g + 1) % F1.length), "aria-label": "下一首", children: /* @__PURE__ */ o.jsx(n4, { name: "next" }) })
    ] })
  ] });
}
const a3 = [
  { key: "mine", label: "我的", x: 640, width: 56 },
  { key: "recommend", label: "推荐", x: 776, width: 56 },
  { key: "library", label: "音乐馆", x: 912, width: 84 },
  { key: "rankings", label: "排行榜", x: 1076, width: 84 },
  { key: "high-quality", label: "高品质", x: 1240, width: 84 },
  { key: "search", label: "搜索", x: 1404, width: 56 }
], Fu = [
  { name: "猜你喜欢", description: "尽享私人音乐珍藏", x: 0, index: 1, className: "cyan" },
  { name: "每日30首", description: "你爱的歌值得反复聆听", x: 424, index: 2, className: "blue" },
  { name: "我的收藏", description: "从你喜欢的音乐开始", x: 848, index: 3, className: "purple", play: !0 }
], i8 = /* @__PURE__ */ new WeakMap(), l3 = (c, f, p, u) => ({ left: c, top: f - 88, width: p, height: u }), s8 = (c) => `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
function g8({ name: c, colored: f = !1, className: p = "", style: u }) {
  const m = `${h8}${c}.svg`;
  return f ? /* @__PURE__ */ o.jsx("img", { src: m, alt: "", draggable: "false", className: `hmi-music-icon ${p}`, style: u }) : /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", className: `hmi-music-icon hmi-music-icon-mask ${p}`, style: { maskImage: `url(${m})`, WebkitMaskImage: `url(${m})`, ...u } });
}
function bi({ track: c, size: f = 180 }) {
  const p = f / c.artworkSize, [u, m, y, b] = c.artworkRect;
  return /* @__PURE__ */ o.jsx(j2, { src: c.image, designWidth: f, alt: "", draggable: "false", style: { left: u * p, top: m * p, width: y * p, height: b * p } });
}
function Z3({ name: c, label: f, x: p, y: u = 884, size: m = 48, iconSize: y = m, active: b, onClick: A, className: g = "", dialog: C, colored: M = !1 }) {
  return /* @__PURE__ */ o.jsx(
    "button",
    {
      type: "button",
      className: `hmi-music-player-button ${g}`,
      style: l3(p, u, m, m),
      "aria-label": f,
      "aria-pressed": b,
      "aria-haspopup": C ? "dialog" : void 0,
      "aria-controls": C,
      onClick: A,
      children: /* @__PURE__ */ o.jsx(g8, { name: c, colored: M, style: { width: y, height: y } })
    }
  );
}
function Qu({ snapshot: c, store: f, onClose: p, onFeedback: u, onOpenImmersive: m, splitLibrary: y = !1 }) {
  const b = H6.useId(), { session: A, values: g } = c, C = Math.max(0, Math.min(F1.length - 1, A.trackIndex)), M = F1[C], T = a3.some((k) => k.key === A.musicTab) ? A.musicTab : "recommend", Y = Math.max(0, Math.min(299, A.musicProgress ?? 103)), U = Y <= 103 ? Y / 103 * 180 : 180 + (Y - 103) / 196 * 340, $ = Z.useRef(null), ne = Z.useRef(null), X = Z.useRef(null), [H, K] = Z.useState(0), re = (k) => u == null ? void 0 : u(k);
  Z.useLayoutEffect(() => {
    const k = $.current;
    k.scrollTop = i8.get(f) || 0;
    const J = k.scrollHeight - k.clientHeight;
    return K(J > 0 ? k.scrollTop / J : 0), () => i8.set(f, k.scrollTop);
  }, [f]);
  const ve = (k) => {
    f.selectMusicTrack(k), re(k === 0 ? "已选择原稿默认曲目；真实音频服务待接入。" : `已选择「${F1[k].title.replace(`
`, " ")}」；原稿未提供歌单详情，真实音频服务待接入。`);
  }, W = () => {
    f.setSession("playing", !A.playing), re("播放状态已更新；当前为界面原型，真实音频服务待接入。");
  }, ye = (k) => {
    f.setSession("musicTab", k), k !== "recommend" && re(`已选择「${a3.find((J) => J.key === k).label}」；原稿未提供后续内容，当前保留推荐歌单预览。`);
  }, P = (k) => {
    const J = a3.findIndex((oe) => oe.key === T), le = k.key === "Home" ? 0 : k.key === "End" ? a3.length - 1 : k.key === "ArrowRight" ? (J + 1) % a3.length : k.key === "ArrowLeft" ? (J + a3.length - 1) % a3.length : -1;
    le < 0 || (k.preventDefault(), ye(a3[le].key), ne.current.querySelectorAll('[role="tab"]')[le].focus({ preventScroll: !0 }));
  }, O = (k) => {
    k.target.closest("input") || (k.key === "ArrowUp" || k.key === "ArrowDown" ? (k.preventDefault(), f.set("mediaVolume", g.mediaVolume + (k.key === "ArrowUp" ? 1 : -1)), re(`媒体音量：${f.getSnapshot().values.mediaVolume}`)) : k.target === k.currentTarget && k.key === " " && (k.preventDefault(), W()));
  }, se = (k) => {
    const J = k.currentTarget, le = J.scrollHeight - J.clientHeight;
    i8.set(f, J.scrollTop), K(le > 0 ? J.scrollTop / le : 0);
  }, F = (k) => {
    if (!X.current) return;
    const J = $.current, le = J.getBoundingClientRect().height / J.clientHeight, oe = J.clientHeight - 120, we = Math.max(0, Math.min(1, X.current.fraction + (k.clientY - X.current.y) / le / oe));
    J.scrollTop = we * (J.scrollHeight - J.clientHeight);
  };
  return /* @__PURE__ */ o.jsxs("section", { className: "hmi-music-app", "aria-label": "QQ音乐", onKeyDown: (k) => {
    k.key === "Escape" && p && (k.preventDefault(), k.stopPropagation(), p());
  }, children: [
    /* @__PURE__ */ o.jsxs("button", { hidden: y, type: "button", className: "hmi-music-source", style: l3(40, 103, 218, 66), "aria-label": "音乐来源：QQ音乐", onClick: () => re("当前仅提供原稿中的 QQ 音乐来源；其他来源待接入。"), children: [
      /* @__PURE__ */ o.jsx(w8, { name: "media-qq-music", className: "hmi-music-source-logo" }),
      /* @__PURE__ */ o.jsx("span", { children: "QQ音乐" }),
      /* @__PURE__ */ o.jsx(g8, { name: "dropdown", className: "hmi-music-source-arrow" })
    ] }),
    m && !y && /* @__PURE__ */ o.jsx(
      Z3,
      {
        name: "fullscreen",
        label: "全屏播放器",
        x: 532,
        y: 112,
        className: "hmi-music-fullscreen",
        dialog: "hmi-immersive-player",
        colored: !0,
        onClick: m
      }
    ),
    /* @__PURE__ */ o.jsxs("div", { hidden: y, className: "hmi-music-player", role: "region", tabIndex: 0, "aria-label": `当前音乐，媒体音量${g.mediaVolume}${A.muted ? "，已静音" : ""}。方向键上下调节音量。`, onKeyDown: O, children: [
      /* @__PURE__ */ o.jsx("div", { className: "hmi-music-current-cover", style: l3(140, 206, 360, 360), children: /* @__PURE__ */ o.jsx(bi, { track: M, size: 360 }) }),
      /* @__PURE__ */ o.jsxs("div", { className: `hmi-music-current-title${M.vip ? " has-vip" : ""}`, style: l3(M.vip ? 108 : 60, 606, M.vip ? 424 : 520, 48), children: [
        /* @__PURE__ */ o.jsx("h1", { title: M.title.replace(`
`, " "), children: M.title.replace(`
`, " ") }),
        M.vip && /* @__PURE__ */ o.jsx("span", { className: "hmi-music-vip", children: "VIP" })
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "hmi-music-artist", style: l3(170, 662, 300, 36), children: M.artist || "已选择歌单" }),
      /* @__PURE__ */ o.jsx(Z3, { name: "playlist", label: "播放列表", x: 60, y: 734, onClick: () => re("原稿未提供播放列表展开内容；当前保留已有推荐歌单。") }),
      /* @__PURE__ */ o.jsx(Z3, { name: "accompaniment", label: "伴奏", x: 532, y: 734, active: !!A.musicAccompaniment, onClick: () => {
        f.setSession("musicAccompaniment", !A.musicAccompaniment), re("伴奏开关状态已更新；音频处理服务待接入。");
      } }),
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-music-progress", style: l3(60, 798, 520, 8), children: [
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-progress-fill", style: { width: U } }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-progress-thumb", style: { left: Math.max(0, U - 8) } }),
        /* @__PURE__ */ o.jsx("input", { type: "range", min: "0", max: "299", step: "1", value: Y, "aria-label": "播放进度预览", "aria-valuetext": s8(Y), onChange: (k) => f.setSession("musicProgress", Number(k.target.value)), onPointerUp: () => re("已调整预览进度；真实音频服务待接入。") })
      ] }),
      /* @__PURE__ */ o.jsx("span", { className: "hmi-music-time", style: l3(60, 814, 55, 30), children: s8(Y) }),
      /* @__PURE__ */ o.jsx("span", { className: "hmi-music-time hmi-music-duration", style: l3(525, 814, 55, 30), children: M.durationSeconds === null ? "--:--" : s8(M.durationSeconds) }),
      /* @__PURE__ */ o.jsx(
        Z3,
        {
          name: A.musicLiked ? "like-filled" : "like",
          label: A.musicLiked ? "取消收藏" : "收藏",
          x: 60,
          className: "hmi-music-favorite",
          active: !!A.musicLiked,
          onClick: () => {
            f.setSession("musicLiked", !A.musicLiked), re(A.musicLiked ? "已取消本地喜欢标记。" : "已保存本地喜欢标记。");
          }
        }
      ),
      /* @__PURE__ */ o.jsx(Z3, { name: "previous", label: "上一首", x: 178, iconSize: 44, onClick: () => ve((C + F1.length - 1) % F1.length) }),
      /* @__PURE__ */ o.jsx(Z3, { name: A.playing ? "pause" : "play", label: A.playing ? "暂停" : "播放", x: 296, iconSize: 44, active: !!A.playing, onClick: W }),
      /* @__PURE__ */ o.jsx(Z3, { name: "next", label: "下一首", x: 414, iconSize: 44, onClick: () => ve((C + 1) % F1.length) }),
      /* @__PURE__ */ o.jsx(Z3, { name: "loop", label: "循环播放", x: 532, active: !!A.musicLoop, onClick: () => {
        f.setSession("musicLoop", !A.musicLoop), re(A.musicLoop ? "已关闭原型循环状态。" : "已开启原型循环状态；真实音频服务待接入。");
      } })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-music-tabs", role: "tablist", "aria-label": "音乐分类", ref: ne, onKeyDown: P, children: a3.map((k) => /* @__PURE__ */ o.jsx(
      "button",
      {
        type: "button",
        id: `${b}-tab-${k.key}`,
        role: "tab",
        "aria-selected": T === k.key,
        "aria-controls": b,
        tabIndex: T === k.key ? 0 : -1,
        style: l3(k.x, 115, k.width, 49),
        onClick: () => ye(k.key),
        children: k.label
      },
      k.key
    )) }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-music-scroll", id: b, role: "tabpanel", "aria-labelledby": `${b}-tab-${T}`, ref: $, tabIndex: 0, onScroll: se, children: /* @__PURE__ */ o.jsxs("div", { className: "hmi-music-scroll-content", children: [
      Fu.map((k) => /* @__PURE__ */ o.jsxs("button", { type: "button", className: `hmi-music-shortcut hmi-music-shortcut-${k.className}`, style: { left: k.x }, onClick: () => re(`「${k.name}」后续页面及音乐服务待接入；可选择下方原稿推荐歌单预览。`), children: [
        /* @__PURE__ */ o.jsx("strong", { children: k.name }),
        /* @__PURE__ */ o.jsx("span", { children: k.description }),
        k.play && /* @__PURE__ */ o.jsx("span", { className: "hmi-music-shortcut-play", children: /* @__PURE__ */ o.jsx(g8, { name: "card-play" }) })
      ] }, k.name)),
      /* @__PURE__ */ o.jsx("h2", { className: "hmi-music-library-heading", children: "推荐歌单" }),
      /* @__PURE__ */ o.jsx("div", { className: "hmi-music-playlists", children: F1.slice(1).map((k) => /* @__PURE__ */ o.jsxs("button", { type: "button", className: "hmi-music-playlist", "aria-label": `选择歌单：${k.title.replace(`
`, " ")}`, "aria-pressed": C === k.id, onClick: () => ve(k.id), children: [
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-playlist-art", children: /* @__PURE__ */ o.jsx(bi, { track: k }) }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-music-playlist-title", children: k.title })
      ] }, k.id)) })
    ] }) }),
    /* @__PURE__ */ o.jsx("div", { className: "hmi-music-scrollbar", "aria-hidden": "true", style: { top: 120 + H * 652 }, onPointerDown: (k) => {
      X.current = { y: k.clientY, fraction: H }, k.currentTarget.setPointerCapture(k.pointerId), k.preventDefault();
    }, onPointerMove: F, onPointerUp: () => {
      X.current = null;
    }, onPointerCancel: () => {
      X.current = null;
    } })
  ] });
}
const Yu = H6.memo(Qu), dt = "/zhuyan/hmi-assets/apps-20261112/music/immersive/", f4 = [0, 2.5, 6.5], Gu = [
  "Said I never would for you",
  "Walking the dog in my neighborhood",
  "Said I never would for you"
], xi = (c) => c >= f4[2] ? 2 : c >= f4[1] ? 1 : 0;
function i4({ src: c }) {
  return /* @__PURE__ */ o.jsx("img", { src: c, alt: "", draggable: "false" });
}
function Vu({ liked: c, onToggleFavorite: f, onClose: p }) {
  const u = Z.useRef(null), m = Z.useRef(null), y = Z.useRef(null), b = Z.useRef(), [A, g] = Z.useState(!0), [C, M] = Z.useState(!0), [T, Y] = Z.useState(0);
  function U(K = C) {
    window.clearTimeout(b.current), g(!0), K && (b.current = window.setTimeout(() => g(!1), 2e3));
  }
  Z.useLayoutEffect(() => {
    m.current.focus({ preventScroll: !0 });
  }, []), Z.useEffect(() => {
    const K = u.current;
    return K.paused && K.play().catch(() => M(!1)), () => {
      window.clearTimeout(b.current), K.pause();
    };
  }, []);
  function $() {
    const K = u.current;
    K.paused ? K.play().catch(() => M(!1)) : K.pause();
  }
  function ne(K) {
    const re = u.current;
    if (!re.readyState) return;
    const ve = (xi(re.currentTime) + K + f4.length) % f4.length;
    re.currentTime = f4[ve], Y(ve), U();
  }
  function X(K) {
    if (K.stopPropagation(), K.key === "Escape") {
      K.preventDefault(), p();
      return;
    }
    U(), K.key === "Tab" && (K.shiftKey && K.target === m.current ? (K.preventDefault(), y.current.focus()) : !K.shiftKey && K.target === y.current && (K.preventDefault(), m.current.focus()));
  }
  const H = U6(dt + "lyric-poster.webp");
  return /* @__PURE__ */ o.jsxs(
    "section",
    {
      id: "hmi-immersive-player",
      className: "hmi-immersive-player",
      role: "dialog",
      style: { backgroundImage: `url('${H}')` },
      "aria-modal": "true",
      "aria-label": "全屏星空播放器",
      "data-controls": A,
      onPointerMove: () => U(),
      onPointerDown: () => U(),
      onFocus: () => U(),
      onKeyDown: X,
      children: [
        /* @__PURE__ */ o.jsx(
          "video",
          {
            ref: u,
            className: "hmi-immersive-motion",
            src: dt + "lyric-motion.mp4?v=smooth-light",
            poster: H,
            width: 1920,
            height: 1080,
            preload: "auto",
            muted: !0,
            playsInline: !0,
            loop: !0,
            "aria-hidden": "true",
            onTimeUpdate: (K) => Y(xi(K.currentTarget.currentTime)),
            onPlaying: () => {
              M(!0), U(!0);
            },
            onPause: () => {
              M(!1), U(!1);
            }
          }
        ),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-immersive-lyric-text", children: Gu[T] }),
        /* @__PURE__ */ o.jsxs("div", { className: "hmi-immersive-chrome", children: [
          /* @__PURE__ */ o.jsx("button", { ref: m, type: "button", className: "hmi-immersive-close", "aria-label": "退出全屏播放器", onClick: p, children: /* @__PURE__ */ o.jsx(i4, { src: dt + "close.svg" }) }),
          /* @__PURE__ */ o.jsx(j2, { className: "hmi-immersive-cover", src: dt + "stupid-love.webp", alt: "", draggable: "false" }),
          /* @__PURE__ */ o.jsxs("div", { className: "hmi-immersive-song", children: [
            /* @__PURE__ */ o.jsx("strong", { lang: "en", children: "Stupid Love" }),
            /* @__PURE__ */ o.jsx("span", { lang: "en", children: "Jason Deruio" })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "hmi-immersive-transport", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": c, "aria-label": c ? "取消收藏" : "收藏", onClick: f, children: /* @__PURE__ */ o.jsx(i4, { src: h8 + (c ? "like-filled.svg" : "like.svg") }) }),
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-label": C ? "暂停" : "播放", onClick: $, children: /* @__PURE__ */ o.jsx(i4, { src: C ? dt + "pause.svg" : h8 + "play.svg" }) }),
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-label": "上一句歌词", onClick: () => ne(-1), children: /* @__PURE__ */ o.jsx(i4, { src: dt + "previous.svg" }) }),
            /* @__PURE__ */ o.jsx("button", { ref: y, type: "button", "aria-label": "下一句歌词", onClick: () => ne(1), children: /* @__PURE__ */ o.jsx(i4, { src: dt + "next.svg" }) })
          ] })
        ] })
      ]
    }
  );
}
const Xu = [
  ["mediaVolume", "媒体", "media"],
  ["navigationVolume", "导航", "navigation"],
  ["voiceVolume", "语音", "voice"],
  ["callVolume", "通话", "call"],
  ["messageVolume", "消息", "message"]
];
function Ku({ open: c, snapshot: f, store: p, onClose: u }) {
  const m = Z.useRef(null);
  Z.useEffect(() => {
    var A;
    if (!c) return;
    const b = document.activeElement;
    return (A = m.current.querySelector("input")) == null || A.focus({ preventScroll: !0 }), () => {
      const g = b != null && b.isConnected && b.matches('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') && !b.closest("[hidden],[inert]") ? b : document.querySelector('.hmi-dock button[aria-label="音量调节"]');
      g == null || g.focus({ preventScroll: !0 });
    };
  }, [c]);
  const y = (b) => {
    if (b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), u()), b.key !== "Tab") return;
    const A = [...m.current.querySelectorAll("input")], g = A.indexOf(document.activeElement);
    b.shiftKey && g === 0 ? (b.preventDefault(), A[A.length - 1].focus()) : !b.shiftKey && g === A.length - 1 && (b.preventDefault(), A[0].focus());
  };
  return /* @__PURE__ */ o.jsx("div", { className: "hmi-volume-backdrop", inert: !c, hidden: !c, onPointerDown: (b) => {
    b.target === b.currentTarget && u();
  }, children: /* @__PURE__ */ o.jsx("section", { className: "hmi-volume-popup", role: "dialog", "aria-modal": "true", "aria-label": "音量调节", ref: m, onKeyDown: y, children: Xu.map(([b, A, g], C) => {
    const M = b === "mediaVolume" && f.session.muted ? 0 : f.values[b];
    return /* @__PURE__ */ o.jsxs("label", { className: "hmi-volume-channel", style: { top: 40 + C * 112 }, children: [
      /* @__PURE__ */ o.jsx("span", { className: "hmi-volume-channel-fill", style: { width: 16 + 652 * M / 100 } }),
      /* @__PURE__ */ o.jsx("img", { className: M < 20 ? "on-dark" : "", src: `/zhuyan/hmi-assets/apps-20261112/volume/${g}.svg`, alt: "" }),
      /* @__PURE__ */ o.jsx("span", { className: "hmi-volume-channel-label", style: { color: M < 20 ? "#fff" : "#000" }, children: A }),
      /* @__PURE__ */ o.jsx("output", { "aria-hidden": "true", children: M }),
      /* @__PURE__ */ o.jsx("input", { type: "range", "aria-label": `${A}音量`, min: "0", max: "100", step: "1", value: M, onChange: (T) => p.set(b, Number(T.target.value)) })
    ] }, b);
  }) }) });
}
const Q1 = "/zhuyan/hmi-assets/settings/", T2 = "/zhuyan/hmi-assets/apps-20261112/", A1 = (c, f) => ({ src: c, ...f }), s4 = (c, f) => A1(c, { priority: "auto", ...f }), A8 = {
  sport: Q1 + "cars/sport-r6",
  eco: Q1 + "cars/eco-047-v16",
  comfort: Q1 + "cars/comfort-047-v9",
  performance: Q1 + "cars/performance-047-v16",
  snow: Q1 + "cars/snow-047-v10"
}, qi = {
  sport: Q1 + "cars/sport-047-day-v3",
  eco: Q1 + "cars/eco-047-day-v3",
  comfort: Q1 + "cars/comfort-047-day-v4",
  performance: Q1 + "cars/performance-047-day-v4",
  snow: Q1 + "cars/snow-047-day-v4"
};
function dr(c) {
  const f = Object.values(qi), p = f.includes(c) ? f : Object.values(A8), u = p.indexOf(c);
  return u < 0 ? [] : [...p.slice(u + 1), ...p.slice(0, u)].map((m) => A1(m + ".webp"));
}
const Ju = ["music", "weather", "surround", "seat", "climate", "apps"], $u = "(min-aspect-ratio: 16/9) 159.63vh, 89.8vw", wi = [1724, 3840].map((c) => [`${T2}seat/seats-${c}.png`, c]), Wu = "min(117.4vw, 208.7vh)", Ai = [2254, 4508, 8360].map((c) => [
  `${T2}weather/${c === 8360 ? "background.png" : `background-${c}.png`}`,
  c
]);
function n3(c, f, p, u) {
  const m = (b, A) => A1(`${Q1}cars/${b}${p ? "-light" : ""}.webp`, { designWidth: A }), y = (b, A) => A1(`${Q1}${b}/${A}${p ? "-light.webp" : ".png"}`);
  switch (`${c}/${f}`) {
    case "driving/main": {
      const b = p ? qi : A8;
      return [A1((Object.prototype.hasOwnProperty.call(b, u) ? b[u] : b.sport) + ".webp")];
    }
    case "energy/charge":
      return [m("charge", 1448)];
    case "energy/discharge":
      return [m("discharge", 1448)];
    case "system/main":
      return [m("system", 1448)];
    case "lights/ambient":
      return [y("detail-light-energy", "cabin")];
    case "sound/effects":
      return [y("detail-sound", "sound-interior"), A1(`${Q1}detail-sound/sound-wave.png`), A1(`${Q1}detail-sound/sound-glow.png`)];
    case "devices/main":
      return ["devices-interior", "devices-shadow"].map((b) => y("detail-sound", b));
    case "assist/active":
      return ["forward-collision", "emergency-braking", "emergency-steering"].map((b) => y("detail-driving", b));
    default:
      return [];
  }
}
function pr(c, f, p, u) {
  switch (c) {
    case "quick":
      return [
        ...n3("energy", "charge", p, u),
        ...n3("driving", "main", p, u)
      ];
    case "lights":
      return f === "exterior" ? n3("lights", "ambient", p, u) : [];
    case "energy":
      return [
        ...n3("energy", f === "charge" ? "discharge" : "charge", p, u),
        ...n3("driving", "main", p, u)
      ];
    // DrivingArtwork schedules stills after the current film has buffered.
    // Assist illustrations wait for explicit navigation intent.
    case "driving":
      return [];
    case "devices":
      return n3("system", "main", p, u);
    case "sound":
      return f === "volume" ? n3("sound", "effects", p, u) : [];
    default:
      return [];
  }
}
function _2(c, f) {
  switch (c) {
    case "map":
      return [
        A1(f ? "/zhuyan/hmi-assets/bitmaps/map-light.webp" : "/zhuyan/hmi-assets/bitmaps/map.png"),
        s4("/zhuyan/hmi-assets/bitmaps/map-position.png")
      ];
    case "music":
      return F1.map(({ image: p, artworkSize: u }, m) => (m ? s4 : A1)(p, { designWidth: u }));
    case "immersive":
      return ["lyric-poster", "stupid-love"].map((p) => A1(`${T2}music/immersive/${p}.webp`));
    case "seat":
      return [f ? A1(`${T2}seat/seats-light.webp`) : A1(wi[0][0], {
        candidates: wi,
        sizes: $u
      }), A1(`${T2}seat/background${f ? "-light.webp" : ".png"}`)];
    case "climate":
      return [
        A1(`${T2}climate/background${f ? "-light.webp" : ".png"}`, { designWidth: 1920 }),
        s4(`${T2}climate/overlay${f ? "-light.webp" : ".svg"}`),
        ...["foot", "face", "windshield"].map((p) => s4(`${T2}climate/${p}.png`, { designWidth: 1920 }))
      ];
    case "surround":
      return [
        A1(`${T2}surround/ground.png`, { designWidth: 610 }),
        ...["camera-front", "wheel-left-ground", "wheel-right-ground"].map((p) => s4(`${T2}surround/${p}.png`))
      ];
    case "weather":
      return [A1(Ai[0][0], { candidates: Ai, sizes: Wu })];
    case "apps":
      return [A1("/zhuyan/hmi-assets/app-center/background@2x.png")];
    default:
      return [];
  }
}
const q6 = [
  {
    key: "quick",
    title: "快捷",
    tabs: [
      {
        key: "main",
        title: "快捷"
      }
    ]
  },
  {
    key: "doors",
    title: "门窗",
    tabs: [
      {
        key: "main",
        title: "门窗"
      }
    ]
  },
  {
    key: "lights",
    title: "灯光",
    tabs: [
      {
        key: "exterior",
        title: "车外灯光"
      },
      {
        key: "ambient",
        title: "氛围灯"
      }
    ]
  },
  {
    key: "energy",
    title: "能量中心",
    tabs: [
      {
        key: "charge",
        title: "充电"
      },
      {
        key: "discharge",
        title: "放电"
      }
    ]
  },
  {
    key: "driving",
    title: "驾驶偏好",
    tabs: [
      {
        key: "main",
        title: "驾驶偏好"
      }
    ]
  },
  {
    key: "assist",
    title: "辅助驾驶",
    tabs: [
      {
        key: "active",
        title: "主动安全"
      },
      {
        key: "blindSpot",
        title: "盲区辅助"
      },
      {
        key: "intelligent",
        title: "智能行车"
      }
    ]
  },
  {
    key: "display",
    title: "显示",
    tabs: [
      {
        key: "center",
        title: "中控屏"
      },
      {
        key: "cluster",
        title: "仪表屏"
      },
      {
        key: "hud",
        title: "HUD"
      }
    ]
  },
  {
    key: "sound",
    title: "声音",
    tabs: [
      {
        key: "volume",
        title: "声音"
      },
      {
        key: "effects",
        title: "音效"
      }
    ]
  },
  {
    key: "devices",
    title: "智能设备",
    tabs: [
      {
        key: "main",
        title: "智能设备"
      }
    ]
  },
  {
    key: "system",
    title: "系统",
    tabs: [
      {
        key: "main",
        title: "系统"
      }
    ]
  }
], mr = {
  "quick/main": {
    sourceId: "C04012A1-1D00-4C72-B9D8-F8CBFBDEC427",
    title: "快捷",
    sections: []
  },
  "doors/main": {
    sourceId: "DED20482-D6D4-49B0-AF1C-798816AFDA96",
    title: "门窗",
    sections: []
  },
  "lights/exterior": {
    sourceId: "59E2842E-13E3-41B8-B6F8-53491694F82E",
    title: "车外灯光",
    sections: [
      {
        title: "车外灯光",
        controls: [
          {
            type: "segments",
            key: "exteriorLightMode",
            label: "车外灯光",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "lowBeam",
                label: "近光灯"
              },
              {
                value: "position",
                label: "位置灯"
              },
              {
                value: "auto",
                label: "自动"
              }
            ],
            sourceIconOnlyOptions: [
              "lowBeam",
              "position"
            ]
          },
          {
            type: "toggle",
            key: "rearFogLight",
            label: "后雾灯",
            icon: "rear-fog"
          },
          {
            type: "segments",
            key: "headlightHeight",
            label: "前照明灯高度调节",
            options: [
              {
                value: "lowest",
                label: "最低"
              },
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              },
              {
                value: "highest",
                label: "最高"
              }
            ],
            icon: "headlight-height"
          },
          {
            type: "toggle",
            key: "intelligentHighBeam",
            label: "智能远光辅助",
            description: "根据路况信息自动切换远近光或调整远光光型"
          },
          {
            type: "toggle",
            key: "rearPositionWithDrl",
            label: "后位置灯随日行灯开启",
            description: "白天日行灯点亮时，后位置灯同步点亮"
          }
        ]
      },
      {
        title: "场景灯光",
        controls: [
          {
            type: "segments",
            key: "followMeHome",
            label: "伴我回家",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "15",
                label: "15s"
              },
              {
                value: "30",
                label: "30s"
              },
              {
                value: "60",
                label: "60s"
              }
            ],
            description: "锁车后大灯开启，照亮回家的路"
          },
          {
            type: "segments",
            key: "welcomeLighting",
            label: "迎送宾灯光",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "cheerful",
                label: "欢快"
              },
              {
                value: "comfort",
                label: "舒适"
              },
              {
                value: "free",
                label: "自由"
              }
            ]
          },
          {
            type: "toggle",
            key: "chargingLightEffect",
            label: "充电光效"
          },
          {
            type: "toggle",
            key: "automaticDomeLight",
            label: "顶灯自动开启"
          }
        ]
      }
    ]
  },
  "lights/ambient": {
    sourceId: "DA5CF9B2-5E94-4020-B406-118E3FC4B908",
    title: "氛围灯",
    sections: [
      {
        title: "氛围灯",
        controls: [
          {
            type: "toggle",
            key: "ambientEnabled",
            label: "氛围灯电源"
          }
        ]
      },
      {
        title: "模式设置",
        controls: [
          {
            type: "segments",
            key: "ambientMode",
            label: "模式设置",
            options: [
              {
                value: "static",
                label: "静态"
              },
              {
                value: "music",
                label: "音乐律动"
              }
            ],
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          },
          {
            type: "range",
            key: "ambientBrightness",
            label: "氛围灯亮度",
            unit: "",
            min: 0,
            max: 1,
            step: 0.01,
            rangeIsPrototype: !0,
            hideValue: !0,
            minLabel: "暗",
            maxLabel: "亮",
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          }
        ]
      },
      {
        title: "颜色选择",
        controls: [
          {
            type: "segments",
            key: "ambientColorMode",
            label: "颜色选择",
            options: [
              {
                value: "single",
                label: "单色"
              },
              {
                value: "multiple",
                label: "多色"
              }
            ],
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          },
          {
            type: "range",
            key: "ambientHuePosition",
            label: "颜色",
            unit: "",
            min: 0,
            max: 1,
            step: 0.01,
            rangeIsPrototype: !0,
            hideValue: !0,
            minLabel: "",
            maxLabel: "",
            enabledWhen: {
              key: "ambientEnabled",
              value: !0
            }
          }
        ]
      }
    ],
    dependencies: [
      "源内饰位图/遮罩尚待核对；本轮无需公开车辆图",
      "亮度与颜色条未印数值，其0..1只作原型位置比例，不能标成真实百分比或色温"
    ]
  },
  "sound/volume": {
    sourceId: "0DC2A89D-51B6-4AC1-90C1-BCE0C4D2137B",
    title: "声音",
    sections: [
      {
        title: "音源",
        controls: [
          {
            type: "range",
            key: "mediaVolume",
            label: "媒体",
            unit: "",
            icon: "volume-media",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "range",
            key: "callVolume",
            label: "通话",
            unit: "",
            icon: "volume-call",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "range",
            key: "voiceVolume",
            label: "语音",
            unit: "",
            icon: "volume-voice",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "range",
            key: "navigationVolume",
            label: "导航",
            unit: "",
            icon: "volume-navigation",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "小",
            maxLabel: "大"
          },
          {
            type: "status",
            label: "媒体声音",
            sessionKey: "muted",
            valueLabels: {
              true: "已静音",
              false: "未静音"
            }
          }
        ]
      },
      {
        title: "舱内声音",
        controls: [
          {
            type: "toggle",
            key: "systemPromptSound",
            label: "系统提示音",
            description: "屏幕按键反馈音、相机拍照提示音、通知提示音"
          },
          {
            type: "toggle",
            key: "rearSeatbeltReminder",
            label: "后排安全带未系提醒",
            description: "为保障行车安全请系好安全带"
          },
          {
            type: "toggle",
            key: "speedAdaptiveVolume",
            label: "音量随速",
            description: "车内媒体类应用音量，会随车速快慢自动调高或调低"
          },
          {
            type: "toggle",
            key: "autoHoldPromptSound",
            label: "自动驻车激活提示音",
            description: "自动驻车功能激活时发出提示音"
          },
          {
            type: "toggle",
            key: "gearPromptSound",
            label: "换挡提示音",
            description: "功能关闭后，切换挡位时不会发出提示音"
          },
          {
            type: "segments",
            key: "clusterPromptVolume",
            label: "仪表提示音",
            options: [
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              }
            ],
            description: "可控制转向灯提示音、智驾报警提示音、智驾播报音等"
          }
        ]
      },
      {
        title: "媒体音量压低设置",
        controls: [
          {
            type: "toggle",
            key: "duckMediaForNavigation",
            label: "导航播报压低媒体音量"
          },
          {
            type: "toggle",
            key: "duckMediaForAssist",
            label: "驾驶辅助播报压低媒体音量"
          },
          {
            type: "toggle",
            key: "duckMediaForDoor",
            label: "开门时压低媒体音量"
          },
          {
            type: "toggle",
            key: "duckMediaForReverse",
            label: "倒车时压低媒体音量"
          }
        ]
      },
      {
        title: "舱外声音",
        controls: [
          {
            type: "toggle",
            key: "pedestrianWarning",
            label: "低速行人警示",
            description: "附近无行人时可临时关闭，根据法规，下次上电默认开启"
          }
        ]
      },
      {
        title: "其他",
        controls: [
          {
            type: "segments",
            key: "assistAnnouncement",
            label: "驾驶辅助播报",
            options: [
              {
                value: "off",
                label: "关闭"
              },
              {
                value: "simple",
                label: "简洁"
              },
              {
                value: "detailed",
                label: "详细"
              }
            ]
          },
          {
            type: "toggle",
            key: "smartKeyReminder",
            label: "智能钥匙状态提醒",
            description: "检测钥匙不在车内或电量低时将进行语音播报"
          }
        ]
      }
    ],
    notes: [
      "所有音量条仅印50，无数值端点；0..100为可操作框架假定范围，需明确原型性质，非设计证据。"
    ]
  },
  "sound/effects": {
    sourceId: "218E38E6-43A3-408A-AA1D-B8CD28350117",
    title: "音效",
    sections: [
      {
        title: "音效设置",
        controls: [
          {
            type: "segments",
            key: "soundEffectMode",
            label: "音效模式",
            options: [
              {
                value: "hifi",
                label: "HIFI原声"
              },
              {
                value: "hall",
                label: "音乐厅"
              },
              {
                value: "cinema",
                label: "影院"
              },
              {
                value: "livehouse",
                label: "LiveHouse"
              },
              {
                value: "surround",
                label: "3D环绕"
              }
            ],
            description: "根据您选择的模式，自动适应音场宽度，营造虚拟氛围"
          },
          {
            type: "toggle",
            key: "intelligentSoundFocus",
            label: "智能声场",
            description: "副驾和后排座位无人时，最佳听感区域自动调整为主驾"
          },
          {
            type: "segments",
            key: "soundFocus",
            label: "声场聚焦",
            options: [
              {
                value: "driver",
                label: "主驾"
              },
              {
                value: "passenger",
                label: "副驾"
              },
              {
                value: "front",
                label: "前排"
              },
              {
                value: "rear",
                label: "后排"
              },
              {
                value: "all",
                label: "全部"
              },
              {
                value: "custom",
                label: "自定义"
              }
            ],
            enabledWhen: {
              key: "intelligentSoundFocus",
              value: !1
            }
          },
          {
            type: "toggle",
            key: "aiMusicStyleAdaptation",
            label: "AI音乐曲风自动适配",
            description: "开启后，智能识别当前播放歌曲曲风并调整音效均衡器"
          },
          {
            type: "segments",
            key: "soundTone",
            label: "声场音色",
            options: [
              {
                value: "standard",
                label: "标准"
              },
              {
                value: "pop",
                label: "流行"
              },
              {
                value: "folk",
                label: "民谣"
              },
              {
                value: "electronic",
                label: "电子"
              },
              {
                value: "rock",
                label: "摇滚"
              },
              {
                value: "classic",
                label: "古典"
              },
              {
                value: "jazz",
                label: "爵士"
              },
              {
                value: "equalizer",
                label: "均衡器"
              }
            ],
            enabledWhen: {
              key: "aiMusicStyleAdaptation",
              value: !1
            }
          }
        ]
      }
    ],
    notes: [
      "自定义声场与均衡器显示为带角标入口；原稿没有展开面板，不应生成频段/参数。"
    ]
  },
  "display/center": {
    sourceId: "E774F988-391D-4062-868D-1BF6DF3384B8",
    title: "中控屏",
    sections: [
      {
        title: "中控屏",
        controls: [
          {
            type: "range",
            key: "centerBrightness",
            label: "中控屏亮度调节",
            unit: "",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "暗",
            maxLabel: "亮"
          },
          {
            type: "action",
            label: "自动",
            buttonLabel: "自动",
            feedback: "亮度自动模式的进一步规则原稿未定义。"
          },
          {
            type: "segments",
            key: "systemTheme",
            label: "系统主题",
            options: [
              {
                value: "auto",
                label: "自动"
              },
              {
                value: "light",
                label: "浅色"
              },
              {
                value: "dark",
                label: "深色"
              }
            ],
            description: "“自动”选项将根据日出日落时间自动切换深浅主题"
          },
          {
            type: "segments",
            key: "timeFormat",
            label: "时间制式",
            options: [
              {
                value: "12h",
                label: "12小时制"
              },
              {
                value: "24h",
                label: "24小时制"
              }
            ]
          },
          {
            type: "action",
            label: "屏幕清洁",
            buttonLabel: "屏幕清洁",
            feedback: "原稿未提供「屏幕清洁」展开内容；当前仅保留入口。"
          }
        ]
      }
    ]
  },
  "display/cluster": {
    sourceId: null,
    title: "仪表屏",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "display/hud": {
    sourceId: null,
    title: "HUD",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "energy/charge": {
    sourceId: "AA0717BC-8326-48E0-A12C-5072240D17E0",
    title: "充电",
    sections: [
      {
        title: "充电控制",
        controls: [
          {
            type: "status",
            label: "CLTC续航",
            value: "873 km"
          },
          {
            type: "status",
            label: "电量",
            value: "56%"
          },
          {
            type: "status",
            label: "充电状态",
            value: "超级充电中，剩余1小时30分钟"
          },
          {
            type: "action",
            label: "停止充电",
            buttonLabel: "停止充电",
            feedback: "当前仅为原型充电会话状态；未连接车辆充电设备。"
          },
          {
            type: "range",
            key: "chargeLimit",
            label: "充电限值",
            description: "充电至该电量将需要更长时间，建议长途出行时使用",
            unit: "%",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "低",
            maxLabel: "高"
          },
          {
            type: "status",
            label: "用车区间",
            value: "日常用车 / 长途用车"
          }
        ]
      },
      {
        title: "充电设置",
        controls: [
          {
            type: "toggle",
            key: "scheduledCharging",
            label: "定时充电"
          },
          {
            type: "action",
            label: "每天 19:23-23:24",
            buttonLabel: "每天 19:23-23:24",
            feedback: "原稿仅给出每天19:23–23:24，未提供时间选择面板。",
            enabledWhen: {
              key: "scheduledCharging",
              value: !0
            }
          },
          {
            type: "action",
            label: "立即预热/预冷",
            buttonLabel: "立即预热/预冷",
            feedback: "电池温度调节接口尚未接入。"
          },
          {
            type: "status",
            label: "电池温度",
            value: "对电池进行温度调节，会消耗一定电量以提高充电效率，建议去快充站时开启"
          },
          {
            type: "toggle",
            key: "navigationBatteryConditioning",
            label: "导航在途预热/预冷"
          },
          {
            type: "range",
            key: "chargeCurrentLimit",
            label: "充电电流限值",
            description: "请根据当前充电设备与环境选择合适电流，仅针对交流充电生效",
            unit: "A",
            min: 5,
            max: 32,
            step: 1
          }
        ]
      }
    ],
    notes: [
      "电流5A/32A端点及13A默认有原稿证据；其他能量条只印默认百分比，精确可调最小值/步长未给。",
      "CLTC873km、电量56%为原型静态样例，不代表实际车辆遥测。"
    ]
  },
  "energy/discharge": {
    sourceId: "D5DAA1CD-5B5E-409F-8DAF-5B4775DCC14D",
    title: "放电",
    sections: [
      {
        title: "放电控制",
        controls: [
          {
            type: "status",
            label: "CLTC续航",
            value: "873 km"
          },
          {
            type: "status",
            label: "电量",
            value: "56%"
          },
          {
            type: "status",
            label: "当前状态",
            value: "超级充电中，剩余1小时30分钟"
          },
          {
            type: "action",
            label: "停止放电",
            buttonLabel: "停止放电",
            feedback: "当前仅为原型放电会话状态；未连接车辆放电设备。"
          },
          {
            type: "range",
            key: "dischargeLimit",
            label: "充电限值",
            description: "设置放电电量过低，请关注电量并及时补能",
            unit: "%",
            min: 0,
            max: 100,
            step: 1,
            rangeIsPrototype: !0,
            minLabel: "低",
            maxLabel: "高"
          }
        ]
      },
      {
        title: "放电设置",
        controls: [
          {
            type: "toggle",
            key: "vehicleToVehicleDischarge",
            label: "对车放电"
          },
          {
            type: "toggle",
            key: "powerSocket",
            label: "电源插座"
          }
        ]
      }
    ],
    sourceInconsistencies: [
      "本放电页原稿仍写超级充电中及充电限值；不能悄悄修正文案或将其解释为真实运行状态。"
    ]
  },
  "driving/main": {
    sourceId: "66576840-72FF-4E51-96E3-63092093DCD9",
    title: "驾驶偏好",
    sections: [
      {
        title: "驾驶模式",
        controls: [
          {
            type: "segments",
            key: "drivingMode",
            label: "驾驶模式",
            options: [
              {
                value: "sport",
                label: "运动"
              },
              {
                value: "eco",
                label: "经济"
              },
              {
                value: "comfort",
                label: "舒适"
              },
              {
                value: "performance",
                label: "高能"
              },
              {
                value: "snow",
                label: "雪地"
              }
            ]
          },
          {
            type: "status",
            key: "drivingMode",
            label: "模式说明",
            valueLabels: {
              sport: "动力响应更积极，转向反馈更直接",
              eco: "降低能耗，延长续航",
              comfort: "轻松平顺，适合日常通勤",
              performance: "高输出响应，释放强劲动力",
              snow: "稳定牵引，适合低附着路面"
            }
          }
        ]
      },
      {
        title: "驾驶感受",
        controls: [
          {
            type: "segments",
            key: "regenerationLevel",
            label: "能量回收等级",
            options: [
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              },
              {
                value: "adaptive",
                label: "自适应"
              }
            ],
            description: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验"
          },
          {
            type: "segments",
            key: "powerMode",
            label: "动力模式",
            options: [
              {
                value: "electric",
                label: "纯电优先"
              },
              {
                value: "hybrid",
                label: "油电混动"
              },
              {
                value: "preserve",
                label: "保电模式"
              }
            ],
            description: "根据前方路况自动调节能量回收强度，减少能量损耗并提升驾驶体验"
          },
          {
            type: "toggle",
            key: "forceElectric",
            label: "强制纯电"
          }
        ]
      },
      {
        title: "悬架",
        controls: [
          {
            type: "segments",
            key: "suspensionHeight",
            label: "悬架高度",
            options: [
              {
                value: "low",
                label: "低"
              },
              {
                value: "middle",
                label: "中"
              },
              {
                value: "high",
                label: "高"
              }
            ],
            description: "根据前方路况自动调节悬架高度，提高驾驶员行驶体检",
            enabledWhen: {
              key: "suspensionServiceMode",
              value: !1
            }
          },
          {
            type: "toggle",
            key: "speedAdaptiveSuspension",
            label: "悬架高度随车速自动调节"
          },
          {
            type: "toggle",
            key: "easyLoading",
            label: "便捷载物",
            description: "开启后，开后备箱时后轴下降到便捷载物高度"
          },
          {
            type: "toggle",
            key: "easyEntrySuspension",
            label: "便捷上下车自动调节"
          },
          {
            type: "toggle",
            key: "suspensionServiceMode",
            label: "悬架维修模式",
            description: "维修模式下，悬架高度调节被禁止"
          }
        ]
      },
      {
        title: "行驶辅助",
        controls: [
          {
            type: "toggle",
            key: "electronicParking",
            label: "电子驻车",
            description: "车辆停稳后按下按钮，电机驱动卡钳夹紧刹车盘以完成驻车制动"
          },
          {
            type: "toggle",
            key: "stabilityControl",
            label: "车身稳定系统",
            description: "提高车辆行驶的稳定性，减少车辆侧滑"
          },
          {
            type: "toggle",
            key: "hillDescent",
            label: "陡坡缓降",
            description: "车辆通过陡峭的下坡路段时，主动制动减速"
          },
          {
            type: "toggle",
            key: "comfortStop",
            label: "舒适停车"
          },
          {
            type: "toggle",
            key: "crabMode",
            label: "蟹行模式",
            description: "前后轮按照相同转角转动，车辆沿着车轮方向斜线行驶"
          },
          {
            type: "segments",
            key: "autoHoldActivation",
            label: "自动驻车",
            options: [
              {
                value: "automatic",
                label: "自动激活"
              },
              {
                value: "deepPress",
                label: "深踩激活"
              }
            ],
            description: "车辆刹停后，将自动激活驻车"
          }
        ]
      }
    ],
    sourceInconsistencies: [
      "动力模式说明重复能量回收说明；悬架说明末尾为行驶体检（原文如此）。"
    ],
    modeReferences: {
      sport: {
        sourceId: "D0B068C7-8330-4A5D-9B1F-77CC6A1543FF",
        cardDescription: "低趴姿态，迅捷响应",
        description: "动力响应更积极，转向反馈更直接"
      },
      eco: {
        sourceId: "4ED1BE6A-7003-4C83-ABC3-B397CC53E915",
        cardDescription: "节能续航，柔和平顺",
        description: "降低能耗，延长续航"
      },
      comfort: {
        sourceId: "0A9814AD-90E4-497F-973E-E3DCCE81F5E5",
        cardDescription: "轻松驾控，静谧平稳",
        description: "轻松平顺，适合日常通勤"
      },
      performance: {
        sourceId: "1FF4E1C7-8885-4305-BA8E-BEB409BAA415",
        cardDescription: "高功释放，强劲爆发",
        description: "高输出响应，释放强劲动力"
      },
      snow: {
        sourceId: "AA33908B-ECD5-46E6-9000-6D31A2F14FA2",
        cardDescription: "稳定防滑，安全起步",
        description: "稳定牵引，适合低附着路面"
      }
    }
  },
  "assist/active": {
    sourceId: "7F865A1B-FE21-4A36-9E84-3FAE1D34092A",
    title: "主动安全",
    sections: [
      {
        title: "前向安全",
        controls: [
          {
            type: "toggle",
            key: "forwardCollisionWarning",
            label: "前向碰撞预警",
            description: "车辆前方存在碰撞风险时，发出警报提醒"
          },
          {
            type: "segments",
            key: "forwardWarningSensitivity",
            label: "灵敏度设置",
            options: [
              {
                value: "low",
                label: "低挡"
              },
              {
                value: "middle",
                label: "中挡"
              },
              {
                value: "high",
                label: "高挡"
              }
            ],
            enabledWhen: {
              key: "forwardCollisionWarning",
              value: !0
            }
          },
          {
            type: "toggle",
            key: "automaticEmergencyBraking",
            label: "自动紧急制动",
            description: "车辆前方存在碰撞风险时，进行自动紧急制动"
          },
          {
            type: "toggle",
            key: "emergencySteering",
            label: "紧急转向辅助",
            description: "车辆前方存在碰撞风险时，进行紧急转向辅助"
          }
        ]
      },
      {
        title: "后向安全",
        controls: [
          {
            type: "toggle",
            key: "rearCollisionWarning",
            label: "后向碰撞预警",
            description: "检测到后方有快速接近的目标时，发出警报提醒"
          },
          {
            type: "toggle",
            key: "lowSpeedEmergencyBraking",
            label: "低速紧急制动",
            description: "车辆低速时，检测到碰撞风险，自动紧急制动"
          }
        ]
      },
      {
        title: "侧向安全",
        controls: [
          {
            type: "toggle",
            key: "laneDepartureAssist",
            label: "车道偏离辅助",
            description: "检测到车辆偏离车道时，将报警提示或辅助转向"
          },
          {
            type: "segments",
            key: "laneAssistMode",
            label: "辅助模式",
            options: [
              {
                value: "warning",
                label: "仅报警"
              },
              {
                value: "warningAndAssist",
                label: "仅报警与辅助"
              }
            ],
            enabledWhen: {
              key: "laneDepartureAssist",
              value: !0
            }
          },
          {
            type: "segments",
            key: "laneWarningMode",
            label: "报警方式",
            options: [
              {
                value: "sound",
                label: "声音"
              },
              {
                value: "vibration",
                label: "振动"
              }
            ],
            enabledWhen: {
              key: "laneDepartureAssist",
              value: !0
            }
          },
          {
            type: "toggle",
            key: "emergencyLaneKeeping",
            label: "紧急车道保持",
            description: "偏离车道存在碰撞风险，辅助车辆维持在自车道内"
          }
        ]
      }
    ]
  },
  "assist/blindSpot": {
    sourceId: null,
    title: "盲区辅助",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "assist/intelligent": {
    sourceId: null,
    title: "智能行车",
    sections: [],
    pending: !0,
    reason: "原稿只有子Tab标签；无对应内容画板或独立Symbol。"
  },
  "devices/main": {
    sourceId: "4DA50D53-CA38-4FFC-BA56-D8E18D9DC221",
    title: "智能设备",
    sections: [
      {
        title: "车载设备",
        controls: [
          {
            type: "toggle",
            key: "refrigeratorPower",
            label: "车载冰箱",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          },
          {
            type: "toggle",
            key: "fragrancePower",
            label: "智能香氛机",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          }
        ]
      },
      {
        title: "智能家居",
        controls: [
          {
            type: "toggle",
            key: "robotVacuumPower",
            label: "扫地机器人",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          },
          {
            type: "toggle",
            key: "deskLampPower",
            label: "智能台灯",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          },
          {
            type: "toggle",
            key: "livingRoomTvPower",
            label: "客厅电视",
            description: "已关机",
            descriptionLabels: {
              true: "已开启",
              false: "已关机"
            },
            feedback: "设备开关状态已更新；当前为本地原型。"
          }
        ]
      },
      {
        title: "添加与管理设备",
        controls: [
          {
            type: "action",
            label: "添加设备",
            buttonLabel: "添加设备",
            feedback: "原稿未提供「添加设备」展开内容；当前仅保留入口。"
          },
          {
            type: "action",
            label: "管理设备",
            buttonLabel: "管理设备",
            feedback: "原稿未提供「管理设备」展开内容；当前仅保留入口。"
          }
        ]
      }
    ],
    notes: [
      "设备项原稿以电源图标作为开关，均已关机；框架可同一boolean驱动电源/状态，但不声称已连接真实设备。"
    ]
  },
  "system/main": {
    sourceId: "ECBC48EE-5E72-469A-A61A-809A8540F2F5",
    title: "系统",
    sections: [
      {
        title: "系统",
        controls: [
          {
            type: "status",
            label: "整车版本信息",
            value: "CAR OS 1.0.0"
          },
          {
            type: "status",
            label: "版本状态",
            value: "已是最新版本"
          },
          {
            type: "action",
            label: "查看详情",
            buttonLabel: "查看详情",
            feedback: "原稿未提供「查看详情」展开内容；当前仅保留入口。"
          },
          {
            type: "toggle",
            key: "automaticUpdate",
            label: "自动升级",
            description: "开启后，下次有新版本时，车辆将在02:00进行升级 "
          },
          {
            type: "toggle",
            key: "downloadUpdateWhenLocked",
            label: "锁车下载更新包"
          }
        ]
      },
      {
        title: "安全",
        controls: [
          {
            type: "toggle",
            key: "hidePersonalInformation",
            label: "信息隐藏",
            description: "开启后，将隐藏电话、日程、导航行迹等信息"
          }
        ],
        description: "隐私安全"
      },
      {
        title: "还原",
        controls: [
          {
            type: "action",
            label: "恢复出厂设置",
            buttonLabel: "恢复出厂设置",
            feedback: "当前仅为原型入口，不会清除设备、车辆或用户数据。"
          }
        ],
        description: "恢复出厂"
      }
    ],
    sourceInconsistencies: [
      "原画板误名车设-声音-声音；实际系统内容。",
      "隐私安全原稿复制两行完全相同的信息隐藏（同文案同初值），没有不同用途标识；框架暂合为一个语义状态，后续设计澄清后再拆分。"
    ]
  }
}, Iu = {
  exteriorLightMode: {
    type: "choice",
    choices: [
      "off",
      "lowBeam",
      "position",
      "auto"
    ],
    default: "off",
    scene: {
      path: "lights.mode",
      scale: 1
    }
  },
  rearFogLight: {
    type: "boolean",
    default: !1,
    scene: {
      path: "lights.rearFog",
      scale: 1
    }
  },
  headlightHeight: {
    type: "choice",
    choices: [
      "lowest",
      "low",
      "middle",
      "high",
      "highest"
    ],
    default: "lowest"
  },
  intelligentHighBeam: {
    type: "boolean",
    default: !0
  },
  rearPositionWithDrl: {
    type: "boolean",
    default: !0
  },
  followMeHome: {
    type: "choice",
    choices: [
      "off",
      "15",
      "30",
      "60"
    ],
    default: "off"
  },
  welcomeLighting: {
    type: "choice",
    choices: [
      "off",
      "cheerful",
      "comfort",
      "free"
    ],
    default: "off"
  },
  chargingLightEffect: {
    type: "boolean",
    default: !0
  },
  automaticDomeLight: {
    type: "boolean",
    default: !0
  },
  ambientEnabled: {
    type: "boolean",
    default: !0,
    scene: {
      path: "lights.ambientEnabled",
      scale: 1
    }
  },
  ambientMode: {
    type: "choice",
    choices: [
      "static",
      "music"
    ],
    default: "static",
    scene: {
      path: "lights.ambientMode",
      scale: 1
    }
  },
  ambientBrightness: {
    type: "range",
    default: 0.5,
    min: 0,
    max: 1,
    step: 0.01,
    unit: "",
    rangeSource: "normalized source geometric ratio; no product number or bounds printed",
    rangeIsPrototype: !0,
    scene: {
      path: "lights.ambientBrightness",
      scale: 1
    }
  },
  ambientColorMode: {
    type: "choice",
    choices: [
      "single",
      "multiple"
    ],
    default: "single",
    scene: {
      path: "lights.ambientColorMode",
      scale: 1
    }
  },
  ambientHuePosition: {
    type: "range",
    default: 0.5,
    min: 0,
    max: 1,
    step: 0.01,
    unit: "",
    rangeSource: "normalized source geometric ratio; no product number or bounds printed",
    rangeIsPrototype: !0,
    scene: {
      path: "lights.ambientHuePosition",
      scale: 1
    }
  },
  mediaVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  callVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  voiceVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  navigationVolume: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  systemPromptSound: {
    type: "boolean",
    default: !0
  },
  rearSeatbeltReminder: {
    type: "boolean",
    default: !0
  },
  speedAdaptiveVolume: {
    type: "boolean",
    default: !0
  },
  autoHoldPromptSound: {
    type: "boolean",
    default: !0
  },
  gearPromptSound: {
    type: "boolean",
    default: !0
  },
  clusterPromptVolume: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high"
    ],
    default: "high"
  },
  duckMediaForNavigation: {
    type: "boolean",
    default: !0
  },
  duckMediaForAssist: {
    type: "boolean",
    default: !0
  },
  duckMediaForDoor: {
    type: "boolean",
    default: !0
  },
  duckMediaForReverse: {
    type: "boolean",
    default: !0
  },
  pedestrianWarning: {
    type: "boolean",
    default: !0
  },
  assistAnnouncement: {
    type: "choice",
    choices: [
      "off",
      "simple",
      "detailed"
    ],
    default: "detailed"
  },
  smartKeyReminder: {
    type: "boolean",
    default: !0
  },
  soundEffectMode: {
    type: "choice",
    choices: [
      "hifi",
      "hall",
      "cinema",
      "livehouse",
      "surround"
    ],
    default: "hall"
  },
  intelligentSoundFocus: {
    type: "boolean",
    default: !1
  },
  soundFocus: {
    type: "choice",
    choices: [
      "driver",
      "passenger",
      "front",
      "rear",
      "all",
      "custom"
    ],
    default: "passenger"
  },
  aiMusicStyleAdaptation: {
    type: "boolean",
    default: !1
  },
  soundTone: {
    type: "choice",
    choices: [
      "standard",
      "pop",
      "folk",
      "electronic",
      "rock",
      "classic",
      "jazz",
      "equalizer"
    ],
    default: "pop"
  },
  centerBrightness: {
    type: "range",
    default: 50,
    min: 0,
    max: 100,
    step: 1,
    unit: "",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  systemTheme: {
    type: "choice",
    choices: [
      "auto",
      "light",
      "dark"
    ],
    default: "auto"
  },
  timeFormat: {
    type: "choice",
    choices: [
      "12h",
      "24h"
    ],
    default: "12h"
  },
  chargeLimit: {
    type: "range",
    default: 92,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  scheduledCharging: {
    type: "boolean",
    default: !0
  },
  navigationBatteryConditioning: {
    type: "boolean",
    default: !0
  },
  chargeCurrentLimit: {
    type: "range",
    default: 13,
    min: 5,
    max: 32,
    step: 1,
    unit: "A"
  },
  dischargeLimit: {
    type: "range",
    default: 15,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    rangeSource: "unknown; only default number present in source",
    rangeIsPrototype: !0
  },
  vehicleToVehicleDischarge: {
    type: "boolean",
    default: !0
  },
  powerSocket: {
    type: "boolean",
    default: !0
  },
  drivingMode: {
    type: "choice",
    choices: [
      "sport",
      "eco",
      "comfort",
      "performance",
      "snow"
    ],
    default: "sport"
  },
  regenerationLevel: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high",
      "adaptive"
    ],
    default: "adaptive"
  },
  powerMode: {
    type: "choice",
    choices: [
      "electric",
      "hybrid",
      "preserve"
    ],
    default: "electric"
  },
  forceElectric: {
    type: "boolean",
    default: !0
  },
  suspensionHeight: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high"
    ],
    default: "high"
  },
  speedAdaptiveSuspension: {
    type: "boolean",
    default: !0
  },
  easyLoading: {
    type: "boolean",
    default: !0
  },
  easyEntrySuspension: {
    type: "boolean",
    default: !0
  },
  suspensionServiceMode: {
    type: "boolean",
    default: !0
  },
  electronicParking: {
    type: "boolean",
    default: !0
  },
  stabilityControl: {
    type: "boolean",
    default: !0
  },
  hillDescent: {
    type: "boolean",
    default: !0
  },
  comfortStop: {
    type: "boolean",
    default: !0
  },
  crabMode: {
    type: "boolean",
    default: !0
  },
  autoHoldActivation: {
    type: "choice",
    choices: [
      "automatic",
      "deepPress"
    ],
    default: "automatic"
  },
  forwardCollisionWarning: {
    type: "boolean",
    default: !0
  },
  forwardWarningSensitivity: {
    type: "choice",
    choices: [
      "low",
      "middle",
      "high"
    ],
    default: "low"
  },
  automaticEmergencyBraking: {
    type: "boolean",
    default: !0
  },
  emergencySteering: {
    type: "boolean",
    default: !0
  },
  rearCollisionWarning: {
    type: "boolean",
    default: !0
  },
  lowSpeedEmergencyBraking: {
    type: "boolean",
    default: !1
  },
  laneDepartureAssist: {
    type: "boolean",
    default: !0
  },
  laneAssistMode: {
    type: "choice",
    choices: [
      "warning",
      "warningAndAssist"
    ],
    default: "warning"
  },
  laneWarningMode: {
    type: "choice",
    choices: [
      "sound",
      "vibration"
    ],
    default: "sound"
  },
  emergencyLaneKeeping: {
    type: "boolean",
    default: !0
  },
  refrigeratorPower: {
    type: "boolean",
    default: !1
  },
  fragrancePower: {
    type: "boolean",
    default: !1
  },
  robotVacuumPower: {
    type: "boolean",
    default: !1
  },
  deskLampPower: {
    type: "boolean",
    default: !1
  },
  livingRoomTvPower: {
    type: "boolean",
    default: !1
  },
  automaticUpdate: {
    type: "boolean",
    default: !0
  },
  downloadUpdateWhenLocked: {
    type: "boolean",
    default: !0
  },
  hidePersonalInformation: {
    type: "boolean",
    default: !0
  }
}, Si = (c) => JSON.parse(JSON.stringify(c));
function p4(c) {
  return c && typeof c == "object" && !Object.isFrozen(c) && (Object.values(c).forEach(p4), Object.freeze(c)), c;
}
const q3 = p4({
  climateFrontDefog: { type: "boolean", default: !1 },
  climateRearDefog: { type: "boolean", default: !1 },
  messageVolume: { type: "range", min: 0, max: 100, step: 1, default: 50 },
  steeringShortcut: { type: "choice", choices: ["audio-source"], default: "audio-source" },
  wiperSensitivity: { type: "range", min: 0, max: 3, step: 1, default: 0 },
  frontWiperMaintenance: { type: "boolean", default: !0 },
  seatWelcome: { type: "boolean", default: !0 },
  wirelessCharging: { type: "boolean", default: !0 },
  sentry: { type: "boolean", default: !1 },
  carWash: { type: "boolean", default: !1 },
  autoCloseWindows: { type: "boolean", default: !0 },
  sunroof: { type: "range", min: 0, max: 100, step: 1, default: 50, scene: "sunroof" },
  sunshade: { type: "range", min: 0, max: 100, step: 1, default: 50, scene: "sunshade" },
  trunkHeight: { type: "range", min: 40, max: 100, step: 1, default: 60, scene: "trunkHeight" },
  unlockMode: { type: "choice", choices: ["driver", "all"], default: "driver" },
  parkUnlock: { type: "boolean", default: !0 },
  unlockHorn: { type: "boolean", default: !0 },
  remoteApproachUnlock: { type: "boolean", default: !0 },
  remoteLeaveLock: { type: "boolean", default: !0 },
  bluetoothApproachUnlock: { type: "boolean", default: !0 },
  bluetoothLeaveLock: { type: "boolean", default: !0 },
  ...Iu
}), c4 = p4({
  playing: { type: "boolean", default: !1 },
  trackIndex: { type: "range", min: 0, max: 12, step: 1, default: 0 },
  musicProgress: { type: "range", min: 0, max: 299, step: 1, default: 103 },
  musicLiked: { type: "boolean", default: !1 },
  musicLoop: { type: "boolean", default: !1 },
  musicAccompaniment: { type: "boolean", default: !1 },
  musicTab: { type: "choice", choices: ["mine", "recommend", "library", "rankings", "high-quality", "search"], default: "recommend" },
  temperature: { type: "range", min: 16, max: 30, step: 0.5, default: 23 },
  muted: { type: "boolean", default: !1 }
});
p4(Object.fromEntries(
  Object.entries(q3).map(([c, f]) => [c, f.default])
));
const C8 = ["frontLeft", "frontRight", "rearLeft", "rearRight"], c8 = (c, f) => Math.abs(c - f) < 1e-4;
function Li(c) {
  return c.scene ? typeof c.scene == "string" ? { path: c.scene.split("."), scale: c.type === "range" ? 100 : 1 } : { path: c.scene.path.split("."), scale: c.scene.scale ?? 1 } : null;
}
function Pu(c, f) {
  return f.reduce((p, u) => p == null ? void 0 : p[u], c);
}
function er(c, f) {
  return c.reduceRight((p, u) => ({ [u]: p }), f);
}
function tr(c, f = 0.1) {
  const p = C8.map((u) => c[u]);
  return p.every((u) => c8(u, 0)) ? "closed" : p.every((u) => c8(u, 1)) ? "open" : p.every((u) => c8(u, f)) ? "vent" : "mixed";
}
function It(c, f, p = q3) {
  const u = Object.prototype.hasOwnProperty.call(p, c) ? p[c] : null;
  if (!u) throw new RangeError(`Unknown HMI setting: ${c}`);
  if (u.type === "boolean") {
    if (typeof f != "boolean") throw new TypeError(`${c} requires a boolean`);
    return f;
  }
  if (u.type === "choice") {
    if (!u.choices.includes(f)) throw new RangeError(`Unknown ${c} option: ${f}`);
    return f;
  }
  const m = typeof f == "string" && f.trim() ? Number(f) : f;
  if (typeof m != "number" || !Number.isFinite(m)) throw new TypeError(`${c} requires a finite number`);
  const y = Math.max(u.min, Math.min(u.max, m));
  return u.min + Math.round((y - u.min) / u.step) * u.step;
}
function ar({ scene: c, initialValues: f = {}, initialSession: p = {}, initialNavigation: u = {}, ventPosition: m = 0.1 } = {}) {
  if (!(c != null && c.getSnapshot) || !(c != null && c.setState) || !(c != null && c.subscribe))
    throw new TypeError("createSettingsStore requires the existing VehicleScene");
  if (!Number.isFinite(m) || m <= 0 || m >= 1)
    throw new RangeError("ventPosition must be between closed and fully open");
  const y = Object.fromEntries(Object.entries(q3).filter(([, O]) => !O.scene).map(([O, se]) => [O, se.default]));
  for (const [O, se] of Object.entries(f)) {
    const F = It(O, se);
    if (q3[O].scene)
      throw new TypeError(`Initialize ${O} through VehicleScene.initialState`);
    y[O] = F;
  }
  const b = Object.fromEntries(Object.entries(c4).map(([O, se]) => [O, se.default]));
  for (const [O, se] of Object.entries(p)) b[O] = It(O, se, c4);
  const A = q3.mediaVolume;
  let g = A ? y.mediaVolume > A.min ? y.mediaVolume : A.default : null;
  A && y.mediaVolume <= A.min && (b.muted = !0);
  const C = new Map(q6.map((O) => [O.key, O])), M = {
    category: C.has(u.category) ? u.category : "quick",
    subpages: Object.fromEntries(q6.map((O) => {
      var F;
      const se = (F = u.subpages) == null ? void 0 : F[O.key];
      return [O.key, O.tabs.some((k) => k.key === se) ? se : O.tabs[0].key];
    }))
  }, T = /* @__PURE__ */ new Map();
  function Y(O, se) {
    const F = C.get(O);
    if (!F) throw new RangeError(`Unknown settings category: ${O}`);
    const k = se ?? M.subpages[O];
    if (!F.tabs.some((J) => J.key === k)) throw new RangeError(`Unknown ${O} settings tab: ${k}`);
    return `${O}/${k}`;
  }
  const U = /* @__PURE__ */ new Set();
  let $ = !1, ne = c.getSnapshot(), X, H;
  function K() {
    if ($) return;
    const O = JSON.stringify([y, b, M, ne.id, ne.state]);
    if (O === X) return;
    X = O;
    const se = Si(ne.state), F = { ...y };
    for (const [k, J] of Object.entries(q3)) {
      const le = Li(J);
      if (!le) continue;
      const oe = Pu(se, le.path);
      F[k] = It(k, J.type === "range" ? Number((oe * le.scale).toFixed(6)) : oe);
    }
    H = p4({
      values: F,
      vehicle: se,
      windowMode: tr(se.windows, m),
      sceneId: ne.id,
      session: { ...b },
      navigation: Si(M)
    });
    for (const k of U) k(H);
  }
  K();
  const re = c.subscribe((O) => {
    ne = O, K();
  });
  function ve(O, se) {
    if ($) return H;
    const F = It(O, se), k = q3[O];
    if (k.scene) {
      const J = Li(k), le = er(J.path, k.type === "range" ? F / J.scale : F);
      O === "sunroof" && (le.sunroofVent = !1), c.setState(le);
    } else
      y[O] = F, O === "mediaVolume" && (F > A.min ? (g = F, b.muted = !1) : b.muted = !0), K();
    return H;
  }
  function W(O, se) {
    if ($) return H;
    if (!C8.includes(O)) throw new RangeError(`Unknown vehicle window: ${O}`);
    if (!Number.isFinite(se)) throw new TypeError("Window position requires a finite number");
    return c.setState({ windows: { [O]: Math.max(0, Math.min(1, se)) } }), H;
  }
  function ye(O) {
    if ($) return H;
    const se = { "windows.open": 1, "windows.close": 0, "windows.vent": m };
    if (Object.prototype.hasOwnProperty.call(se, O))
      c.setState({ windows: Object.fromEntries(C8.map((F) => [F, se[O]])) });
    else if (O === "lock" || O === "unlock")
      c.setState({ locked: O === "lock" });
    else if (O === "trunk.open" || O === "trunk.close")
      c.setState({ doors: { trunk: O === "trunk.open" ? 1 : 0 } });
    else if (O === "sunroof.vent")
      c.setState({ sunroof: 0, sunroofVent: !0 });
    else
      throw new RangeError(`Unknown HMI setting command: ${O}`);
    return H;
  }
  function P(O, se) {
    if ($) return H;
    const F = It(O, se, c4);
    return O === "muted" && A && (F && y.mediaVolume > A.min && (g = y.mediaVolume), !F && y.mediaVolume <= A.min && (y.mediaVolume = g)), b[O] = F, K(), H;
  }
  return {
    getSnapshot: () => H,
    subscribe(O) {
      return $ ? () => {
      } : (U.add(O), O(H), () => U.delete(O));
    },
    set: ve,
    setSession: P,
    selectMusicTrack(O) {
      return $ || (b.trackIndex = It("trackIndex", O, c4), b.musicProgress = b.trackIndex === 0 ? c4.musicProgress.default : 0, K()), H;
    },
    toggleMute() {
      return P("muted", !b.muted);
    },
    navigate(O, se) {
      if ($) return H;
      const F = Y(O, se).slice(O.length + 1);
      return M.category = O, M.subpages[O] = F, K(), H;
    },
    getScroll(O, se) {
      return T.get(Y(O, se)) ?? 0;
    },
    setScroll(O, se, F) {
      if (!$) {
        if (!Number.isFinite(F)) throw new TypeError("Settings scroll position requires a finite number");
        T.set(Y(O, se), Math.max(0, F));
      }
    },
    toggle(O) {
      var se;
      if ($) return H;
      if (((se = q3[O]) == null ? void 0 : se.type) !== "boolean") throw new TypeError(`${O} is not a toggle`);
      return ve(O, !H.values[O]);
    },
    setWindow: W,
    command: ye,
    dispose() {
      $ || ($ = !0, re(), U.clear());
    }
  };
}
let v8, T6, u8 = 0;
function r8() {
  var c;
  if (!T6) {
    const f = (c = document.querySelector('meta[name="hmi-screens"]')) == null ? void 0 : c.content;
    T6 = (u8 && f ? import(
      /* @vite-ignore */
      f + "?retry=" + u8
    ) : import("./secondary-screens-D5FUA134.js")).then((u) => v8 = u).catch((u) => {
      throw u8++, T6 = null, u;
    });
  }
  return T6;
}
const Hi = (c) => `/zhuyan/hmi-assets/bitmaps/${c}.png`, Fi = "/zhuyan/hmi-assets/bitmaps/purple-vehicle-preview", lr = "/zhuyan/hmi-assets/bitmaps/approved-vehicle-home";
function o8({ source: c = Fi, fallbackSource: f = Hi("purple-vehicle-reference"), fetchPriority: p = "low", ...u }) {
  const [m, y] = Z.useState(0);
  return /* @__PURE__ */ o.jsxs("picture", { children: [
    m === 0 && /* @__PURE__ */ o.jsx("source", { type: "image/avif", srcSet: `${c}.avif` }),
    /* @__PURE__ */ o.jsx(
      "img",
      {
        ...u,
        src: m < 2 ? `${c}.webp` : f,
        decoding: "async",
        fetchPriority: p,
        onError: () => y((b) => Math.min(b + 1, 2))
      }
    )
  ] });
}
const O6 = (c) => F6(`/zhuyan/hmi-assets/icons/${c}.svg`), u4 = ["single", "dual", "triple", "map"], j6 = Ju, Ei = new Set(q6.map((c) => c.key)), nr = ["车模首页", "双分屏", "三分屏首页", "导航全屏"], ir = "AE6E8F09-367A-4A1A-87A5-9735DF7F0D8A", x2 = H6.memo(function({ active: f, children: p }) {
  const u = Z.useRef(!1);
  return f && (u.current = !0), u.current ? p : null;
}, (c, f) => !c.active && !f.active), sr = H6.memo(Hu);
function cr({ weights: c }) {
  return /* @__PURE__ */ o.jsxs("div", { className: "hmi-clock", "aria-label": "14:22，周三，6月8日", "aria-hidden": c.triple > 0.99, style: { top: 128 + c.single * 20, opacity: 1 - c.triple }, children: [
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-time", children: "14:22" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-week", children: "WED" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-day", children: "周三" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-month", children: "6" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-slash", children: "/" }),
    /* @__PURE__ */ o.jsx("span", { className: "hmi-clock-date", children: "8" })
  ] });
}
const ur = [
  ["frontLeft", "左前门", 56, 304],
  ["frontRight", "右前门", 452, 304],
  ["rearLeft", "左后门", 56, 654],
  ["rearRight", "右后门", 452, 654]
];
function rr({ scene: c, snapshot: f, opacity: p, active: u, onFeedback: m }) {
  const y = f.state, b = (A, g) => {
    const C = y.doors[A] ? 0 : 1;
    if (C && y.locked) {
      m("车辆已上锁，请先解锁。");
      return;
    }
    c.setState({ doors: { [A]: C } }), m(`${g}状态：${C ? "打开" : "关闭"}。`);
  };
  return /* @__PURE__ */ o.jsxs("div", { className: "hmi-vehicle-controls", inert: !u, style: { opacity: p }, children: [
    ur.map(([A, g, C, M]) => /* @__PURE__ */ o.jsx(
      "button",
      {
        className: "hmi-hotspot",
        style: { left: C, top: M },
        "aria-pressed": !!y.doors[A],
        onClick: () => b(A, g),
        children: g
      },
      A
    )),
    /* @__PURE__ */ o.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-lock",
        "aria-label": y.locked ? "解锁车辆" : "锁定车辆",
        "aria-pressed": y.locked,
        onClick: () => {
          c.setState({ locked: !y.locked }), m(y.locked ? "车辆状态：已解锁。" : "车辆状态：已锁定。");
        },
        children: y.locked ? /* @__PURE__ */ o.jsx("img", { src: O6("AE4351BB-7D2C-468F-8586-58626D7348D2"), alt: "" }) : /* @__PURE__ */ o.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true", children: [
          /* @__PURE__ */ o.jsx("rect", { x: "12", y: "21", width: "24", height: "18", rx: "3" }),
          /* @__PURE__ */ o.jsx("path", { d: "M16 21v-5a8 8 0 0 1 15.5-3" }),
          /* @__PURE__ */ o.jsx("circle", { cx: "24", cy: "30", r: "1" })
        ] })
      }
    ),
    /* @__PURE__ */ o.jsx(
      "button",
      {
        className: "hmi-hotspot hmi-charge",
        "aria-label": "充电口",
        "aria-pressed": y.chargePort,
        onClick: () => {
          if (!y.chargePort && y.locked) {
            m("车辆已上锁，请先解锁。");
            return;
          }
          c.setState({ chargePort: !y.chargePort }), m(y.chargePort ? "充电口状态：关闭。" : "充电口状态：打开。");
        },
        children: /* @__PURE__ */ o.jsx("img", { src: O6("56EDA33C-1AED-4C50-B5A0-018B852EEAA1"), alt: "" })
      }
    ),
    /* @__PURE__ */ o.jsx("button", { className: "hmi-hotspot hmi-trunk", "aria-label": "后备门", "aria-pressed": !!y.doors.trunk, onClick: () => b("trunk", "后备门"), children: /* @__PURE__ */ o.jsx("img", { src: O6("FA7BB3B0-A69A-4682-810F-68C9180218FD"), alt: "" }) })
  ] });
}
function f8(c, f = c.opacity) {
  return { transform: `translate3d(${c.x}px,${c.y}px,0)`, width: c.width, height: c.height, opacity: f, visibility: f <= 0 || c.x >= 1920 || c.x + c.width <= 0 ? "hidden" : void 0, borderRadius: c.radius };
}
function or() {
  const c = new URLSearchParams(location.search), f = c.get("app") === "music" ? "music" : Object.prototype.hasOwnProperty.call(M1, c.get("mode")) ? c.get("mode") : "triple", p = c.has("capture"), [u, m] = Z.useState(f), [y, b] = Z.useState(() => ({ ...M1[f], mode: f, settled: !0 })), [A, g] = Z.useState(1), [C, M] = Z.useState(() => window.devicePixelRatio || 1), [T, Y] = Z.useState("拖动分屏边界调整窗口；从上向下拖动打开快捷控制。拖动车辆可环绕查看。"), [U] = Z.useState(() => new gi({ initialState: { locked: !1 } })), [$, ne] = Z.useState(() => U.getSnapshot()), [X] = Z.useState(() => new gi({ initialState: { locked: !1 } })), [H] = Z.useState(() => {
    const d = c.get("settings"), w = c.get("drive");
    return ar({
      scene: X,
      initialNavigation: { category: d, subpages: { [d]: c.get("tab") } },
      initialValues: d === "driving" ? {
        ...Object.prototype.hasOwnProperty.call(A8, w) ? { drivingMode: w } : {},
        ...c.get("theme") === "light" ? { systemTheme: "light" } : {}
      } : {}
    });
  }), K = Z.useSyncExternalStore(H.subscribe, H.getSnapshot), { playing: re, temperature: ve, trackIndex: W, muted: ye } = K.session, P = K.navigation.category, O = K.values.systemTheme === "light" ? "light" : "dark", se = O === "light" ? "/zhuyan/hmi-assets/bitmaps/map-light.webp" : Hi("map"), [F, k] = Z.useState(Ei.has(c.get("settings")) && !j6.includes(c.get("app"))), [J, le] = Z.useState(c.get("app") !== "music" && j6.includes(c.get("app")) ? c.get("app") : null), [oe, we] = Z.useState(() => v8), [z, j] = Z.useState(!1), G = !!(F || J), te = Z.useCallback(() => {
    j(!1), r8().then(we, () => j(!0));
  }, []);
  Z.useEffect(() => {
    G && !oe && te();
  }, [G, oe, te]);
  const ae = !!(oe && F), h = oe ? J : null, { Settings: D, WeatherApp: V, SurroundApp: ee, SeatApp: me, ClimateApp: ge, AppCenterApp: Be } = oe || {}, [qe, je] = Z.useState(c.get("volume") === "1"), [p1, Y1] = Z.useState(!1), pt = Z.useRef(null), m4 = Z.useCallback((d) => {
    pt.current = d.currentTarget, Y1(!0);
  }, []), N2 = Z.useCallback(() => {
    Y1(!1), requestAnimationFrame(() => {
      var d;
      return (d = pt.current) == null ? void 0 : d.focus({ preventScroll: !0 });
    });
  }, []), mt = Z.useRef(location.href), ht = Z.useRef(null), h4 = Z.useRef(null), o1 = Z.useRef(null), gt = Z.useRef(null), F3 = Z.useRef(null), Q3 = Z.useRef(null), Ct = Z.useRef(null), _1 = h || (ae ? "settings" : u === "music" ? "music" : "home"), S1 = Z.useRef(_1);
  Z.useLayoutEffect(() => {
    const d = S1.current;
    if (d === _1) return;
    let w = "dock";
    d === "climate" && _1 === "seat" ? w = "next-tab" : d === "seat" && _1 === "climate" ? w = "previous-tab" : d !== "home" && _1 !== "home" && (w = "peer"), Ct.current.dataset.navigation = w, S1.current = _1;
  }, [_1]);
  const P1 = Z.useRef(null), vt = Z.useRef(null), f2 = Z.useRef(null), L1 = Z.useRef(null), e2 = Z.useRef(null), i3 = Z.useRef(!1), [m1, G6] = Z.useState({ progress: c.get("panel") === "control" ? 1 : 0, target: c.get("panel") === "control" ? 1 : 0, dragging: !1, settled: !0 }), Ve = m1.progress > 1e-3 || m1.target === 1 || m1.dragging, E1 = Ve || _1 === "apps" || _1 === "weather", w2 = _1 === "home" && u === "single", Ie = Z.useCallback((d) => {
    var Q, I;
    d && !((Q = P1.current) != null && Q.getSnapshot().progress) && (f2.current = document.activeElement), (I = P1.current) == null || I.setOpen(d);
    const w = new URL(location.href);
    d ? w.searchParams.set("panel", "control") : w.searchParams.delete("panel"), history.replaceState(null, "", w);
  }, []), O2 = Z.useCallback(() => Ie(!1), [Ie]);
  Z.useEffect(() => {
    const d = matchMedia("(prefers-reduced-motion: reduce)"), w = uc({ initialOpen: c.get("panel") === "control", reducedMotion: d.matches, onFrame: G6 });
    P1.current = w;
    const Q = () => w.setReducedMotion(d.matches), I = () => document.hidden ? w.pause() : w.resume();
    return d.addEventListener("change", Q), document.addEventListener("visibilitychange", I), () => {
      d.removeEventListener("change", Q), document.removeEventListener("visibilitychange", I), w.dispose();
    };
  }, []), Z.useEffect(() => {
    var d, w, Q;
    if (m1.settled) {
      if (m1.progress === 1)
        f2.current || (f2.current = document.querySelector(".hmi-control-center-trigger")), (d = vt.current) == null || d.focus({ preventScroll: !0 });
      else if (f2.current || (w = vt.current) != null && w.contains(document.activeElement)) {
        const I = f2.current;
        f2.current = null, (Q = I != null && I.isConnected && I.tabIndex >= 0 && !I.closest("[hidden],[inert]") ? I : document.querySelector(".hmi-control-center-trigger")) == null || Q.focus({ preventScroll: !0 });
      }
    }
  }, [m1.settled, m1.progress]);
  const [U2, g4] = Z.useState(!1), [d2, s3] = Z.useState(null), [c3, A2] = Z.useState(!1), [Y3, R2] = Z.useState(0), [V6, l0] = Z.useState("正在加载 3D 车模…"), u3 = p && c.has("preview") && window.parent !== window, G1 = u3 && c.has("controlsFirst"), G3 = Z.useRef(null), yt = Z.useRef(null), r3 = Z.useRef(null), [n0, i0] = Z.useState(!1), [h1, C4] = Z.useState(!u3);
  Z.useEffect(() => {
    var w, Q, I;
    if (!h1 && !G1 || oe || G || (w = navigator.connection) != null && w.saveData || (I = (Q = navigator.connection) == null ? void 0 : Q.effectiveType) != null && I.endsWith("2g")) return;
    const d = setTimeout(() => {
      document.hidden || r8().then(we, () => {
      });
    }, h1 ? 450 : 1200);
    return () => clearTimeout(d);
  }, [h1, G1, oe, G]);
  const z1 = c3 && !d2 && $.status === "connected", f1 = !z1 && u === "single" && y.weights.single > 0.999 && !G;
  Z.useLayoutEffect(() => {
    if (z1) return;
    const d = Mu(yt.current, () => i0(!0));
    return r3.current = d, () => {
      d.dispose(), r3.current = null;
    };
  }, [z1]), Z.useLayoutEffect(() => {
    var d;
    (d = r3.current) == null || d.update(f1 && (!G1 || h1), h1);
  }, [f1, h1, G1]), Z.useEffect(() => {
    G1 && !h1 && window.parent.postMessage(f1 ? "hmi:vehicle-visible" : "hmi:vehicle-hidden", location.origin);
  }, [G1, f1, h1]), Z.useEffect(() => {
    if (d2 !== "load" || !U2) return;
    const d = () => R2((w) => w + 1);
    return window.addEventListener("online", d, { once: !0 }), () => window.removeEventListener("online", d);
  }, [d2, U2]), Z.useLayoutEffect(() => {
    var ce;
    if (!u3) return;
    const d = window.location.origin, w = ({ origin: Le, source: v1, data: Qe }) => {
      Le !== d || v1 !== window.parent || Qe === "hmi:activate-vehicle" && C4(!0);
    };
    window.addEventListener("message", w), window.parent.postMessage("hmi:runtime-ready", d);
    const Q = (ce = Q3.current) == null ? void 0 : ce.querySelector(".hmi-purple-reference, .hmi-top-loading");
    let I = !1;
    const de = () => {
      I || (I = !0, window.parent.postMessage("hmi:interface-ready", d));
    };
    G3.current = de;
    const he = window.setTimeout(de, 1200);
    return !Q || Q.complete && Q.naturalWidth ? de() : Q.addEventListener("load", de, { once: !0 }), () => {
      window.clearTimeout(he), Q == null || Q.removeEventListener("load", de), window.removeEventListener("message", w), G3.current = null;
    };
  }, [u3]), Z.useEffect(() => {
    h1 && !G && M1[u].panes.vehicle.opacity > 0 && y.panes.vehicle.opacity > 0.01 ? g4(!0) : U2 && !c3 && (window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), g4(!1), R2((w) => w + 1));
  }, [h1, G, u, y.panes.vehicle.opacity, U2, c3]), Z.useEffect(() => {
    if (!U2) return;
    const d = new AbortController();
    let w;
    const Q = F3.current;
    s3(null), A2(!1), l0("正在加载 3D 车模…");
    const I = () => {
      d.signal.aborted || s3((he) => he || "context");
    };
    Q.addEventListener("webglcontextlost", I);
    async function de() {
      var v1;
      const he = document.querySelector('meta[name="hmi-vehicle-renderer"]').content, [{ createVehicleRenderer: ce }] = await Promise.all([
        import(
          /* @vite-ignore */
          he
        ),
        Bu(yt.current, d.signal)
      ]);
      if (d.signal.aborted) return;
      const Le = await ce({
        createAccessMotion: Eu,
        canvas: Q,
        signal: d.signal,
        onLoadStatus: (Qe) => {
          d.signal.aborted || l0(Qe);
        },
        onFirstFrame: () => {
          var Qe;
          d.signal.aborted || (performance.mark("hmi-vehicle-first-frame"), A2(!0), (Qe = G3.current) == null || Qe.call(G3));
        },
        invalidate: () => {
          var Qe;
          return (Qe = o1.current) == null ? void 0 : Qe.invalidate();
        }
      });
      if (d.signal.aborted) {
        Le.dispose();
        return;
      }
      Le.setOrbitYaw(((v1 = r3.current) == null ? void 0 : v1.yaw) ?? 0), w = U.connect(Le);
    }
    return de().catch((he) => {
      d.signal.aborted || (console.error("HMI vehicle", he), window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), s3(he.code === "vehicle-gpu-unavailable" ? "unavailable" : "load"));
    }), () => {
      d.abort(), Q.removeEventListener("webglcontextlost", I), w == null || w();
    };
  }, [U2, Y3, U]), Z.useLayoutEffect(() => {
    const d = y.panes.vehicle, w = d.opacity > 0 && d.x < 1920 && d.x + d.width > 0, Q = () => U.updateFrame({ ...y, theme: O, present: w && !ae && !h && !document.hidden, display: { scale: A, pixelRatio: window.devicePixelRatio || 1 } });
    return Q(), document.addEventListener("visibilitychange", Q), () => document.removeEventListener("visibilitychange", Q);
  }, [y, A, U, ae, h, O]);
  const ze = Z.useCallback((d) => Y(d), []), g1 = Z.useCallback(() => {
    k(!1);
    const d = new URL(location.href);
    d.searchParams.delete("settings"), d.searchParams.delete("tab"), history.replaceState(null, "", d);
  }, []), p2 = Z.useCallback(() => {
    const { category: d, subpages: w } = H.getSnapshot().navigation, Q = new URL(location.href);
    Q.searchParams.delete("app"), Q.searchParams.delete("volume"), Q.searchParams.set("settings", d), w[d] !== "main" ? Q.searchParams.set("tab", w[d]) : Q.searchParams.delete("tab"), history.replaceState(null, "", Q);
  }, [H]), S2 = Z.useCallback((d, w, Q) => {
    const { navigation: I, values: de } = H.getSnapshot();
    R6(n3(d, w ?? I.subpages[d], de.systemTheme === "light", de.drivingMode), Q);
  }, [H]), o3 = Z.useCallback((d, w) => {
    R6(_2(d, H.getSnapshot().values.systemTheme === "light"), w);
  }, [H]);
  Z.useEffect(() => {
    if (h !== "seat" && h !== "climate") return;
    const d = O === "light", w = h === "seat" ? "climate" : "seat";
    return t4(_2(h, d), _2(w, d));
  }, [h, O]), Z.useEffect(() => {
    if (ae || p1 || G && !oe) return;
    const d = O === "light";
    if (h === "apps")
      return t4(_2("apps", d), [
        ..._2("map", d),
        ..._2("music", d)
      ], 350);
    if (!h) {
      if (u === "music")
        return t4([], _2("immersive", d), 480);
      if (u === "dual" || u === "map")
        return t4([], _2("music", d), 250);
      if (u === "single" && h1)
        return t4([], [
          ..._2("map", d),
          _2("music", d)[0],
          ...n3("energy", "charge", d)
        ], 600);
    }
  }, [ae, h, p1, u, O, h1, G, oe]);
  const X6 = Z.useCallback((d, w) => {
    d !== "map" && d !== "music" && !v8 && r8().then(we, () => {
    }), d === "vehicle" ? S2(H.getSnapshot().navigation.category, void 0, w) : o3(d, w);
  }, [H, S2, o3]), f3 = Z.useCallback((d = H.getSnapshot().navigation.category, w) => {
    O2(), Y1(!1), h4.current = document.activeElement, H.navigate(Ei.has(d) ? d : "quick", w), S2(d, w, "high"), k(!0), le(null), je(!1), p2(), Y("设置更改会在本次会话中保留。");
  }, [H, p2, S2]), V3 = Z.useCallback((d, w) => {
    S2(d, w, "high"), H.navigate(d, w), p2();
  }, [H, p2, S2]), T1 = Z.useCallback((d) => {
    var Q, I, de, he;
    if (!Object.prototype.hasOwnProperty.call(M1, d)) return;
    d !== "single" && o3("map", "high"), O2(), Y1(!1), (I = (Q = document.activeElement) == null ? void 0 : Q.closest) != null && I.call(Q, ".hmi-settings, .hmi-fullscreen-app") && ((de = document.querySelector('.hmi-dock button[aria-label="返回首页"]')) == null || de.focus({ preventScroll: !0 })), k(!1), le(null), je(!1), m(d), (he = o1.current) == null || he.setMode(d);
    const w = new URL(location.href);
    w.searchParams.set("mode", d), w.searchParams.delete("settings"), w.searchParams.delete("tab"), w.searchParams.delete("app"), w.searchParams.delete("volume"), history.replaceState(null, "", w);
  }, [o3]), t2 = Z.useCallback(() => {
    var de, he, ce;
    const d = new URLSearchParams(location.search);
    Y1(!1), (de = P1.current) == null || de.setOpen(d.get("panel") === "control");
    const w = j6.includes(d.get("app")) ? d.get("app") : null;
    le(w === "music" ? null : w), je(d.get("volume") === "1");
    const Q = q6.find((Le) => Le.key === d.get("settings"));
    if (k(!!Q && !w), Q) {
      const Le = (he = Q.tabs.find((v1) => v1.key === d.get("tab"))) == null ? void 0 : he.key;
      H.navigate(Q.key, Le);
    }
    const I = w === "music" ? "music" : Object.prototype.hasOwnProperty.call(M1, d.get("mode")) ? d.get("mode") : "triple";
    m(I), (ce = o1.current) == null || ce.setMode(I);
  }, [H]), a1 = Z.useCallback((d) => {
    var I, de, he;
    if (!j6.includes(d)) return;
    o3(d, "high");
    const w = (de = (I = document.activeElement) == null ? void 0 : I.closest) == null ? void 0 : de.call(I, ".hmi-seat-tabs,.hmi-climate-tabs");
    O2(), Y1(!1);
    const Q = new URL(location.href);
    Q.searchParams.has("app") || (mt.current = location.href, ht.current = document.activeElement), Q.searchParams.set("app", d), Q.searchParams.delete("settings"), Q.searchParams.delete("tab"), Q.searchParams.delete("volume"), history.replaceState(null, "", Q), d === "music" && (m("music"), (he = o1.current) == null || he.setMode("music")), le(d === "music" ? null : d), k(!1), je(!1), w && ["climate", "seat"].includes(d) && requestAnimationFrame(() => {
      var ce;
      (ce = document.getElementById(`hmi-${d}-tab`)) == null || ce.focus({ preventScroll: !0 });
    }), Y(d === "apps" ? "应用中心" : d === "surround" ? "全景影像为原稿静态示意；实时摄像头及同一正式车辆模型待接入。" : d === "weather" ? "显示原稿天气示例；实时天气服务待接入。" : d === "seat" ? "座椅调节状态在本次会话保留；真实座椅控制待接入。" : d === "climate" ? "空调温度与 Dock 同步，调节状态在本次会话保留。" : "播放与歌单状态已同步；真实音频资源待接入。");
  }, [o3]), L2 = Z.useCallback(() => {
    const d = new URL(mt.current);
    d.searchParams.delete("app"), d.searchParams.delete("volume"), history.replaceState(null, "", d), t2(), requestAnimationFrame(() => {
      const w = ht.current, Q = w != null && w.isConnected && !w.closest("[hidden],[inert]") ? w : document.querySelector('.hmi-dock button[aria-label="返回首页"]');
      Q == null || Q.focus({ preventScroll: !0 });
    });
  }, [t2]), E2 = Z.useCallback(() => {
    je(!1);
    const d = new URL(location.href);
    d.searchParams.delete("volume"), history.replaceState(null, "", d);
  }, []), Pe = Z.useCallback(() => {
    je(!0);
    const d = new URL(location.href);
    d.searchParams.set("volume", "1"), history.replaceState(null, "", d);
  }, []);
  Z.useEffect(() => (window.addEventListener("popstate", t2), () => window.removeEventListener("popstate", t2)), [t2]), Z.useEffect(() => {
    const d = matchMedia("(prefers-reduced-motion: reduce)"), w = sc({ initialMode: f, reducedMotion: d.matches, onFrame(ce) {
      var Le;
      ce.settled && ((Le = U.frame) != null && Le.settled) && ce.mode === U.frame.mode ? U.updateFrame({ ...U.frame, time: ce.time, delta: ce.delta }) : b(ce);
    } });
    o1.current = w, U.setInvalidator(w.invalidate);
    const Q = U.subscribe((ce) => {
      var Le;
      ne(ce), (Le = w.invalidate) == null || Le.call(w);
    }), I = () => w.setReducedMotion(d.matches), de = () => document.hidden ? w.pause() : w.resume();
    d.addEventListener("change", I), document.addEventListener("visibilitychange", de);
    const he = (ce) => {
      var v1;
      if (ce.defaultPrevented) return;
      const Le = new URLSearchParams(location.search);
      if (Le.has("volume")) {
        ce.key === "Escape" && (ce.preventDefault(), E2());
        return;
      }
      if (ce.key === "Escape" && (((v1 = P1.current) == null ? void 0 : v1.getSnapshot().progress) > 0 || Le.has("panel"))) {
        ce.preventDefault(), O2();
        return;
      }
      if (ce.key === "Escape" && Le.has("app")) {
        ce.preventDefault(), L2();
        return;
      }
      if (ce.key === "Escape" && new URLSearchParams(location.search).has("settings")) {
        ce.preventDefault(), g1();
        const Qe = h4.current, g2 = Qe != null && Qe.isConnected && !Qe.closest(".hmi-settings, [hidden], [inert]") ? Qe : document.querySelector('.hmi-dock button[aria-label="车辆控制"]');
        g2 == null || g2.focus({ preventScroll: !0 });
        return;
      }
      ce.target instanceof Element && ce.target.closest("input,textarea,select") || ce.metaKey || ce.ctrlKey || ce.altKey || ["1", "2", "3", "4"].includes(ce.key) && (ce.preventDefault(), T1(u4[Number(ce.key) - 1]));
    };
    return window.addEventListener("keydown", he), window.hmi = {
      setMode: T1,
      openSettings: f3,
      closeSettings: g1,
      openApp: a1,
      closeApp: L2,
      openVolume: Pe,
      closeVolume: E2,
      openControlCenter: () => Ie(!0),
      closeControlCenter: O2,
      getSnapshot: () => ({ layout: w.getSnapshot(), vehicle: U.getSnapshot(), settings: H.getSnapshot() }),
      scene: U,
      settings: H,
      connectVehicleRenderer(ce) {
        var Qe;
        const Le = typeof ce == "function" ? ce({ canvas: F3.current, scene: U }) : ce, v1 = U.connect(Le);
        return w.setContinuous(!!Le), (Qe = w.invalidate) == null || Qe.call(w), () => {
          v1(), w.setContinuous(U.getSnapshot().status === "connected");
        };
      }
    }, () => {
      d.removeEventListener("change", I), document.removeEventListener("visibilitychange", de), window.removeEventListener("keydown", he), Q(), H.dispose(), X.dispose(), w.dispose(), U.dispose(), delete window.hmi;
    };
  }, []), Z.useLayoutEffect(() => {
    const d = gt.current, w = (I, de) => {
      var he, ce;
      g(Math.max(0.05, Math.min(I / 1920, de / 1080))), (ce = (he = o1.current) == null ? void 0 : he.invalidate) == null || ce.call(he);
    };
    w(d.clientWidth, d.clientHeight);
    const Q = new ResizeObserver(([{ contentRect: I }]) => {
      w(I.width, I.height);
    });
    return Q.observe(d), () => Q.disconnect();
  }, []), Z.useEffect(() => {
    const d = window.matchMedia(`(resolution: ${C}dppx)`), w = () => M(window.devicePixelRatio || 1);
    return d.addEventListener("change", w), window.addEventListener("resize", w), () => {
      d.removeEventListener("change", w), window.removeEventListener("resize", w);
    };
  }, [C]);
  const { weights: Ke, panes: He } = y, Z2 = _1 === "home" && y.camera.topWeight < 0.5 && He.vehicle.opacity > 0.5 && He.vehicle.x + He.vehicle.width > 1440, l1 = M1[u], s0 = Object.keys(l1.panes).filter((d) => l1.panes[d].opacity).sort((d, w) => l1.panes[d].x - l1.panes[w].x), d3 = s0.length, c0 = He[s0[0]], v4 = d3 === 1 ? y.split.position : c0.x + c0.width + 9, X3 = d3 === 3 ? He[s0[2]].x - 9 : 1920, q2 = l1.camera.topWeight === 1, C1 = Math.max(0, Math.min(1, (He.media.width - 628) / 646)), j1 = He.map.opacity > 0 || l1.panes.map.opacity > 0, y4 = He.media.opacity > 0 || l1.panes.media.opacity > 0, bt = Math.max(0, Math.min(1, (He.media.width - 1274) / 646)), u0 = Math.max(0, Math.min(He.map.x + He.map.width, He.vehicle.x + He.vehicle.width) - Math.max(He.map.x, He.vehicle.x)), b4 = He.map.opacity * (1 - Math.min(1, u0 / Math.min(He.map.width, He.vehicle.width)) * 0.88), Je = ae || !!h, r0 = U2 || !Je && (!G || z) && He.vehicle.opacity > 0.01, N1 = Z.useRef({ entered: !1, restore: null });
  Z.useEffect(() => {
    const d = N1.current, w = $.state.lights.mode, Q = y.camera.topWeight;
    if (d.restore !== null && w !== "lowBeam" && (d.restore = null), !d.entered && z1 && !Je && q2 && Q >= 0.54)
      d.entered = !0, w === "off" || w === "auto" ? (d.restore = w, U.setState({ lights: { mode: "lowBeam" } })) : w === "position" && (d.restore = "position", U.setState({ lights: { mode: "lowBeam" } }));
    else if (d.entered && Q < 0.42 && !q2) {
      d.entered = !1;
      const I = d.restore;
      d.restore = null, I !== null && U.setState({ lights: { mode: I } });
    }
  }, [y.camera.topWeight, q2, U, Je, z1, $.state.lights.mode]);
  const o0 = F1[W] || F1[0], x4 = `/zhuyan/hmi-assets/bitmaps/approved-vehicle-top-${O}`, K3 = Ke.single > 0.999, p3 = {
    left: -111.015625 + 94.015625 * Ke.single,
    top: -67 * Ke.single,
    width: 1496.03125 + (1954 - 1496.03125) * Ke.single,
    height: 980 + 300 * Ke.single,
    opacity: 1 - Ke.triple
  }, J3 = (d, w) => {
    var de, he, ce, Le;
    if (d.target.closest("button") || (de = L1.current) != null && de.active) return;
    const Q = Q3.current.getBoundingClientRect();
    w === "start" && d.currentTarget.setPointerCapture(d.pointerId);
    const I = U.pointer({ phase: w, x: (d.clientX - Q.left) / Q.width * 2 - 1, y: (d.clientY - Q.top) / Q.height * 2 - 1 });
    f1 && (I != null && I.dragging) && ((he = r3.current) == null || he.turn(I.deltaX, Q.width / Q.height)), (Le = (ce = o1.current) == null ? void 0 : ce.invalidate) == null || Le.call(ce);
  }, xt = (d) => {
    const w = Ct.current.getBoundingClientRect();
    return { x: (d.clientX - w.left) / A, y: (d.clientY - w.top) / A };
  }, m2 = (d) => {
    m(d);
    const w = new URL(location.href);
    w.searchParams.set("mode", d), d !== "music" && w.searchParams.delete("app"), history.replaceState(null, "", w);
  }, K6 = Z.useCallback(() => H.setSession("playing", !H.getSnapshot().session.playing), [H]), f0 = H.selectMusicTrack, w4 = Z.useCallback(() => a1("music"), [a1]), m3 = (d) => {
    const w = e2.current;
    !w || d && d.pointerId !== w.id || (e2.current = null, m2(o1.current.endSplitDrag({ cancel: !0 })), w.owner.hasPointerCapture(w.id) && w.owner.releasePointerCapture(w.id));
  }, J6 = (d) => {
    var he;
    if (d.button !== 0 || !d.isPrimary || Je || Ve) return;
    if (e2.current) {
      if (e2.current.id !== d.pointerId) return;
      m3(d);
    }
    const w = d.currentTarget, Q = xt(d).x, I = w.dataset.handle, de = I === "main" ? v4 : I === "second" ? X3 : void 0;
    (he = o1.current) != null && he.beginSplitDrag(Q, d.timeStamp, I, de) && (e2.current = { id: d.pointerId, owner: w, x: Q, clientX: d.clientX, scale: A, moved: !1 }, d.preventDefault(), w.setPointerCapture(d.pointerId));
  }, A4 = (d) => {
    var I;
    const w = e2.current;
    if (!w || w.id !== d.pointerId) return;
    const Q = w.x + (d.clientX - w.clientX) / w.scale;
    Math.abs(Q - w.x) > 3 && (w.moved = !0), (I = o1.current) == null || I.updateSplitDrag(Q, d.timeStamp);
  }, wt = (d) => {
    const w = e2.current;
    !w || w.id !== d.pointerId || (A4(d), e2.current = null, w.moved && (i3.current = !0), m2(o1.current.endSplitDrag({ cancel: !w.moved })), w.owner.hasPointerCapture(w.id) && w.owner.releasePointerCapture(w.id));
  }, h2 = (d) => {
    const { frames: w, start: Q } = ki(u, d.currentTarget.dataset.handle), I = { ArrowLeft: w[Math.max(0, Q - 1)].mode, ArrowRight: w[Math.min(3, Q + 1)].mode, Home: "triple", Enter: u === "dual" ? "triple" : "dual", " ": "dual" };
    I[d.key] && (d.preventDefault(), T1(I[d.key]));
  }, d0 = (d) => {
    var Q;
    if (!d.isPrimary || d.button !== 0 || p1 || (((Q = L1.current) == null ? void 0 : Q.id) === d.pointerId && a2(d), L1.current || e2.current && e2.current.id !== d.pointerId) || (i3.current = !1, qe || d.target.closest("input,textarea,select,.hmi-split-handle,.hmi-dock"))) return;
    const w = xt(d);
    !Ve && ($.status === "connected" || f1) && d.target.closest(".hmi-vehicle-pane") && w.y > 88 && (u !== "single" || w.x > 64) || !Ve && (Je && w.y > 88 || d.target.closest("button") && w.y > 88) || Ve && d.target.closest("button") && !d.target.closest(".hmi-pull-dismiss") || (L1.current = { id: d.pointerId, x: w.x, y: w.y, time: d.timeStamp, active: !1, axis: null, open: Ve });
  }, p0 = (d) => {
    var he;
    const w = L1.current;
    if (!w || w.id !== d.pointerId) return;
    if (!d.buttons) {
      a2(d);
      return;
    }
    const Q = xt(d), I = Q.x - w.x, de = Q.y - w.y;
    if (!w.active) {
      if (Math.max(Math.abs(I), Math.abs(de)) < 9) return;
      if (!w.open && !Je && ["single", "map"].includes(u) && Math.abs(I) > Math.abs(de) * 1.2) {
        if (!((he = o1.current) != null && he.beginSplitDrag(w.x, w.time))) {
          L1.current = null;
          return;
        }
        w.axis = "split";
      } else if (Math.abs(de) > Math.abs(I) * 1.2 && (w.open || de > 0))
        w.axis = "pull", f2.current = document.activeElement, P1.current.begin(w.y, w.time);
      else {
        L1.current = null;
        return;
      }
      w.active = !0, d.currentTarget.setPointerCapture(d.pointerId), U.pointer({ phase: "cancel", x: 0, y: 0 });
    }
    d.preventDefault(), d.stopPropagation(), w.axis === "pull" ? P1.current.move(Q.y, d.timeStamp) : o1.current.updateSplitDrag(Q.x, d.timeStamp);
  }, h3 = (d) => {
    const w = L1.current;
    if (!(!w || w.id !== d.pointerId) && (L1.current = null, !!w.active)) {
      if (i3.current = !0, d.preventDefault(), d.stopPropagation(), w.axis === "pull") {
        const Q = P1.current.release(d.timeStamp), I = new URL(location.href);
        Q ? I.searchParams.set("panel", "control") : I.searchParams.delete("panel"), history.replaceState(null, "", I);
      } else m2(o1.current.endSplitDrag());
      d.currentTarget.hasPointerCapture(d.pointerId) && d.currentTarget.releasePointerCapture(d.pointerId);
    }
  }, a2 = (d) => {
    const w = L1.current;
    !w || d && d.pointerId !== w.id || (L1.current = null, w != null && w.active && (w.axis === "pull" ? P1.current.cancel() : m2(o1.current.endSplitDrag({ cancel: !0 }))));
  };
  return Z.useEffect(() => {
    const d = Ct.current;
    let w = 0, Q = 0;
    const I = (he) => {
      if (p1 || qe || he.target.closest("input,textarea,select")) return;
      const ce = P1.current.getSnapshot(), Le = d.getBoundingClientRect(), v1 = (he.clientY - Le.top) / A <= 88, Qe = !Je && !he.target.closest(".hmi-media-pane,.hmi-dock");
      if (ce.target === 0 && (!v1 && !Qe || ce.progress > 0) || ce.dragging) return;
      const g2 = he.deltaY * (he.deltaMode === 1 ? 20 : he.deltaMode === 2 ? 600 : 1) / A;
      ce.target === 0 && g2 < 0 || ce.target === 1 && g2 > 0 || (he.preventDefault(), he.timeStamp - Q > 220 && (w = 0), w += g2, Q = he.timeStamp, Math.abs(w) > 100 && (Ie(g2 > 0), w = 0));
    }, de = () => {
      a2(), m3();
    };
    return d.addEventListener("wheel", I, { passive: !1 }), window.addEventListener("blur", de), window.addEventListener("resize", de), () => {
      d.removeEventListener("wheel", I), window.removeEventListener("blur", de), window.removeEventListener("resize", de);
    };
  }, [A, Je, qe, p1, Ie]), /* @__PURE__ */ o.jsx(ji.Provider, { value: O === "light", children: /* @__PURE__ */ o.jsx(Ri.Provider, { value: { scale: A, pixelRatio: C }, children: /* @__PURE__ */ o.jsxs("main", { className: `hmi-workbench ${p ? "hmi-capture" : ""}`, children: [
    /* @__PURE__ */ o.jsx("div", { className: "hmi-viewport", ref: gt, children: /* @__PURE__ */ o.jsx("div", { className: "hmi-stage-box", style: { width: 1920 * A, height: 1080 * A }, children: /* @__PURE__ */ o.jsxs("div", { ref: Ct, className: "hmi-stage", onClickCapture: (d) => {
      i3.current && d.detail > 0 && (d.preventDefault(), d.stopPropagation(), i3.current = !1);
    }, onPointerDownCapture: d0, onPointerMoveCapture: p0, onPointerUpCapture: h3, onPointerCancelCapture: a2, onLostPointerCapture: (d) => {
      d.target === d.currentTarget && a2(d);
    }, "data-control-center": Ve, "data-split-dragging": !!y.dragging, "data-mode": u, "data-view": _1, "data-theme": O, "data-settled": y.settled, "data-scene-id": U.id, style: { transform: `scale(${A})` }, children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-base-layer", inert: qe || p1, "aria-hidden": qe || p1, children: [
        /* @__PURE__ */ o.jsxs("div", { className: "hmi-content-layer", inert: Ve, "aria-hidden": Ve, children: [
          (u === "map" || Ke.map > 0) && /* @__PURE__ */ o.jsxs("div", { className: "hmi-map-dock-underlay", style: { opacity: Ke.map || 0 }, "aria-hidden": "true", children: [
            /* @__PURE__ */ o.jsx("img", { src: U6(se), decoding: "async", alt: "" }),
            /* @__PURE__ */ o.jsx("div", { className: "hmi-navigation-shade" })
          ] }),
          r0 && (u === "single" || Ke.single > 0) && /* @__PURE__ */ o.jsx("div", { className: "hmi-dock-underlay", style: { opacity: Ke.single }, children: /* @__PURE__ */ o.jsx(o8, { alt: "" }) }),
          /* @__PURE__ */ o.jsxs(
            "section",
            {
              className: "hmi-pane hmi-vehicle-pane",
              "data-daylight": O === "light" && y.camera.topWeight > 0,
              "aria-label": "车辆场景",
              inert: Je || !l1.panes.vehicle.opacity,
              "aria-hidden": Je || !l1.panes.vehicle.opacity,
              ref: Q3,
              style: f8(He.vehicle),
              onPointerDown: (d) => J3(d, "start"),
              onPointerMove: (d) => J3(d, "move"),
              onPointerUp: (d) => J3(d, "end"),
              onPointerCancel: (d) => J3(d, "cancel"),
              children: [
                r0 && !z1 && Ke.triple > 0 && /* @__PURE__ */ o.jsx(
                  o8,
                  {
                    className: "hmi-top-loading",
                    source: x4,
                    fallbackSource: O === "light" ? "/zhuyan/hmi-assets/bitmaps/vehicle-top-loading-light.webp" : "/zhuyan/hmi-assets/bitmaps/vehicle-top-loading.webp?v=overhead-lamps-1",
                    style: { opacity: Ke.triple },
                    alt: "银色车模俯视预览",
                    fetchPriority: "high",
                    draggable: "false"
                  },
                  O
                ),
                r0 && !z1 && Ke.triple < 1 && /* @__PURE__ */ o.jsx(
                  o8,
                  {
                    className: "hmi-purple-reference",
                    source: K3 ? lr : Fi,
                    style: K3 ? { inset: 0, width: "100%", height: "100%" } : p3,
                    fetchPriority: "high",
                    alt: "紫色车模静态预览",
                    "aria-hidden": Ke.triple > 0.99,
                    draggable: "false"
                  },
                  K3
                ),
                !z1 && /* @__PURE__ */ o.jsx("div", { ref: yt, hidden: !f1, className: "hmi-vehicle-orbit", "aria-hidden": "true" }),
                /* @__PURE__ */ o.jsx("canvas", { className: "hmi-vehicle-canvas", ref: F3, width: "1920", height: "1080", "data-vehicle-canvas": "persistent", "aria-label": "紫色车辆实时三维场景", style: { visibility: z1 ? "visible" : "hidden" } }, Y3),
                (!G1 || h1) && !z1 && (d2 || !f1 || !n0) && /* @__PURE__ */ o.jsx("div", { className: "hmi-car-status", role: "status", children: d2 === "unavailable" ? f1 && n0 ? "当前设备可横向拖动查看车模" : "当前设备显示车模图片，座舱功能仍可使用" : d2 ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                  "实时车模暂未就绪 ",
                  /* @__PURE__ */ o.jsx("button", { onClick: () => R2((d) => d + 1), children: "继续加载" })
                ] }) : V6 }),
                /* @__PURE__ */ o.jsx(cr, { weights: Ke }),
                /* @__PURE__ */ o.jsx(rr, { scene: U, snapshot: $, opacity: Ke.triple, active: q2 && z1, onFeedback: ze })
              ]
            }
          ),
          /* @__PURE__ */ o.jsx("section", { className: "hmi-pane hmi-map-pane", "aria-label": "地图", inert: Je || !l1.panes.map.opacity, "aria-hidden": Je, style: f8(He.map, b4), children: /* @__PURE__ */ o.jsx(x2, { active: j1, children: /* @__PURE__ */ o.jsx(xu, { pane: He.map, weights: Ke, onFeedback: ze }) }) }),
          /* @__PURE__ */ o.jsxs("section", { className: "hmi-pane hmi-media-pane", "aria-label": "多媒体", inert: Je || !l1.panes.media.opacity, "aria-hidden": Je, style: f8(He.media), children: [
            /* @__PURE__ */ o.jsx("div", { className: "hmi-compact-music", style: { opacity: 1 - C1, visibility: C1 === 1 ? "hidden" : void 0 }, inert: C1 > 0.5, children: /* @__PURE__ */ o.jsx(x2, { active: y4, children: /* @__PURE__ */ o.jsx(
              sr,
              {
                playing: re,
                onTogglePlay: K6,
                trackIndex: W,
                onSelectTrack: f0,
                onExpand: w4,
                onFeedback: ze
              }
            ) }) }),
            /* @__PURE__ */ o.jsx("div", { className: "hmi-wide-music", inert: C1 <= 0.5, style: { opacity: C1, visibility: C1 === 0 ? "hidden" : void 0, transform: `translate3d(${-600 * (1 - bt)}px,0,0)` }, children: /* @__PURE__ */ o.jsx(x2, { active: C1 > 0 || u === "music", children: /* @__PURE__ */ o.jsx(
              Yu,
              {
                snapshot: K,
                store: H,
                onFeedback: ze,
                splitLibrary: bt === 0,
                onOpenImmersive: bt === 1 ? m4 : void 0
              }
            ) }) })
          ] }),
          G && !oe && z && /* @__PURE__ */ o.jsxs("div", { className: "hmi-car-status", style: { bottom: 180, zIndex: 4 }, role: "status", children: [
            "功能暂未加载 ",
            /* @__PURE__ */ o.jsx("button", { onClick: te, children: "重试" })
          ] }),
          oe && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(x2, { active: ae, children: /* @__PURE__ */ o.jsx(D, { open: ae, page: P, onPageChange: V3, store: H, snapshot: K, onFeedback: ze }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "weather", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", "data-dark-artwork": !0, inert: h !== "weather", hidden: h !== "weather", children: /* @__PURE__ */ o.jsx(V, { onClose: L2, onFeedback: ze }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "surround", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "surround", hidden: h !== "surround", children: /* @__PURE__ */ o.jsx(ee, { onOverhead: () => T1("triple"), scene: U, vehicleSnapshot: $, onClose: L2, onFeedback: ze }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "seat", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "seat", hidden: h !== "seat", children: /* @__PURE__ */ o.jsx(me, { settings: H, onClimate: () => a1("climate"), onFeedback: ze }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "climate", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "climate", hidden: h !== "climate", children: /* @__PURE__ */ o.jsx(ge, { store: H, snapshot: K, onSeat: () => a1("seat"), onFeedback: ze }) }) }),
            /* @__PURE__ */ o.jsx(x2, { active: h === "apps", children: /* @__PURE__ */ o.jsx("div", { className: "hmi-fullscreen-app", inert: h !== "apps", hidden: h !== "apps", children: /* @__PURE__ */ o.jsx(Be, { onOpenApp: a1, onOpenSettings: f3, onMap: () => T1("dual"), onFeedback: ze }) }) })
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("div", { className: "hmi-pull-backdrop", "aria-hidden": "true", style: { opacity: m1.progress, pointerEvents: Ve ? "auto" : "none" } }),
        /* @__PURE__ */ o.jsxs(
          "section",
          {
            ref: vt,
            className: "hmi-pull-surface",
            role: "region",
            "aria-label": "负一屏快捷控制",
            tabIndex: -1,
            inert: !Ve,
            "aria-hidden": !Ve,
            "data-progress": m1.progress.toFixed(4),
            style: { transform: `translate3d(0,${(m1.progress - 1) * 1080}px,0)`, visibility: Ve ? "visible" : "hidden" },
            children: [
              /* @__PURE__ */ o.jsx(x2, { active: Ve, children: /* @__PURE__ */ o.jsx(Su, { settings: H, scene: U, vehicle: $.state, onFeedback: ze, onOpenSettings: f3, onOpenApp: a1, onClose: O2, progress: m1.progress }) }),
              /* @__PURE__ */ o.jsx("button", { className: "hmi-pull-dismiss", "aria-label": "收起快捷控制", onClick: O2 })
            ]
          }
        ),
        /* @__PURE__ */ o.jsx(
          Ou,
          {
            darkArtwork: E1 || Z2,
            singleWeight: Je ? 1 : (Ke.single + (Ke.map || 0) + bt * He.media.opacity) * (1 - m1.progress) + m1.progress,
            wirelessEnabled: K.values.wirelessCharging,
            onSwitch: () => T1(u4[(u4.indexOf(u) + 1) % u4.length]),
            onFeedback: ze
          }
        ),
        /* @__PURE__ */ o.jsx("button", { className: "hmi-control-center-trigger", "aria-label": "下拉快捷控制", "aria-expanded": Ve, onClick: () => Ie(!Ve), onKeyDown: (d) => {
          d.key === "ArrowDown" && (d.preventDefault(), Ie(!0));
        } }),
        ["main", "second", "left", "right"].map((d) => {
          var ce;
          const w = d === "left" || d === "right", Q = ((ce = y.grab) == null ? void 0 : ce.handle) === d, I = d === "main" || (d === "second" ? d3 === 3 : d3 < 3 && (d3 !== 1 || (d === "left" ? l1.split.position !== 0 : l1.split.position !== 1920))), de = Q ? y.grab.position : w ? d === "left" ? 0 : 1920 : d === "second" ? X3 : v4, he = Je || Ve || !I && !Q;
          return /* @__PURE__ */ o.jsx(
            "button",
            {
              className: "hmi-split-handle" + (w && !Q ? " hmi-edge-handle" : ""),
              "data-draggable": !0,
              "data-handle": d,
              hidden: he,
              "aria-label": { main: "拖动分屏边界", second: "拖动第二处分屏边界", left: "从左侧拉入分屏", right: "从右侧拉入分屏" }[d],
              style: { left: Math.max(14, Math.min(1896, de - 5)) },
              onPointerDown: J6,
              onPointerMove: A4,
              onPointerUp: wt,
              onPointerCancel: m3,
              onLostPointerCapture: m3,
              onKeyDown: h2,
              onDoubleClick: () => T1("triple"),
              children: /* @__PURE__ */ o.jsx("img", { src: O6(ir), alt: "" })
            },
            d
          );
        }),
        /* @__PURE__ */ o.jsx("div", { className: "hmi-dock-wrap", "data-dark-artwork": E1 || w2, style: !Je && !Ve ? { "--hmi-dock-underlay-opacity": Ke.triple } : void 0, children: /* @__PURE__ */ o.jsx(
          Nu,
          {
            playing: re,
            onTogglePlay: () => H.setSession("playing", !re),
            temperature: ve,
            track: o0,
            progress: K.session.musicProgress / 299 * 100,
            onNext: () => f0((W + 1) % F1.length),
            muted: ye,
            onVolume: Pe,
            onClimate: () => a1("climate"),
            onApps: () => a1("apps"),
            onArtworkIntent: X6,
            onTemperatureChange: (d) => H.setSession("temperature", d),
            onHome: () => T1("triple"),
            onSeat: () => a1("seat"),
            onMap: () => T1("dual"),
            onMedia: () => a1("music"),
            onSurround: () => a1("surround"),
            onWeather: () => a1("weather"),
            onVehicle: () => f3(P),
            onFeedback: ze
          }
        ) })
      ] }),
      /* @__PURE__ */ o.jsx(x2, { active: qe, children: /* @__PURE__ */ o.jsx(Ku, { open: qe, snapshot: K, store: H, onClose: E2 }) }),
      p1 && /* @__PURE__ */ o.jsx(
        Vu,
        {
          liked: K.session.musicLiked,
          onClose: N2,
          onToggleFavorite: () => H.setSession("musicLiked", !H.getSnapshot().session.musicLiked)
        }
      )
    ] }) }) }),
    !p && /* @__PURE__ */ o.jsxs("aside", { className: "hmi-devbar", "aria-label": "原型测试控制", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hmi-devbar-controls", children: [
        /* @__PURE__ */ o.jsx("a", { className: "hmi-project-return", href: "/zhuyan/#work", children: "返回精选作品" }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-dev-label", children: "分屏测试" }),
        u4.map((d, w) => /* @__PURE__ */ o.jsxs("button", { "aria-pressed": !Je && u === d, onClick: () => T1(d), children: [
          nr[w],
          /* @__PURE__ */ o.jsx("kbd", { children: w + 1 })
        ] }, d)),
        /* @__PURE__ */ o.jsx("button", { "aria-pressed": ae, onClick: () => f3(P), children: "车辆设置" }),
        /* @__PURE__ */ o.jsx("span", { className: "hmi-motion-status", role: "status", children: m1.dragging ? "拖动中" : m1.settled ? y.settled ? "已就位" : "切换中" : "下拉中" })
      ] }),
      /* @__PURE__ */ o.jsx("output", { className: "hmi-feedback", "aria-live": "polite", children: T })
    ] })
  ] }) }) });
}
let d4, Qi = !1;
window.parent !== window && window.addEventListener("message", ({ origin: c, source: f, data: p }) => {
  c !== location.origin || f !== window.parent || p !== "hmi:dispose" || (Qi = !0, window.dispatchEvent(new Event("hmi:cancel-vehicle-preload")), d4 == null || d4.unmount());
});
vu().then(() => {
  Qi || (d4 = ac.createRoot(document.getElementById("hmi-root")), d4.render(/* @__PURE__ */ o.jsx(or, {})));
});
export {
  w8 as A,
  j2 as H,
  H6 as R,
  q6 as S,
  wi as a,
  A8 as b,
  F6 as c,
  qi as d,
  fr as e,
  R6 as f,
  mr as g,
  U6 as h,
  pr as i,
  o as j,
  n3 as k,
  Wu as l,
  Ai as m,
  dr as n,
  Z as r,
  $u as s,
  yu as u,
  t4 as w
};
