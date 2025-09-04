import {
    $ as f,
    A as ee,
    Aa as Ut,
    B as Qt,
    Ba as Vr,
    C as Gt,
    D as Qe,
    Da as Ie,
    E as qt,
    Ea as Zr,
    F as Kt,
    Fa as X,
    G as $t,
    Ga as b,
    H as er,
    I as it,
    Ia as J,
    J as tr,
    Ja as c,
    Ka as ge,
    La as Te,
    Q as ot,
    S as he,
    Y as ye,
    Z as Rr,
    b as It,
    c as d,
    ca as te,
    d as Jt,
    da as Fr,
    ea as pe,
    f as Xt,
    fa as Hr,
    g as me,
    ha as re,
    ia as w,
    j as Ue,
    k as _e,
    ka as st,
    l as B,
    m as de,
    n as Lr,
    o as q,
    oa as St,
    p as M,
    pa as ue,
    q as ke,
    qa as Ee,
    ra as ze,
    s as at,
    sa as Pr,
    t as e,
    u as v,
    v as kt,
    w as nt,
    wa as Nr,
    x as Dt,
    xa as se,
    y as K,
    z as C
} from "./chunk-MIVBTPEF.mjs";
import {
    a as rr
} from "./chunk-SDYQJQRU.mjs";
import "./chunk-FIZTVOUW.mjs";
import {
    c as y
} from "./chunk-A3IIQ6X3.mjs";
var lt = t => t;
var Tt = {
    ms: t => 1e3 * t,
    s: t => t / 1e3
};

function ar(t, r) {
    return r ? t * (1e3 / r) : 0
}
var Br = (t, r, n) => (((1 - 3 * n + 3 * r) * t + (3 * n - 6 * r)) * t + 3 * r) * t,
    va = 1e-7,
    _a = 12;

function Ea(t, r, n, i, o) {
    let s, p, a = 0;
    do p = r + (n - r) / 2, s = Br(p, i, o) - t, s > 0 ? n = p : r = p; while (Math.abs(s) > va && ++a < _a);
    return p
}

function ct(t, r, n, i) {
    if (t === r && n === i) return lt;
    let o = s => Ea(s, 0, 1, t, n);
    return s => s === 0 || s === 1 ? s : Br(o(s), r, i)
}
var q2 = {
    ease: ct(.25, .1, .25, 1),
    "ease-in": ct(.42, 0, 1, 1),
    "ease-in-out": ct(.42, 0, .58, 1),
    "ease-out": ct(0, 0, .58, 1)
};

function Or(t, r) {
    var n = {};
    for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && r.indexOf(i) < 0 && (n[i] = t[i]);
    if (t != null && typeof Object.getOwnPropertySymbols == "function") {
        var o = 0;
        for (i = Object.getOwnPropertySymbols(t); o < i.length; o++) r.indexOf(i[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, i[o]) && (n[i[o]] = t[i[o]])
    }
    return n
}
var Ge = {};
Object.defineProperty(Ge, "__esModule", {
    value: !0
});
Ge.warning = function () {};
Ge.invariant = function () {};
var rs = Ge.__esModule,
    as = Ge.warning,
    Ta = Ge.invariant;
var Ma = 5;

function Mt(t, r, n) {
    let i = Math.max(r - Ma, 0);
    return ar(n - t(i), r - i)
}
var qe = {
        stiffness: 100,
        damping: 10,
        mass: 1
    },
    za = (t = qe.stiffness, r = qe.damping, n = qe.mass) => r / (2 * Math.sqrt(t * n));

function La(t, r, n) {
    return t < r && n >= r || t > r && n <= r
}
var ir = ({
        stiffness: t = qe.stiffness,
        damping: r = qe.damping,
        mass: n = qe.mass,
        from: i = 0,
        to: o = 1,
        velocity: s = 0,
        restSpeed: p = 2,
        restDistance: a = .5
    } = {}) => {
        s = s ? Tt.s(s) : 0;
        let h = {
                done: !1,
                hasReachedTarget: !1,
                current: i,
                target: o
            },
            u = o - i,
            g = Math.sqrt(t / n) / 1e3,
            m = za(t, r, n),
            S;
        if (m < 1) {
            let l = g * Math.sqrt(1 - m * m);
            S = I => o - Math.exp(-m * g * I) * ((m * g * u - s) / l * Math.sin(l * I) + u * Math.cos(l * I))
        } else S = l => o - Math.exp(-g * l) * (u + (g * u - s) * l);
        return l => {
            h.current = S(l);
            let I = l === 0 ? s : Mt(S, l, h.current),
                P = Math.abs(I) <= p,
                V = Math.abs(o - h.current) <= a;
            return h.done = P && V, h.hasReachedTarget = La(i, o, h.current), h
        }
    },
    Ar = ({
        from: t = 0,
        velocity: r = 0,
        power: n = .8,
        decay: i = .325,
        bounceDamping: o,
        bounceStiffness: s,
        changeTarget: p,
        min: a,
        max: h,
        restDistance: u = .5,
        restSpeed: g
    }) => {
        i = Tt.ms(i);
        let m = {
                hasReachedTarget: !1,
                done: !1,
                current: t,
                target: t
            },
            S = x => a !== void 0 && x < a || h !== void 0 && x > h,
            l = x => a === void 0 ? h : h === void 0 || Math.abs(a - x) < Math.abs(h - x) ? a : h,
            I = n * r,
            P = t + I,
            V = p === void 0 ? P : p(P);
        m.target = V, V !== P && (I = V - t);
        let N = x => -I * Math.exp(-x / i),
            T = x => V + N(x),
            E = x => {
                let R = N(x),
                    Y = T(x);
                m.done = Math.abs(R) <= u, m.current = m.done ? V : Y
            },
            k, U, _ = x => {
                S(m.current) && (k = x, U = ir({
                    from: m.current,
                    to: l(m.current),
                    velocity: Mt(T, x, m.current),
                    damping: o,
                    stiffness: s,
                    restDistance: u,
                    restSpeed: g
                }))
            };
        return _(0), x => {
            let R = !1;
            return !U && k === void 0 && (R = !0, E(x), _(x)), k !== void 0 && x > k ? (m.hasReachedTarget = !0, U(x - k)) : (m.hasReachedTarget = !1, !R && E(x), m)
        }
    },
    nr = 10,
    Ra = 1e4;

function jr(t) {
    let r, n = nr,
        i = t(0),
        o = [i.current];
    for (; !i.done && n < Ra;) i = t(n), o.push(i.done ? i.target : i.current), r === void 0 && i.hasReachedTarget && (r = n), n += nr;
    let s = n - nr;
    return o.length === 1 && o.push(i.current), {
        keyframes: o,
        duration: s / 1e3,
        overshootDuration: (r ?? s) / 1e3
    }
}
var Fa = ["", "X", "Y", "Z"],
    Ha = ["translate", "scale", "rotate", "skew"];
var Wr = {
        syntax: "<angle>",
        initialValue: "0deg",
        toDefaultUnit: t => t + "deg"
    },
    Pa = {
        translate: {
            syntax: "<length-percentage>",
            initialValue: "0px",
            toDefaultUnit: t => t + "px"
        },
        rotate: Wr,
        scale: {
            syntax: "<number>",
            initialValue: 1,
            toDefaultUnit: lt
        },
        skew: Wr
    },
    Na = new Map,
    Va = t => `--motion-${t}`,
    Qr = ["x", "y", "z"];
Ha.forEach(t => {
    Fa.forEach(r => {
        Qr.push(t + r), Na.set(Va(t + r), Pa[t])
    })
});
var Ts = new Set(Qr);
var Yr = t => document.createElement("div").animate(t, {
        duration: .001
    }),
    Jr = {
        cssRegisterProperty: () => typeof CSS < "u" && Object.hasOwnProperty.call(CSS, "registerProperty"),
        waapi: () => Object.hasOwnProperty.call(Element.prototype, "animate"),
        partialKeyframes: () => {
            try {
                Yr({
                    opacity: [1]
                })
            } catch {
                return !1
            }
            return !0
        },
        finished: () => !!Yr({
            opacity: [0, 1]
        }).finished
    },
    or = {},
    Za = {};
for (let t in Jr) Za[t] = () => (or[t] === void 0 && (or[t] = Jr[t]()), or[t]);

function Gr(t, r) {
    var n;
    return typeof t == "string" ? r ? ((n = r[t]) !== null && n !== void 0 || (r[t] = document.querySelectorAll(t)), t = r[t]) : t = document.querySelectorAll(t) : t instanceof Element && (t = [t]), Array.from(t || [])
}

function qr(t) {
    let r = new WeakMap;
    return (n = {}) => {
        let i = new Map,
            o = (p = 0, a = 100, h = 0, u = !1) => {
                let g = `${p}-${a}-${h}-${u}`;
                return i.has(g) || i.set(g, t(Object.assign({
                    from: p,
                    to: a,
                    velocity: h,
                    restSpeed: u ?.05 : 2,
                    restDistance: u ?.01 : .5
                }, n))), i.get(g)
            },
            s = p => (r.has(p) || r.set(p, jr(p)), r.get(p));
        return {
            createAnimation: (p, a, h, u, g) => {
                var m, S;
                let l, I = p.length;
                if (h && I <= 2 && p.every(Ba)) {
                    let V = p[I - 1],
                        N = I === 1 ? null : p[0],
                        T = 0,
                        E = 0,
                        k = g ?.generator;
                    if (k) {
                        let {
                            animation: x,
                            generatorStartTime: R
                        } = g, Y = x ?.startTime || R || 0, D = x ?.currentTime || performance.now() - Y, z = k(D).current;
                        E = (m = N) !== null && m !== void 0 ? m : z, (I === 1 || I === 2 && p[0] === null) && (T = Mt(j => k(j).current, D, z))
                    } else E = (S = N) !== null && S !== void 0 ? S : parseFloat(a());
                    let U = o(E, V, T, u ?.includes("scale")),
                        _ = s(U);
                    l = Object.assign(Object.assign({}, _), {
                        easing: "linear"
                    }), g && (g.generator = U, g.generatorStartTime = performance.now())
                } else l = {
                    easing: "ease",
                    duration: s(o(0, 100)).overshootDuration
                };
                return l
            }
        }
    }
}
var Ba = t => typeof t != "string",
    Ms = qr(ir),
    zs = qr(Ar),
    Oa = {
        any: 0,
        all: 1
    };

function Aa(t, r, {
    root: n,
    margin: i,
    amount: o = "any"
} = {}) {
    if (typeof IntersectionObserver > "u") return () => {};
    let s = Gr(t),
        p = new WeakMap,
        a = u => {
            u.forEach(g => {
                let m = p.get(g.target);
                if (g.isIntersecting !== !!m)
                    if (g.isIntersecting) {
                        let S = r(g);
                        typeof S == "function" ? p.set(g.target, S) : h.unobserve(g.target)
                    } else m && (m(g), p.delete(g.target))
            })
        },
        h = new IntersectionObserver(a, {
            root: n,
            rootMargin: i,
            threshold: typeof o == "number" ? o : Oa[o]
        });
    return s.forEach(u => h.observe(u)), () => h.disconnect()
}
var zt = new WeakMap,
    Pe;

function ja(t, r) {
    if (r) {
        let {
            inlineSize: n,
            blockSize: i
        } = r[0];
        return {
            width: n,
            height: i
        }
    }
    return t instanceof SVGElement && "getBBox" in t ? t.getBBox() : {
        width: t.offsetWidth,
        height: t.offsetHeight
    }
}

function Wa({
    target: t,
    contentRect: r,
    borderBoxSize: n
}) {
    var i;
    (i = zt.get(t)) === null || i === void 0 || i.forEach(o => {
        o({
            target: t,
            contentSize: r,
            get size() {
                return ja(t, n)
            }
        })
    })
}

function Ya(t) {
    t.forEach(Wa)
}

function Ja() {
    typeof ResizeObserver < "u" && (Pe = new ResizeObserver(Ya))
}

function Xa(t, r) {
    Pe || Ja();
    let n = Gr(t);
    return n.forEach(i => {
        let o = zt.get(i);
        o || (o = new Set, zt.set(i, o)), o.add(r), Pe ?.observe(i)
    }), () => {
        n.forEach(i => {
            let o = zt.get(i);
            o ?.delete(r), o ?.size || Pe ?.unobserve(i)
        })
    }
}
var Lt = new Set,
    pt;

function Da() {
    pt = () => {
        let t = {
                width: y.innerWidth,
                height: y.innerHeight
            },
            r = {
                target: y,
                size: t,
                contentSize: t
            };
        Lt.forEach(n => n(r))
    }, y.addEventListener("resize", pt)
}

function Qa(t) {
    return Lt.add(t), pt || Da(), () => {
        Lt.delete(t), !Lt.size && pt && (pt = void 0)
    }
}

function Kr(t, r) {
    return typeof t == "function" ? Qa(t) : Xa(t, r)
}

function sr(t, r, n) {
    t.dispatchEvent(new CustomEvent(r, {
        detail: {
            originalEvent: n
        }
    }))
}

function Xr(t, r, n) {
    t.dispatchEvent(new CustomEvent(r, {
        detail: {
            originalEntry: n
        }
    }))
}
var Ga = {
        isActive: t => !!t.inView,
        subscribe: (t, {
            enable: r,
            disable: n
        }, {
            inViewOptions: i = {}
        }) => {
            let {
                once: o
            } = i, s = Or(i, ["once"]);
            return Aa(t, p => {
                if (r(), Xr(t, "viewenter", p), !o) return a => {
                    n(), Xr(t, "viewleave", a)
                }
            }, s)
        }
    },
    Dr = (t, r, n) => i => {
        (!i.pointerType || i.pointerType === "mouse") && (n(), sr(t, r, i))
    },
    qa = {
        isActive: t => !!t.hover,
        subscribe: (t, {
            enable: r,
            disable: n
        }) => {
            let i = Dr(t, "hoverstart", r),
                o = Dr(t, "hoverend", n);
            return t.addEventListener("pointerenter", i), t.addEventListener("pointerleave", o), () => {
                t.removeEventListener("pointerenter", i), t.removeEventListener("pointerleave", o)
            }
        }
    },
    Ka = {
        isActive: t => !!t.press,
        subscribe: (t, {
            enable: r,
            disable: n
        }) => {
            let i = s => {
                    n(), sr(t, "pressend", s), y.removeEventListener("pointerup", i)
                },
                o = s => {
                    r(), sr(t, "pressstart", s), y.addEventListener("pointerup", i)
                };
            return t.addEventListener("pointerdown", o), () => {
                t.removeEventListener("pointerdown", o), y.removeEventListener("pointerup", i)
            }
        }
    },
    $a = {
        inView: Ga,
        hover: qa,
        press: Ka
    },
    Ls = ["initial", "animate", ...Object.keys($a), "exit"];
var e1 = 100,
    t1 = {
        left: t => `translateX(-${t}px)`,
        right: t => `translateX(${t}px)`,
        top: t => `translateY(-${t}px)`,
        bottom: t => `translateY(${t}px)`
    },
    lr = typeof Animation < "u" && typeof Animation.prototype.updatePlaybackRate == "function";

function Ke(t) {
    let {
        slots: r,
        gap: n,
        padding: i,
        paddingPerSide: o,
        paddingTop: s,
        paddingRight: p,
        paddingBottom: a,
        paddingLeft: h,
        speed: u,
        hoverFactor: g,
        direction: m,
        alignment: S,
        sizingOptions: l,
        fadeOptions: I,
        style: P
    } = t, {
        fadeContent: V,
        overflow: N,
        fadeWidth: T,
        fadeInset: E,
        fadeAlpha: k
    } = I, {
        widthType: U,
        heightType: _
    } = l, x = o ? `${s}px ${p}px ${a}px ${h}px` : `${i}px`, R = ye.current() === ye.canvas, Y = r.filter(Boolean), D = It.count(Y), z = D > 0;
    m === !0 && (m = "left");
    let j = m === "left" || m === "right",
        ae = Qt(0),
        G = t1[m],
        ce = Qe(ae, G),
        ne = M(null),
        L = q(() => [Xt(), Xt()], []),
        [W, fe] = ke({
            parent: null,
            children: null
        }),
        Ye = [],
        Re = [],
        Fe = 0,
        be = 0;
    R && (Fe = D ? Math.floor(10 / D) : 0, be = 1), !R && z && W.parent && (Fe = Math.round(W.parent / W.children * 2) + 1, Fe = Math.min(Fe, e1), be = 1);
    let Je = Ue(() => {
            if (z && ne.current) {
                let Z = j ? ne.current.offsetWidth : ne.current.offsetHeight,
                    A = L[0].current ? j ? L[0].current.offsetLeft : L[0].current.offsetTop : 0,
                    oe = (L[1].current ? j ? L[1].current.offsetLeft + L[1].current.offsetWidth : L[1].current.offsetTop + L[1].current.offsetHeight : 0) - A + n;
                fe({
                    parent: Z,
                    children: oe
                })
            }
        }, []),
        He = R ? {
            contentVisibility: "auto"
        } : {};
    if (z) {
        if (!R) {
            let Z = M(!0);
            B(() => (kt.read(Je), Kr(ne.current, ({
                contentSize: A
            }) => {
                !Z.current && (A.width || A.height) && kt.read(Je), Z.current = !1
            })), [])
        }
        Ye = It.map(Y, (Z, A) => {
            var Ce, oe, Be, Oe;
            let Ae;
            A === 0 && (Ae = L[0]), A === Y.length - 1 && (Ae = L[1]);
            let De = {
                width: U ? (Ce = Z.props) === null || Ce === void 0 ? void 0 : Ce.width : "100%",
                height: _ ? (oe = Z.props) === null || oe === void 0 ? void 0 : oe.height : "100%"
            };
            return e(ee, {
                inherit: "id",
                children: e("li", {
                    ref: Ae,
                    style: De,
                    children: Jt(Z, {
                        style: {
                            ...(Be = Z.props) === null || Be === void 0 ? void 0 : Be.style,
                            ...De,
                            flexShrink: 0,
                            ...He
                        },
                        layoutId: Z.props.layoutId ? Z.props.layoutId + "-original-" + A : void 0
                    }, (Oe = Z.props) === null || Oe === void 0 ? void 0 : Oe.children)
                })
            })
        })
    }
    if (!R)
        for (let Z = 0; Z < Fe; Z++) Re = [...Re, ...It.map(Y, (A, Ce) => {
            var oe, Be, Oe, Ae, De, Yt;
            let ba = {
                width: U ? (oe = A.props) === null || oe === void 0 ? void 0 : oe.width : "100%",
                height: _ ? (Be = A.props) === null || Be === void 0 ? void 0 : Be.height : "100%",
                willChange: "transform"
            };
            return e(ee, {
                inherit: "id",
                children: e("li", {
                    style: ba,
                    "aria-hidden": !0,
                    children: Jt(A, {
                        key: Z + " " + Ce,
                        style: {
                            ...(Oe = A.props) === null || Oe === void 0 ? void 0 : Oe.style,
                            width: U ? (Ae = A.props) === null || Ae === void 0 ? void 0 : Ae.width : "100%",
                            height: _ ? (De = A.props) === null || De === void 0 ? void 0 : De.height : "100%",
                            flexShrink: 0,
                            ...He
                        },
                        layoutId: A.props.layoutId ? A.props.layoutId + "-dupe-" + Z : void 0
                    }, (Yt = A.props) === null || Yt === void 0 ? void 0 : Yt.children)
                }, Z + "li" + Ce)
            }, Z + "lg" + Ce)
        })];
    let ie = W.children + W.children * Math.round(W.parent / W.children),
        O = M(null),
        ve = M(null),
        Me = M(0),
        Xe = M(!1),
        bt = $t(),
        vt = M(null),
        xe = M(null);
    if (!R) {
        let Z = tr(ne);
        lr ? (B(() => {
            if (!(bt || !ie || !u)) return xe.current = vt.current.animate({
                transform: [G(0), G(ie)]
            }, {
                duration: Math.abs(ie) / u * 1e3,
                iterations: 1 / 0,
                easing: "linear"
            }), () => xe.current.cancel()
        }, [g, ie, u]), B(() => {
            xe.current && (Z && xe.current.playState === "paused" ? xe.current.play() : !Z && xe.current.playState === "running" && xe.current.pause())
        }, [Z])) : Kt(A => {
            if (!ie || bt || lr) return;
            O.current === null && (O.current = A), A = A - O.current;
            let oe = (ve.current === null ? 0 : A - ve.current) * (u / 1e3);
            Xe.current && (oe *= g), Me.current += oe, Me.current = er(0, ie, Me.current), ve.current = A, Z && ae.set(Me.current)
        })
    }
    let jt = j ? "to right" : "to bottom",
        _t = T / 2,
        Wt = 100 - T / 2,
        Et = o1(E, 0, _t),
        Q = 100 - E,
        $ = `linear-gradient(${jt}, rgba(0, 0, 0, ${k}) ${Et}%, rgba(0, 0, 0, 1) ${_t}%, rgba(0, 0, 0, 1) ${Wt}%, rgba(0, 0, 0, ${k}) ${Q}%)`;
    return z ? e("section", {
        style: {
            ...$r,
            opacity: be,
            WebkitMaskImage: V ? $ : void 0,
            MozMaskImage: V ? $ : void 0,
            maskImage: V ? $ : void 0,
            overflow: N ? "visible" : "hidden",
            padding: x
        },
        ref: ne,
        children: v(C.ul, {
            ref: vt,
            style: {
                ...$r,
                gap: n,
                top: m === "bottom" && ea(ie) ? -ie : void 0,
                left: m === "right" && ea(ie) ? -ie : void 0,
                placeItems: S,
                position: "relative",
                flexDirection: j ? "row" : "column",
                ...P,
                willChange: R ? "auto" : "transform",
                transform: lr ? G(0) : ce
            },
            onMouseEnter: () => {
                Xe.current = !0, xe.current && (xe.current.playbackRate = g)
            },
            onMouseLeave: () => {
                Xe.current = !1, xe.current && (xe.current.playbackRate = 1)
            },
            children: [Ye, Re]
        })
    }) : v("section", {
        style: r1,
        children: [e("div", {
            style: a1,
            children: "\u2728"
        }), e("p", {
            style: n1,
            children: "Connect to Content"
        }), e("p", {
            style: i1,
            children: "Add layers or components to infinitely loop on your page."
        })]
    })
}
Ke.defaultProps = {
    gap: 10,
    padding: 10,
    sizingOptions: {
        widthType: !0,
        heightType: !0
    },
    fadeOptions: {
        fadeContent: !0,
        overflow: !1,
        fadeWidth: 25,
        fadeAlpha: 0,
        fadeInset: 0
    },
    direction: !0
};
te(Ke, {
    slots: {
        type: f.Array,
        title: "Children",
        control: {
            type: f.ComponentInstance
        }
    },
    speed: {
        type: f.Number,
        title: "Speed",
        min: 0,
        max: 1e3,
        defaultValue: 100,
        unit: "%",
        displayStepper: !0,
        step: 5
    },
    direction: {
        type: f.Enum,
        title: "Direction",
        options: ["left", "right", "top", "bottom"],
        optionIcons: ["direction-left", "direction-right", "direction-up", "direction-down"],
        optionTitles: ["Left", "Right", "Top", "Bottom"],
        defaultValue: "left",
        displaySegmentedControl: !0
    },
    alignment: {
        type: f.Enum,
        title: "Align",
        options: ["flex-start", "center", "flex-end"],
        optionIcons: {
            direction: {
                right: ["align-top", "align-middle", "align-bottom"],
                left: ["align-top", "align-middle", "align-bottom"],
                top: ["align-left", "align-center", "align-right"],
                bottom: ["align-left", "align-center", "align-right"]
            }
        },
        defaultValue: "center",
        displaySegmentedControl: !0
    },
    gap: {
        type: f.Number,
        title: "Gap"
    },
    padding: {
        title: "Padding",
        type: f.FusedNumber,
        toggleKey: "paddingPerSide",
        toggleTitles: ["Padding", "Padding per side"],
        valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
        valueLabels: ["T", "R", "B", "L"],
        min: 0
    },
    sizingOptions: {
        type: f.Object,
        title: "Sizing",
        controls: {
            widthType: {
                type: f.Boolean,
                title: "Width",
                enabledTitle: "Auto",
                disabledTitle: "Stretch",
                defaultValue: !0
            },
            heightType: {
                type: f.Boolean,
                title: "Height",
                enabledTitle: "Auto",
                disabledTitle: "Stretch",
                defaultValue: !0
            }
        }
    },
    fadeOptions: {
        type: f.Object,
        title: "Clipping",
        controls: {
            fadeContent: {
                type: f.Boolean,
                title: "Fade",
                defaultValue: !0
            },
            overflow: {
                type: f.Boolean,
                title: "Overflow",
                enabledTitle: "Show",
                disabledTitle: "Hide",
                defaultValue: !1,
                hidden(t) {
                    return t.fadeContent === !0
                }
            },
            fadeWidth: {
                type: f.Number,
                title: "Width",
                defaultValue: 25,
                min: 0,
                max: 100,
                unit: "%",
                hidden(t) {
                    return t.fadeContent === !1
                }
            },
            fadeInset: {
                type: f.Number,
                title: "Inset",
                defaultValue: 0,
                min: 0,
                max: 100,
                unit: "%",
                hidden(t) {
                    return t.fadeContent === !1
                }
            },
            fadeAlpha: {
                type: f.Number,
                title: "Opacity",
                defaultValue: 0,
                min: 0,
                max: 1,
                step: .05,
                hidden(t) {
                    return t.fadeContent === !1
                }
            }
        }
    },
    hoverFactor: {
        type: f.Number,
        title: "Hover",
        min: 0,
        max: 1,
        unit: "x",
        defaultValue: 1,
        step: .1,
        displayStepper: !0,
        description: "Slows down the speed while you are hovering."
    }
});
var $r = {
        display: "flex",
        width: "100%",
        height: "100%",
        maxWidth: "100%",
        maxHeight: "100%",
        placeItems: "center",
        margin: 0,
        padding: 0,
        listStyleType: "none",
        textIndent: "none"
    },
    r1 = {
        display: "flex",
        width: "100%",
        height: "100%",
        placeContent: "center",
        placeItems: "center",
        flexDirection: "column",
        color: "#96F",
        background: "rgba(136, 85, 255, 0.1)",
        fontSize: 11,
        overflow: "hidden",
        padding: "20px 20px 30px 20px"
    },
    a1 = {
        fontSize: 32,
        marginBottom: 10
    },
    n1 = {
        margin: 0,
        marginBottom: 10,
        fontWeight: 600,
        textAlign: "center"
    },
    i1 = {
        margin: 0,
        opacity: .7,
        maxWidth: 150,
        lineHeight: 1.5,
        textAlign: "center"
    },
    o1 = (t, r, n) => Math.min(Math.max(t, r), n),
    ea = t => typeof t == "number" && !isNaN(t);
var ft = '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
    Rt = {
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    s1 = {
        ...Rt,
        borderRadius: 6,
        background: "rgba(136, 85, 255, 0.3)",
        color: "#85F",
        border: "1px dashed #85F",
        flexDirection: "column"
    },
    l1 = {
        onClick: {
            type: f.EventHandler
        },
        onMouseEnter: {
            type: f.EventHandler
        },
        onMouseLeave: {
            type: f.EventHandler
        }
    },
    c1 = {
        type: f.Number,
        title: "Font Size",
        min: 2,
        max: 200,
        step: 1,
        displayStepper: !0
    },
    p1 = {
        font: {
            type: f.Boolean,
            title: "Font",
            defaultValue: !1,
            disabledTitle: "Default",
            enabledTitle: "Custom"
        },
        fontFamily: {
            type: f.String,
            title: "Family",
            placeholder: "Inter",
            hidden: ({
                font: t
            }) => !t
        },
        fontWeight: {
            type: f.Enum,
            title: "Weight",
            options: [100, 200, 300, 400, 500, 600, 700, 800, 900],
            optionTitles: ["Thin", "Extra-light", "Light", "Regular", "Medium", "Semi-bold", "Bold", "Extra-bold", "Black"],
            hidden: ({
                font: t
            }) => !t
        }
    };

function cr(t, r) {
    return ta(!0, t, r)
}

function pr(t, r) {
    return ta(!1, t, r)
}

function ta(t, r, n = !0) {
    let i = Fr();
    B(() => {
        n && i === t && r()
    }, [i])
}

function fr(t) {
    let r = M(null);
    return r.current === null && (r.current = t()), r.current
}
var Ne = t => t instanceof nt;

function mt(t, r) {
    B(() => Ne(t) ? t.onChange(r) : void 0)
}

function $e(t) {
    let r = Math.floor(t / 60),
        n = Math.floor(t % 60);
    return r + ":" + (n < 10 ? "0" : "") + n
}

function dt(t, r) {
    var n;
    let i = M(r),
        o = M(),
        s = M(!1),
        p = ye.current() === ye.canvas,
        a = r ?.onChangeDeps ? r.onChangeDeps : [],
        h = Ue(r ?.onChange, [...a]),
        u = Ue(m => !((n = i.current) === null || n === void 0) && n.transform ? i.current.transform(m) : m, []),
        g = fr(() => Ne(t) ? t : Dt(u(t)));
    return B(() => {
        if (!Ne(t) && s.current) {
            var m, S;
            let I = u(t);
            if ((m = o.current) === null || m === void 0 || m.stop(), h && h(I, g), !((S = i.current) === null || S === void 0) && S.animate && !p) {
                var l;
                o.current = Rr(g, I, (l = i.current) === null || l === void 0 ? void 0 : l.transition)
            } else g.set(I)
        }
        s.current = !0
    }, [t, ...a]), g
}
var f1 = {
    100: "Thin",
    200: "Extra-light",
    300: "Light",
    400: "Regular",
    500: "Medium",
    600: "Semi-bold",
    700: "Bold",
    800: "Extra-bold",
    900: "Black"
};

function mr(t) {
    let {
        fontFamily: r = "Inter",
        fontSize: n = 16,
        fontWeight: i = 400,
        font: o = !1
    } = t, s = f1[i], p = `"${r} ${s}", "${r}", ${ft}`, a = r ? {
        fontSize: n,
        fontWeight: i,
        fontFamily: p
    } : {
        fontSize: n,
        fontWeight: i
    }, h = async () => {
        await Zr.loadWebFontsFromSelectors([`CUSTOM;${r}`, `CUSTOM;${r} ${s}`, `GF;${r}-${s.toLowerCase()}`]).catch(u => console.error(u))
    };
    return B(() => {
        o && h()
    }, [o, r, i]), a
}

function dr(t) {
    let {
        borderRadius: r,
        isMixedBorderRadius: n,
        topLeftRadius: i,
        topRightRadius: o,
        bottomRightRadius: s,
        bottomLeftRadius: p
    } = t;
    return q(() => n ? `${i}px ${o}px ${s}px ${p}px` : `${r}px`, [r, n, i, o, s, p])
}
var hr = {
    borderRadius: {
        title: "Radius",
        type: f.FusedNumber,
        toggleKey: "isMixedBorderRadius",
        toggleTitles: ["Radius", "Radius per corner"],
        valueKeys: ["topLeftRadius", "topRightRadius", "bottomRightRadius", "bottomLeftRadius"],
        valueLabels: ["TL", "TR", "BR", "BL"],
        min: 0
    }
};

function ur(t) {
    let {
        padding: r,
        paddingPerSide: n,
        paddingTop: i,
        paddingRight: o,
        paddingBottom: s,
        paddingLeft: p
    } = t;
    return q(() => n ? `${i}px ${o}px ${s}px ${p}px` : r, [r, n, i, o, s, p])
}
var gr = {
    padding: {
        type: f.FusedNumber,
        toggleKey: "paddingPerSide",
        toggleTitles: ["Padding", "Padding per side"],
        valueKeys: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
        valueLabels: ["T", "R", "B", "L"],
        min: 0,
        title: "Padding"
    }
};
var na = "Expected a function",
    m1 = Math.max,
    d1 = Math.min,
    ra = NaN,
    h1 = /^\s+|\s+$/g,
    u1 = /^[-+]0x[0-9a-f]+$/i,
    g1 = /^0b[01]+$/i,
    x1 = /^0o[0-7]+$/i,
    C1 = parseInt,
    xr = function () {
        return Date.now()
    };

function Ft(t) {
    var r = typeof t;
    return t != null && (r == "object" || r == "function")
}

function aa(t) {
    if (typeof t == "number") return t;
    if (typeof t == "symbol") return ra;
    if (Ft(t)) {
        var r = typeof t.valueOf == "function" ? t.valueOf() : t;
        t = Ft(r) ? r + "" : r
    }
    if (typeof t != "string") return t === 0 ? t : +t;
    t = t.replace(h1, "");
    var n = g1.test(t);
    return n || x1.test(t) ? C1(t.slice(2), n ? 2 : 8) : u1.test(t) ? ra : +t
}

function y1(t, r, n) {
    var i, o, s, p, a, h, u = 0,
        g = !1,
        m = !1,
        S = !0;
    if (typeof t != "function") throw new TypeError(na);
    r = aa(r) || 0, Ft(n) && (g = !!n.leading, m = "maxWait" in n, s = m ? m1(aa(n.maxWait) || 0, r) : s, S = "trailing" in n ? !!n.trailing : S);

    function l(_) {
        var x = i,
            R = o;
        return i = o = void 0, u = _, p = t.apply(R, x), p
    }

    function I(_) {
        return u = _, a = setTimeout(N, r), g ? l(_) : p
    }

    function P(_) {
        var x = _ - h,
            R = _ - u,
            Y = r - x;
        return m ? d1(Y, s - R) : Y
    }

    function V(_) {
        var x = _ - h,
            R = _ - u;
        return h === void 0 || x >= r || x < 0 || m && R >= s
    }

    function N() {
        var _ = xr();
        if (V(_)) return T(_);
        a = setTimeout(N, P(_))
    }

    function T(_) {
        return a = void 0, S && i ? l(_) : (i = o = void 0, p)
    }

    function E() {
        a !== void 0 && clearTimeout(a), u = 0, i = h = o = a = void 0
    }

    function k() {
        return a === void 0 ? p : T(xr())
    }

    function U() {
        var _ = xr(),
            x = V(_);
        if (i = arguments, o = this, h = _, x) {
            if (a === void 0) return I(h);
            if (m) return clearTimeout(a), a = setTimeout(N, r), l(h)
        }
        return a === void 0 && (a = setTimeout(N, r)), p
    }
    return U.cancel = E, U.flush = k, U
}

function ia(t, r, n) {
    var i = !0,
        o = !0;
    if (typeof t != "function") throw new TypeError(na);
    return Ft(n) && (i = "leading" in n ? !!n.leading : i, o = "trailing" in n ? !!n.trailing : o), y1(t, r, {
        leading: i,
        maxWait: r,
        trailing: o
    })
}
var Le;
(function (t) {
    t.Hide = "Hide", t.Hover = "Hover", t.Show = "Show"
})(Le || (Le = {}));
var et = re(function (r) {
    let {
        value: n,
        trackHeight: i,
        fillColor: o,
        focusColor: s,
        min: p,
        max: a,
        onChange: h,
        onChangeLive: u,
        onMax: g,
        onMin: m,
        trackColor: S,
        trackRadius: l,
        knobSize: I,
        knobColor: P,
        constrainKnob: V,
        shadow: N,
        shouldAnimateChange: T,
        transition: E,
        overdrag: k,
        knobSetting: U,
        style: _
    } = r, [x, R] = ke(!1), [Y, D] = ke(!1), z = ye.current() === ye.canvas, j = T && !z, ae = V && U === Le.Show, G = U !== Le.Hide, ce = M(), ne = 8, L = Ue((O, ve) => {
        Re(O), h && h(O), j ? it(ve, O, E) : requestAnimationFrame(() => ve.set(O))
    }, [E, j, h]), W = dt(n, {
        onChange: L,
        transform: O => Gt(O, [0, 100], [p, a])
    }), fe = Qe(W, [p, a], ["0%", "100%"]), Ye = Qe(W, [p, a], [0, 1]), Re = Ue(ia(O => {
        var ve;
        !((ve = ce.current) === null || ve === void 0) && ve.value && (ce.current.value = O)
    }, 100), [ce]);
    mt(W, O => {
        Ne(n) && Re(O), g && O >= a && g(), m && O <= p && m(), u && u(O)
    });
    let Fe = O => {
            L(parseFloat(O.target.value), W)
        },
        be = O => {
            parseFloat(O.target.value) !== 0 && L(parseFloat(O.target.value), W)
        },
        Je = () => {},
        He = G ? I + ne : ne,
        ie = Math.max(I + ne, i);
    return v("div", {
        className: "framer-default-slider",
        onMouseEnter: () => R(!0),
        onMouseLeave: () => R(!1),
        style: {
            position: "relative",
            ..._,
            alignItems: "center",
            justifyContent: "flex-start",
            border: `0px solid ${s}`,
            "--framer-default-slider-height": ie,
            "--framer-default-slider-width": He
        },
        children: [e("input", {
            ref: ce,
            style: {
                flexShrink: 0,
                minHeight: ie,
                opacity: 0,
                margin: 0,
                display: "flex",
                ..._,
                WebkitTapHighlightColor: "rgba(0, 0, 0, 0)",
                ...!ae && {
                    width: `calc(100% + ${He}px)`,
                    marginLeft: -He / 2
                }
            },
            onFocus: () => D(!0),
            onBlur: () => D(!1),
            type: "range",
            min: p,
            max: a,
            defaultValue: -1,
            step: "any",
            onChange: Fe,
            onMouseDown: be,
            onMouseUp: Je
        }), e("div", {
            style: {
                background: S,
                position: "absolute",
                top: `calc(50% - ${Math.ceil(i/2)}px)`,
                borderRadius: l,
                display: "flex",
                height: i,
                width: "100%",
                transformOrigin: "left",
                pointerEvents: "none",
                overflow: "hidden"
            },
            children: e(C.div, {
                style: {
                    height: i,
                    width: "100%",
                    background: o,
                    scaleX: Ye,
                    position: "absolute",
                    top: `calc(50% - ${Math.ceil(i/2)}px)`,
                    transformOrigin: "left",
                    pointerEvents: "none"
                }
            })
        }), e(C.div, {
            style: {
                x: fe,
                position: "absolute",
                display: "flex",
                top: `calc(50% - ${Math.floor(I/2)}px)`,
                pointerEvents: "none",
                ...ae ? {
                    width: `calc(100% - ${I}px`,
                    left: 0
                } : {
                    width: "100%",
                    left: -I / 2
                }
            },
            children: e(C.div, {
                initial: !1,
                animate: {
                    scale: x && U === Le.Hover || U === Le.Show ? 1 : 0
                },
                transition: {
                    type: "spring",
                    stiffness: 900,
                    damping: 40
                },
                style: {
                    transformOrigin: "50% 50%",
                    width: I,
                    height: I,
                    borderRadius: "50%",
                    background: P,
                    pointerEvents: "none",
                    boxShadow: `0px 1px 2px 0px ${N}, 
                                0px 2px 4px 0px ${N}, 
                                0px 4px 8px 0px ${N}`
                }
            })
        })]
    })
}, [".framer-default-slider input[type=range] {  width: 100%; height: 100% background:transparent margin: 0;}", ".framer-default-slider input[type=range]:focus { outline: none; }", ".framer-default-slider input[type=range]::-ms-track { width: 100%; cursor: pointer; background: transparent; border-color: transparent; color: transparent; }", ".framer-default-slider input[type=range]::-webkit-slider-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }", ".framer-default-slider input[type=range]::-moz-range-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }", ".framer-default-slider input[type=range]::-ms-thumb  { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }"]);
et.displayName = "Slider";
et.defaultProps = {
    height: 20,
    width: 200,
    trackHeight: 4,
    fillColor: "#09F",
    trackColor: "#DDD",
    knobColor: "#FFF",
    focusColor: "rgba(0, 153, 255,0)",
    shadow: "rgba(0,0,0,0.1)",
    knobSize: 20,
    overdrag: !0,
    min: 0,
    max: 100,
    value: 50,
    trackRadius: 5,
    knobSetting: Le.Show,
    constrainKnob: !1,
    transition: {
        type: "spring",
        delay: 0,
        stiffness: 750,
        damping: 50
    },
    shouldAnimateChange: !0
};
te(et, {
    fillColor: {
        title: "Tint",
        type: f.Color
    },
    trackColor: {
        title: "Track",
        type: f.Color
    },
    knobColor: {
        title: "Knob",
        type: f.Color
    },
    shadow: {
        type: f.Color,
        title: "Shadow"
    },
    shouldAnimateChange: {
        type: f.Boolean,
        title: "Changes",
        enabledTitle: "Animate",
        disabledTitle: "Instant"
    },
    transition: {
        type: f.Transition,
        defaultValue: et.defaultProps.transition
    },
    knobSetting: {
        type: f.Enum,
        displaySegmentedControl: !0,
        title: "Knob",
        options: ["Hide", "Hover", "Show"]
    },
    constrainKnob: {
        type: f.Boolean,
        title: "Constrain",
        enabledTitle: "Yes",
        disabledTitle: "No",
        hidden: ({
            knobSetting: t
        }) => t !== Le.Show
    },
    knobSize: {
        type: f.Number,
        title: "Knob",
        min: 10,
        max: 100,
        hidden: ({
            knobSetting: t
        }) => t === Le.Hide
    },
    value: {
        type: f.Number,
        title: "Value",
        min: 0,
        max: 100,
        unit: "%"
    },
    trackHeight: {
        title: "Height",
        type: f.Number,
        min: 0
    },
    min: {
        title: "Min",
        type: f.Number,
        displayStepper: !0
    },
    trackRadius: {
        type: f.Number,
        displayStepper: !0,
        min: 0,
        max: 200,
        title: "Radius"
    },
    max: {
        title: "Max",
        type: f.Number,
        displayStepper: !0
    },
    onChange: {
        type: f.EventHandler
    },
    onMax: {
        type: f.EventHandler
    },
    onMin: {
        type: f.EventHandler
    }
});
var oa = t => t instanceof nt,
    sa;
(function (t) {
    t.Video = "Upload", t.Url = "URL"
})(sa || (sa = {}));

function w1(t) {
    let {
        currentTime: r,
        startTime: n
    } = t, [i, o] = ke("0:00");
    return B(() => {
        o($e(n))
    }, [n]), mt(r, s => {
        o($e(s))
    }), e(at, {
        children: i
    })
}
var b1 = t => t.current && !t.current.paused && !t.current.ended && t.current.readyState > 2,
    Ze = re(function (r) {
        var n;
        let {
            playing: i,
            background: o,
            progressColor: s,
            trackHeight: p,
            gap: a,
            trackColor: h,
            srcUrl: u,
            srcType: g,
            srcFile: m,
            loop: S,
            font: l,
            autoPlay: I,
            progress: P,
            volume: V,
            showTime: N,
            showTrack: T,
            playPauseCursor: E,
            showPlayPause: k,
            onTimeUpdate: U,
            onMetadata: _,
            onPlay: x,
            onPause: R,
            onEnd: Y,
            pauseOnExit: D,
            onPlayGlobalPauseOption: z
        } = r, j = "pointer";
        E ? j = E : !(r == null || (n = r.style) === null || n === void 0) && n.cursor && (j = r.style.cursor);
        let [ae, G] = ke(!1), [ce, ne] = ke(0), L = M(), W = M({
            ready: !1,
            animation: null
        }), fe = dt(P, {
            transform: Q => Q * .01,
            onChange: (Q, $) => {
                L.current.duration && (L.current.currentTime = Q * L.current.duration, O("motionHook"))
            }
        }), Ye = ur(r), Re = dr(r), {
            fontSize: Fe
        } = mr(r), be = ye.current() === ye.preview, Je = z === "pause", He = g === "URL" ? u : m, ie = be && i, O = Ue(Q => {
            var $, Z;
            let A = L.current.duration,
                Ce = L.current.currentTime;
            if ((Z = W.current) === null || Z === void 0 || ($ = Z.animation) === null || $ === void 0 || $.stop(), Math.abs(Ce - fe.get()) > .5 && fe.set(Ce), !be) return;
            let oe = b1(L);
            ae !== oe && G(oe), oe && be && (W.current.animation = it(fe, A, {
                type: "tween",
                ease: "linear",
                duration: A - Ce
            }))
        }, [be, ae]), ve = () => {
            document.querySelectorAll(".framer-audio").forEach($ => {
                $.pause()
            })
        }, Me = () => {
            be && L.current.play().catch(Q => {})
        }, Xe = () => {
            var Q, $;
            L.current.pause(), ($ = W.current) === null || $ === void 0 || (Q = $.animation) === null || Q === void 0 || Q.stop()
        }, bt = () => {
            _ && _({
                duration: L.current.duration
            }), ne(L.current.duration)
        }, vt = () => {
            oa(P) || (L.current.currentTime = P * .01 * L.current.duration)
        }, xe = () => {
            W.current.ready || (ie && Me(), W.current.ready = !0, vt())
        }, jt = Q => {
            L.current.currentTime && (L.current.currentTime = Q, O("handleSeek"))
        }, _t = () => {
            Y && Y()
        }, Wt = () => {
            Je && ve(), Me()
        };
        B(() => {
            be ? i === !0 ? Me() : Xe() : G(i === !0)
        }, [i]), B(() => {
            var Q;
            !((Q = L.current) === null || Q === void 0) && Q.duration && ne(L.current.duration)
        }, []), B(() => {
            W.current.ready && ae && x ? x() : W.current.ready && R && R()
        }, [ae]), B(() => {
            L.current.volume = V / 100
        }, [V]), B(() => {
            W.current.ready = !1
        }, [m, g, u]), cr(() => {
            ie && Me()
        }), pr(() => {
            D && L.current.pause()
        }), qt(fe, "change", Q => {
            var $;
            let Z = !(($ = L.current) === null || $ === void 0) && $.duration ? Q / L.current.duration * 100 : null;
            U && U(Q, Z, $e(Q))
        });
        let Et = {
            marginRight: N || T ? a : 0,
            flexShrink: 0,
            cursor: j
        };
        return v("div", {
            style: {
                ...Rt,
                position: "relative",
                overflow: "hidden",
                background: o,
                padding: Ye,
                borderRadius: Re
            },
            children: [e("audio", {
                src: He,
                loop: S,
                className: "framer-audio",
                ref: L,
                preload: "metadata",
                autoPlay: ie,
                onLoadedMetadata: bt,
                onCanPlayThrough: xe,
                onPlaying: () => O("playingEvent"),
                onPlay: () => O("playEvent"),
                onSeeked: () => O("seekEvent"),
                onPause: () => O("pauseEvent"),
                onEnded: () => _t()
            }), k && e(at, {
                children: ae ? e(_1, {
                    width: 16,
                    whileTap: {
                        scale: .9
                    },
                    onClick: () => Xe(),
                    style: Et,
                    "aria-label": "pause audio"
                }) : e(v1, {
                    width: 16,
                    whileTap: {
                        scale: .9
                    },
                    onClick: Wt,
                    style: Et,
                    "aria-label": "play audio"
                })
            }), N && v("p", {
                style: {
                    userSelect: "none",
                    color: "#333",
                    fontWeight: 500,
                    letterSpacing: -.25,
                    margin: 0,
                    flexShrink: 0,
                    fontFamily: ft,
                    fontVariantNumeric: "tabular-nums",
                    marginRight: T ? a : 0,
                    ...l
                },
                children: [e(w1, {
                    startTime: ce * (oa(P) ? P.get() : P * .01),
                    currentTime: fe
                }), e("span", {
                    style: {
                        padding: "0 2px"
                    },
                    children: "/"
                }), ce > 0 ? $e(ce) : "1:34"]
            }), T && e(et, {
                style: {
                    width: "100%"
                },
                value: fe,
                fillColor: s,
                knobSetting: "Hover",
                shadow: "rgba(0,0,0,0)",
                knobSize: 10,
                knobColor: s,
                onChange: jt,
                shouldAnimateChange: !1,
                min: 0,
                max: ce,
                trackColor: h
            })]
        })
    }, [".framer-audio-icon { outline: none; }", ".framer-audio-icons:focus-visible { outline: auto; }"]);
Ze.defaultProps = {
    background: "#EBEBEB",
    trackColor: "#FFFFFF",
    font: {
        fontSize: 12
    },
    progressColor: "#333333",
    srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3",
    srcType: "URL",
    pauseOnExit: !0,
    borderRadius: 8,
    padding: 15,
    progress: 0,
    volume: 25,
    loop: !1,
    playing: !0,
    autoPlay: !0,
    showTime: !0,
    showTrack: !0,
    showPlayPause: !0,
    onPlayGlobalPauseOption: "continue",
    trackHeight: 4,
    gap: 15,
    height: 50,
    width: 240
};
te(Ze, {
    srcType: {
        type: f.Enum,
        displaySegmentedControl: !0,
        title: "Source",
        options: ["URL", "Upload"]
    },
    srcUrl: {
        type: f.String,
        title: " ",
        placeholder: ".../example.mp4",
        hidden(t) {
            return t.srcType === "Upload"
        }
    },
    srcFile: {
        type: f.File,
        title: " ",
        allowedFileTypes: ["mp4", "mp3", "wav", "m4a"],
        hidden(t) {
            return t.srcType === "URL"
        }
    },
    playing: {
        title: "Playing",
        type: f.Boolean,
        enabledTitle: "Yes",
        disabledTitle: "No"
    },
    loop: {
        title: "Loop",
        type: f.Boolean,
        enabledTitle: "Yes",
        disabledTitle: "No"
    },
    progress: {
        title: "Progress",
        type: f.Number,
        max: 100,
        min: 0,
        unit: "%"
    },
    volume: {
        type: f.Number,
        max: 100,
        min: 0,
        unit: "%"
    },
    progressColor: {
        title: "Progress",
        type: f.Color,
        defaultValue: Ze.defaultProps.progressColor
    },
    trackColor: {
        title: "Track",
        type: f.Color,
        defaultValue: Ze.defaultProps.trackColor
    },
    background: {
        title: "Player",
        type: f.Color,
        defaultValue: Ze.defaultProps.background
    },
    font: {
        title: "Font",
        type: f.Font,
        displayFontSize: !0
    },
    ...gr,
    ...hr,
    gap: {
        type: f.Number,
        min: 0,
        max: 100,
        displayStepper: !0
    },
    showPlayPause: {
        type: f.Boolean,
        title: "Play/Pause",
        enabledTitle: "Show",
        disabledTitle: "Hide"
    },
    showTrack: {
        type: f.Boolean,
        title: "Track",
        enabledTitle: "Show",
        disabledTitle: "Hide"
    },
    showTime: {
        type: f.Boolean,
        title: "Time",
        enabledTitle: "Show",
        disabledTitle: "Hide"
    },
    pauseOnExit: {
        type: f.Boolean,
        title: "On Leave",
        enabledTitle: "Pause",
        disabledTitle: "Continue"
    },
    onPlayGlobalPauseOption: {
        type: f.Enum,
        title: "On Play",
        options: ["continue", "pause"],
        optionTitles: ["Continue All", "Pause All"]
    },
    onPlay: {
        type: f.EventHandler
    },
    onPause: {
        type: f.EventHandler
    },
    onEnd: {
        type: f.EventHandler
    },
    onTimeUpdate: {
        type: f.EventHandler
    }
});

function v1(t) {
    return e(C.svg, {
        ...t,
        className: "framer-audio-icon",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 16 16",
        children: e("path", {
            d: "M 5.379 1.292 C 4.968 1.033 4.449 1.017 4.023 1.251 C 3.598 1.486 3.334 1.933 3.333 2.419 L 3.333 13.581 C 3.334 14.067 3.598 14.514 4.023 14.749 C 4.449 14.983 4.968 14.967 5.379 14.708 L 14.215 9.127 C 14.602 8.883 14.836 8.457 14.836 8 C 14.836 7.543 14.602 7.117 14.215 6.873 Z",
            fill: "#333"
        })
    })
}

function _1(t) {
    return v(C.svg, {
        ...t,
        className: "framer-audio-icon",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 16 16",
        children: [e("path", {
            d: "M 3 3 C 3 2.448 3.448 2 4 2 L 6 2 C 6.552 2 7 2.448 7 3 L 7 13 C 7 13.552 6.552 14 6 14 L 4 14 C 3.448 14 3 13.552 3 13 Z",
            fill: "#343434"
        }), e("path", {
            d: "M 9 3 C 9 2.448 9.448 2 10 2 L 12 2 C 12.552 2 13 2.448 13 3 L 13 13 C 13 13.552 12.552 14 12 14 L 10 14 C 9.448 14 9 13.552 9 13 Z",
            fill: "#343434"
        })]
    })
}

function ca(t, r, n) {
    return Math.max(t, Math.min(r, n))
}
var Cr = class {
        advance(r) {
            if (!this.isRunning) return;
            let n = !1;
            if (this.lerp) this.value = (i = this.value, o = this.to, s = 60 * this.lerp, p = r, function (a, h, u) {
                return (1 - u) * a + u * h
            }(i, o, 1 - Math.exp(-s * p))), Math.round(this.value) === this.to && (this.value = this.to, n = !0);
            else {
                this.currentTime += r;
                let a = ca(0, this.currentTime / this.duration, 1);
                n = a >= 1;
                let h = n ? 1 : this.easing(a);
                this.value = this.from + (this.to - this.from) * h
            }
            var i, o, s, p;
            this.onUpdate ?.(this.value, n), n && this.stop()
        }
        stop() {
            this.isRunning = !1
        }
        fromTo(r, n, {
            lerp: i = .1,
            duration: o = 1,
            easing: s = h => h,
            onStart: p,
            onUpdate: a
        }) {
            this.from = this.value = r, this.to = n, this.lerp = i, this.duration = o, this.easing = s, this.currentTime = 0, this.isRunning = !0, p ?.(), this.onUpdate = a
        }
    },
    yr = class {
        constructor({
            wrapper: r,
            content: n,
            autoResize: i = !0,
            debounce: o = 250
        } = {}) {
            this.wrapper = r, this.content = n, i && (this.debouncedResize = function (s, p) {
                let a;
                return function () {
                    let h = arguments,
                        u = this;
                    clearTimeout(a), a = setTimeout(function () {
                        s.apply(u, h)
                    }, p)
                }
            }(this.resize, o), this.wrapper === y ? y.addEventListener("resize", this.debouncedResize, !1) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
        }
        destroy() {
            this.wrapperResizeObserver ?.disconnect(), this.contentResizeObserver ?.disconnect(), y.removeEventListener("resize", this.debouncedResize, !1)
        }
        resize = () => {
            this.onWrapperResize(), this.onContentResize()
        };
        onWrapperResize = () => {
            this.wrapper === y ? (this.width = y.innerWidth, this.height = y.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight)
        };
        onContentResize = () => {
            this.wrapper === y ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth)
        };
        get limit() {
            return {
                x: this.scrollWidth - this.width,
                y: this.scrollHeight - this.height
            }
        }
    },
    Ht = class {
        constructor() {
            this.events = {}
        }
        emit(r, ...n) {
            let i = this.events[r] || [];
            for (let o = 0, s = i.length; o < s; o++) i[o](...n)
        }
        on(r, n) {
            return this.events[r] ?.push(n) || (this.events[r] = [n]), () => {
                this.events[r] = this.events[r] ?.filter(i => n !== i)
            }
        }
        off(r, n) {
            this.events[r] = this.events[r] ?.filter(i => n !== i)
        }
        destroy() {
            this.events = {}
        }
    },
    la = 100 / 6,
    wr = class {
        constructor(r, {
            wheelMultiplier: n = 1,
            touchMultiplier: i = 1
        }) {
            this.element = r, this.wheelMultiplier = n, this.touchMultiplier = i, this.touchStart = {
                x: null,
                y: null
            }, this.emitter = new Ht, y.addEventListener("resize", this.onWindowResize, !1), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, {
                passive: !1
            }), this.element.addEventListener("touchstart", this.onTouchStart, {
                passive: !1
            }), this.element.addEventListener("touchmove", this.onTouchMove, {
                passive: !1
            }), this.element.addEventListener("touchend", this.onTouchEnd, {
                passive: !1
            })
        }
        on(r, n) {
            return this.emitter.on(r, n)
        }
        destroy() {
            this.emitter.destroy(), y.removeEventListener("resize", this.onWindowResize, !1), this.element.removeEventListener("wheel", this.onWheel, {
                passive: !1
            }), this.element.removeEventListener("touchstart", this.onTouchStart, {
                passive: !1
            }), this.element.removeEventListener("touchmove", this.onTouchMove, {
                passive: !1
            }), this.element.removeEventListener("touchend", this.onTouchEnd, {
                passive: !1
            })
        }
        onTouchStart = r => {
            let {
                clientX: n,
                clientY: i
            } = r.targetTouches ? r.targetTouches[0] : r;
            this.touchStart.x = n, this.touchStart.y = i, this.lastDelta = {
                x: 0,
                y: 0
            }, this.emitter.emit("scroll", {
                deltaX: 0,
                deltaY: 0,
                event: r
            })
        };
        onTouchMove = r => {
            let {
                clientX: n,
                clientY: i
            } = r.targetTouches ? r.targetTouches[0] : r, o = -(n - this.touchStart.x) * this.touchMultiplier, s = -(i - this.touchStart.y) * this.touchMultiplier;
            this.touchStart.x = n, this.touchStart.y = i, this.lastDelta = {
                x: o,
                y: s
            }, this.emitter.emit("scroll", {
                deltaX: o,
                deltaY: s,
                event: r
            })
        };
        onTouchEnd = r => {
            this.emitter.emit("scroll", {
                deltaX: this.lastDelta.x,
                deltaY: this.lastDelta.y,
                event: r
            })
        };
        onWheel = r => {
            let {
                deltaX: n,
                deltaY: i,
                deltaMode: o
            } = r;
            n *= o === 1 ? la : o === 2 ? this.windowWidth : 1, i *= o === 1 ? la : o === 2 ? this.windowHeight : 1, n *= this.wheelMultiplier, i *= this.wheelMultiplier, this.emitter.emit("scroll", {
                deltaX: n,
                deltaY: i,
                event: r
            })
        };
        onWindowResize = () => {
            this.windowWidth = y.innerWidth, this.windowHeight = y.innerHeight
        }
    },
    Pt = class {
        constructor({
            wrapper: r = y,
            content: n = document.documentElement,
            wheelEventsTarget: i = r,
            eventsTarget: o = i,
            smoothWheel: s = !0,
            syncTouch: p = !1,
            syncTouchLerp: a = .075,
            touchInertiaMultiplier: h = 35,
            duration: u,
            easing: g = E => Math.min(1, 1.001 - Math.pow(2, -10 * E)),
            lerp: m = !u && .1,
            infinite: S = !1,
            orientation: l = "vertical",
            gestureOrientation: I = "vertical",
            touchMultiplier: P = 1,
            wheelMultiplier: V = 1,
            autoResize: N = !0,
            __experimental__naiveDimensions: T = !1
        } = {}) {
            this.__isSmooth = !1, this.__isScrolling = !1, this.__isStopped = !1, this.__isLocked = !1, this.onVirtualScroll = ({
                deltaX: E,
                deltaY: k,
                event: U
            }) => {
                if (U.ctrlKey) return;
                let _ = U.type.includes("touch"),
                    x = U.type.includes("wheel");
                if (this.options.syncTouch && _ && U.type === "touchstart" && !this.isStopped && !this.isLocked) return void this.reset();
                let R = E === 0 && k === 0,
                    Y = this.options.gestureOrientation === "vertical" && k === 0 || this.options.gestureOrientation === "horizontal" && E === 0;
                if (R || Y) return;
                let D = U.composedPath();
                if (D = D.slice(0, D.indexOf(this.rootElement)), D.find(G => {
                        var ce, ne, L, W, fe;
                        return ((ce = G.hasAttribute) === null || ce === void 0 ? void 0 : ce.call(G, "data-lenis-prevent")) || _ && ((ne = G.hasAttribute) === null || ne === void 0 ? void 0 : ne.call(G, "data-lenis-prevent-touch")) || x && ((L = G.hasAttribute) === null || L === void 0 ? void 0 : L.call(G, "data-lenis-prevent-wheel")) || ((W = G.classList) === null || W === void 0 ? void 0 : W.contains("lenis")) && !(!((fe = G.classList) === null || fe === void 0) && fe.contains("lenis-stopped"))
                    })) return;
                if (this.isStopped || this.isLocked) return void U.preventDefault();
                if (this.isSmooth = this.options.syncTouch && _ || this.options.smoothWheel && x, !this.isSmooth) return this.isScrolling = !1, void this.animate.stop();
                U.preventDefault();
                let z = k;
                this.options.gestureOrientation === "both" ? z = Math.abs(k) > Math.abs(E) ? k : E : this.options.gestureOrientation === "horizontal" && (z = E);
                let j = _ && this.options.syncTouch,
                    ae = _ && U.type === "touchend" && Math.abs(z) > 5;
                ae && (z = this.velocity * this.options.touchInertiaMultiplier), this.scrollTo(this.targetScroll + z, Object.assign({
                    programmatic: !1
                }, j ? {
                    lerp: ae ? this.options.syncTouchLerp : 1
                } : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing
                }))
            }, this.onNativeScroll = () => {
                if (!this.__preventNextScrollEvent && !this.isScrolling) {
                    let E = this.animatedScroll;
                    this.animatedScroll = this.targetScroll = this.actualScroll, this.velocity = 0, this.direction = Math.sign(this.animatedScroll - E), this.emit()
                }
            }, y.lenisVersion = "1.0.42", r !== document.documentElement && r !== document.body || (r = y), this.options = {
                wrapper: r,
                content: n,
                wheelEventsTarget: i,
                eventsTarget: o,
                smoothWheel: s,
                syncTouch: p,
                syncTouchLerp: a,
                touchInertiaMultiplier: h,
                duration: u,
                easing: g,
                lerp: m,
                infinite: S,
                gestureOrientation: I,
                orientation: l,
                touchMultiplier: P,
                wheelMultiplier: V,
                autoResize: N,
                __experimental__naiveDimensions: T
            }, this.animate = new Cr, this.emitter = new Ht, this.dimensions = new yr({
                wrapper: r,
                content: n,
                autoResize: N
            }), this.toggleClassName("lenis", !0), this.velocity = 0, this.isLocked = !1, this.isStopped = !1, this.isSmooth = p || s, this.isScrolling = !1, this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll, !1), this.virtualScroll = new wr(o, {
                touchMultiplier: P,
                wheelMultiplier: V
            }), this.virtualScroll.on("scroll", this.onVirtualScroll)
        }
        destroy() {
            this.emitter.destroy(), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll, !1), this.virtualScroll.destroy(), this.dimensions.destroy(), this.toggleClassName("lenis", !1), this.toggleClassName("lenis-smooth", !1), this.toggleClassName("lenis-scrolling", !1), this.toggleClassName("lenis-stopped", !1), this.toggleClassName("lenis-locked", !1)
        }
        on(r, n) {
            return this.emitter.on(r, n)
        }
        off(r, n) {
            return this.emitter.off(r, n)
        }
        setScroll(r) {
            this.isHorizontal ? this.rootElement.scrollLeft = r : this.rootElement.scrollTop = r
        }
        resize() {
            this.dimensions.resize()
        }
        emit() {
            this.emitter.emit("scroll", this)
        }
        reset() {
            this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.velocity = 0, this.animate.stop()
        }
        start() {
            this.isStopped && (this.isStopped = !1, this.reset())
        }
        stop() {
            this.isStopped || (this.isStopped = !0, this.animate.stop(), this.reset())
        }
        raf(r) {
            let n = r - (this.time || r);
            this.time = r, this.animate.advance(.001 * n)
        }
        scrollTo(r, {
            offset: n = 0,
            immediate: i = !1,
            lock: o = !1,
            duration: s = this.options.duration,
            easing: p = this.options.easing,
            lerp: a = !s && this.options.lerp,
            onComplete: h,
            force: u = !1,
            programmatic: g = !0
        } = {}) {
            if (!this.isStopped && !this.isLocked || u) {
                if (["top", "left", "start"].includes(r)) r = 0;
                else if (["bottom", "right", "end"].includes(r)) r = this.limit;
                else {
                    let m;
                    if (typeof r == "string" ? m = document.querySelector(r) : r ?.nodeType && (m = r), m) {
                        if (this.options.wrapper !== y) {
                            let l = this.options.wrapper.getBoundingClientRect();
                            n -= this.isHorizontal ? l.left : l.top
                        }
                        let S = m.getBoundingClientRect();
                        r = (this.isHorizontal ? S.left : S.top) + this.animatedScroll
                    }
                }
                if (typeof r == "number") {
                    if (r += n, r = Math.round(r), this.options.infinite ? g && (this.targetScroll = this.animatedScroll = this.scroll) : r = ca(0, r, this.limit), i) return this.animatedScroll = this.targetScroll = r, this.setScroll(this.scroll), this.reset(), void(h == null || h(this));
                    if (!g) {
                        if (r === this.targetScroll) return;
                        this.targetScroll = r
                    }
                    this.animate.fromTo(this.animatedScroll, r, {
                        duration: s,
                        easing: p,
                        lerp: a,
                        onStart: () => {
                            o && (this.isLocked = !0), this.isScrolling = !0
                        },
                        onUpdate: (m, S) => {
                            this.isScrolling = !0, this.velocity = m - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = m, this.setScroll(this.scroll), g && (this.targetScroll = m), S || this.emit(), S && (this.reset(), this.emit(), h ?.(this), this.__preventNextScrollEvent = !0, requestAnimationFrame(() => {
                                delete this.__preventNextScrollEvent
                            }))
                        }
                    })
                }
            }
        }
        get rootElement() {
            return this.options.wrapper === y ? document.documentElement : this.options.wrapper
        }
        get limit() {
            return this.options.__experimental__naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
        }
        get isHorizontal() {
            return this.options.orientation === "horizontal"
        }
        get actualScroll() {
            return this.isHorizontal ? this.rootElement.scrollLeft : this.rootElement.scrollTop
        }
        get scroll() {
            return this.options.infinite ? (r = this.animatedScroll, n = this.limit, (r % n + n) % n) : this.animatedScroll;
            var r, n
        }
        get progress() {
            return this.limit === 0 ? 1 : this.scroll / this.limit
        }
        get isSmooth() {
            return this.__isSmooth
        }
        set isSmooth(r) {
            this.__isSmooth !== r && (this.__isSmooth = r, this.toggleClassName("lenis-smooth", r))
        }
        get isScrolling() {
            return this.__isScrolling
        }
        set isScrolling(r) {
            this.__isScrolling !== r && (this.__isScrolling = r, this.toggleClassName("lenis-scrolling", r))
        }
        get isStopped() {
            return this.__isStopped
        }
        set isStopped(r) {
            this.__isStopped !== r && (this.__isStopped = r, this.toggleClassName("lenis-stopped", r))
        }
        get isLocked() {
            return this.__isLocked
        }
        set isLocked(r) {
            this.__isLocked !== r && (this.__isLocked = r, this.toggleClassName("lenis-locked", r))
        }
        get className() {
            let r = "lenis";
            return this.isStopped && (r += " lenis-stopped"), this.isLocked && (r += " lenis-locked"), this.isScrolling && (r += " lenis-scrolling"), this.isSmooth && (r += " lenis-smooth"), r
        }
        toggleClassName(r, n) {
            this.rootElement.classList.toggle(r, n), this.emitter.emit("className change", this)
        }
    };

function tt(t) {
    let {
        intensity: r
    } = t, n = M(null);
    return B(() => {
        n.current && n.current.scrollTo(0, {
            immediate: !0
        })
    }, [n]), B(() => {
        let i = document.getElementById("overlay");
        if (i) {
            let o = (a, h) => {
                    for (let u of a)
                        if (u.type === "childList" && i.children.length > 0) {
                            let m = document.documentElement;
                            y.getComputedStyle(m).getPropertyValue("overflow") === "hidden" && i.setAttribute("data-lenis-prevent", "true")
                        }
                },
                s = new MutationObserver(o),
                p = {
                    childList: !0
                };
            return s.observe(i, p), () => s.disconnect()
        }
    }, []), B(() => {
        let i = document.getElementsByTagName("*");
        for (let o = 0; o < i.length; o++) {
            let s = i[o];
            y.getComputedStyle(s).getPropertyValue("overflow") === "auto" && s.setAttribute("data-lenis-prevent", "true")
        }
    }, []), B(() => {
        n.current = new Pt({
            duration: r / 10
        });
        let i = o => {
            n.current && (n.current.raf(o), requestAnimationFrame(i))
        };
        return requestAnimationFrame(i), () => {
            n.current && (n.current.destroy(), n.current = null)
        }
    }, []), B(() => {
        let i = document.createElement("style");
        return i.textContent = `
html.lenis {
height: auto;
}
.lenis.lenis-smooth {

scroll-behavior: auto !important;
}
.lenis.lenis-smooth [data-lenis-prevent] {

overscroll-behavior: contain;
}
.lenis.lenis-stopped {

overflow: hidden;
}
.lenis.lenis-scrolling iframe {

pointer-events: none;
}
`, document.head.appendChild(i), () => {
            document.head.removeChild(i)
        }
    }, []), B(() => {
        let i = [...document.querySelectorAll("a[href]")],
            o = (s, p) => {
                s.preventDefault(), n.current.scrollTo(p)
            };
        return i.filter(s => s.href.includes("#")).forEach(s => {
            let p = `#${s.href.split("#").pop()}`;
            s.addEventListener("click", a => o(a, p))
        }), () => {
            i.filter(s => s.href.includes("#")).forEach(s => {
                s.removeEventListener("click", o)
            })
        }
    }, [n]), e(at, {})
}
tt.displayName = "Smooth Scroll";
te(tt, {
    intensity: {
        title: "Intensity",
        type: f.Number,
        defaultValue: 10
    }
});
var E1 = {
        UM5h9_70b: {
            hover: !0
        }
    },
    I1 = "framer-oQEJE",
    k1 = {
        UM5h9_70b: "framer-v-1vigy06"
    };

function pa(t, ...r) {
    let n = {};
    return r ?.forEach(i => i && Object.assign(n, t[i])), n
}
var S1 = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    U1 = ({
        value: t,
        children: r
    }) => {
        let n = _e(K),
            i = t ?? n.transition,
            o = q(() => ({
                ...n,
                transition: i
            }), [JSON.stringify(i)]);
        return e(K.Provider, {
            value: o,
            children: r
        })
    },
    T1 = C(d),
    M1 = ({
        height: t,
        id: r,
        link: n,
        width: i,
        ...o
    }) => ({
        ...o,
        xiGsyNi6Q: n ?? o.xiGsyNi6Q
    }),
    z1 = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    L1 = me(function (t, r) {
        let {
            activeLocale: n,
            setLocale: i
        } = he(), {
            style: o,
            className: s,
            layoutId: p,
            variant: a,
            xiGsyNi6Q: h,
            ...u
        } = M1(t), {
            baseVariant: g,
            classNames: m,
            clearLoadingGesture: S,
            gestureHandlers: l,
            gestureVariant: I,
            isLoading: P,
            setGestureState: V,
            setVariant: N,
            variants: T
        } = Ie({
            defaultVariant: "UM5h9_70b",
            enabledGestures: E1,
            variant: a,
            variantClassNames: k1
        }), E = z1(t, T), k = M(null), U = de(), _ = [], x = ue();
        return e(ee, {
            id: p ?? U,
            children: e(T1, {
                animate: T,
                initial: !1,
                children: e(U1, {
                    value: S1,
                    children: e(se, {
                        href: h,
                        openInNewTab: !0,
                        children: e(C.a, {
                            ...u,
                            ...l,
                            className: `${pe(I1,..._,"framer-1vigy06",s,m)} framer-1vruz0d`,
                            "data-framer-name": "Variant 1",
                            layoutDependency: E,
                            layoutId: "UM5h9_70b",
                            ref: r ?? k,
                            style: {
                                ...o
                            },
                            ...pa({
                                "UM5h9_70b-hover": {
                                    "data-framer-name": void 0
                                }
                            }, g, I),
                            children: e(C.div, {
                                className: "framer-1vagi1",
                                layoutDependency: E,
                                layoutId: "YAaxopdbi",
                                style: {
                                    scale: 1
                                },
                                variants: {
                                    "UM5h9_70b-hover": {
                                        scale: 1.2
                                    }
                                },
                                children: e(J, {
                                    className: "framer-1ro8kof",
                                    "data-framer-name": "Container",
                                    layout: "position",
                                    layoutDependency: E,
                                    layoutId: "wpUEjZyD5",
                                    opacity: 1,
                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 61 61"><g transform="translate(2.078 2.369)" id="ss11214130848_1"><path d="M 0 56 L 0 0 L 56 0 L 56 56 Z" fill="transparent"></path><path d="M 1.386 19.59 C 1.059 10.224 8.387 2.366 17.753 2.039 L 36.409 1.387 C 45.775 1.06 53.633 8.388 53.96 17.754 L 54.612 36.41 C 54.939 45.776 47.611 53.634 38.245 53.961 L 19.589 54.613 C 10.223 54.94 2.365 47.612 2.038 38.246 Z" fill="rgb(219,255,219)"></path><path d="M 35.698 16.251 L 39.6 16.251 L 31.075 26.323 L 41.105 40.025 L 33.252 40.025 L 27.102 31.714 L 20.063 40.025 L 16.159 40.025 L 25.278 29.252 L 15.656 16.252 L 23.709 16.252 L 29.268 23.849 Z M 34.329 37.612 L 36.491 37.612 L 22.534 18.538 L 20.214 18.538 Z" fill="rgb(0,0,0)"></path></g></svg>',
                                    svgContentId: 11214130848,
                                    withExternalLayout: !0,
                                    ...pa({
                                        "UM5h9_70b-hover": {
                                            svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 61 61"><g transform="translate(2.078 2.369)" id="ss11720962865_1"><path d="M 0 56 L 0 0 L 56 0 L 56 56 Z" fill="transparent"></path><path d="M 1.386 19.59 C 1.059 10.224 8.387 2.366 17.753 2.039 L 36.409 1.387 C 45.775 1.06 53.633 8.388 53.96 17.754 L 54.612 36.41 C 54.939 45.776 47.611 53.634 38.245 53.961 L 19.589 54.613 C 10.223 54.94 2.365 47.612 2.038 38.246 Z" fill="rgb(255, 255, 255)"></path><path d="M 35.698 16.251 L 39.6 16.251 L 31.075 26.323 L 41.105 40.025 L 33.252 40.025 L 27.102 31.714 L 20.063 40.025 L 16.159 40.025 L 25.278 29.252 L 15.656 16.252 L 23.709 16.252 L 29.268 23.849 Z M 34.329 37.612 L 36.491 37.612 L 22.534 18.538 L 20.214 18.538 Z" fill="rgb(0,0,0)"></path></g></svg>',
                                            svgContentId: 11720962865
                                        }
                                    }, g, I)
                                })
                            })
                        })
                    })
                })
            })
        })
    }),
    R1 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-oQEJE.framer-1vruz0d, .framer-oQEJE .framer-1vruz0d { display: block; }", ".framer-oQEJE.framer-1vigy06 { cursor: pointer; height: 61px; overflow: hidden; position: relative; text-decoration: none; width: 61px; }", ".framer-oQEJE .framer-1vagi1 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 61px); left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }", ".framer-oQEJE .framer-1ro8kof { flex: none; height: 61px; left: calc(49.18032786885248% - 61px / 2); position: absolute; top: calc(49.18032786885248% - 61px / 2); width: 61px; }", ".framer-oQEJE.framer-v-1vigy06.hover.framer-1vigy06 { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 68px); overflow: visible; width: 68px; }", ".framer-oQEJE.framer-v-1vigy06.hover .framer-1vagi1 { bottom: var(--framer-aspect-ratio-supported, 0px); height: 61px; }"],
    ht = re(L1, R1, "framer-oQEJE"),
    br = ht;
ht.displayName = "Container";
ht.defaultProps = {
    height: 61,
    width: 61
};
te(ht, {
    xiGsyNi6Q: {
        title: "Link",
        type: f.Link
    }
});
ge(ht, [{
    explicitInter: !0,
    fonts: []
}], {
    supportsExplicitInterCodegen: !0
});
var F1 = {
        E34_AGCYF: {
            hover: !0
        }
    },
    H1 = "framer-7EL26",
    P1 = {
        E34_AGCYF: "framer-v-bgiiia"
    };

function fa(t, ...r) {
    let n = {};
    return r ?.forEach(i => i && Object.assign(n, t[i])), n
}
var N1 = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    V1 = ({
        value: t,
        children: r
    }) => {
        let n = _e(K),
            i = t ?? n.transition,
            o = q(() => ({
                ...n,
                transition: i
            }), [JSON.stringify(i)]);
        return e(K.Provider, {
            value: o,
            children: r
        })
    },
    Z1 = C(d),
    B1 = ({
        height: t,
        id: r,
        link: n,
        width: i,
        ...o
    }) => ({
        ...o,
        mqoNAA6Ye: n ?? o.mqoNAA6Ye
    }),
    O1 = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    A1 = me(function (t, r) {
        let {
            activeLocale: n,
            setLocale: i
        } = he(), {
            style: o,
            className: s,
            layoutId: p,
            variant: a,
            mqoNAA6Ye: h,
            ...u
        } = B1(t), {
            baseVariant: g,
            classNames: m,
            clearLoadingGesture: S,
            gestureHandlers: l,
            gestureVariant: I,
            isLoading: P,
            setGestureState: V,
            setVariant: N,
            variants: T
        } = Ie({
            defaultVariant: "E34_AGCYF",
            enabledGestures: F1,
            variant: a,
            variantClassNames: P1
        }), E = O1(t, T), k = M(null), U = de(), _ = [], x = ue();
        return e(ee, {
            id: p ?? U,
            children: e(Z1, {
                animate: T,
                initial: !1,
                children: e(V1, {
                    value: N1,
                    children: e(se, {
                        href: h,
                        openInNewTab: !0,
                        children: e(C.a, {
                            ...u,
                            ...l,
                            className: `${pe(H1,..._,"framer-bgiiia",s,m)} framer-frf263`,
                            "data-framer-name": "Variant 1",
                            layoutDependency: E,
                            layoutId: "E34_AGCYF",
                            ref: r ?? k,
                            style: {
                                ...o
                            },
                            ...fa({
                                "E34_AGCYF-hover": {
                                    "data-framer-name": void 0
                                }
                            }, g, I),
                            children: e(C.div, {
                                className: "framer-1uyfw6j",
                                layoutDependency: E,
                                layoutId: "NpR6J0nFC",
                                style: {
                                    scale: 1
                                },
                                variants: {
                                    "E34_AGCYF-hover": {
                                        scale: 1.2
                                    }
                                },
                                children: e(J, {
                                    className: "framer-1yfu1j2",
                                    "data-framer-name": "Container",
                                    layout: "position",
                                    layoutDependency: E,
                                    layoutId: "Ifzglm9ne",
                                    opacity: 1,
                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 61 61"><g transform="translate(4.078 3.369)" id="ss9996915246_1"><path d="M 0 54 L 0 0 L 54 0 L 54 54 Z" fill="transparent"></path><path d="M 1.998 17.684 C 2.324 8.37 10.138 1.083 19.452 1.408 L 36.317 1.997 C 45.631 2.323 52.918 10.137 52.593 19.451 L 52.004 36.316 C 51.678 45.63 43.864 52.917 34.55 52.592 L 17.685 52.003 C 8.371 51.677 1.084 43.863 1.409 34.549 Z" fill="rgb(219,255,219)"></path><path d="M 39.141 17.171 C 39.201 16.808 39.163 16.436 39.029 16.093 C 38.896 15.75 38.674 15.449 38.385 15.222 C 38.096 14.994 37.751 14.848 37.387 14.799 C 37.023 14.75 36.651 14.799 36.313 14.942 L 12.867 24.814 C 11.233 25.502 11.149 27.866 12.867 28.579 C 14.568 29.288 16.294 29.937 18.041 30.523 C 19.643 31.052 21.389 31.542 22.789 31.68 C 23.172 32.138 23.653 32.58 24.144 32.983 C 24.894 33.6 25.797 34.235 26.729 34.843 C 28.596 36.064 30.667 37.231 32.063 37.99 C 33.732 38.895 35.212 39.309 36.029 36.034 Z M 15.496 26.683 L 36.231 17.952 L 33.328 35.556 C 31.958 34.812 29.985 33.697 28.227 32.548 C 27.417 32.028 26.635 31.466 25.884 30.863 C 25.683 30.699 25.489 30.528 25.3 30.35 L 30.731 24.921 C 30.988 24.664 31.133 24.315 31.133 23.951 C 31.133 23.588 30.989 23.239 30.731 22.981 C 30.474 22.724 30.126 22.58 29.762 22.579 C 29.398 22.579 29.049 22.724 28.792 22.981 L 22.845 28.927 C 21.839 28.798 20.438 28.425 18.9 27.918 C 17.754 27.537 16.62 27.124 15.496 26.681 Z" fill="rgb(0,0,0)"></path></g></svg>',
                                    svgContentId: 9996915246,
                                    withExternalLayout: !0,
                                    ...fa({
                                        "E34_AGCYF-hover": {
                                            svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 61 61"><g transform="translate(4.078 3.369)" id="ss9556774120_1"><path d="M 0 54 L 0 0 L 54 0 L 54 54 Z" fill="transparent"></path><path d="M 1.998 17.684 C 2.324 8.37 10.138 1.083 19.452 1.408 L 36.317 1.997 C 45.631 2.323 52.918 10.137 52.593 19.451 L 52.004 36.316 C 51.678 45.63 43.864 52.917 34.55 52.592 L 17.685 52.003 C 8.371 51.677 1.084 43.863 1.409 34.549 Z" fill="rgb(255, 255, 255)"></path><path d="M 39.141 17.171 C 39.201 16.808 39.163 16.436 39.029 16.093 C 38.896 15.75 38.674 15.449 38.385 15.222 C 38.096 14.994 37.751 14.848 37.387 14.799 C 37.023 14.75 36.651 14.799 36.313 14.942 L 12.867 24.814 C 11.233 25.502 11.149 27.866 12.867 28.579 C 14.568 29.288 16.294 29.937 18.041 30.523 C 19.643 31.052 21.389 31.542 22.789 31.68 C 23.172 32.138 23.653 32.58 24.144 32.983 C 24.894 33.6 25.797 34.235 26.729 34.843 C 28.596 36.064 30.667 37.231 32.063 37.99 C 33.732 38.895 35.212 39.309 36.029 36.034 Z M 15.496 26.683 L 36.231 17.952 L 33.328 35.556 C 31.958 34.812 29.985 33.697 28.227 32.548 C 27.417 32.028 26.635 31.466 25.884 30.863 C 25.683 30.699 25.489 30.528 25.3 30.35 L 30.731 24.921 C 30.988 24.664 31.133 24.315 31.133 23.951 C 31.133 23.588 30.989 23.239 30.731 22.981 C 30.474 22.724 30.126 22.58 29.762 22.579 C 29.398 22.579 29.049 22.724 28.792 22.981 L 22.845 28.927 C 21.839 28.798 20.438 28.425 18.9 27.918 C 17.754 27.537 16.62 27.124 15.496 26.681 Z" fill="rgb(0,0,0)"></path></g></svg>',
                                            svgContentId: 9556774120
                                        }
                                    }, g, I)
                                })
                            })
                        })
                    })
                })
            })
        })
    }),
    j1 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-7EL26.framer-frf263, .framer-7EL26 .framer-frf263 { display: block; }", ".framer-7EL26.framer-bgiiia { cursor: pointer; height: 61px; overflow: visible; position: relative; text-decoration: none; width: 61px; }", ".framer-7EL26 .framer-1uyfw6j { bottom: 0px; flex: none; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }", ".framer-7EL26 .framer-1yfu1j2 { flex: none; height: 61px; left: calc(49.18032786885248% - 61px / 2); position: absolute; top: calc(49.18032786885248% - 61px / 2); width: 61px; }", ".framer-7EL26.framer-v-bgiiia.hover.framer-bgiiia { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 68px); width: 68px; }"],
    ut = re(A1, j1, "framer-7EL26"),
    vr = ut;
ut.displayName = "telegram";
ut.defaultProps = {
    height: 61,
    width: 61
};
te(ut, {
    mqoNAA6Ye: {
        title: "Link",
        type: f.Link
    }
});
ge(ut, [{
    explicitInter: !0,
    fonts: []
}], {
    supportsExplicitInterCodegen: !0
});
var W1 = {
        BiEAgDNIL: {
            hover: !0
        }
    },
    Y1 = "framer-pU7gB",
    J1 = {
        BiEAgDNIL: "framer-v-1rq4rf0"
    };

function _r(t, ...r) {
    let n = {};
    return r ?.forEach(i => i && Object.assign(n, t[i])), n
}
var X1 = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    D1 = (t, r) => `translate(-50%, -50%) ${r}`,
    Q1 = ({
        value: t,
        children: r
    }) => {
        let n = _e(K),
            i = t ?? n.transition,
            o = q(() => ({
                ...n,
                transition: i
            }), [JSON.stringify(i)]);
        return e(K.Provider, {
            value: o,
            children: r
        })
    },
    G1 = C.create(d),
    q1 = ({
        click: t,
        height: r,
        id: n,
        link: i,
        width: o,
        ...s
    }) => ({
        ...s,
        dnofhh7Jo: i ?? s.dnofhh7Jo,
        qwzqDqjWI: t ?? s.qwzqDqjWI
    }),
    K1 = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    $1 = me(function (t, r) {
        let {
            activeLocale: n,
            setLocale: i
        } = he(), {
            style: o,
            className: s,
            layoutId: p,
            variant: a,
            dnofhh7Jo: h,
            qwzqDqjWI: u,
            ...g
        } = q1(t), {
            baseVariant: m,
            classNames: S,
            clearLoadingGesture: l,
            gestureHandlers: I,
            gestureVariant: P,
            isLoading: V,
            setGestureState: N,
            setVariant: T,
            variants: E
        } = Ie({
            defaultVariant: "BiEAgDNIL",
            enabledGestures: W1,
            variant: a,
            variantClassNames: J1
        }), k = K1(t, E), {
            activeVariantCallback: U,
            delay: _
        } = Ut(m), x = U(async (...j) => {
            if (N({
                    isPressed: !1
                }), u && await u(...j) === !1) return !1
        }), R = M(null), Y = de(), D = [], z = ue();
        return e(ee, {
            id: p ?? Y,
            children: e(G1, {
                animate: E,
                initial: !1,
                children: e(Q1, {
                    value: X1,
                    children: e(se, {
                        href: h,
                        nodeId: "BiEAgDNIL",
                        openInNewTab: !0,
                        children: e(C.a, {
                            ...g,
                            ...I,
                            className: `${pe(Y1,...D,"framer-1rq4rf0",s,S)} framer-60dvcf`,
                            "data-framer-name": "Variant 1",
                            "data-highlight": !0,
                            layoutDependency: k,
                            layoutId: "BiEAgDNIL",
                            onTap: x,
                            ref: r ?? R,
                            style: {
                                ...o
                            },
                            ..._r({
                                "BiEAgDNIL-hover": {
                                    "data-framer-name": void 0
                                }
                            }, m, P),
                            children: v(C.div, {
                                className: "framer-x20kns",
                                layoutDependency: k,
                                layoutId: "MzIdBJegJ",
                                style: {
                                    scale: 1
                                },
                                variants: {
                                    "BiEAgDNIL-hover": {
                                        scale: 1.2
                                    }
                                },
                                children: [e(J, {
                                    className: "framer-mrd0aa",
                                    "data-framer-name": "image",
                                    layout: "position",
                                    layoutDependency: k,
                                    layoutId: "aMirleWqC",
                                    opacity: 1,
                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 53 53"><g transform="translate(0.078 0.369)" id="ss12627396442_1"><path d="M 0 52 L 0 0 L 52 0 L 52 52 Z" fill="transparent"></path><path d="M 0 16.26 C 0 7.28 7.28 0 16.26 0 L 35.74 0 C 44.72 0 52 7.28 52 16.26 L 52 35.74 C 52 44.72 44.72 52 35.74 52 L 16.26 52 C 7.28 52 0 44.72 0 35.74 Z" fill="rgb(219,255,219)"></path></g></svg>',
                                    svgContentId: 12627396442,
                                    withExternalLayout: !0,
                                    ..._r({
                                        "BiEAgDNIL-hover": {
                                            svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 53 53"><g transform="translate(0.078 0.369)" id="ss8818311452_1"><path d="M 0 52 L 0 0 L 52 0 L 52 52 Z" fill="transparent"></path><path d="M 0 16.26 C 0 7.28 7.28 0 16.26 0 L 35.74 0 C 44.72 0 52 7.28 52 16.26 L 52 35.74 C 52 44.72 44.72 52 35.74 52 L 16.26 52 C 7.28 52 0 44.72 0 35.74 Z" fill="rgb(255, 255, 255)"></path></g></svg>',
                                            svgContentId: 8818311452
                                        }
                                    }, m, P)
                                }), e(X, {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        intrinsicHeight: 409.6,
                                        intrinsicWidth: 409.6,
                                        loading: c((z ?.y || 0) + ((z ?.height || 61) * .5081967213114756 - 26.5) + 14.00000000000001),
                                        pixelHeight: 512,
                                        pixelWidth: 512,
                                        src: "/framerusercontent.com/images/2bP7unkPnFTal7POqqDzXLPHFPg.png"
                                    },
                                    className: "framer-1ktjvoz",
                                    "data-framer-name": "Image",
                                    layoutDependency: k,
                                    layoutId: "dXDsxwqdW",
                                    transformTemplate: D1,
                                    ..._r({
                                        "BiEAgDNIL-hover": {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                intrinsicHeight: 409.6,
                                                intrinsicWidth: 409.6,
                                                loading: c((z ?.y || 0) + ((z ?.height || 68) * .5000000000000002 - 26.5) + 14.00000000000001),
                                                pixelHeight: 512,
                                                pixelWidth: 512,
                                                src: "/framerusercontent.com/images/2bP7unkPnFTal7POqqDzXLPHFPg.png"
                                            }
                                        }
                                    }, m, P)
                                })]
                            })
                        })
                    })
                })
            })
        })
    }),
    en = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-pU7gB.framer-60dvcf, .framer-pU7gB .framer-60dvcf { display: block; }", ".framer-pU7gB.framer-1rq4rf0 { cursor: pointer; height: 61px; overflow: visible; position: relative; text-decoration: none; width: 61px; }", ".framer-pU7gB .framer-x20kns { flex: none; height: 53px; left: calc(49.18032786885248% - 53px / 2); overflow: visible; position: absolute; top: calc(50.81967213114756% - 53px / 2); width: 53px; }", ".framer-pU7gB .framer-mrd0aa { flex: none; height: 53px; left: calc(49.056603773584925% - 53px / 2); position: absolute; top: calc(49.056603773584925% - 53px / 2); width: 53px; }", ".framer-pU7gB .framer-1ktjvoz { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 26px); left: 51%; overflow: visible; position: absolute; top: 51%; width: 26px; }", ".framer-pU7gB.framer-v-1rq4rf0.hover.framer-1rq4rf0 { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 68px); width: 68px; }", ".framer-pU7gB.framer-v-1rq4rf0.hover .framer-x20kns { left: calc(50.00000000000002% - 53px / 2); top: calc(50.00000000000002% - 53px / 2); }"],
    gt = re($1, en, "framer-pU7gB"),
    Er = gt;
gt.displayName = "IG";
gt.defaultProps = {
    height: 61,
    width: 61
};
te(gt, {
    dnofhh7Jo: {
        title: "Link",
        type: f.Link
    },
    qwzqDqjWI: {
        title: "Click",
        type: f.EventHandler
    }
});
ge(gt, [{
    explicitInter: !0,
    fonts: []
}], {
    supportsExplicitInterCodegen: !0
});
var tn = {
        zMZT_A7bA: {
            hover: !0
        }
    },
    rn = "framer-7xnUz",
    an = {
        zMZT_A7bA: "framer-v-1n4i6cz"
    };

function nn(t, ...r) {
    let n = {};
    return r ?.forEach(i => i && Object.assign(n, t[i])), n
}
var on = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    sn = (t, r) => `translateX(-50%) ${r}`,
    ln = ({
        value: t,
        children: r
    }) => {
        let n = _e(K),
            i = t ?? n.transition,
            o = q(() => ({
                ...n,
                transition: i
            }), [JSON.stringify(i)]);
        return e(K.Provider, {
            value: o,
            children: r
        })
    },
    cn = C(d),
    pn = ({
        height: t,
        id: r,
        width: n,
        ...i
    }) => ({
        ...i
    }),
    fn = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    mn = me(function (t, r) {
        let {
            activeLocale: n,
            setLocale: i
        } = he(), {
            style: o,
            className: s,
            layoutId: p,
            variant: a,
            ...h
        } = pn(t), {
            baseVariant: u,
            classNames: g,
            clearLoadingGesture: m,
            gestureHandlers: S,
            gestureVariant: l,
            isLoading: I,
            setGestureState: P,
            setVariant: V,
            variants: N
        } = Ie({
            defaultVariant: "zMZT_A7bA",
            enabledGestures: tn,
            variant: a,
            variantClassNames: an
        }), T = fn(t, N), E = M(null), k = de(), U = [], _ = ue();
        return e(ee, {
            id: p ?? k,
            children: e(cn, {
                animate: N,
                initial: !1,
                children: e(ln, {
                    value: on,
                    children: v(C.div, {
                        ...h,
                        ...S,
                        className: pe(rn, ...U, "framer-1n4i6cz", s, g),
                        "data-framer-name": "Variant 1",
                        layoutDependency: T,
                        layoutId: "zMZT_A7bA",
                        ref: r ?? E,
                        style: {
                            ...o
                        },
                        ...nn({
                            "zMZT_A7bA-hover": {
                                "data-framer-name": void 0
                            }
                        }, u, l),
                        children: [e(C.div, {
                            className: "framer-1cl981r",
                            "data-framer-name": "Ellipse 5",
                            layoutDependency: T,
                            layoutId: "zjZP99BCl",
                            style: {
                                backgroundColor: "rgb(104, 255, 104)",
                                borderBottomLeftRadius: "100%",
                                borderBottomRightRadius: "100%",
                                borderTopLeftRadius: "100%",
                                borderTopRightRadius: "100%",
                                filter: "blur(17.29237174987793px)",
                                scale: 1,
                                WebkitFilter: "blur(17.29237174987793px)"
                            },
                            variants: {
                                "zMZT_A7bA-hover": {
                                    scale: 1.4
                                }
                            }
                        }), e(se, {
                            href: "https://www.dextools.io/app/en/ether/pool-explorer/0xTBA",
                            children: v(C.a, {
                                className: "framer-15g8jwq framer-1iuo7eb",
                                "data-border": !0,
                                "data-framer-name": "Buttin",
                                layoutDependency: T,
                                layoutId: "pQwLUxHT_",
                                style: {
                                    "--border-bottom-width": "0.8983050584793091px",
                                    "--border-color": "rgb(0, 0, 0)",
                                    "--border-left-width": "0.8983050584793091px",
                                    "--border-right-width": "0.8983050584793091px",
                                    "--border-style": "solid",
                                    "--border-top-width": "0.8983050584793091px",
                                    backgroundColor: "rgb(218, 255, 218)",
                                    borderBottomLeftRadius: 12.58,
                                    borderBottomRightRadius: 12.58,
                                    borderTopLeftRadius: 12.58,
                                    borderTopRightRadius: 12.58,
                                    scale: 1
                                },
                                transformTemplate: sn,
                                variants: {
                                    "zMZT_A7bA-hover": {
                                        backgroundColor: "rgb(255, 255, 255)",
                                        scale: 1.1
                                    }
                                },
                                children: [e(C.div, {
                                    className: "framer-1ml5zoj",
                                    "data-framer-name": "Buttin",
                                    layoutDependency: T,
                                    layoutId: "MRLau27TJ",
                                    style: {
                                        backgroundColor: "rgb(170, 210, 170)",
                                        borderBottomLeftRadius: 11.33,
                                        borderBottomRightRadius: 11.33,
                                        borderTopLeftRadius: 11.33,
                                        borderTopRightRadius: 11.33
                                    },
                                    children: e(X, {
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((_ ?.y || 0) + 0 + (0 + ((_ ?.height || 53) - 0 - 0 - 42.09507369995117) / 2) + 0),
                                            positionX: "center",
                                            positionY: "center",
                                            src: "/framerusercontent.com/images/dextools.svg"
                                        },
                                        className: "framer-1t83x0e",
                                        "data-framer-name": "JENSEN 2",
                                        layoutDependency: T,
                                        layoutId: "CsiYWKmxN"
                                    })
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e(C.p, {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEJvbGQ=",
                                                "--framer-font-family": '"SF Pro Rounded Bold", "SF Pro Rounded Bold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                "--framer-font-size": "21.56px",
                                                "--framer-line-height": "98%",
                                                "--framer-text-alignment": "center"
                                            },
                                            children: "CHART"
                                        })
                                    }),
                                    className: "framer-12cz69q",
                                    "data-framer-name": "Buy $JHH",
                                    fonts: ["CUSTOM;SF Pro Rounded Bold"],
                                    layoutDependency: T,
                                    layoutId: "s0uWri8c_",
                                    style: {
                                        "--framer-paragraph-spacing": "0px"
                                    },
                                    verticalAlignment: "top",
                                    withExternalLayout: !0
                                })]
                            })
                        })]
                    })
                })
            })
        })
    }),
    dn = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-7xnUz.framer-1iuo7eb, .framer-7xnUz .framer-1iuo7eb { display: block; }", ".framer-7xnUz.framer-1n4i6cz { cursor: pointer; height: 53px; overflow: visible; position: relative; width: 203px; }", ".framer-7xnUz .framer-1cl981r { bottom: 4px; flex: none; height: 22px; left: calc(49.75369458128081% - 185px / 2); position: absolute; width: 185px; }", ".framer-7xnUz .framer-15g8jwq { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; justify-content: center; left: 50%; overflow: hidden; padding: 0px 32px 0px 6px; position: absolute; text-decoration: none; top: 0px; width: min-content; will-change: var(--framer-will-change-override, transform); }", ".framer-7xnUz .framer-1ml5zoj { flex: none; height: 42px; overflow: hidden; position: relative; width: 43px; will-change: var(--framer-will-change-override, transform); }", ".framer-7xnUz .framer-1t83x0e { aspect-ratio: 1.18719387663094 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 42px); left: -4px; position: absolute; top: 0px; width: 50px; }", ".framer-7xnUz .framer-12cz69q { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-7xnUz .framer-15g8jwq { gap: 0px; } .framer-7xnUz .framer-15g8jwq > * { margin: 0px; margin-left: calc(20px / 2); margin-right: calc(20px / 2); } .framer-7xnUz .framer-15g8jwq > :first-child { margin-left: 0px; } .framer-7xnUz .framer-15g8jwq > :last-child { margin-right: 0px; } }", '.framer-7xnUz[data-border="true"]::after, .framer-7xnUz [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }'],
    Nt = re(mn, dn, "framer-7xnUz"),
    Ir = Nt;
Nt.displayName = "Buy button";
Nt.defaultProps = {
    height: 53,
    width: 203
};
ge(Nt, [{
    explicitInter: !0,
    fonts: [{
        family: "SF Pro Rounded Bold",
        source: "custom",
        url: "https://framerusercontent.com/assets/2yrnCpSGuWpECxJAQy5BVJTlKg.woff2"
    }]
}], {
    supportsExplicitInterCodegen: !0
});
var hn = ["rUDFowv2K", "n1bwvDG_N"],
    un = "framer-BuUQ1",
    gn = {
        n1bwvDG_N: "framer-v-1donqcq",
        rUDFowv2K: "framer-v-1fu16l5"
    };

function kr(t, ...r) {
    let n = {};
    return r ?.forEach(i => i && Object.assign(n, t[i])), n
}
var xn = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    Cn = ({
        value: t,
        children: r
    }) => {
        let n = _e(K),
            i = t ?? n.transition,
            o = q(() => ({
                ...n,
                transition: i
            }), [JSON.stringify(i)]);
        return e(K.Provider, {
            value: o,
            children: r
        })
    },
    yn = C(d),
    wn = {
        "Variant 1": "rUDFowv2K",
        "Variant 2": "n1bwvDG_N"
    },
    bn = ({
        answer: t,
        height: r,
        id: n,
        question: i,
        width: o,
        ...s
    }) => {
        var p, a, h, u;
        return {
            ...s,
            ucSX_ER9A: (p = t ?? s.ucSX_ER9A) !== null && p !== void 0 ? p : 'Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American  businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of Nvidia. ',
            variant: (h = (a = wn[s.variant]) !== null && a !== void 0 ? a : s.variant) !== null && h !== void 0 ? h : "rUDFowv2K",
            Yyk_TQ5eZ: (u = i ?? s.Yyk_TQ5eZ) !== null && u !== void 0 ? u : "Who is Jen-Hsun $JHH?"
        }
    },
    vn = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    _n = me(function (t, r) {
        let {
            activeLocale: n,
            setLocale: i
        } = he(), {
            style: o,
            className: s,
            layoutId: p,
            variant: a,
            Yyk_TQ5eZ: h,
            ucSX_ER9A: u,
            ...g
        } = bn(t), {
            baseVariant: m,
            classNames: S,
            clearLoadingGesture: l,
            gestureHandlers: I,
            gestureVariant: P,
            isLoading: V,
            setGestureState: N,
            setVariant: T,
            variants: E
        } = Ie({
            cycleOrder: hn,
            defaultVariant: "rUDFowv2K",
            variant: a,
            variantClassNames: gn
        }), k = vn(t, E), {
            activeVariantCallback: U,
            delay: _
        } = Ut(m), x = U(async (...ae) => {
            T("n1bwvDG_N")
        }), R = U(async (...ae) => {
            T("rUDFowv2K")
        }), Y = M(null), D = de(), z = [], j = ue();
        return e(ee, {
            id: p ?? D,
            children: e(yn, {
                animate: E,
                initial: !1,
                children: e(Cn, {
                    value: xn,
                    children: e(C.div, {
                        ...g,
                        ...I,
                        className: pe(un, ...z, "framer-1fu16l5", s, S),
                        "data-border": !0,
                        "data-framer-name": "Variant 1",
                        layoutDependency: k,
                        layoutId: "rUDFowv2K",
                        ref: r ?? Y,
                        style: {
                            "--border-bottom-width": "8.327603340148926px",
                            "--border-color": "rgb(54, 112, 4)",
                            "--border-left-width": "2.0819008350372314px",
                            "--border-right-width": "2.0819008350372314px",
                            "--border-style": "solid",
                            "--border-top-width": "2.0819008350372314px",
                            backgroundColor: "rgb(255, 255, 255)",
                            borderBottomLeftRadius: 17.35,
                            borderBottomRightRadius: 17.35,
                            borderTopLeftRadius: 17.35,
                            borderTopRightRadius: 17.35,
                            ...o
                        },
                        ...kr({
                            n1bwvDG_N: {
                                "data-framer-name": "Variant 2"
                            }
                        }, m, P),
                        children: v(C.div, {
                            className: "framer-jh0olx",
                            "data-framer-name": "Frame 33794",
                            layoutDependency: k,
                            layoutId: "mFM5PsZv1",
                            children: [v(C.div, {
                                className: "framer-iezi5j",
                                "data-framer-name": "Frame 33793",
                                layoutDependency: k,
                                layoutId: "ZycpI6EUk",
                                children: [e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e(C.p, {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1Rlc3QgU8O2aG5lIEJyZWl0IEhhbGJmZXR0",
                                                "--framer-font-family": '"Test S\xF6hne Breit Halbfett", "Test S\xF6hne Breit Halbfett Placeholder", sans-serif',
                                                "--framer-font-size": "20px",
                                                "--framer-text-color": "var(--extracted-r6o4lv, rgb(54, 112, 4))"
                                            },
                                            children: "Who is Jensen $Huang"
                                        })
                                    }),
                                    className: "framer-116ozaw",
                                    "data-framer-name": "Who is Jensen $Huang",
                                    fonts: ["CUSTOM;Test S\xF6hne Breit Halbfett"],
                                    layoutDependency: k,
                                    layoutId: "fDpXnVubi",
                                    style: {
                                        "--extracted-r6o4lv": "rgb(54, 112, 4)",
                                        "--framer-paragraph-spacing": "0px"
                                    },
                                    text: h,
                                    verticalAlignment: "top",
                                    withExternalLayout: !0
                                }), e(C.div, {
                                    className: "framer-y4qdkz",
                                    "data-framer-name": "span.plusbox",
                                    "data-highlight": !0,
                                    layoutDependency: k,
                                    layoutId: "jrPRsS596",
                                    onTap: x,
                                    style: {
                                        backgroundColor: "rgb(55, 55, 55)",
                                        borderBottomLeftRadius: 11.8,
                                        borderBottomRightRadius: 11.8,
                                        borderTopLeftRadius: 11.8,
                                        borderTopRightRadius: 11.8
                                    },
                                    ...kr({
                                        n1bwvDG_N: {
                                            onTap: R
                                        }
                                    }, m, P),
                                    children: v(C.div, {
                                        className: "framer-1h4d5in",
                                        "data-framer-name": "div.plusminus",
                                        layoutDependency: k,
                                        layoutId: "wAc7gXRka",
                                        children: [e(C.div, {
                                            className: "framer-12ihbc7",
                                            "data-framer-name": "::before",
                                            layoutDependency: k,
                                            layoutId: "kEwX7eAz1",
                                            style: {
                                                backgroundColor: "rgb(255, 255, 255)"
                                            }
                                        }), e(C.div, {
                                            className: "framer-cyduou",
                                            "data-framer-name": "::after",
                                            layoutDependency: k,
                                            layoutId: "ZoUIIwrKh",
                                            style: {
                                                backgroundColor: "rgb(255, 255, 255)",
                                                rotate: 90
                                            },
                                            variants: {
                                                n1bwvDG_N: {
                                                    rotate: 180
                                                }
                                            }
                                        })]
                                    })
                                })]
                            }), e(J, {
                                className: "framer-mzmfxd",
                                "data-framer-name": "Vector 22",
                                fill: "rgba(0,0,0,1)",
                                intrinsicHeight: 4,
                                intrinsicWidth: 413,
                                layoutDependency: k,
                                layoutId: "rjBoezvCj",
                                style: {
                                    opacity: 0
                                },
                                svg: `<svg width="413" height="4" viewBox="-1 -1 413 4" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.296875 1.31799H410.084" stroke="#F1B995" stroke-width="0.693967"/>
</svg>
`,
                                variants: {
                                    n1bwvDG_N: {
                                        opacity: 1
                                    }
                                },
                                withExternalLayout: !0
                            }), e(b, {
                                __fromCanvasComponent: !0,
                                children: e(d, {
                                    children: v(C.p, {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO0JSIEZpcm1hIE1lZGl1bQ==",
                                            "--framer-font-family": '"BR Firma Medium", "BR Firma Medium Placeholder", sans-serif',
                                            "--framer-font-size": "14px",
                                            "--framer-letter-spacing": "-0.01em",
                                            "--framer-line-height": "23px",
                                            "--framer-text-color": "var(--extracted-r6o4lv, rgba(20, 22, 25, 0.69))"
                                        },
                                        children: ['Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American  businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of ', e(se, {
                                            href: "https://en.wikipedia.org/wiki/Nvidia",
                                            openInNewTab: !1,
                                            smoothScroll: !1,
                                            children: e(C.a, {
                                                children: e(C.span, {
                                                    style: {
                                                        "--framer-text-decoration": "underline"
                                                    },
                                                    children: "Nvidia"
                                                })
                                            })
                                        }), ".", e(se, {
                                            href: "https://en.wikipedia.org/wiki/Jensen_Huang#cite_note-newsroom-3",
                                            openInNewTab: !1,
                                            smoothScroll: !1,
                                            children: e(C.a, {
                                                children: e(C.span, {
                                                    style: {
                                                        "--framer-text-decoration": "underline"
                                                    },
                                                    children: "[3]"
                                                })
                                            })
                                        }), " "]
                                    })
                                }),
                                className: "framer-14uk7g0",
                                "data-framer-name": 'Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of Nvidia.[3]',
                                fonts: ["CUSTOM;BR Firma Medium"],
                                layoutDependency: k,
                                layoutId: "LqokDJ3bX",
                                style: {
                                    "--extracted-r6o4lv": "rgba(20, 22, 25, 0.69)",
                                    "--framer-paragraph-spacing": "10.409503936767578px",
                                    opacity: 0
                                },
                                text: u,
                                variants: {
                                    n1bwvDG_N: {
                                        opacity: 1
                                    }
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...kr({
                                    n1bwvDG_N: {
                                        children: e(d, {
                                            children: e(C.p, {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO0JSIEZpcm1hIE1lZGl1bQ==",
                                                    "--framer-font-family": '"BR Firma Medium", "BR Firma Medium Placeholder", sans-serif',
                                                    "--framer-letter-spacing": "-0.01em",
                                                    "--framer-line-height": "24px",
                                                    "--framer-text-color": "var(--extracted-r6o4lv, rgba(20, 22, 25, 0.69))"
                                                },
                                                children: 'Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American  businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of Nvidia.[3] '
                                            })
                                        })
                                    }
                                }, m, P)
                            })]
                        })
                    })
                })
            })
        })
    }),
    En = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-BuUQ1.framer-xwj2od, .framer-BuUQ1 .framer-xwj2od { display: block; }", ".framer-BuUQ1.framer-1fu16l5 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 79px; justify-content: flex-start; overflow: hidden; padding: 15px 15px 24px 24px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }", ".framer-BuUQ1 .framer-jh0olx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 432px; }", ".framer-BuUQ1 .framer-iezi5j { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-BuUQ1 .framer-116ozaw { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-BuUQ1 .framer-y4qdkz { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 40px; justify-content: center; overflow: visible; padding: 11.450454711914062px; position: relative; width: 40px; }", ".framer-BuUQ1 .framer-1h4d5in { flex: none; height: 17px; overflow: visible; position: relative; width: 17px; }", ".framer-BuUQ1 .framer-12ihbc7 { bottom: 8px; flex: none; left: 0px; position: absolute; right: 0px; top: 8px; }", ".framer-BuUQ1 .framer-cyduou { flex: none; height: 2px; left: calc(50.00000000000002% - 17px / 2); position: absolute; top: calc(50.00000000000002% - 2px / 2); width: 17px; }", ".framer-BuUQ1 .framer-mzmfxd { flex: none; height: 4px; position: relative; width: 413px; }", ".framer-BuUQ1 .framer-14uk7g0 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 432px; word-break: break-word; word-wrap: break-word; }", "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-BuUQ1.framer-1fu16l5, .framer-BuUQ1 .framer-jh0olx, .framer-BuUQ1 .framer-y4qdkz { gap: 0px; } .framer-BuUQ1.framer-1fu16l5 > * { margin: 0px; margin-bottom: calc(0px / 2); margin-top: calc(0px / 2); } .framer-BuUQ1.framer-1fu16l5 > :first-child, .framer-BuUQ1 .framer-jh0olx > :first-child { margin-top: 0px; } .framer-BuUQ1.framer-1fu16l5 > :last-child, .framer-BuUQ1 .framer-jh0olx > :last-child { margin-bottom: 0px; } .framer-BuUQ1 .framer-jh0olx > * { margin: 0px; margin-bottom: calc(9.715537071228027px / 2); margin-top: calc(9.715537071228027px / 2); } .framer-BuUQ1 .framer-y4qdkz > * { margin: 0px; margin-left: calc(0px / 2); margin-right: calc(0px / 2); } .framer-BuUQ1 .framer-y4qdkz > :first-child { margin-left: 0px; } .framer-BuUQ1 .framer-y4qdkz > :last-child { margin-right: 0px; } }", ".framer-BuUQ1.framer-v-1donqcq.framer-1fu16l5 { height: min-content; }", '.framer-BuUQ1[data-border="true"]::after, .framer-BuUQ1 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }'],
    xt = re(_n, En, "framer-BuUQ1"),
    Ct = xt;
xt.displayName = "FAQ Card";
xt.defaultProps = {
    height: 79,
    width: 471
};
te(xt, {
    variant: {
        options: ["rUDFowv2K", "n1bwvDG_N"],
        optionTitles: ["Variant 1", "Variant 2"],
        title: "Variant",
        type: f.Enum
    },
    Yyk_TQ5eZ: {
        defaultValue: "Who is Jen-Hsun $JHH?",
        description: "",
        displayTextArea: !1,
        title: "Question",
        type: f.String
    },
    ucSX_ER9A: {
        defaultValue: 'Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American  businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of Nvidia. ',
        displayTextArea: !1,
        title: "Answer",
        type: f.String
    }
});
ge(xt, [{
    explicitInter: !0,
    fonts: [{
        family: "Test S\xF6hne Breit Halbfett",
        source: "custom",
        url: "https://framerusercontent.com/assets/sidSZZWMdqFBP86zqUyIl5jyKPY.woff2"
    }, {
        family: "BR Firma Medium",
        source: "custom",
        url: "https://framerusercontent.com/assets/cL3w1PxNxTVuBLE8YUesX8aQc6s.woff2"
    }]
}], {
    supportsExplicitInterCodegen: !0
});
var In = {
        jBDKHBvfB: {
            hover: !0
        }
    },
    kn = "framer-PLFTy",
    Sn = {
        jBDKHBvfB: "framer-v-w71ujs"
    };

function Sr(t, ...r) {
    let n = {};
    return r ?.forEach(i => i && Object.assign(n, t[i])), n
}
var Un = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    Tn = ({
        value: t,
        children: r
    }) => {
        let n = _e(K),
            i = t ?? n.transition,
            o = q(() => ({
                ...n,
                transition: i
            }), [JSON.stringify(i)]);
        return e(K.Provider, {
            value: o,
            children: r
        })
    },
    Mn = C(d),
    zn = ({
        height: t,
        id: r,
        link: n,
        width: i,
        ...o
    }) => ({
        ...o,
        VbCeLLmJE: n ?? o.VbCeLLmJE
    }),
    Ln = (t, r) => t.layoutDependency ? r.join("-") + t.layoutDependency : r.join("-"),
    Rn = me(function (t, r) {
        let {
            activeLocale: n,
            setLocale: i
        } = he(), {
            style: o,
            className: s,
            layoutId: p,
            variant: a,
            VbCeLLmJE: h,
            ...u
        } = zn(t), {
            baseVariant: g,
            classNames: m,
            clearLoadingGesture: S,
            gestureHandlers: l,
            gestureVariant: I,
            isLoading: P,
            setGestureState: V,
            setVariant: N,
            variants: T
        } = Ie({
            defaultVariant: "jBDKHBvfB",
            enabledGestures: In,
            variant: a,
            variantClassNames: Sn
        }), E = Ln(t, T), k = M(null), U = de(), _ = [], x = ue();
        return e(ee, {
            id: p ?? U,
            children: e(Mn, {
                animate: T,
                initial: !1,
                children: e(Tn, {
                    value: Un,
                    children: e(se, {
                        href: h,
                        openInNewTab: !0,
                        children: e(C.a, {
                            ...u,
                            ...l,
                            className: `${pe(kn,..._,"framer-w71ujs",s,m)} framer-b3cmtc`,
                            "data-framer-name": "Variant 1",
                            layoutDependency: E,
                            layoutId: "jBDKHBvfB",
                            ref: r ?? k,
                            style: {
                                ...o
                            },
                            ...Sr({
                                "jBDKHBvfB-hover": {
                                    "data-framer-name": void 0
                                }
                            }, g, I),
                            children: v(C.div, {
                                className: "framer-1vgq0on",
                                layoutDependency: E,
                                layoutId: "eDJDfXj3s",
                                style: {
                                    scale: 1
                                },
                                variants: {
                                    "jBDKHBvfB-hover": {
                                        scale: 1.2
                                    }
                                },
                                children: [e(J, {
                                    className: "framer-1g6d028",
                                    "data-framer-name": "Link",
                                    layout: "position",
                                    layoutDependency: E,
                                    layoutId: "AqOvimXTw",
                                    opacity: 1,
                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 55 55"><g transform="translate(0.078 0.369)" id="ss11781544525_1"><path d="M 0 54 L 0 0 L 54 0 L 54 54 Z" fill="transparent"></path><path d="M 1.998 17.684 C 2.324 8.37 10.138 1.083 19.452 1.408 L 36.317 1.997 C 45.631 2.323 52.918 10.137 52.593 19.451 L 52.004 36.316 C 51.678 45.63 43.864 52.917 34.55 52.592 L 17.685 52.003 C 8.371 51.677 1.084 43.863 1.409 34.549 Z" fill="rgb(219,255,219)"></path></g></svg>',
                                    svgContentId: 11781544525,
                                    withExternalLayout: !0,
                                    ...Sr({
                                        "jBDKHBvfB-hover": {
                                            svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 55 55"><g transform="translate(0.078 0.369)" id="ss12600589394_1"><path d="M 0 54 L 0 0 L 54 0 L 54 54 Z" fill="transparent"></path><path d="M 1.998 17.684 C 2.324 8.37 10.138 1.083 19.452 1.408 L 36.317 1.997 C 45.631 2.323 52.918 10.137 52.593 19.451 L 52.004 36.316 C 51.678 45.63 43.864 52.917 34.55 52.592 L 17.685 52.003 C 8.371 51.677 1.084 43.863 1.409 34.549 Z" fill="rgb(255, 255, 255)"></path></g></svg>',
                                            svgContentId: 12600589394
                                        }
                                    }, g, I)
                                }), e(X, {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((x ?.y || 0) + ((x ?.height || 61) * .5081967213114756 - 27.5) + 16.50000000000001),
                                        positionX: "center",
                                        positionY: "center",
                                        src: "/framerusercontent.com/images/ucElMXZ797IDLTjyG8XPTaCDhI.png"
                                    },
                                    className: "framer-1hd911d",
                                    "data-framer-name": "Link \u2192 Avs48t8hgj3iRIiSwU3xNTv3SNc.png",
                                    layoutDependency: E,
                                    layoutId: "lC12ftW9t",
                                    ...Sr({
                                        "jBDKHBvfB-hover": {
                                            background: {
                                                alt: "",
                                                fit: "stretch",
                                                loading: c((x ?.y || 0) + ((x ?.height || 68) * .5000000000000002 - 27.5) + 16.50000000000001),
                                                positionX: "center",
                                                positionY: "center",
                                                src: "/framerusercontent.com/images/ucElMXZ797IDLTjyG8XPTaCDhI.png"
                                            }
                                        }
                                    }, g, I)
                                })]
                            })
                        })
                    })
                })
            })
        })
    }),
    Fn = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-PLFTy.framer-b3cmtc, .framer-PLFTy .framer-b3cmtc { display: block; }", ".framer-PLFTy.framer-w71ujs { cursor: pointer; height: 61px; overflow: visible; position: relative; text-decoration: none; width: 61px; }", ".framer-PLFTy .framer-1vgq0on { flex: none; height: 55px; left: calc(49.18032786885248% - 55px / 2); overflow: visible; position: absolute; top: calc(50.81967213114756% - 55px / 2); width: 55px; }", ".framer-PLFTy .framer-1g6d028 { flex: none; height: 55px; left: calc(49.090909090909115% - 55px / 2); position: absolute; top: calc(49.090909090909115% - 55px / 2); width: 55px; }", ".framer-PLFTy .framer-1hd911d { flex: none; height: 21px; left: calc(50.90909090909093% - 21px / 2); overflow: hidden; position: absolute; top: calc(49.090909090909115% - 21px / 2); width: 21px; }", ".framer-PLFTy.framer-v-w71ujs.hover.framer-w71ujs { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 68px); width: 68px; }", ".framer-PLFTy.framer-v-w71ujs.hover .framer-1vgq0on { left: calc(50.00000000000002% - 55px / 2); top: calc(50.00000000000002% - 55px / 2); }"],
    yt = re(Rn, Fn, "framer-PLFTy"),
    Ur = yt;
yt.displayName = "Link";
yt.defaultProps = {
    height: 61,
    width: 61
};
te(yt, {
    VbCeLLmJE: {
        title: "Link",
        type: f.Link
    }
});
ge(yt, [{
    explicitInter: !0,
    fonts: []
}], {
    supportsExplicitInterCodegen: !0
});
var wt = st(X),
    we = St(C.div),
    Hn = Te(Ze),
    Pn = st(b),
    Tr = st(C.div),
    Nn = Te(br),
    Vt = st(ze),
    Vn = Te(vr),
    Zn = Te(Ur),
    Bn = Te(Er),
    On = Te(Ir),
    An = Te(Ke),
    je = St(b),
    Se = St(X),
    jn = Te(Ct),
    Wn = Te(tt),
    Yn = {
        iHT9ZTatU: "(min-width: 1200px) and (max-width: 1504px)",
        pS9PxnPNj: "(min-width: 810px) and (max-width: 1199px)",
        WQLkyLRf1: "(min-width: 1505px)",
        Z8RUzHyTJ: "(max-width: 809px)"
    },
    Jn = () => typeof document < "u",
    Xn = "framer-iEwUI",
    Dn = {
        iHT9ZTatU: "framer-v-1sxt22f",
        pS9PxnPNj: "framer-v-1bea40w",
        WQLkyLRf1: "framer-v-72rtr7",
        Z8RUzHyTJ: "framer-v-1n2e9ik"
    },
    Bt = {
        damping: 200,
        delay: 0,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    Mr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Bt,
        x: 0,
        y: 0
    },
    ma = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.2,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 120
    },
    Zt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .9,
        skewX: 0,
        skewY: 0,
        transition: Bt,
        x: 0,
        y: 0
    },
    Qn = {
        opacity: .5,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Bt,
        x: 0,
        y: 0
    },
    Gn = {
        damping: 160,
        delay: 0,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    qn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Gn,
        x: 0,
        y: 0
    },
    Kn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.3,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: -80
    },
    le = (t, r) => `translateX(-50%) ${r}`,
    $n = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 200
    },
    da = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .8,
        skewX: 0,
        skewY: 0,
        transition: Bt,
        x: 0,
        y: 0
    },
    zr = (t, r) => `translate(-50%, -50%) ${r}`,
    ei = {
        damping: 160,
        delay: .5,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    ha = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: ei,
        x: 0,
        y: 0
    },
    ti = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 240
    },
    ri = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 160
    },
    rt = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: -150
    },
    ai = {
        damping: 200,
        delay: .1,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    ni = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: ai,
        x: 0,
        y: 0
    },
    ii = {
        damping: 200,
        delay: .2,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    oi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: ii,
        x: 0,
        y: 0
    },
    si = {
        damping: 200,
        delay: .3,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    li = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: si,
        x: 0,
        y: 0
    },
    ci = {
        damping: 200,
        delay: .4,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    pi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: ci,
        x: 0,
        y: 0
    },
    fi = {
        damping: 200,
        delay: .5,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    mi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: fi,
        x: 0,
        y: 0
    },
    Ca = {
        opacity: .1,
        rotate: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0
    },
    ya = {
        damping: 40,
        delay: .015,
        mass: 1,
        stiffness: 400,
        type: "spring"
    },
    di = {
        effect: Ca,
        repeat: !1,
        startDelay: 0,
        threshold: 0,
        tokenization: "character",
        transition: ya,
        trigger: "onInView",
        type: "appear"
    },
    hi = {
        effect: Ca,
        repeat: !1,
        threshold: 0,
        tokenization: "character",
        transition: ya,
        trigger: "onInView",
        type: "appear"
    },
    ua = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: -150,
        y: 0
    },
    We = {
        damping: 100,
        delay: 0,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    ga = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: We,
        x: -150,
        y: 0
    },
    ui = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 80
    },
    wa = {
        damping: 120,
        delay: 0,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    gi = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: wa,
        x: 0,
        y: 80
    },
    xi = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0
    },
    Ci = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.5,
        skewX: 0,
        skewY: 0,
        transition: We,
        x: 0,
        y: 0
    },
    yi = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 150,
        y: 0
    },
    wi = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: We,
        x: 150,
        y: 0
    },
    Ot = {
        damping: 200,
        delay: 1,
        mass: 1,
        stiffness: 600,
        type: "spring"
    },
    bi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Ot,
        x: 0,
        y: 0
    },
    vi = {
        opacity: .001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0
    },
    _i = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .9,
        skewX: 0,
        skewY: 0,
        transition: Ot,
        x: 0,
        y: 0
    },
    Ei = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .8,
        skewX: 0,
        skewY: 0,
        transition: Ot,
        x: 0,
        y: 0
    },
    Ii = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: .72,
        skewX: 0,
        skewY: 0,
        transition: Ot,
        x: 0,
        y: 0
    },
    ki = {
        damping: 30,
        delay: 0,
        mass: 1,
        stiffness: 400,
        type: "spring"
    },
    xa = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.1,
        skewX: 0,
        skewY: 0,
        transition: ki
    },
    Si = ({
        value: t
    }) => Nr() ? null : e("style", {
        dangerouslySetInnerHTML: {
            __html: t
        },
        "data-framer-html-style": ""
    }),
    Ui = {
        "Web 2": "iHT9ZTatU",
        Desktop: "WQLkyLRf1",
        Phone: "Z8RUzHyTJ",
        Tablet: "pS9PxnPNj"
    },
    Ti = ({
        height: t,
        id: r,
        width: n,
        ...i
    }) => ({
        ...i,
        variant: Ui[i.variant] ?? i.variant ?? "WQLkyLRf1"
    }),
    Mi = me(function (t, r) {
        let n = M(null),
            i = r ?? n,
            o = de(),
            {
                activeLocale: s,
                setLocale: p
            } = he(),
            a = ue(),
            {
                style: h,
                className: u,
                layoutId: g,
                variant: m,
                ...S
            } = Ti(t);
        B(() => {
            let z = rr(void 0, s);
            if (z.robots) {
                let j = document.querySelector('meta[name="robots"]');
                j ? j.setAttribute("content", z.robots) : (j = document.createElement("meta"), j.setAttribute("name", "robots"), j.setAttribute("content", z.robots), document.head.appendChild(j))
            }
        }, [void 0, s]), Lr(() => {
            let z = rr(void 0, s);
            document.title = z.title || "", z.viewport && document.querySelector('meta[name="viewport"]') ?.setAttribute("content", z.viewport)
        }, [void 0, s]);
        let [l, I] = Vr(m, Yn, !1), P = void 0, N = pe(Xn, ...[]), T = () => Jn() ? l !== "Z8RUzHyTJ" : !0, E = M(null), k = ot("Q53FZbh8y"), U = M(null), _ = ot("H3PBOQ4gN"), x = ot("IbbEgpWrp"), R = M(null), Y = M(null), D = ot("rfXljEemp");
        return Pr({}), e(Hr.Provider, {
            value: {
                primaryVariantId: "WQLkyLRf1",
                variantClassNames: Dn
            },
            children: v(ee, {
                id: g ?? o,
                children: [e(Si, {
                    value: "html body { background: rgb(0, 0, 0); }"
                }), v(C.div, {
                    ...S,
                    className: pe(N, "framer-72rtr7", u),
                    ref: i,
                    style: {
                        ...h
                    },
                    children: [v(we, {
                        __framer__adjustPosition: !1,
                        __framer__offset: 0,
                        __framer__parallaxTransformEnabled: !0,
                        __framer__speed: 72,
                        __perspectiveFX: !1,
                        __targetOpacity: 1,
                        className: "framer-mg2frd",
                        children: [e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    animate: Zt,
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + -6 + -53.75),
                                        pixelHeight: 2114,
                                        pixelWidth: 3640,
                                        sizes: `calc(${a?.width||"100vw"} + 443px)`,
                                        src: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png",
                                        srcSet: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=512 512w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=1024 1024w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=2048 2048w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png 3640w"
                                    },
                                    style: {
                                        scale: .9
                                    }
                                },
                                pS9PxnPNj: {
                                    animate: Zt,
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + -6 + -65.95),
                                        pixelHeight: 2114,
                                        pixelWidth: 3640,
                                        sizes: `calc(${a?.width||"100vw"} + 854px)`,
                                        src: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png",
                                        srcSet: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=512 512w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=1024 1024w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=2048 2048w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png 3640w"
                                    },
                                    style: {
                                        scale: .9
                                    }
                                },
                                Z8RUzHyTJ: {
                                    animate: Zt,
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + -6 + -31),
                                        pixelHeight: 2114,
                                        pixelWidth: 3640,
                                        sizes: `calc(${a?.width||"100vw"} + 692px)`,
                                        src: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png",
                                        srcSet: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=512 512w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=1024 1024w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=2048 2048w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png 3640w"
                                    },
                                    style: {
                                        scale: .9
                                    }
                                }
                            },
                            children: e(wt, {
                                animate: Mr,
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + -6 + 0),
                                    pixelHeight: 2114,
                                    pixelWidth: 3640,
                                    sizes: `calc(${a?.width||"100vw"} + 314px)`,
                                    src: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png",
                                    srcSet: "/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=512 512w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=1024 1024w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png?scale-down-to=2048 2048w,/framerusercontent.com/images/ecErPIJsGY1aVOyqfvTXZkxRUQ0.png 3640w"
                                },
                                className: "framer-1npencz",
                                "data-framer-appear-id": "1npencz",
                                "data-framer-name": "Background meme",
                                initial: ma,
                                optimized: !0
                            })
                        }), e(wt, {
                            animate: Qn,
                            background: {
                                alt: "",
                                fit: "stretch",
                                loading: c((a ?.y || 0) + -6 + 0),
                                pixelHeight: 1998,
                                pixelWidth: 3124,
                                positionX: "center",
                                positionY: "center",
                                sizes: `calc(${a?.width||"100vw"} + 56px)`,
                                src: "/framerusercontent.com/images/cW8BSwuhsG4ZJMzFk1aoOmIef4.png",
                                srcSet: "/framerusercontent.com/images/cW8BSwuhsG4ZJMzFk1aoOmIef4.png?scale-down-to=512 512w,/framerusercontent.com/images/cW8BSwuhsG4ZJMzFk1aoOmIef4.png?scale-down-to=1024 1024w,/framerusercontent.com/images/cW8BSwuhsG4ZJMzFk1aoOmIef4.png?scale-down-to=2048 2048w,/framerusercontent.com/images/cW8BSwuhsG4ZJMzFk1aoOmIef4.png 3124w"
                            },
                            className: "framer-my528a",
                            "data-framer-appear-id": "my528a",
                            "data-framer-name": "Noise Layer",
                            initial: ma,
                            optimized: !0
                        })]
                    }), e(we, {
                        __framer__adjustPosition: !1,
                        __framer__offset: 0,
                        __framer__parallaxTransformEnabled: !0,
                        __framer__speed: 80,
                        __perspectiveFX: !1,
                        __targetOpacity: 1,
                        className: "framer-wk7dds",
                        "data-framer-name": "END",
                        children: e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 391 + 389 - 389),
                                        pixelHeight: 1124,
                                        pixelWidth: 3124,
                                        positionX: "center",
                                        positionY: "top",
                                        sizes: `calc(${a?.width||"100vw"} + 47px)`,
                                        src: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png",
                                        srcSet: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=512 512w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png 3124w"
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 391 + 389 - 250),
                                        pixelHeight: 1124,
                                        pixelWidth: 3124,
                                        positionX: "center",
                                        positionY: "top",
                                        sizes: `calc(${a?.width||"100vw"} + 47px)`,
                                        src: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png",
                                        srcSet: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=512 512w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png 3124w"
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 231 + 389 - 208),
                                        pixelHeight: 1124,
                                        pixelWidth: 3124,
                                        positionX: "center",
                                        positionY: "top",
                                        sizes: `calc(${a?.width||"100vw"} + 47px)`,
                                        src: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png",
                                        srcSet: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=512 512w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png 3124w"
                                    }
                                }
                            },
                            children: e(wt, {
                                animate: qn,
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + 391 + 664 - 561),
                                    pixelHeight: 1124,
                                    pixelWidth: 3124,
                                    positionX: "center",
                                    positionY: "top",
                                    sizes: `calc(${a?.width||"100vw"} + 47px)`,
                                    src: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png",
                                    srcSet: "/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=512 512w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=1024 1024w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png?scale-down-to=2048 2048w,/framerusercontent.com/images/wPCVFzoz8FcizGL8mkMFKloOw.png 3124w"
                                },
                                className: "framer-zqzh6p",
                                "data-framer-appear-id": "zqzh6p",
                                "data-framer-name": "parabg-min",
                                initial: Kn,
                                optimized: !0,
                                children: e(Ee, {
                                    children: e(ze, {
                                        className: "framer-8w55xb-container",
                                        isAuthoredByUser: !0,
                                        isModuleExternal: !0,
                                        nodeId: "i_3JW7X6Y",
                                        scopeId: "augiA20Il",
                                        children: e(Ze, {
                                            background: "rgb(218, 255, 218)",
                                            borderRadius: 8,
                                            bottomLeftRadius: 8,
                                            bottomRightRadius: 8,
                                            font: {},
                                            gap: 15,
                                            height: "100%",
                                            id: "i_3JW7X6Y",
                                            isMixedBorderRadius: !1,
                                            layoutId: "i_3JW7X6Y",
                                            loop: !1,
                                            onPlayGlobalPauseOption: "continue",
                                            padding: 15,
                                            paddingBottom: 15,
                                            paddingLeft: 15,
                                            paddingPerSide: !1,
                                            paddingRight: 15,
                                            paddingTop: 15,
                                            pauseOnExit: !0,
                                            playing: !0,
                                            progress: 0,
                                            progressColor: "rgb(51, 51, 51)",
                                            showPlayPause: !0,
                                            showTime: !1,
                                            showTrack: !1,
                                            srcFile: "https://framerusercontent.com/assets/BhXolhB8QqCCiR8URzEbu7GarU.m4a",
                                            srcType: "Upload",
                                            srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3",
                                            style: {
                                                height: "100%",
                                                width: "100%"
                                            },
                                            topLeftRadius: 8,
                                            topRightRadius: 8,
                                            trackColor: "rgb(255, 255, 255)",
                                            volume: 25,
                                            width: "100%"
                                        })
                                    })
                                })
                            })
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            Z8RUzHyTJ: {
                                style: {
                                    scale: .64
                                }
                            }
                        },
                        children: e(we, {
                            __framer__adjustPosition: !1,
                            __framer__offset: 0,
                            __framer__parallaxTransformEnabled: !0,
                            __framer__speed: 128,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: "framer-uj2pfr",
                            children: e(w, {
                                breakpoint: l,
                                overrides: {
                                    iHT9ZTatU: {
                                        animate: Zt,
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((a ?.y || 0) + 207 + -110),
                                            pixelHeight: 3372,
                                            pixelWidth: 2727,
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: "1153px",
                                            src: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png",
                                            srcSet: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=1024 828w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=2048 1656w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png 2727w"
                                        },
                                        style: {
                                            scale: .9
                                        }
                                    },
                                    pS9PxnPNj: {
                                        animate: da,
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((a ?.y || 0) + 167 + -110),
                                            pixelHeight: 3372,
                                            pixelWidth: 2727,
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: "1153px",
                                            src: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png",
                                            srcSet: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=1024 828w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=2048 1656w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png 2727w"
                                        },
                                        style: {
                                            scale: .8
                                        }
                                    },
                                    Z8RUzHyTJ: {
                                        animate: da,
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((a ?.y || 0) + -113 + -110),
                                            pixelHeight: 3372,
                                            pixelWidth: 2727,
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: "1153px",
                                            src: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png",
                                            srcSet: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=1024 828w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=2048 1656w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png 2727w"
                                        },
                                        style: {
                                            scale: .8
                                        }
                                    }
                                },
                                children: e(wt, {
                                    animate: Mr,
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 207 + 0),
                                        pixelHeight: 3372,
                                        pixelWidth: 2727,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "1153.1959px",
                                        src: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png",
                                        srcSet: "/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=1024 828w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png?scale-down-to=2048 1656w,/framerusercontent.com/images/bIjF0AmkYEj7HUBAZxsKux7M1qE.png 2727w"
                                    },
                                    className: "framer-1tmka6s",
                                    "data-framer-appear-id": "1tmka6s",
                                    "data-framer-name": "telegram-cloud-document-4-5803142291736499397 1",
                                    initial: $n,
                                    optimized: !0,
                                    transformTemplate: le
                                })
                            })
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            iHT9ZTatU: {
                                style: {
                                    scale: .9
                                }
                            },
                            pS9PxnPNj: {
                                style: {
                                    scale: .64
                                }
                            },
                            Z8RUzHyTJ: {
                                style: {
                                    scale: .34
                                },
                                transformTemplate: le
                            }
                        },
                        children: e(we, {
                            __framer__adjustPosition: !1,
                            __framer__offset: 0,
                            __framer__parallaxTransformEnabled: !0,
                            __framer__speed: 108,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: "framer-1ec3au",
                            children: e(w, {
                                breakpoint: l,
                                overrides: {
                                    Z8RUzHyTJ: {
                                        transformTemplate: void 0
                                    }
                                },
                                children: e(Pn, {
                                    __fromCanvasComponent: !0,
                                    animate: ha,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1Rlc3QgU8O2aG5lIEJyZWl0IEZldHQ=",
                                                "--framer-font-family": '"Test S\xF6hne Breit Fett", "Test S\xF6hne Breit Fett Placeholder", sans-serif',
                                                "--framer-font-size": "91.96px",
                                                "--framer-letter-spacing": "-0.01em",
                                                "--framer-line-height": "98%",
                                                "--framer-text-alignment": "center",
                                                "--framer-text-stroke-color": "rgb(134, 232, 52)",
                                                "--framer-text-stroke-width": "1px",
                                                "--framer-text-transform": "uppercase"
                                            },
                                            children: e("span", {
                                                "data-text-fill": "true",
                                                style: {
                                                    backgroundImage: "linear-gradient(0deg, rgb(252, 252, 115) 0%, rgb(107, 166, 0) 100%)"
                                                },
                                                children: "jen-Hsun Huang"
                                            })
                                        })
                                    }),
                                    className: "framer-1aom062",
                                    "data-framer-appear-id": "1aom062",
                                    "data-framer-name": "[Linked] TRIBUTE TO THE AI KING",
                                    fonts: ["CUSTOM;Test S\xF6hne Breit Fett"],
                                    initial: ti,
                                    optimized: !0,
                                    transformTemplate: zr,
                                    verticalAlignment: "top",
                                    withExternalLayout: !0
                                })
                            })
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            iHT9ZTatU: {
                                style: {
                                    scale: .9
                                }
                            },
                            pS9PxnPNj: {
                                style: {
                                    scale: .64
                                }
                            },
                            Z8RUzHyTJ: {
                                style: {
                                    scale: .54
                                }
                            }
                        },
                        children: e(we, {
                            __framer__adjustPosition: !1,
                            __framer__offset: 0,
                            __framer__parallaxTransformEnabled: !0,
                            __framer__speed: 108,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: "framer-r28lkc",
                            children: e(w, {
                                breakpoint: l,
                                overrides: {
                                    iHT9ZTatU: {
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((a ?.y || 0) + 209 + 0),
                                            pixelHeight: 332,
                                            pixelWidth: 1756,
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: "438px",
                                            src: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png",
                                            srcSet: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=512 512w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=1024 1024w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png 1756w"
                                        }
                                    },
                                    pS9PxnPNj: {
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((a ?.y || 0) + 209 + 0),
                                            pixelHeight: 332,
                                            pixelWidth: 1756,
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: "438px",
                                            src: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png",
                                            srcSet: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=512 512w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=1024 1024w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png 1756w"
                                        }
                                    },
                                    Z8RUzHyTJ: {
                                        background: {
                                            alt: "",
                                            fit: "stretch",
                                            loading: c((a ?.y || 0) + 149 + 0),
                                            pixelHeight: 332,
                                            pixelWidth: 1756,
                                            positionX: "center",
                                            positionY: "center",
                                            sizes: `calc(${a?.width||"100vw"} + 48px)`,
                                            src: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png",
                                            srcSet: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=512 512w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=1024 1024w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png 1756w"
                                        }
                                    }
                                },
                                children: e(wt, {
                                    animate: ha,
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 269 + 0),
                                        pixelHeight: 332,
                                        pixelWidth: 1756,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "438px",
                                        src: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png",
                                        srcSet: "/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=512 512w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png?scale-down-to=1024 1024w,/framerusercontent.com/images/nia4pfOqMD9N8htcCnqn37ny4.png 1756w"
                                    },
                                    className: "framer-1q1q3nv",
                                    "data-framer-appear-id": "1q1q3nv",
                                    "data-framer-name": "tribute 1",
                                    initial: ri,
                                    optimized: !0
                                })
                            })
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            iHT9ZTatU: {
                                style: {
                                    scale: .9
                                }
                            },
                            pS9PxnPNj: {
                                style: {
                                    scale: .7
                                }
                            },
                            Z8RUzHyTJ: {
                                style: {
                                    scale: .5
                                }
                            }
                        },
                        children: v(C.div, {
                            className: "framer-cwyupl",
                            "data-framer-name": "Frame 1321316623",
                            children: [e(b, {
                                __fromCanvasComponent: !0,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO0tuaWNrbmFjayBSZWd1bGFy",
                                            "--framer-font-family": '"Knicknack Regular", "Knicknack Regular Placeholder", sans-serif',
                                            "--framer-font-size": "26.82px",
                                            "--framer-letter-spacing": "-0.01em",
                                            "--framer-line-height": "98%",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-color": "rgb(255, 255, 255)",
                                            "--framer-text-transform": "uppercase"
                                        },
                                        children: "$JHH"
                                    })
                                }),
                                className: "framer-1nmlhz0",
                                "data-framer-name": "$JHH",
                                fonts: ["CUSTOM;Knicknack Regular"],
                                verticalAlignment: "bottom",
                                withExternalLayout: !0
                            }), e(J, {
                                className: "framer-1mj2e2t",
                                "data-framer-name": "Vector",
                                fill: "rgba(0,0,0,1)",
                                intrinsicHeight: 34,
                                intrinsicWidth: 268,
                                svg: `<svg width="268" height="34" viewBox="0 0 268 34" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M45.5759 9.44322C46.8519 9.91222 47.8351 10.6381 48.527 11.6238C49.2341 12.6097 49.5938 13.7216 49.6046 14.9622C49.6142 15.9066 49.4053 16.7379 48.9779 17.4559C48.5529 18.1707 47.9799 18.7863 47.2974 19.2615C46.6013 19.7579 45.8273 20.1347 45.0072 20.3763C44.2026 20.6277 43.3658 20.761 42.523 20.7722C42.0084 20.7762 41.4946 20.7344 40.9875 20.6474C41.067 20.9408 41.1319 21.1963 41.1807 21.4138C41.2285 21.6144 41.2538 21.8231 41.2565 22.0396C41.2588 22.3514 41.1982 22.6605 41.0782 22.9483C40.9555 23.2315 40.7761 23.4866 40.551 23.6979C40.3274 23.9226 40.0602 24.099 39.7657 24.2162C39.4652 24.3448 39.1418 24.4112 38.8149 24.4115C38.4711 24.4113 38.1306 24.3435 37.813 24.2118C37.1435 23.9325 36.5722 23.4605 36.1716 22.8557C35.9861 22.5427 35.8642 22.1962 35.8129 21.836C35.5836 20.3444 35.3682 18.8507 35.1667 17.355C34.9693 15.9074 34.8619 14.4488 34.8451 12.9879C34.8407 12.5687 34.8834 12.1659 34.9734 11.7765C35.0773 11.3888 35.3228 11.0458 35.7072 10.7474C37.6018 9.42648 39.5941 8.75703 41.687 8.73626C43.0159 8.72895 44.3346 8.96867 45.5759 9.44322ZM44.1976 13.5957C43.7764 13.4545 43.3484 13.3343 42.9153 13.2356C42.4898 13.1172 42.053 13.0436 41.6121 13.0161C41.191 12.9871 40.7678 13.0222 40.3572 13.1202C39.9608 13.2138 39.5995 13.4191 39.3162 13.7118C39.3522 14.1608 39.4105 14.6103 39.4926 15.0589L39.7369 16.3585C39.7704 16.5757 39.888 16.7051 40.0897 16.7495C40.3067 16.7943 40.5242 16.8152 40.7408 16.8139C41.1124 16.8099 41.5546 16.7668 42.0646 16.6845C42.5629 16.5907 43.0521 16.454 43.5267 16.2758C43.9886 16.085 44.3826 15.865 44.7059 15.6128C45.0282 15.3467 45.1877 15.0425 45.1846 14.7016C45.188 14.5669 45.1623 14.433 45.109 14.3093C45.0557 14.1855 44.9761 14.0747 44.8759 13.9847C44.6819 13.8057 44.45 13.6727 44.1976 13.5957ZM48.3521 12.7881C48.3618 12.5994 48.3112 12.4125 48.2074 12.2545C48.1373 12.1553 48.05 12.0694 47.9497 12.0009C47.8999 11.9638 47.8402 11.9422 47.7782 11.9388C47.7162 11.9354 47.6546 11.9502 47.6009 11.9815C47.4457 12.0609 47.3705 12.1935 47.3711 12.3793C47.3742 12.5514 47.424 12.7195 47.5153 12.8654C47.7043 13.1275 47.9138 13.2028 48.145 13.0928C48.1953 13.0585 48.2419 13.0192 48.2842 12.9754C48.3076 12.9504 48.3257 12.9209 48.3374 12.8887C48.349 12.8565 48.354 12.8223 48.3521 12.7881ZM64.6353 15.2823C64.7717 16.5994 64.6914 17.7851 64.3915 18.8423C64.12 19.8422 63.6547 20.779 63.022 21.5995C62.4293 22.3624 61.6927 23.0016 60.8539 23.4808C60.0534 23.947 59.1743 24.2628 58.26 24.4124C57.3673 24.5756 56.4518 24.5682 55.5618 24.3906C54.6695 24.2173 53.8255 23.8526 53.0879 23.3215C52.3373 22.7705 51.6951 22.0331 51.16 21.1077C50.6388 20.1827 50.31 19.063 50.1735 17.7459C50.0713 16.8574 50.0785 15.9596 50.1948 15.0728C50.3181 14.1818 50.6012 13.3205 51.0306 12.5301C51.6402 11.3919 52.558 10.4484 53.6788 9.80749C54.7946 9.16806 56.0564 8.82741 57.3424 8.81852C58.3343 8.80987 59.2515 8.97854 60.0912 9.32731C60.9179 9.64333 61.6792 10.1089 62.3371 10.7008C62.9781 11.2845 63.4956 11.9693 63.891 12.7564C64.2864 13.5421 64.534 14.385 64.6353 15.2823ZM59.2584 19.473C59.5642 18.9747 59.7907 18.4609 59.9407 17.9316C60.0907 17.4037 60.1321 16.8528 60.065 16.2802C60.0268 15.9086 59.9453 15.5428 59.8222 15.1901C59.6985 14.8271 59.5226 14.4839 59.3001 14.1715C59.0988 13.8662 58.8348 13.6072 58.5256 13.4119C58.2127 13.2127 57.8476 13.1108 57.4767 13.1192C57.0114 13.1241 56.6022 13.267 56.2489 13.5493C55.8945 13.8161 55.5959 14.1609 55.3516 14.5808C55.102 15.0159 54.9258 15.4891 54.8299 15.9815C54.728 16.4709 54.7017 16.973 54.7521 17.4704C54.8023 17.903 54.9076 18.3059 55.0653 18.6763C55.24 19.0303 55.4435 19.3388 55.6787 19.6004C55.9295 19.8455 56.2108 20.0368 56.521 20.1741C56.848 20.3104 57.1819 20.3769 57.5228 20.3738C57.8023 20.3708 58.1037 20.3138 58.4285 20.2014C58.7523 20.075 59.0293 19.8318 59.2584 19.473ZM62.5819 12.0479C62.5919 11.8591 62.5412 11.6721 62.4373 11.5143C62.3675 11.4148 62.2802 11.3288 62.1796 11.2606C62.1298 11.2236 62.0701 11.202 62.0081 11.1985C61.9461 11.1951 61.8844 11.21 61.8308 11.2413C61.6756 11.3193 61.599 11.4519 61.601 11.6377C61.6041 11.8102 61.6539 11.9787 61.7451 12.1252C61.9342 12.3873 62.1437 12.4626 62.3749 12.3511C62.4255 12.3173 62.4722 12.2779 62.5141 12.2337C62.5374 12.209 62.5555 12.1798 62.5672 12.1478C62.5789 12.1158 62.5839 12.0818 62.5819 12.0479ZM78.5468 10.1513C78.5949 10.3366 78.6357 10.5371 78.6678 10.7542C78.7167 10.9703 78.7737 11.2717 78.8401 11.6599C78.9209 12.0303 79.019 12.5183 79.133 13.1211C79.247 13.7254 79.4093 14.4982 79.6201 15.4423L79.46 15.699C79.4533 15.705 79.4477 15.7122 79.4437 15.7202C79.4397 15.7283 79.4374 15.7371 79.4368 15.7461C79.4365 15.7614 79.4294 15.7697 79.414 15.7694L79.4367 15.6762C79.4662 15.5986 79.4972 15.5126 79.5269 15.4196C79.5721 15.3255 79.6102 15.2326 79.6399 15.1396C79.6854 15.0301 79.7162 14.9525 79.7311 14.9053C79.8208 14.5327 79.9088 14.0986 79.9981 13.6017C80.1014 13.1036 80.2202 12.5919 80.3548 12.0637C80.4894 11.5356 80.6475 11.0218 80.829 10.5239C81.0247 10.0109 81.2614 9.55172 81.536 9.145C81.8052 8.76067 82.1403 8.42713 82.526 8.15991C82.9347 7.90102 83.4102 7.76706 83.894 7.77444C84.2349 7.77129 84.562 7.83074 84.8725 7.95132C85.1998 8.07222 85.4882 8.25522 85.7376 8.50032C86.0042 8.73039 86.2163 9.02365 86.3743 9.37872C86.5325 9.71844 86.6144 10.1041 86.6185 10.5386C86.6212 10.8334 86.6002 11.1194 86.5571 11.3993C86.3303 13.0159 85.9798 14.6127 85.5088 16.1756C85.0581 17.7165 84.4409 19.2038 83.6682 20.6111C83.4453 21.0488 83.193 21.4709 82.9131 21.8745C82.6323 22.2685 82.3171 22.6368 81.9712 22.975C81.6477 23.304 81.3017 23.571 80.9317 23.7761C80.6127 23.9561 80.2544 24.0551 79.8883 24.0646C79.5568 24.0664 79.2295 23.9902 78.933 23.8421C78.6064 23.6796 78.3 23.4796 78.0199 23.246C77.7115 22.9738 77.4214 22.6817 77.1513 22.3715C76.8855 22.0325 76.6338 21.6854 76.3977 21.3316C76.1428 21.8402 75.844 22.3256 75.5048 22.7823C75.197 23.2044 74.8417 23.5898 74.446 23.9308C74.0614 24.2446 73.6542 24.4965 73.2217 24.6865C72.8054 24.8736 72.3552 24.9732 71.8988 24.9792C71.4677 24.98 71.0405 24.8972 70.6408 24.7355C70.1939 24.5675 69.7817 24.319 69.4245 24.0022C68.6306 23.3242 67.9618 22.5122 67.4485 21.6032C66.9024 20.6241 66.4563 19.5924 66.1171 18.5238C65.7787 17.4157 65.5271 16.283 65.3644 15.1359C65.2015 14.0126 65.1129 12.8798 65.0993 11.7448C65.0896 11.2134 65.1393 10.6826 65.2474 10.1623C65.3504 9.68098 65.5245 9.2751 65.7697 8.94742C66.0152 8.60439 66.3305 8.33815 66.7155 8.14868C67.1173 7.95814 67.6039 7.86003 68.1781 7.85583C68.9214 7.84793 69.4817 8.05158 69.8578 8.46677C70.2492 8.88225 70.5336 9.4144 70.7096 10.0632C70.9023 10.7122 71.0323 11.4243 71.1025 12.1981C71.1712 12.9733 71.2561 13.7083 71.3557 14.4045L71.4801 15.2631C71.545 15.5885 71.6183 15.914 71.6986 16.2382C71.7957 16.5627 71.8905 16.8565 71.986 17.1196C72.0814 17.3812 72.184 17.5662 72.2936 17.6745L72.4784 17.4392C72.6444 17.0192 72.7491 16.5925 72.7911 16.1575C72.8555 15.4853 72.8645 14.809 72.8178 14.1354L72.8114 13.4606C72.8085 13.2901 72.8146 13.1195 72.8297 12.9497C72.8436 12.8089 72.8494 12.5841 72.847 12.274L72.8406 11.6704C72.8362 11.3445 72.8252 11.0188 72.8079 10.6934L72.8852 9.01872C72.9582 8.56896 73.1185 8.22706 73.3633 7.99156C73.6098 7.74074 73.9024 7.56065 74.2426 7.44853C74.5818 7.32103 74.9534 7.24723 75.356 7.22852C75.759 7.19305 76.1617 7.17434 76.564 7.17099C76.8487 7.16414 77.1277 7.25103 77.3582 7.4183C77.591 7.58626 77.7948 7.80952 77.9682 8.08667C78.1416 8.36382 78.2763 8.6891 78.3725 9.05973C78.4689 9.415 78.5275 9.77932 78.5468 10.1513ZM79.4368 15.8159L79.46 15.699C79.4428 15.7355 79.4349 15.7756 79.4368 15.8159ZM85.8431 9.75533C85.8529 9.5666 85.8022 9.37967 85.6985 9.22172C85.6283 9.12253 85.5411 9.03663 85.4408 8.96806C85.391 8.93102 85.3313 8.90945 85.2693 8.90601C85.2073 8.90257 85.1456 8.91743 85.092 8.94873C84.9368 9.02812 84.8615 9.16075 84.8621 9.34654C84.8652 9.51864 84.9151 9.68666 85.0063 9.83263C85.1954 10.0947 85.4048 10.17 85.6375 10.06C85.687 10.0253 85.7332 9.98602 85.7753 9.94257C85.7987 9.91759 85.8168 9.88811 85.8284 9.85592C85.8401 9.82374 85.8451 9.78951 85.8431 9.75533ZM89.7497 23.0634C89.0013 22.6214 88.499 22.0138 88.2445 21.242C87.8371 20.024 87.5293 18.7749 87.3239 17.5072C87.1282 16.2774 87.0235 15.0349 87.0107 13.7897C87.0023 13.0059 87.0255 12.2221 87.0801 11.4402C87.151 10.6649 87.2667 9.88915 87.4299 9.11289C87.504 8.67713 87.6478 8.31955 87.8614 8.03875C88.0921 7.74152 88.485 7.50611 89.0401 7.32973C89.8336 7.0989 90.6393 6.91264 91.4535 6.77182C92.221 6.64095 92.9978 6.5715 93.7763 6.56416C94.6285 6.55558 95.4278 6.61023 96.1729 6.72668C96.8456 6.82312 97.5034 7.00441 98.1305 7.2662C98.6915 7.50898 99.1284 7.81499 99.4425 8.18427C99.7709 8.53707 99.9375 8.94678 99.9424 9.41063C99.9458 9.81437 99.8798 10.1875 99.7433 10.5284C99.6239 10.853 99.4368 11.1484 99.1942 11.3949C98.9634 11.6293 98.686 11.8181 98.3619 11.9612C98.041 12.1061 97.6929 12.1807 97.3408 12.1802C96.7051 12.186 96.0156 12.1615 95.2707 12.1065C94.5426 12.0518 93.7357 12.0277 92.8528 12.0371C92.7496 12.0321 92.6465 12.0486 92.5501 12.0857C92.4883 12.1027 92.4578 12.1649 92.4599 12.2725L92.4614 12.5519C92.4789 12.6598 92.4878 12.7759 92.4882 12.9003L92.4921 13.2719C92.5093 13.3965 92.5172 13.4889 92.5188 13.5518C93.506 13.138 94.4571 12.9273 95.3722 12.9186C96.4717 12.9092 97.3419 13.0561 97.98 13.359C98.6347 13.6637 98.9657 14.2414 98.9729 15.0936C98.9827 16.0241 98.6723 16.7626 98.0414 17.3118C97.4259 17.86 96.6316 18.1924 95.6558 18.3103C95.5015 18.3436 95.3084 18.3608 95.075 18.3632C94.8428 18.3492 94.6099 18.3512 94.3779 18.3692C94.159 18.3852 93.9416 18.4184 93.7279 18.4683C93.6484 18.4837 93.5727 18.5146 93.5052 18.5594C93.4377 18.6041 93.3796 18.6617 93.3345 18.7289C93.555 19.0978 93.8438 19.3283 94.2025 19.4176C94.5597 19.507 94.9081 19.5501 95.249 19.5469C95.832 19.5427 96.4111 19.4508 96.9668 19.2744C97.4848 19.1073 98.0244 19.0162 98.5686 19.0039C98.8481 19.0009 99.104 19.0534 99.338 19.1585C99.5874 19.2653 99.7969 19.4105 99.9693 19.5954C100.142 19.7789 100.276 19.9869 100.371 20.2192C100.482 20.4504 100.539 20.6904 100.541 20.9377C100.547 21.6195 100.351 22.187 99.952 22.6402C99.5425 23.1026 99.0392 23.4723 98.4754 23.7247C97.8769 23.9975 97.2453 24.1909 96.5967 24.3C96.0141 24.4071 95.424 24.4675 94.8318 24.4808C93.9428 24.4927 93.0568 24.3758 92.2013 24.1335C91.3412 23.8845 90.5171 23.5248 89.7497 23.0634ZM99.496 9.02062C99.506 8.83187 99.4553 8.64488 99.3514 8.48701C99.2816 8.38751 99.1943 8.30156 99.0937 8.23337C99.0438 8.19633 98.9842 8.17474 98.9222 8.1713C98.8602 8.16786 98.7985 8.18272 98.7448 8.21402C98.5911 8.29204 98.5145 8.42465 98.5164 8.61047C98.5173 8.7809 98.5658 8.94387 98.6606 9.09797C98.8483 9.36003 99.0591 9.43537 99.2904 9.32393C99.3402 9.28962 99.3864 9.25026 99.4282 9.20648C99.4518 9.18194 99.4701 9.15272 99.4818 9.12071C99.4935 9.0887 99.4983 9.05462 99.496 9.02062ZM115.61 14.8877C115.514 16.1751 114.998 17.2336 114.06 18.0646C114.173 18.5446 114.263 19.0394 114.33 19.5505C114.412 20.0452 114.456 20.5182 114.46 20.9666C114.468 21.851 114.265 22.558 113.853 23.0892C113.454 23.6192 112.844 23.8895 112.023 23.8973C111.519 23.9098 111.018 23.8114 110.556 23.609C110.141 23.415 109.767 23.1421 109.456 22.8053C109.142 22.4519 108.894 22.0449 108.723 21.6038C108.561 21.1412 108.477 20.6547 108.476 20.1645C108.235 20.1664 107.994 20.1534 107.755 20.1253C107.522 20.0956 107.274 20.0601 107.011 20.0159L107.155 20.5718C107.237 20.9128 107.277 21.1916 107.28 21.4081C107.282 21.7183 107.223 22.0202 107.102 22.3168C106.979 22.5994 106.799 22.854 106.574 23.065C106.359 23.2843 106.098 23.458 105.789 23.5847C105.484 23.7142 105.155 23.7804 104.823 23.7795C104.492 23.7785 104.164 23.7105 103.859 23.5793C103.53 23.4418 103.223 23.257 102.948 23.0308C102.68 22.7832 102.443 22.5043 102.242 22.2C102.053 21.8927 101.916 21.5564 101.836 21.2045C101.643 20.319 101.472 19.4289 101.322 18.535C101.215 17.7785 101.122 17.02 101.045 16.2598C100.979 15.5876 100.934 14.9136 100.91 14.2387C100.888 13.611 100.874 12.983 100.869 12.355C100.863 11.948 100.906 11.5418 100.997 11.145C101.101 10.7559 101.346 10.4129 101.731 10.1145C103.624 8.79496 105.618 8.12413 107.71 8.10476C108.766 8.0857 109.819 8.23249 110.829 8.53975C111.734 8.80959 112.581 9.24264 113.33 9.81755C114.03 10.3332 114.601 11.0041 114.999 11.7776C115.41 12.5497 115.62 13.4002 115.628 14.3293L115.631 14.6087C115.632 14.7009 115.625 14.7944 115.61 14.8877ZM110.221 12.9628C109.799 12.8229 109.372 12.7028 108.939 12.6027C108.513 12.4848 108.075 12.4113 107.634 12.3831C107.213 12.3554 106.791 12.391 106.381 12.4887C105.993 12.5845 105.647 12.7817 105.34 13.0803C105.357 13.3278 105.383 13.6301 105.418 13.9855C105.452 14.3256 105.502 14.659 105.567 14.9843C105.632 15.3083 105.72 15.5866 105.831 15.8178C105.942 16.0351 106.082 16.1412 106.252 16.1403C106.376 16.1539 106.493 16.1687 106.602 16.1834L106.974 16.1794C107.419 16.1695 107.862 16.1188 108.298 16.0278C108.792 15.9145 109.256 15.7629 109.688 15.5729C110.081 15.4069 110.447 15.1839 110.774 14.911C111.067 14.6443 111.211 14.3482 111.208 14.0227C111.185 13.7656 111.066 13.5265 110.876 13.3527C110.693 13.1711 110.468 13.0372 110.221 12.9628ZM114.608 12.2002C114.618 12.0115 114.567 11.8246 114.463 11.6666C114.393 11.5674 114.306 11.4816 114.206 11.413C114.156 11.376 114.096 11.3544 114.034 11.3509C113.972 11.3475 113.91 11.3623 113.857 11.3936C113.703 11.4731 113.626 11.6057 113.628 11.7915C113.63 11.9638 113.68 12.1322 113.773 12.2776C113.96 12.5397 114.171 12.615 114.402 12.505C114.452 12.4703 114.498 12.431 114.54 12.3875C114.563 12.3625 114.582 12.333 114.593 12.3008C114.605 12.2686 114.61 12.2344 114.608 12.2002ZM118.697 22.7867C117.949 22.3447 117.447 21.7371 117.191 20.9639C116.784 19.7461 116.477 18.4976 116.272 17.2304C116.076 16.0006 115.971 14.7581 115.957 13.5129C115.95 12.7222 115.974 11.9391 116.028 11.1635C116.099 10.3882 116.214 9.61244 116.377 8.83478C116.452 8.40042 116.595 8.04283 116.809 7.76203C117.038 7.46477 117.431 7.22796 117.988 7.053C118.781 6.82217 119.587 6.6359 120.401 6.49509C121.169 6.36444 121.945 6.29454 122.724 6.28602C123.576 6.27885 124.375 6.3335 125.12 6.44995C125.793 6.54639 126.451 6.72767 127.078 6.98947C127.639 7.23225 128.076 7.53687 128.39 7.90615C128.718 8.26034 128.885 8.66866 128.89 9.1339C128.897 9.51594 128.83 9.8957 128.691 10.2517C128.572 10.5763 128.384 10.8714 128.14 11.1168C127.903 11.3579 127.621 11.5503 127.31 11.6831C126.989 11.8291 126.641 11.9038 126.288 11.9021C125.653 11.9079 124.963 11.8847 124.218 11.8297C123.489 11.7737 122.683 11.751 121.8 11.759C121.697 11.7536 121.594 11.7706 121.498 11.809C121.436 11.8246 121.405 11.8868 121.407 11.9958L121.409 12.2752C121.426 12.3831 121.435 12.4992 121.436 12.6235L121.44 12.9952C121.457 13.1184 121.465 13.2122 121.465 13.2736C122.454 12.8612 123.405 12.6506 124.32 12.6419C125.419 12.6311 126.29 12.778 126.928 13.0823C127.581 13.3855 127.913 13.9647 127.92 14.8169C127.93 15.746 127.618 16.4858 126.989 17.0337C126.374 17.5833 125.579 17.9156 124.603 18.0335C124.449 18.0655 124.255 18.084 124.023 18.0851C123.79 18.0722 123.557 18.0747 123.326 18.0925C123.106 18.1078 122.889 18.141 122.675 18.1916C122.515 18.2228 122.374 18.3159 122.282 18.4508C122.503 18.821 122.791 19.0501 123.149 19.1409C123.507 19.2303 123.856 19.2734 124.197 19.2702C124.786 19.2635 125.358 19.1741 125.914 18.9977C126.432 18.8306 126.972 18.7394 127.516 18.7271C127.796 18.7242 128.052 18.7753 128.286 18.8818C128.534 18.9886 128.744 19.1337 128.917 19.3173C129.089 19.5022 129.224 19.7102 129.318 19.9411C129.43 20.1723 129.485 20.4123 129.489 20.661C129.495 21.3427 129.298 21.9102 128.9 22.3634C128.501 22.8166 128.008 23.1786 127.422 23.448C126.835 23.7159 126.21 23.9091 125.544 24.0233C124.962 24.1306 124.372 24.1906 123.779 24.2027C122.89 24.2151 122.004 24.0986 121.149 23.8568C120.289 23.6077 119.465 23.248 118.697 22.7867ZM128.444 8.74249C128.453 8.55376 128.403 8.36683 128.299 8.20888C128.229 8.10981 128.142 8.02435 128.041 7.95665C127.992 7.9194 127.932 7.89756 127.87 7.89387C127.808 7.89019 127.746 7.90479 127.692 7.93589C127.537 8.01528 127.462 8.14793 127.464 8.33374C127.465 8.50417 127.513 8.66715 127.608 8.82124C127.796 9.08191 128.007 9.15864 128.238 9.0472C128.288 9.01253 128.334 8.97318 128.376 8.92974C128.399 8.9048 128.417 8.87533 128.429 8.84313C128.441 8.81093 128.446 8.77668 128.444 8.74249ZM130.645 21.0215C130.376 19.8361 130.186 18.634 130.077 17.4234C129.976 16.3103 129.911 15.1942 129.882 14.077L129.844 12.6361C129.903 12.2937 129.945 11.8908 129.973 11.4248C130.014 10.9604 130.065 10.5103 130.122 10.0756C130.195 9.62581 130.285 9.22947 130.389 8.88648C130.511 8.52986 130.679 8.29566 130.895 8.18532C131.707 7.74698 132.571 7.4105 133.466 7.1835C134.308 6.96179 135.173 6.84398 136.043 6.83271C137.935 6.81501 139.791 7.3316 141.616 8.38396C142.675 9.00938 143.481 9.80866 144.033 10.779C144.584 11.7507 144.867 12.8639 144.879 14.1199C144.884 14.7709 144.853 15.3905 144.78 15.9799C144.729 16.54 144.626 17.0941 144.471 17.6348C144.22 18.5098 143.827 19.3377 143.309 20.086C142.789 20.8201 142.15 21.4629 141.42 21.988C139.898 23.0978 138.065 23.7008 136.182 23.7119C135.566 23.7183 134.951 23.6699 134.343 23.5672C133.767 23.4879 133.203 23.3371 132.665 23.1183C132.193 22.9076 131.758 22.6212 131.378 22.2705C131.019 21.9334 130.764 21.4997 130.645 21.0215ZM134.44 14.1963C134.441 14.3207 134.435 14.5371 134.422 14.8469L134.433 15.8933C134.436 16.2803 134.448 16.6842 134.468 17.1023C134.503 17.5206 134.561 17.9072 134.642 18.2636C134.722 18.6032 134.834 18.8889 134.975 19.1208C135.117 19.3359 135.304 19.4428 135.537 19.4404C136.158 19.4343 136.768 19.2851 137.322 19.0044C137.9 18.7108 138.424 18.3203 138.87 17.8499C139.324 17.3902 139.689 16.8509 139.947 16.259C140.22 15.6678 140.354 15.0698 140.348 14.4648C140.347 14.0104 140.231 13.5636 140.01 13.1662C139.805 12.7501 139.507 12.3868 139.139 12.1044C138.761 11.7875 138.324 11.547 137.854 11.3964C137.336 11.2271 136.792 11.1458 136.247 11.1557C136.076 11.1579 135.883 11.1667 135.667 11.1849C135.465 11.1865 135.272 11.2191 135.086 11.284C134.91 11.3281 134.744 11.4086 134.6 11.5203C134.477 11.6143 134.417 11.7542 134.419 11.9414L134.44 14.1963ZM143.524 11.0164C143.533 10.8278 143.482 10.6413 143.38 10.4828C143.309 10.3837 143.221 10.2982 143.12 10.2305C143.071 10.1929 143.011 10.1709 142.949 10.1672C142.887 10.1635 142.825 10.1783 142.772 10.2097C142.618 10.2892 142.541 10.4218 142.543 10.6076C142.546 10.778 142.593 10.941 142.687 11.0951C142.877 11.3558 143.086 11.4311 143.317 11.3211C143.367 11.2864 143.414 11.2471 143.456 11.2036C143.48 11.1785 143.498 11.149 143.509 11.1168C143.521 11.0847 143.526 11.0505 143.524 11.0164ZM152.251 22.2098C151.945 21.0612 151.739 19.8883 151.636 18.7044C151.547 17.5054 151.497 16.3039 151.485 15.1018C151.473 13.8472 151.555 12.6378 151.73 11.4734C151.92 10.308 152.281 9.09555 152.811 7.83475C152.901 7.58647 153.124 7.38268 153.479 7.22476C153.834 7.06544 154.244 6.95328 154.708 6.88687C155.176 6.80468 155.649 6.75369 156.124 6.73422C156.606 6.69887 157.008 6.67877 157.334 6.67672C158.296 6.66513 159.256 6.76488 160.196 6.974C161.174 7.17772 162.123 7.50453 163.019 7.94661C163.034 7.96227 163.05 7.96955 163.065 7.96985C163.097 7.96908 163.119 7.97649 163.136 7.99218C164.866 8.96727 165.739 10.2693 165.754 11.8969C165.759 12.439 165.679 12.9906 165.514 13.5503C165.364 14.0935 165.139 14.7624 164.835 15.5555C165.773 16.2749 166.246 17.1935 166.257 18.3097C166.266 19.2542 166.018 20.0553 165.513 20.7104C165.007 21.3811 164.361 21.9345 163.621 22.333C162.842 22.7524 162.008 23.0579 161.142 23.2403C160.319 23.4264 159.479 23.528 158.635 23.5435C158.41 23.5459 158.185 23.5406 157.96 23.5276L157.309 23.5331C157.098 23.5262 156.888 23.5049 156.681 23.4692C156.353 23.437 156.027 23.3939 155.702 23.3398C155.346 23.2812 154.965 23.2152 154.561 23.1403C154.202 23.0589 153.844 22.9695 153.489 22.8722C153.203 22.782 152.923 22.6758 152.649 22.5541C152.416 22.449 152.283 22.3333 152.251 22.2098ZM160.059 12.1145C159.544 11.7839 158.976 11.5455 158.379 11.4099C157.782 11.2594 157.175 11.156 156.562 11.1008L156.593 14.3798C156.887 14.2835 157.25 14.1718 157.684 14.0434C158.131 13.8998 158.564 13.756 158.981 13.6119C159.398 13.4537 159.753 13.2944 160.047 13.1367C160.339 12.979 160.484 12.8225 160.483 12.6675C160.481 12.4816 160.339 12.2973 160.059 12.1145ZM160.934 18.4297C160.249 18.1005 159.518 17.8799 158.765 17.7758C158.033 17.6744 157.303 17.5573 156.576 17.4245L156.597 19.5872C156.675 19.6027 156.744 19.6096 156.806 19.608L157.039 19.607C157.397 19.6002 157.754 19.5655 158.107 19.5034C158.494 19.4369 158.865 19.3561 159.221 19.2597C159.592 19.1482 159.932 19.0207 160.241 18.8786C160.55 18.7352 160.78 18.586 160.934 18.4297ZM164.931 10.9744C164.943 10.7783 164.892 10.5838 164.786 10.4184C164.722 10.3079 164.634 10.2132 164.529 10.141C164.478 10.104 164.419 10.0825 164.356 10.079C164.294 10.0756 164.232 10.0904 164.178 10.1217C164.025 10.1997 163.948 10.3323 163.95 10.5195C163.952 10.7063 164.002 10.8895 164.095 11.0517C164.268 11.3456 164.478 11.4363 164.725 11.3252C164.775 11.2905 164.821 11.2512 164.864 11.2077C164.912 11.1396 164.936 11.0575 164.931 10.9744ZM173.931 22.4678C173.648 22.8966 173.289 23.2702 172.872 23.5703C172.495 23.8656 172.03 24.0258 171.552 24.0251C171.23 24.0285 170.911 23.9598 170.62 23.824C170.322 23.7024 170.052 23.5235 169.824 23.2973C169.588 23.0645 169.396 22.7904 169.258 22.4887C169.129 22.1558 169.062 21.8016 169.062 21.4443C169.058 20.9273 169.115 20.4116 169.233 19.9083C169.368 19.3801 169.526 18.8594 169.706 18.3461C169.904 17.8331 170.116 17.326 170.343 16.8289C170.57 16.3151 170.79 15.8249 171.003 15.3569C171.033 15.2793 171.057 15.2099 171.07 15.1473C171.102 15.0819 171.117 15.0098 171.115 14.9373C171.114 14.7668 171.012 14.5749 170.808 14.36C170.362 13.8909 169.908 13.4299 169.446 12.9772C168.975 12.5014 168.521 12.0094 168.084 11.5022C167.681 11.0247 167.318 10.515 166.999 9.97813C166.715 9.46977 166.571 8.98225 166.566 8.51701C166.56 7.86599 166.749 7.35284 167.132 6.97756C167.517 6.58694 168.003 6.38825 168.592 6.38295C169.104 6.37752 169.569 6.48855 169.99 6.71742C170.427 6.92985 170.824 7.20577 171.185 7.54383C171.559 7.88077 171.911 8.24938 172.242 8.64971C172.586 9.04891 172.922 9.42559 173.252 9.77842C173.573 9.41869 173.888 9.03651 174.193 8.63038C174.515 8.22458 174.845 7.84966 175.183 7.50563C175.536 7.16049 175.905 6.87851 176.291 6.65693C176.692 6.42029 177.14 6.30049 177.636 6.29616C178.039 6.29144 178.419 6.37285 178.778 6.54045C179.135 6.69267 179.447 6.89848 179.713 7.15927C179.995 7.42038 180.214 7.72077 180.373 8.05908C180.546 8.39909 180.635 8.73884 180.639 9.07975C180.642 9.38989 180.574 9.6931 180.439 9.98938L173.931 22.4678ZM179.726 8.48512C179.736 8.29637 179.685 8.10937 179.581 7.95151C179.512 7.85167 179.425 7.76565 179.324 7.69786C179.274 7.66082 179.214 7.63924 179.152 7.6358C179.09 7.63236 179.029 7.64722 178.975 7.67851C178.82 7.75651 178.745 7.88914 178.745 8.07493C178.748 8.24748 178.798 8.41596 178.889 8.56243C179.078 8.82452 179.288 8.89983 179.52 8.78841C179.57 8.75374 179.616 8.71442 179.658 8.67097C179.682 8.64624 179.7 8.617 179.711 8.58504C179.723 8.55308 179.728 8.51909 179.726 8.48512ZM190.731 17.4474C189.644 17.1622 188.786 16.6134 188.158 15.798C187.545 14.9815 187.271 13.9621 187.339 12.7356C187.395 11.9206 187.642 11.1303 188.06 10.4281C188.503 9.69444 189.071 9.04374 189.738 8.50516C190.443 7.94932 191.232 7.51003 192.075 7.20405C192.911 6.87551 193.799 6.70157 194.697 6.6907C195.193 6.70174 195.713 6.76632 196.257 6.88445C196.786 6.97731 197.298 7.15269 197.773 7.40422C198.241 7.64797 198.616 7.97094 198.898 8.37034C199.181 8.75578 199.302 9.23445 199.26 9.80912C199.242 10.1805 199.151 10.5447 198.992 10.8809C198.844 11.1874 198.633 11.459 198.372 11.6776C198.097 11.9049 197.784 12.0809 197.447 12.1974C197.094 12.3113 196.726 12.3697 196.355 12.3703C196.091 12.3729 195.83 12.3202 195.587 12.2157C195.322 12.0851 195.09 11.8968 194.908 11.6647C194.836 11.6142 194.758 11.5754 194.674 11.5498C194.595 11.508 194.507 11.4853 194.417 11.4834C194.17 11.4855 193.899 11.5571 193.605 11.6995L192.842 12.0324C192.742 12.0881 192.668 12.1803 192.634 12.2896C192.593 12.4086 192.531 12.5195 192.452 12.6171C192.546 12.6636 192.638 12.7241 192.733 12.8013C192.823 12.869 192.926 12.9155 193.037 12.9372C193.533 12.9943 194.036 13.0292 194.549 13.0392C195.06 13.0505 195.564 13.1064 196.061 13.211C197.615 13.5527 198.783 14.1384 199.566 14.968C200.349 15.7822 200.708 16.8088 200.642 18.0493C200.602 18.747 200.407 19.4234 200.056 20.0787C199.713 20.7269 199.254 21.3065 198.702 21.7886C198.132 22.2748 197.469 22.6684 196.713 22.9694C195.954 23.2756 195.142 23.4334 194.323 23.4341C193.506 23.4332 192.693 23.332 191.901 23.1329C191.427 23.0259 190.96 22.8904 190.502 22.7271C190.057 22.5564 189.634 22.334 189.241 22.0643C188.892 21.8003 188.597 21.4716 188.372 21.0961C188.147 20.7105 188.045 20.2657 188.079 19.8207C188.093 19.5723 188.16 19.332 188.282 19.0983C188.402 18.8661 188.566 18.6592 188.765 18.4889C188.965 18.3168 189.188 18.1745 189.435 18.0633C189.697 17.9525 189.976 17.8965 190.271 17.8938C190.593 17.8893 190.911 17.9576 191.203 18.0935C191.498 18.2152 191.786 18.3521 192.066 18.5042C192.347 18.6409 192.62 18.7775 192.884 18.914C193.164 19.0354 193.443 19.0953 193.723 19.0923C193.921 19.0938 194.117 19.0602 194.303 18.9933C194.474 18.9142 194.657 18.7962 194.857 18.6395C194.776 18.5587 194.698 18.4742 194.624 18.3863C194.56 18.3032 194.468 18.2463 194.365 18.2262C193.744 18.0773 193.13 17.9508 192.525 17.8482C191.92 17.7454 191.321 17.6116 190.731 17.4474ZM198.652 9.28047C198.66 9.09187 198.61 8.90528 198.507 8.74686C198.437 8.647 198.349 8.56098 198.248 8.49319C198.198 8.45615 198.138 8.43456 198.076 8.43112C198.014 8.42768 197.953 8.44254 197.899 8.47384C197.745 8.55187 197.669 8.68447 197.671 8.87028C197.673 9.04074 197.72 9.2037 197.815 9.3578C198.004 9.61988 198.213 9.69519 198.445 9.58375C198.495 9.54912 198.541 9.5098 198.584 9.46633C198.607 9.44142 198.625 9.41214 198.636 9.38023C198.648 9.34831 198.653 9.31441 198.652 9.28047ZM215.752 13.8355C215.889 15.1526 215.807 16.3383 215.507 17.3955C215.236 18.3951 214.771 19.3318 214.139 20.1527C213.547 20.9155 212.81 21.5543 211.971 22.0326C211.17 22.5001 210.291 22.8163 209.376 22.9655C208.484 23.1288 207.568 23.1214 206.679 22.9438C205.786 22.7703 204.942 22.4055 204.204 21.8746C203.454 21.3237 202.812 20.5862 202.276 19.6609C201.756 18.7359 201.427 17.6162 201.291 16.2991C201.188 15.4106 201.196 14.5128 201.312 13.626C201.434 12.7349 201.718 11.8734 202.148 11.0833C202.757 9.94515 203.675 9.00161 204.796 8.36068C205.911 7.72042 207.173 7.37971 208.459 7.37171C209.451 7.36306 210.367 7.53173 211.208 7.88052C212.035 8.1962 212.796 8.66181 213.453 9.25393C214.093 9.83693 214.621 10.5334 215.008 11.3082C215.402 12.0953 215.651 12.9382 215.752 13.8355ZM210.376 18.0262C210.68 17.5265 210.908 17.0141 211.058 16.4848C211.208 15.957 211.249 15.406 211.182 14.8334C211.144 14.4612 211.062 14.0949 210.938 13.7419C210.815 13.3792 210.639 13.0365 210.417 12.7247C210.216 12.4194 209.952 12.1604 209.643 11.9651C209.33 11.766 208.965 11.6641 208.594 11.6723C208.129 11.6773 207.719 11.8202 207.366 12.1025C207.012 12.3694 206.713 12.7141 206.469 13.134C206.219 13.5691 206.043 14.0423 205.947 14.5347C205.844 15.024 205.818 15.5262 205.869 16.0236C205.919 16.4562 206.023 16.8591 206.182 17.2295C206.356 17.5835 206.561 17.892 206.796 18.1536C207.047 18.3987 207.326 18.5899 207.638 18.7273C207.965 18.8636 208.299 18.9301 208.64 18.927C208.919 18.924 209.221 18.867 209.546 18.7546C209.869 18.6282 210.146 18.3849 210.376 18.0262ZM213.699 10.6011C213.708 10.4125 213.657 10.2259 213.554 10.0675C213.484 9.96791 213.396 9.88195 213.295 9.81379C213.245 9.77674 213.186 9.75517 213.124 9.75173C213.062 9.74829 213 9.76313 212.946 9.79443C212.793 9.87246 212.716 10.0051 212.718 10.1909C212.72 10.3613 212.767 10.5243 212.862 10.6784C213.051 10.9405 213.261 11.0158 213.492 10.9043C213.542 10.8697 213.589 10.8304 213.631 10.7869C213.654 10.762 213.672 10.7327 213.684 10.7008C213.695 10.6689 213.701 10.635 213.699 10.6011ZM222.312 15.6798C222.285 16.0214 222.25 16.363 222.206 16.7044C222.178 17.0446 222.142 17.3792 222.1 17.7052C222.101 17.8435 222.109 17.9289 222.125 17.9599C222.157 17.9913 222.235 18.0207 222.358 18.0511C222.623 18.0953 222.871 18.1937 223.106 18.3463C223.34 18.499 223.543 18.6901 223.716 18.9211C223.888 19.1368 224.03 19.384 224.142 19.6613C224.252 19.9387 224.325 20.225 224.358 20.519C224.365 21.2483 224.061 21.8626 223.447 22.3647C222.846 22.8517 222.02 23.0996 220.965 23.1098C220.48 23.1101 219.997 23.0599 219.522 22.9602C219.026 22.8616 218.541 22.7103 218.077 22.5089C217.67 22.3312 217.298 22.0833 216.977 21.7765C216.68 21.469 216.528 21.1295 216.526 20.7579C216.501 19.7964 216.467 18.7579 216.426 17.6424C216.4 16.4953 216.404 15.3477 216.439 14.2009C216.474 13.0073 216.571 11.8051 216.73 10.5943C216.89 9.36823 217.149 8.18039 217.511 7.02946C217.57 6.80726 217.688 6.6053 217.853 6.44525C218.022 6.2893 218.208 6.17138 218.407 6.09146C218.609 5.9962 218.817 5.9318 219.034 5.89971C219.265 5.86649 219.482 5.84836 219.685 5.84671C220.397 5.83961 220.956 5.95803 221.362 6.20198C221.767 6.43055 222.071 6.72981 222.277 7.10116C222.482 7.45576 222.61 7.84935 222.66 8.28334C222.712 8.71596 222.738 9.13414 222.742 9.53788C222.751 10.5605 222.707 11.592 222.609 12.6307C222.511 13.6554 222.412 14.6718 222.312 15.6798ZM221.887 7.61599C221.896 7.42726 221.846 7.24033 221.742 7.08238C221.672 6.98288 221.585 6.89692 221.484 6.82873C221.434 6.79169 221.375 6.77011 221.313 6.76667C221.251 6.76323 221.189 6.77809 221.135 6.80939C220.98 6.88878 220.905 7.02001 220.906 7.2072C220.909 7.37931 220.959 7.54733 221.05 7.6933C221.239 7.95539 221.448 8.0307 221.681 7.92068C221.731 7.8855 221.777 7.84571 221.819 7.80184C221.842 7.77711 221.86 7.74787 221.872 7.71591C221.884 7.68395 221.889 7.64996 221.887 7.61599ZM227.274 22.7701C226.344 22.7786 225.69 22.5144 225.313 21.9749C224.936 21.4214 224.743 20.7025 224.734 19.8181C224.732 19.6086 224.738 19.399 224.751 19.1899C224.765 18.9737 224.787 18.7478 224.815 18.5151C224.929 17.5842 225.092 16.6292 225.299 15.6512C225.518 14.689 225.788 13.7393 226.109 12.8063C226.426 11.8738 226.789 11.0022 227.2 10.1917C227.61 9.38248 228.076 8.67219 228.598 8.06354C229.068 7.48138 229.638 6.98775 230.282 6.60586C230.898 6.24349 231.562 6.05805 232.276 6.05097C233.081 6.04427 233.788 6.21587 234.396 6.56572C235.004 6.90161 235.527 7.37692 235.968 7.9931C236.423 8.5928 236.801 9.30136 237.104 10.1202C237.422 10.924 237.686 11.7965 237.897 12.7407C238.106 13.6681 238.27 14.6351 238.389 15.6417C238.523 16.6486 238.632 17.6467 238.721 18.6387C238.724 19.104 238.666 19.5694 238.547 20.035C238.45 20.4834 238.274 20.9106 238.025 21.296C237.796 21.6694 237.49 21.9892 237.127 22.2339C236.773 22.4701 236.347 22.5903 235.851 22.5946C235.216 22.6018 234.617 22.3667 234.055 21.892C233.871 21.7347 233.739 21.5251 233.677 21.291C233.599 21.0391 233.535 20.7833 233.484 20.5246C233.442 20.2991 233.393 20.075 233.337 19.8527C233.289 19.6674 233.21 19.575 233.102 19.5757C232.606 19.5476 232.11 19.5291 231.613 19.5202C231.087 19.51 230.583 19.5072 230.102 19.5118C230.056 19.5123 230.009 19.5505 229.964 19.6293C229.927 19.7281 229.897 19.8292 229.873 19.932C229.844 20.0404 229.814 20.1571 229.784 20.2823C229.771 20.3822 229.765 20.4829 229.764 20.5836C229.74 21.2662 229.504 21.8036 229.058 22.1958C228.612 22.5712 228.018 22.7636 227.274 22.7701ZM233.317 15.2721C233.269 15.0104 233.227 14.7474 233.193 14.4833C233.158 14.2157 233.101 13.9516 233.023 13.6936C232.957 13.4286 232.861 13.1722 232.736 12.9295C232.614 12.65 232.446 12.3924 232.241 12.167L232.029 11.9827L231.845 12.1705C231.606 12.3827 231.397 12.6273 231.225 12.8973C231.073 13.146 230.935 13.4036 230.813 13.6688C230.706 13.9375 230.608 14.21 230.52 14.4858C230.445 14.7497 230.361 15.0065 230.271 15.2548L230.112 15.6987L233.391 15.666L233.317 15.2721ZM235.626 8.69324C235.634 8.50466 235.584 8.31814 235.481 8.15964C235.41 8.06044 235.323 7.97455 235.222 7.90597C235.172 7.86892 235.113 7.84734 235.051 7.8439C234.989 7.84046 234.927 7.85531 234.873 7.88661C234.719 7.96603 234.643 8.09864 234.645 8.28446C234.647 8.45668 234.697 8.62489 234.789 8.77056C234.978 9.03265 235.188 9.10796 235.419 8.99792C235.469 8.96328 235.515 8.92397 235.558 8.8805C235.581 8.85533 235.599 8.82582 235.611 8.79368C235.622 8.76153 235.627 8.72739 235.626 8.69324ZM253.279 13.8485C253.258 14.741 253.22 15.633 253.166 16.524C253.139 16.9733 253.105 17.4308 253.062 17.8965C253.035 18.3457 252.993 18.7961 252.935 19.2461C252.894 19.6658 252.766 20.0767 252.552 20.4819C252.36 20.8797 252.104 21.2436 251.795 21.5595C251.508 21.8697 251.173 22.1319 250.802 22.3364C250.448 22.525 250.085 22.6213 249.713 22.6253C249.096 22.638 248.497 22.4196 248.033 22.0129C247.548 21.5845 247.101 21.0841 246.694 20.5146C246.29 19.9383 245.912 19.3446 245.56 18.7354C245.27 18.2133 244.922 17.7253 244.523 17.2807C244.502 17.2939 244.478 17.302 244.454 17.3045C244.429 17.3069 244.406 17.3151 244.385 17.3283C244.465 17.7154 244.546 18.0871 244.627 18.4421C244.724 18.7973 244.759 19.1696 244.731 19.5574C244.706 19.9531 244.607 20.3405 244.44 20.6999C244.294 21.048 244.084 21.3653 243.821 21.6349C243.575 21.9011 243.275 22.1132 242.92 22.2711C242.571 22.432 242.191 22.5152 241.806 22.5148C241.341 22.532 240.88 22.4155 240.479 22.1789C240.119 21.9345 239.86 21.5495 239.699 21.024C239.38 19.9895 239.175 18.9232 239.088 17.8441C239 16.7537 238.99 15.6584 239.057 14.5666C239.083 14.0852 239.117 13.6039 239.159 13.1242C239.217 12.6421 239.298 12.1617 239.401 11.6804C239.504 11.167 239.67 10.6771 239.899 10.2108C240.111 9.76607 240.389 9.35573 240.724 8.9935C241.047 8.63381 241.4 8.35153 241.785 8.14671C242.186 7.92542 242.612 7.81217 243.062 7.80834C243.433 7.80439 243.806 7.90243 244.18 8.09968C244.569 8.28184 244.936 8.52644 245.279 8.83343C245.624 9.14044 245.944 9.48609 246.243 9.87043C246.541 10.2394 246.801 10.609 247.021 10.9793C247.158 10.6984 247.272 10.4576 247.362 10.2554C247.44 10.0598 247.548 9.87796 247.683 9.71685C247.828 9.55593 248.011 9.4341 248.215 9.36262C248.446 9.2833 248.755 9.24182 249.143 9.2382C249.764 9.2321 250.323 9.37426 250.821 9.66332C251.32 9.93842 251.75 10.2988 252.11 10.7444C252.471 11.1746 252.747 11.6689 252.938 12.2243C253.145 12.7801 253.259 13.3215 253.279 13.8485ZM252.167 11.7903C252.177 11.6016 252.126 11.4146 252.022 11.2567C251.952 11.1572 251.865 11.0713 251.765 11.0031C251.715 10.966 251.655 10.9444 251.593 10.941C251.531 10.9376 251.469 10.9524 251.416 10.9837C251.26 11.0631 251.185 11.1943 251.186 11.3815C251.189 11.5536 251.239 11.7217 251.33 11.8676C251.519 12.1297 251.729 12.205 251.961 12.0936C252.011 12.0594 252.057 12.02 252.099 11.9762C252.122 11.9514 252.14 11.9222 252.152 11.8902C252.164 11.8583 252.169 11.8243 252.167 11.7903ZM256.221 22.4934C255.291 22.5019 254.637 22.2377 254.261 21.6982C253.883 21.1433 253.691 20.4244 253.681 19.5414C253.682 19.1058 253.709 18.6707 253.762 18.2383C253.877 17.3075 254.039 16.3524 254.247 15.3745C254.47 14.3955 254.74 13.4467 255.056 12.5295C255.372 11.597 255.737 10.7255 256.147 9.91492C256.558 9.10577 257.024 8.39547 257.546 7.78542C258.066 7.16138 258.627 6.67502 259.228 6.32771C259.832 5.96935 260.52 5.7783 261.222 5.77422C262.028 5.76615 262.736 5.93775 263.344 6.289C263.952 6.62348 264.475 7.10019 264.915 7.71498C265.37 8.31608 265.749 9.02464 266.051 9.84347C266.368 10.6458 266.633 11.5198 266.844 12.464C267.054 13.3913 267.218 14.3583 267.337 15.365C267.469 16.3719 267.58 17.3699 267.667 18.3606C267.672 18.8258 267.614 19.2912 267.494 19.7583C267.398 20.2061 267.221 20.6328 266.973 21.0178C266.744 21.3917 266.438 21.712 266.074 21.9572C265.721 22.1934 265.295 22.3136 264.799 22.3179C264.163 22.3237 263.564 22.09 263.002 21.6139C262.818 21.4568 262.686 21.2471 262.624 21.0129C262.547 20.7614 262.482 20.5061 262.431 20.2479C262.39 20.0219 262.341 19.7974 262.285 19.5746C262.237 19.3892 262.158 19.2969 262.05 19.299C261.051 19.2458 260.05 19.224 259.05 19.2337C259.003 19.2342 258.957 19.2738 258.912 19.3512C258.875 19.4504 258.844 19.552 258.821 19.6553C258.791 19.7636 258.762 19.8804 258.732 20.0042C258.719 20.1046 258.712 20.2057 258.712 20.3069C258.687 20.9894 258.452 21.5268 258.006 21.9177C257.56 22.2945 256.965 22.4855 256.221 22.4934ZM262.264 14.9954C262.215 14.7332 262.174 14.4697 262.141 14.2052C262.106 13.9381 262.049 13.6744 261.97 13.4168C261.905 13.1519 261.808 12.8955 261.683 12.6528C261.562 12.3731 261.394 12.1154 261.188 11.8903L260.977 11.706L260.793 11.8938C260.547 12.1125 260.34 12.3557 260.173 12.6206C260.02 12.8691 259.882 13.1262 259.761 13.392C259.655 13.6554 259.556 13.9286 259.467 14.2077C259.392 14.4716 259.309 14.7284 259.218 14.978L259.059 15.4206L262.338 15.3893L262.264 14.9954ZM264.573 8.41652C264.582 8.22791 264.531 8.04134 264.429 7.88292C264.358 7.78336 264.271 7.6974 264.17 7.62924C264.12 7.5922 264.06 7.57062 263.998 7.56718C263.936 7.56374 263.874 7.57859 263.821 7.60989C263.667 7.68791 263.59 7.82052 263.592 8.00634C263.593 8.17816 263.642 8.33974 263.737 8.49384C263.926 8.75593 264.135 8.83124 264.366 8.7198C264.416 8.6859 264.463 8.64651 264.504 8.60235C264.528 8.57769 264.546 8.5485 264.558 8.51655C264.57 8.4846 264.575 8.45057 264.573 8.41652ZM25.4027 23.2554L21.3796 27.5073C21.2911 27.6001 21.1847 27.674 21.0668 27.7243C20.9488 27.7746 20.8218 27.8003 20.6936 27.7999L1.55168 27.865C1.46069 27.8647 1.37161 27.8388 1.29471 27.7901C1.21886 27.7421 1.15885 27.6728 1.12219 27.5908C1.08552 27.5088 1.07383 27.4179 1.08857 27.3293C1.10372 27.2408 1.14524 27.1588 1.20768 27.0942L5.23354 22.8437C5.32088 22.751 5.42646 22.6775 5.54364 22.6276C5.66104 22.5754 5.78824 22.5488 5.91672 22.5497L25.0573 22.4846C25.148 22.4844 25.237 22.5102 25.3135 22.559C25.39 22.6077 25.451 22.6774 25.4891 22.7598C25.5261 22.8415 25.5377 22.9325 25.5223 23.0209C25.5068 23.1093 25.4652 23.191 25.4027 23.2554ZM21.3359 14.7381C21.2476 14.645 21.1409 14.5713 21.0226 14.5216C20.9043 14.4719 20.777 14.4474 20.6487 14.4495L1.50674 14.5132C1.41607 14.5141 1.32747 14.5405 1.25103 14.5893C1.17554 14.638 1.11604 14.7078 1.07992 14.79C1.0438 14.8723 1.03266 14.9633 1.04789 15.0519C1.06299 15.1403 1.10476 15.222 1.16764 15.2861L5.22291 19.5107C5.31074 19.6036 5.41694 19.6772 5.53477 19.7269C5.6526 19.7766 5.77949 19.8012 5.90734 19.7991L25.0479 19.734C25.1151 19.7342 25.1816 19.7197 25.2427 19.6916C25.3038 19.6636 25.3581 19.6226 25.4019 19.5716C25.4456 19.5205 25.4778 19.4605 25.4961 19.3959C25.5145 19.3312 25.5186 19.2633 25.5081 19.1968C25.4934 19.1079 25.4516 19.0256 25.3884 18.9612L21.3359 14.7381ZM1.49738 11.7613L20.6407 11.6962C20.7692 11.6973 20.8965 11.6707 21.0138 11.6183C21.1318 11.5692 21.238 11.4956 21.3253 11.4023L25.3498 7.15173C25.3958 7.10287 25.4304 7.0444 25.4511 6.98055C25.4718 6.9167 25.478 6.84906 25.4695 6.7825C25.4609 6.71593 25.4376 6.65211 25.4014 6.59561C25.3652 6.53911 25.3168 6.49134 25.2599 6.45575C25.1831 6.4069 25.094 6.38096 25.003 6.38093L5.86242 6.44601C5.73451 6.44487 5.60774 6.4703 5.49015 6.52067C5.37256 6.57103 5.2667 6.64527 5.17927 6.73865L1.15335 10.9919C1.09127 11.0566 1.05022 11.1386 1.03562 11.2271C1.01981 11.3156 1.03087 11.4068 1.06737 11.4889C1.10386 11.571 1.16414 11.6403 1.2404 11.6878C1.31767 11.7368 1.4066 11.7609 1.49738 11.7613Z" fill="white"/>
</svg>
`,
                                withExternalLayout: !0
                            })]
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            iHT9ZTatU: {
                                style: {
                                    scale: .9
                                }
                            },
                            pS9PxnPNj: {
                                style: {
                                    scale: .8
                                }
                            },
                            Z8RUzHyTJ: {
                                style: {
                                    scale: .6
                                }
                            }
                        },
                        children: v(C.div, {
                            className: "framer-14v4s4t",
                            "data-framer-name": "Nav zBar",
                            transformTemplate: le,
                            children: [v(Tr, {
                                animate: Mr,
                                className: "framer-p3tywf",
                                "data-framer-appear-id": "p3tywf",
                                "data-framer-name": "Frame 1321316620",
                                initial: rt,
                                optimized: !0,
                                children: [e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                intrinsicHeight: 66.66666666666667,
                                                intrinsicWidth: 66.66666666666667,
                                                loading: c((a ?.y || 0) + 30 + 7 + 0),
                                                pixelHeight: 100,
                                                pixelWidth: 100,
                                                src: "/framerusercontent.com/images/n2Qt9HwjYCCcCooIUP9CvMcXY.png"
                                            }
                                        },
                                        pS9PxnPNj: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                intrinsicHeight: 66.66666666666667,
                                                intrinsicWidth: 66.66666666666667,
                                                loading: c((a ?.y || 0) + 30 + 7 + 0),
                                                pixelHeight: 100,
                                                pixelWidth: 100,
                                                src: "/framerusercontent.com/images/n2Qt9HwjYCCcCooIUP9CvMcXY.png"
                                            }
                                        },
                                        Z8RUzHyTJ: {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                intrinsicHeight: 66.66666666666667,
                                                intrinsicWidth: 66.66666666666667,
                                                loading: c((a ?.y || 0) + 30 + 0 + 0 + 0),
                                                pixelHeight: 100,
                                                pixelWidth: 100,
                                                src: "/framerusercontent.com/images/n2Qt9HwjYCCcCooIUP9CvMcXY.png"
                                            }
                                        }
                                    },
                                    children: e(X, {
                                        background: {
                                            alt: "",
                                            fit: "fill",
                                            intrinsicHeight: 66.66666666666667,
                                            intrinsicWidth: 66.66666666666667,
                                            loading: c((a ?.y || 0) + 40 + 7 + 0),
                                            pixelHeight: 100,
                                            pixelWidth: 100,
                                            src: "/framerusercontent.com/images/n2Qt9HwjYCCcCooIUP9CvMcXY.png"
                                        },
                                        className: "framer-mtjwbk",
                                        "data-framer-name": "jenicon"
                                    })
                                }), v("div", {
                                    className: "framer-1affd0l",
                                    "data-framer-name": "Frame 1321316621",
                                    children: [e("div", {
                                        className: "framer-19einn",
                                        "data-framer-name": "Frame 1321316622",
                                        children: e(b, {
                                            __fromCanvasComponent: !0,
                                            children: e(d, {
                                                children: e("p", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1NGIFBybyBEaXNwbGF5IFJlZ3VsYXI=",
                                                        "--framer-font-family": '"SF Pro Display Regular", "SF Pro Display Regular Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                        "--framer-font-size": "12px",
                                                        "--framer-letter-spacing": "0.26em",
                                                        "--framer-line-height": "98%",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                    },
                                                    children: "A TRIBUTE TO"
                                                })
                                            }),
                                            className: "framer-8x3r0h",
                                            "data-framer-name": "A TRIBUTE TO",
                                            fonts: ["CUSTOM;SF Pro Display Regular"],
                                            verticalAlignment: "top",
                                            withExternalLayout: !0
                                        })
                                    }), e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1Rlc3QgU8O2aG5lIEJyZWl0IEhhbGJmZXR0",
                                                    "--framer-font-family": '"Test S\xF6hne Breit Halbfett", "Test S\xF6hne Breit Halbfett Placeholder", sans-serif',
                                                    "--framer-font-size": "24px",
                                                    "--framer-line-height": "98%",
                                                    "--framer-text-alignment": "center",
                                                    "--framer-text-color": "rgb(255, 255, 255)"
                                                },
                                                children: "Jen-Hsun Huang"
                                            })
                                        }),
                                        className: "framer-p89u06",
                                        "data-framer-name": "Jensen Huang",
                                        fonts: ["CUSTOM;Test S\xF6hne Breit Halbfett"],
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })]
                                })]
                            }), v("div", {
                                className: "framer-lhwfvs",
                                "data-framer-name": "Frame 1321316606",
                                children: [e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 30 + 13.64 + 0
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 61,
                                        y: (a ?.y || 0) + 40 + 0 + 0,
                                        children: e(Vt, {
                                            animate: ni,
                                            className: "framer-6m9h9-container",
                                            "data-framer-appear-id": "6m9h9",
                                            initial: rt,
                                            nodeId: "sRONY053A",
                                            optimized: !0,
                                            rendersWithMotion: !0,
                                            scopeId: "augiA20Il",
                                            children: e(br, {
                                                height: "100%",
                                                id: "sRONY053A",
                                                layoutId: "sRONY053A",
                                                style: {
                                                    height: "100%"
                                                },
                                                width: "100%",
                                                xiGsyNi6Q: "https://x.com/jenhsunhuangsol"
                                            })
                                        })
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 30 + 13.64 + 0
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 61,
                                        y: (a ?.y || 0) + 40 + 0 + 0,
                                        children: e(Vt, {
                                            animate: oi,
                                            className: "framer-19v8drp-container",
                                            "data-framer-appear-id": "19v8drp",
                                            initial: rt,
                                            nodeId: "MabPE7gm4",
                                            optimized: !0,
                                            rendersWithMotion: !0,
                                            scopeId: "augiA20Il",
                                            children: e(vr, {
                                                height: "100%",
                                                id: "MabPE7gm4",
                                                layoutId: "MabPE7gm4",
                                                mqoNAA6Ye: "https://t.me/jenhsunhuangsol",
                                                style: {
                                                    height: "100%"
                                                },
                                                width: "100%"
                                            })
                                        })
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 30 + 13.64 + 0
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 61,
                                        y: (a ?.y || 0) + 40 + 0 + 0,
                                        children: e(Vt, {
                                            animate: li,
                                            className: "framer-nadyv6-container",
                                            "data-framer-appear-id": "nadyv6",
                                            initial: rt,
                                            nodeId: "jzKLWoT8S",
                                            optimized: !0,
                                            rendersWithMotion: !0,
                                            scopeId: "augiA20Il",
                                            children: e(Ur, {
                                                height: "100%",
                                                id: "jzKLWoT8S",
                                                layoutId: "jzKLWoT8S",
                                                style: {
                                                    height: "100%"
                                                },
                                                VbCeLLmJE: "https://linktr.ee/jhhonsol",
                                                width: "100%"
                                            })
                                        })
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 30 + 0 + 0
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 30 + 13.64 + 0
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 61,
                                        y: (a ?.y || 0) + 40 + 0 + 0,
                                        children: e(Vt, {
                                            animate: pi,
                                            className: "framer-1svf9fs-container",
                                            "data-framer-appear-id": "1svf9fs",
                                            initial: rt,
                                            nodeId: "fgpF8lldz",
                                            optimized: !0,
                                            rendersWithMotion: !0,
                                            scopeId: "augiA20Il",
                                            children: e(Er, {
                                                dnofhh7Jo: "https://press.jen-hsun.io/",
                                                height: "100%",
                                                id: "fgpF8lldz",
                                                layoutId: "fgpF8lldz",
                                                style: {
                                                    height: "100%"
                                                },
                                                width: "100%"
                                            })
                                        })
                                    })
                                })]
                            }), T() && e(Tr, {
                                animate: mi,
                                className: "framer-1koh2ub hidden-1n2e9ik",
                                "data-framer-appear-id": "1koh2ub",
                                initial: rt,
                                optimized: !0,
                                children: e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 30 + 4 + 0
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 30 + 4 + 0
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 53,
                                        width: "203px",
                                        y: (a ?.y || 0) + 40 + 4 + 0,
                                        children: e(ze, {
                                            className: "framer-vcfa8m-container",
                                            nodeId: "vCNSrpYy4",
                                            scopeId: "augiA20Il",
                                            children: e(Ir, {
                                                height: "100%",
                                                id: "vCNSrpYy4",
                                                layoutId: "vCNSrpYy4",
                                                style: {
                                                    height: "100%",
                                                    width: "100%"
                                                },
                                                width: "100%"
                                            })
                                        })
                                    })
                                })
                            })]
                        })
                    }), v("div", {
                        className: "framer-g83euk",
                        "data-framer-name": "Huang",
                        children: [e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 847 + 1852 - 776),
                                        pixelHeight: 3246,
                                        pixelWidth: 2952,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "983px",
                                        src: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png",
                                        srcSet: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=1024 931w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=2048 1862w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png 2952w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 847 + 1635 - 753),
                                        pixelHeight: 3246,
                                        pixelWidth: 2952,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "983px",
                                        src: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png",
                                        srcSet: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=1024 931w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=2048 1862w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png 2952w"
                                    },
                                    style: {
                                        scale: .72
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 556 + 1205 - 633),
                                        pixelHeight: 3246,
                                        pixelWidth: 2952,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "983px",
                                        src: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png",
                                        srcSet: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=1024 931w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=2048 1862w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png 2952w"
                                    },
                                    style: {
                                        scale: .32
                                    }
                                }
                            },
                            children: e(X, {
                                background: {
                                    alt: "",
                                    fit: "stretch",
                                    loading: c((a ?.y || 0) + 1057 + 2011 - 833),
                                    pixelHeight: 3246,
                                    pixelWidth: 2952,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "983px",
                                    src: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png",
                                    srcSet: "/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=1024 931w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png?scale-down-to=2048 1862w,/framerusercontent.com/images/EAkw1kJ6KnQpaCpUE3GUOCMvJQA.png 2952w"
                                },
                                className: "framer-zk0e7r",
                                "data-framer-name": "image 16"
                            })
                        }), e(Ee, {
                            children: e(w, {
                                breakpoint: l,
                                overrides: {
                                    pS9PxnPNj: {
                                        style: {
                                            scale: .8
                                        }
                                    },
                                    Z8RUzHyTJ: {
                                        style: {
                                            scale: .5
                                        }
                                    }
                                },
                                children: e(ze, {
                                    className: "framer-2lkp8g-container",
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    nodeId: "I8WHnsglA",
                                    rendersWithMotion: !0,
                                    scopeId: "augiA20Il",
                                    children: e(Ke, {
                                        alignment: "center",
                                        direction: "left",
                                        fadeOptions: {
                                            fadeAlpha: 0,
                                            fadeContent: !0,
                                            fadeInset: 1,
                                            fadeWidth: 100,
                                            overflow: !1
                                        },
                                        gap: 96,
                                        height: "100%",
                                        hoverFactor: 1,
                                        id: "I8WHnsglA",
                                        layoutId: "I8WHnsglA",
                                        padding: 10,
                                        paddingBottom: 10,
                                        paddingLeft: 10,
                                        paddingPerSide: !1,
                                        paddingRight: 10,
                                        paddingTop: 10,
                                        sizingOptions: {
                                            heightType: !0,
                                            widthType: !0
                                        },
                                        slots: [v(C.div, {
                                            className: "framer-13qlkx0",
                                            "data-framer-name": "Frame 1321316637",
                                            children: [e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    pixelHeight: 480,
                                                    pixelWidth: 1671,
                                                    sizes: "174.0625px",
                                                    src: "/framerusercontent.com/images/JpQ3Hl3CnaHlJxd6vH8KsrIt10.png",
                                                    srcSet: "/framerusercontent.com/images/JpQ3Hl3CnaHlJxd6vH8KsrIt10.png?scale-down-to=512 512w,/framerusercontent.com/images/JpQ3Hl3CnaHlJxd6vH8KsrIt10.png?scale-down-to=1024 1024w,/framerusercontent.com/images/JpQ3Hl3CnaHlJxd6vH8KsrIt10.png 1671w"
                                                },
                                                className: "framer-7o3hnb",
                                                "data-framer-name": "idWYj9M52I_1721723303280 1"
                                            }), e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    pixelHeight: 149,
                                                    pixelWidth: 800,
                                                    sizes: "215px",
                                                    src: "/framerusercontent.com/images/uC91Mr79wYmkSCF2K9WU9kck.png",
                                                    srcSet: "/framerusercontent.com/images/uC91Mr79wYmkSCF2K9WU9kck.png?scale-down-to=512 512w,/framerusercontent.com/images/uC91Mr79wYmkSCF2K9WU9kck.png 800w"
                                                },
                                                className: "framer-1ouubkj",
                                                "data-framer-name": "Ethereum_idN473ehUb_2"
                                            }), e(J, {
                                                className: "framer-kdotrc",
                                                "data-framer-name": "horizontal_logo",
                                                opacity: 1,
                                                svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 215 57.859"><g id="ss12749256166_1"><path d="M 0 0 L 215 0 L 215 57.859 L 0 57.859 Z" fill="transparent"></path><path d="M 31.612 16.799 L 26.871 14.061 C 26.086 13.607 24.803 13.607 24.018 14.061 L 19.278 16.798 C 18.255 17.39 18.251 18.357 19.273 18.953 L 24.023 21.726 C 24.808 22.184 26.091 22.184 26.871 21.726 L 31.621 18.953 C 32.639 18.357 32.639 17.386 31.616 16.798 L 31.612 16.798 Z" fill="rgb(66,49,200)"></path><path d="M 50.105 13.412 L 27.194 0.339 C 26.409 -0.111 25.122 -0.111 24.337 0.339 L 1.431 13.412 C 0.646 13.86 0 14.965 0 15.864 L 0 42.001 C 0 42.899 0.642 44.003 1.431 44.453 L 24.342 57.526 C 25.126 57.975 26.413 57.975 27.198 57.526 L 50.109 44.453 C 50.894 44.003 51.54 42.899 51.54 42.001 L 51.54 15.864 C 51.54 14.965 50.898 13.861 50.109 13.412 Z M 39.91 19.478 L 26.871 27.089 C 26.086 27.547 24.803 27.547 24.023 27.089 L 15.752 22.259 C 14.725 21.658 13.882 22.134 13.882 23.319 L 13.882 37.882 C 13.882 39.045 13.034 39.552 11.998 39.008 L 10.594 38.274 C 9.787 37.851 9.128 36.765 9.128 35.857 L 9.128 20.03 C 9.128 19.131 9.769 18.027 10.549 17.573 L 24.018 9.801 C 24.803 9.348 26.086 9.348 26.871 9.801 L 39.905 17.319 C 40.928 17.911 40.932 18.877 39.91 19.474 Z M 78.582 47.412 C 78.582 47.159 78.712 47.012 78.985 47.012 L 79.756 47.012 C 79.976 47.012 80.178 47.159 80.178 47.413 L 80.178 51.468 C 80.178 51.597 80.124 51.722 79.918 51.851 L 79.882 51.886 C 78.743 52.728 77.285 53.204 75.684 53.204 C 71.799 53.204 68.669 50.097 68.669 46.242 C 68.669 42.387 71.818 39.263 75.702 39.263 C 76.564 39.261 77.42 39.423 78.223 39.739 C 78.85 39.976 80.102 40.545 80.102 40.999 C 80.103 41.069 80.084 41.139 80.048 41.199 L 79.644 41.858 C 79.55 42.005 79.442 42.076 79.33 42.076 C 79.236 42.076 79.111 42.04 78.981 41.929 C 78.079 41.288 76.917 40.87 75.719 40.87 C 74.281 40.86 72.898 41.422 71.876 42.434 C 70.854 43.445 70.276 44.822 70.27 46.26 C 70.27 49.255 72.773 51.614 75.702 51.614 C 76.971 51.614 78.038 51.179 78.572 50.791 L 78.572 47.412 L 78.582 47.412 Z M 92.791 51.449 C 93.01 51.449 93.194 51.597 93.194 51.868 L 93.194 52.598 C 93.196 52.705 93.154 52.809 93.078 52.885 C 93.002 52.96 92.898 53.002 92.791 52.999 L 84.964 52.999 C 84.686 52.999 84.56 52.87 84.56 52.598 L 84.56 39.846 C 84.56 39.628 84.708 39.445 84.982 39.445 L 85.735 39.445 C 85.973 39.445 86.139 39.592 86.139 39.846 L 86.139 51.445 L 92.786 51.445 Z M 109.557 46.26 C 109.557 50.096 106.408 53.203 102.506 53.203 C 98.603 53.203 95.491 50.096 95.491 46.242 C 95.491 42.387 98.639 39.263 102.523 39.263 C 106.408 39.263 109.557 42.369 109.557 46.26 Z M 102.523 51.632 C 105.506 51.632 107.937 49.219 107.937 46.224 C 107.937 43.229 105.506 40.852 102.523 40.852 C 99.541 40.852 97.092 43.264 97.092 46.224 C 97.092 49.184 99.505 51.632 102.523 51.632 Z M 122.016 45.748 C 123.196 46.371 123.985 47.684 123.985 49.091 C 123.985 51.174 122.367 52.998 120.191 52.998 L 114.136 52.998 C 113.898 52.998 113.714 52.852 113.714 52.598 L 113.714 39.882 C 113.714 39.588 113.863 39.446 114.136 39.446 L 119.568 39.446 C 121.649 39.446 123.268 40.945 123.268 42.988 C 123.268 44.065 122.788 45.071 122.016 45.748 Z M 119.55 40.999 L 115.297 40.999 L 115.297 45.2 L 119.55 45.2 C 120.747 45.2 121.649 44.212 121.649 42.988 C 121.649 41.765 120.783 40.999 119.55 40.999 Z M 115.297 46.754 L 115.297 51.449 L 120.178 51.449 C 121.375 51.449 122.389 50.355 122.389 49.096 C 122.389 47.835 121.411 46.758 120.178 46.758 L 115.297 46.758 Z M 128.682 52.639 C 128.569 52.892 128.426 53.003 128.166 53.003 L 127.372 53.003 C 127.116 53.003 126.986 52.91 126.986 52.709 C 126.986 52.58 127.022 52.474 127.022 52.474 C 130.568 44.02 132.347 39.787 132.359 39.775 C 132.413 39.645 132.489 39.445 132.821 39.445 L 133.355 39.445 C 133.669 39.445 133.759 39.645 133.817 39.775 L 139.119 52.491 C 139.119 52.491 139.173 52.638 139.173 52.709 C 139.173 52.91 139.006 53.003 138.769 53.003 L 137.975 53.003 C 137.752 53.004 137.553 52.865 137.477 52.656 L 136.409 50.043 L 129.709 50.043 L 128.677 52.638 L 128.682 52.638 Z M 130.377 48.49 L 135.773 48.49 L 133.086 41.804 L 130.381 48.49 Z M 151.287 51.449 C 151.507 51.449 151.691 51.597 151.691 51.868 L 151.691 52.598 C 151.693 52.705 151.651 52.809 151.574 52.885 C 151.498 52.96 151.394 53.002 151.287 52.999 L 143.46 52.999 C 143.182 52.999 143.057 52.87 143.057 52.598 L 143.057 39.846 C 143.057 39.628 143.204 39.445 143.479 39.445 L 144.232 39.445 C 144.469 39.445 144.636 39.592 144.636 39.846 L 144.636 51.445 L 151.282 51.445 Z M 68.377 5.769 C 68.377 5.261 68.682 5.026 69.091 5.026 L 80.012 5.026 C 84.673 5.025 87.871 9.112 87.871 13.233 C 87.871 17.355 84.776 21.338 80.111 21.338 L 74.903 21.338 L 74.903 29.341 C 74.903 29.849 74.63 30.084 74.123 30.084 L 69.086 30.084 C 68.574 30.084 68.373 29.849 68.373 29.341 L 68.373 5.769 Z M 74.913 10.362 L 74.913 16.001 L 78.586 16.001 C 80.254 16.001 81.205 14.617 81.205 13.197 C 81.205 11.777 80.219 10.362 78.586 10.362 Z M 93.898 5.769 C 93.898 5.394 94.136 5.026 94.612 5.026 L 105.91 5.026 C 110.709 5.025 113.974 9.214 113.974 13.433 C 113.974 16.136 112.306 18.77 109.821 20.355 L 114.688 29.337 C 114.894 29.675 114.755 30.08 114.279 30.08 L 108.152 30.08 C 107.677 30.08 107.507 29.947 107.233 29.373 L 103.183 21.739 L 100.46 21.739 L 100.46 29.337 C 100.46 29.844 100.187 30.08 99.711 30.08 L 94.607 30.08 C 94.132 30.08 93.894 29.844 93.894 29.337 L 93.894 5.768 L 93.898 5.768 Z M 100.465 10.224 L 100.465 16.335 L 104.241 16.335 C 106.013 16.335 107.269 14.849 107.269 13.295 C 107.269 11.844 106.009 10.225 104.241 10.225 L 100.465 10.225 Z M 132.346 4.656 C 139.527 4.656 145.344 10.428 145.344 17.591 C 145.344 24.753 139.527 30.458 132.346 30.458 C 125.165 30.458 119.348 24.716 119.348 17.591 C 119.348 10.464 125.134 4.656 132.346 4.656 Z M 132.346 24.24 C 136.091 24.24 138.778 21.303 138.778 17.555 C 138.778 13.807 136.091 10.87 132.346 10.87 C 128.601 10.87 125.914 13.843 125.914 17.555 C 125.914 21.267 128.601 24.24 132.346 24.24 Z M 152.184 5.804 C 152.184 5.332 152.458 5.025 152.933 5.025 L 163.72 5.025 C 167.703 5.025 171.004 8.234 171.004 12.285 C 171.004 13.972 170.461 15.458 169.475 16.607 C 171.076 18.094 172.13 20.252 172.13 22.518 C 172.13 26.604 168.726 30.08 164.712 30.08 L 152.937 30.08 C 152.494 30.08 152.188 29.844 152.188 29.373 L 152.188 5.804 Z M 161.917 9.993 L 158.786 9.993 L 158.786 14.889 L 161.85 14.889 C 163.415 14.889 164.469 13.874 164.469 12.458 C 164.469 11.043 163.415 9.993 161.917 9.993 Z M 162.769 19.447 L 158.786 19.447 L 158.786 25.086 L 162.769 25.086 C 164.267 25.086 165.389 23.702 165.389 22.251 C 165.389 20.902 164.267 19.447 162.769 19.447 Z M 180.019 5.769 C 180.019 5.261 180.257 5.026 180.733 5.026 L 185.837 5.026 C 186.312 5.025 186.586 5.261 186.586 5.769 L 186.586 29.341 C 186.586 29.849 186.312 30.084 185.837 30.084 L 180.733 30.084 C 180.257 30.084 180.019 29.849 180.019 29.341 Z M 195.058 5.769 C 195.058 5.261 195.296 5.026 195.808 5.026 L 214.251 5.026 C 214.726 5.025 215 5.261 215 5.769 L 215 10.055 C 215 10.527 214.726 10.798 214.251 10.798 L 208.227 10.798 L 208.227 29.337 C 208.227 29.845 207.954 30.081 207.442 30.081 L 202.544 30.081 C 202.069 30.081 201.796 29.845 201.796 29.338 L 201.796 10.803 L 195.808 10.803 C 195.296 10.803 195.058 10.531 195.058 10.06 Z" fill="rgb(66,49,200)"></path></g></svg>',
                                                svgContentId: 12749256166,
                                                withExternalLayout: !0
                                            }), e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    intrinsicHeight: 116.8,
                                                    intrinsicWidth: 572,
                                                    pixelHeight: 146,
                                                    pixelWidth: 715,
                                                    sizes: "244.863px",
                                                    src: "/framerusercontent.com/images/eBPzRHdPXMbKe1RNq8uhI4Idc.png",
                                                    srcSet: "/framerusercontent.com/images/eBPzRHdPXMbKe1RNq8uhI4Idc.png?scale-down-to=512 512w,/framerusercontent.com/images/eBPzRHdPXMbKe1RNq8uhI4Idc.png 715w"
                                                },
                                                className: "framer-pncrlz",
                                                "data-framer-name": "Mexclogo"
                                            }), v(C.div, {
                                                className: "framer-fdggd5",
                                                "data-framer-name": "jupiter-logo 1",
                                                children: [e(J, {
                                                    className: "framer-tzv1yc",
                                                    "data-framer-name": "Clip path group",
                                                    fill: "rgba(0,0,0,1)",
                                                    intrinsicHeight: 48,
                                                    intrinsicWidth: 49,
                                                    svg: `<svg width="49" height="48" viewBox="0 0 49 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_1883_332" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="49" height="48">
<path d="M48.4278 0H0V48H48.4278V0Z" fill="white"/>
</mask>
<g mask="url(#mask0_1883_332)">
<g filter="url(#filter0_d_1883_332)">
<path d="M4.63281 37.75C6.66071 40.5707 9.26195 42.9309 12.266 44.6758C15.27 46.4206 18.6089 47.5108 22.0638 47.8749C20.2863 45.2001 17.7026 42.7393 14.477 40.8658C11.2515 38.9923 7.83558 37.9688 4.63281 37.75Z" fill="url(#paint0_linear_1883_332)"/>
<path d="M18.8155 33.4059C12.6012 29.7955 5.87519 28.8754 1.0625 30.5008C1.52711 32.0364 2.13984 33.5232 2.89208 34.9402C7.07348 34.8433 11.6388 35.979 15.8869 38.4463C20.1351 40.9137 23.3842 44.319 25.3725 48.0001C26.9769 47.9509 28.5729 47.7465 30.138 47.3899C29.1649 42.4048 25.0284 37.017 18.8155 33.4059Z" fill="url(#paint1_linear_1883_332)"/>
<path d="M48.424 18.7514C47.6339 15.5376 46.2043 12.516 44.2205 9.86706C42.2368 7.21808 39.7396 4.99601 36.878 3.33353C34.0165 1.67105 30.8492 0.602256 27.5656 0.190964C24.2818 -0.220327 20.9488 0.0343195 17.7656 0.939698C23.0834 1.5905 28.9862 3.58683 34.775 6.94986C40.564 10.3129 45.2261 14.4512 48.424 18.7514Z" fill="url(#paint2_linear_1883_332)"/>
<path d="M40.6893 30.5374C37.9673 26.0168 33.3044 21.6881 27.5601 18.3512C21.816 15.0142 15.7473 13.1081 10.4767 12.9821C5.83969 12.8722 2.35953 14.2202 0.931017 16.6795C0.922882 16.694 0.911493 16.7078 0.902544 16.7225C0.774011 17.1838 0.663375 17.6458 0.5625 18.1096C2.55721 17.3221 4.86837 16.8836 7.43823 16.8347C13.1531 16.7275 19.5488 18.5554 25.4508 21.9842C31.3527 25.4132 36.1125 30.0656 38.8491 35.0816C40.076 37.3415 40.8414 39.5665 41.1449 41.6921C41.498 41.3765 41.8445 41.0503 42.1805 40.7111C42.1895 40.6957 42.1952 40.6793 42.204 40.6631C43.6326 38.2015 43.0802 34.5113 40.6893 30.5374Z" fill="url(#paint3_linear_1883_332)"/>
<path d="M23.1914 25.8727C14.3949 20.7624 4.67439 19.9618 0 23.5282C0.00918144 24.6445 0.0945249 25.7589 0.255438 26.8636C1.63048 26.4468 3.04765 26.1843 4.48077 26.0811C9.70428 25.6881 15.463 27.1435 20.689 30.181C25.9149 33.2187 30.0345 37.5027 32.2814 42.2314C32.9025 43.527 33.3762 44.8881 33.6936 46.2892C34.7333 45.8817 35.7441 45.4041 36.7191 44.8599C37.5017 39.0319 31.9902 30.984 23.1914 25.8727Z" fill="url(#paint4_linear_1883_332)"/>
<path d="M45.2173 22.9713C42.4645 18.4555 37.7608 14.1146 31.9759 10.7557C26.1912 7.39674 20.0988 5.4606 14.8111 5.30521C10.7802 5.18889 7.65794 6.1659 6.03906 8.01174C12.761 6.87284 21.6274 8.78701 30.2212 13.7795C38.8152 18.772 44.8725 25.5273 47.2105 31.9303C48.0118 29.611 47.3146 26.4148 45.2173 22.9713Z" fill="url(#paint5_linear_1883_332)"/>
</g>
</g>
<defs>
<filter id="filter0_d_1883_332" x="-22.7448" y="-20.4703" width="93.9115" height="93.4896" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2.27449"/>
<feGaussianBlur stdDeviation="11.3724"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1883_332"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1883_332" result="shape"/>
</filter>
<linearGradient id="paint0_linear_1883_332" x1="32.2467" y1="9.7501" x2="9.9967" y2="48.0001" gradientUnits="userSpaceOnUse">
<stop offset="0.0001" stop-color="#C7F284"/>
<stop offset="1" stop-color="#00BEF0"/>
</linearGradient>
<linearGradient id="paint1_linear_1883_332" x1="32.251" y1="9.75011" x2="10.001" y2="48.0001" gradientUnits="userSpaceOnUse">
<stop offset="0.0001" stop-color="#C7F284"/>
<stop offset="1" stop-color="#00BEF0"/>
</linearGradient>
<linearGradient id="paint2_linear_1883_332" x1="32.2462" y1="9.75" x2="9.99618" y2="48" gradientUnits="userSpaceOnUse">
<stop offset="0.0001" stop-color="#C7F284"/>
<stop offset="1" stop-color="#00BEF0"/>
</linearGradient>
<linearGradient id="paint3_linear_1883_332" x1="32.2487" y1="9.74994" x2="9.9987" y2="47.9999" gradientUnits="userSpaceOnUse">
<stop offset="0.0001" stop-color="#C7F284"/>
<stop offset="1" stop-color="#00BEF0"/>
</linearGradient>
<linearGradient id="paint4_linear_1883_332" x1="32.25" y1="9.74996" x2="10" y2="48" gradientUnits="userSpaceOnUse">
<stop offset="0.0001" stop-color="#C7F284"/>
<stop offset="1" stop-color="#00BEF0"/>
</linearGradient>
<linearGradient id="paint5_linear_1883_332" x1="32.2522" y1="9.75011" x2="10.0022" y2="48.0001" gradientUnits="userSpaceOnUse">
<stop offset="0.0001" stop-color="#C7F284"/>
<stop offset="1" stop-color="#00BEF0"/>
</linearGradient>
</defs>
</svg>
`,
                                                    withExternalLayout: !0
                                                }), e(b, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(d, {
                                                        children: e("p", {
                                                            style: {
                                                                "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                                                                "--framer-font-family": '"Inter", "Inter Placeholder", sans-serif',
                                                                "--framer-font-size": "40px",
                                                                "--framer-font-weight": "600"
                                                            },
                                                            children: "Jupiter"
                                                        })
                                                    }),
                                                    className: "framer-nmfcyz",
                                                    "data-framer-name": "Jupiter",
                                                    fonts: ["Inter-SemiBold"],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0
                                                })]
                                            }), e(J, {
                                                className: "framer-bby1yb",
                                                "data-framer-name": "Bitmart 1",
                                                fill: "rgba(0,0,0,1)",
                                                intrinsicHeight: 208,
                                                intrinsicWidth: 717,
                                                svg: `<svg width="717" height="208" viewBox="0 0 717 208" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_2430_1165)">
<path d="M133.402 38.8001C123.102 30.3001 109.002 26.1001 91.0016 26.1001H46.2016V32.4001H90.2016C105.502 32.4001 119.302 35.5001 127.802 42.9001C136.302 50.3001 142.602 61.1001 142.602 74.5001C142.602 87.5001 137.002 97.0001 128.302 104.3C119.602 111.6 103.802 114.8 88.1016 114.8H37.6016V121.1H88.5016C107.402 121.1 122.202 117 132.902 108.8C143.502 100.6 148.902 89.0001 148.902 74.1001C148.902 58.9001 143.702 47.2001 133.402 38.8001Z" fill="black"/>
<path d="M129.6 47.8C123.2 42.9 115.9 39 95.1 39H60.5V45.1C60.5 45.1 76 44.9 94.3 45.1C112 45.3 118.5 47.3 124.5 51.7C132.1 57.3 136.9 64.3 136.9 74C136.9 83.4 132.1 90 124.4 95.7C116.6 101.5 104.6 101.5 99.7 101.7C97.9 101.7 74 101.7 74 101.7V107.8C74 107.8 85.8 108 93.2 107.8C110 107.4 120 106.4 129.3 99.5C138 93 142.6 84.5 142.6 73.7C142.6 59.5 135.4 52.4 129.6 47.8Z" fill="black"/>
<path d="M126.5 55.8999C121.7 52.8999 117.5 50.8999 97.6 50.8999H72.7V54.8999H96.9C114.5 54.8999 121.1 57.9999 123.2 59.2999C127.2 61.6999 132.4 65.6999 132.4 73.6999C132.4 78.7999 129.4 85.2999 124.9 87.7999C120.8 90.0999 113.3 92.1999 100.2 92.1999H19V96.1999H100.4C116.3 96.1999 121.7 94.3999 127.3 91.2999C132.9 88.1999 136.7 81.7999 136.7 73.6999C136.7 64.4999 131.6 59.0999 126.5 55.8999Z" fill="black"/>
<path d="M142.3 100.2C132 91.7 117.9 87.5 99.9 87.5H69.9V93.8H99C114.3 93.8 128.1 97 136.6 104.3C145.1 111.6 151.5 122.5 151.5 135.9C151.5 148.9 146 158.4 137.2 165.7C128.4 173 112.7 176.2 97 176.2H46.5V182.5H97.4C116.3 182.5 131.1 178.4 141.8 170.2C152.5 162 157.8 150.4 157.8 135.5C157.7 120.4 152.6 108.7 142.3 100.2Z" fill="black"/>
<path d="M138.5 109.2C132.1 104.4 124.8 100.4 104 100.4H57V106.5C57 106.5 84.9 106.3 103.2 106.5C120.9 106.7 127.4 108.7 133.4 113.1C141 118.7 145.8 125.7 145.8 135.4C145.8 144.8 141 151.4 133.3 157.1C125.5 162.9 113.5 162.9 108.6 163.1C106.8 163.1 82.9 163.1 82.9 163.1V169.2C82.9 169.2 94.8 169.4 102.1 169.2C118.9 168.8 128.9 167.8 138.2 160.9C146.9 154.4 151.5 145.9 151.5 135.1C151.5 121 144.4 113.8 138.5 109.2Z" fill="black"/>
<path d="M67 130H111.1V126.6H67V130Z" fill="black"/>
<path d="M85.2031 141.9H110.803V139H85.2031V141.9Z" fill="black"/>
<path d="M46.5 130H59.5V126.6H46.5V130Z" fill="black"/>
<path d="M38.2969 142.1H77.9969V138.7H38.2969V142.1Z" fill="black"/>
<path d="M48.1016 54.5998H63.6016V51.7998H48.1016V54.5998Z" fill="black"/>
<path d="M37.3984 77.4002H72.6984V74.2002H37.3984V77.4002Z" fill="black"/>
<path d="M38.2969 168.8H75.5969V164.8H38.2969V168.8Z" fill="black"/>
<path d="M29.1016 182.1H38.4016V176.2H29.1016V182.1Z" fill="black"/>
<path d="M52.2969 67.4002H110.897V64.2002H52.2969V67.4002Z" fill="black"/>
<path d="M81.6016 77.4002H109.802V74.2002H81.6016V77.4002Z" fill="black"/>
<path d="M135.398 117.9C130.598 115 126.398 113 106.498 113H74.8984V116.9H105.898C123.498 116.9 130.198 119.9 132.198 121.1C136.098 123.4 141.398 127.2 141.398 135C141.398 140 138.398 146.2 133.898 148.6C129.798 150.8 122.298 152.8 109.198 152.8H27.8984V156.7H109.298C125.198 156.7 130.598 155 136.198 152C141.798 149 145.498 142.9 145.498 135C145.598 126.3 140.498 121.1 135.398 117.9Z" fill="black"/>
<path d="M218.798 109.2V144.9H238.298C246.698 144.9 253.298 143.3 257.898 140.1C262.398 137.2 264.998 132.2 264.898 126.8C264.898 115.1 254.998 109.2 235.298 109.2H218.798ZM218.798 66.7002V98.7002H233.498C241.398 98.7002 247.498 97.2002 251.998 94.1002C256.398 91.3002 258.998 86.3002 258.798 81.1002C258.798 71.5002 250.998 66.6002 235.298 66.6002L218.798 66.7002ZM204.398 155.4V56.2002H239.298C249.898 56.2002 258.298 58.3002 264.498 62.5002C270.698 66.7002 273.798 72.2002 273.798 78.9002C273.898 84.3002 271.898 89.6002 268.198 93.6002C264.398 97.8002 259.298 100.7 252.698 102.5V102.8C260.998 103.6 267.598 106.1 272.498 110.4C277.398 114.5 280.098 120.6 279.898 127C279.898 135.5 276.098 142.3 268.598 147.6C261.098 152.9 251.598 155.5 240.098 155.5H204.398V155.4Z" fill="black"/>
<path d="M295.899 155.4H309.899V84.5999H295.899V155.4ZM302.999 66.4999C300.699 66.5999 298.399 65.7999 296.599 64.3999C294.899 63.1999 293.899 61.1999 293.999 59.1999C293.999 57.0999 294.999 55.0999 296.599 53.8999C298.399 52.4999 300.699 51.6999 302.999 51.7999C305.399 51.6999 307.699 52.4999 309.499 53.8999C312.399 55.9999 312.999 59.9999 310.999 62.8999C310.599 63.4999 310.099 63.9999 309.499 64.3999C307.699 65.8999 305.399 66.5999 302.999 66.4999Z" fill="black"/>
<path d="M371.803 154.7C368.503 156.2 364.103 156.9 358.703 156.9C343.403 156.9 335.703 150 335.703 136.1V94.2H320.703V84.5H335.703V67.2L349.703 63.5V84.5H371.703V94.2H349.703V134.1C349.703 138.8 350.703 142.2 352.703 144.3C354.703 146.4 358.003 147.3 362.603 147.3C365.803 147.4 369.003 146.6 371.703 144.9L371.803 154.7Z" fill="black"/>
<path d="M499.103 155.4H486.003V94.2001C486.103 88.3001 486.403 82.3001 487.103 76.4001H486.803C486.003 79.4001 484.803 82.4001 483.403 85.2001L444.903 155.3H438.403L400.003 85.7001C398.503 82.7001 397.403 79.6001 396.603 76.3001H396.303C396.803 82.2001 397.003 88.2001 396.903 94.2001V155.3H384.203V64.1001H401.703L436.303 127.7C438.303 131.2 440.103 134.9 441.503 138.7H442.003C444.303 133.7 446.103 130 447.403 127.5L482.703 64.1001H499.203V155.4" fill="black"/>
<path d="M570.298 119.5L549.198 121.9C542.698 122.6 537.798 123.9 534.498 125.8C531.198 127.7 529.498 131 529.498 135.7C529.498 139.1 531.198 142.3 534.098 144.2C537.098 146.4 541.198 147.5 546.298 147.5C553.298 147.5 558.998 145.5 563.498 141.6C567.898 137.9 570.398 132.4 570.298 126.6V119.5ZM584.298 155.4H570.298V144.3H569.998C563.898 152.8 554.898 157 543.098 157C534.398 157 527.598 155.1 522.598 151.4C517.798 148 515.098 142.4 515.198 136.5C515.198 123.3 524.798 115.6 544.098 113.4L570.298 110.4C570.298 98.3999 564.298 92.3999 552.298 92.3999C542.098 92.2999 532.198 95.2999 523.798 101.1V89.4999C532.398 85.0999 542.298 82.8999 553.498 82.8999C574.098 82.8999 584.298 91.6999 584.298 109.3V155.4Z" fill="black"/>
<path d="M649.303 95.9998C646.803 94.4998 643.303 93.6998 638.703 93.6998C632.903 93.5998 627.403 96.0998 623.703 100.6C619.703 105.2 617.703 111.4 617.703 119.3V155.4H603.703V84.5998H617.703V99.1998H618.003C619.803 94.4998 623.003 90.3998 627.203 87.4998C631.203 84.6998 636.003 83.2998 641.003 83.2998C643.803 83.1998 646.703 83.4998 649.403 84.2998L649.303 95.9998Z" fill="black"/>
<path d="M698.1 154.7C694.8 156.2 690.4 156.9 685 156.9C669.7 156.9 662 150 662 136.1V94.2H647V84.5H662V67.2L676 63.5V84.5H698V94.2H676V134.1C676 138.8 677 142.2 679 144.3C681 146.4 684.3 147.3 688.9 147.3C692.1 147.4 695.3 146.6 698 144.9L698.1 154.7Z" fill="black"/>
</g>
<defs>
<clipPath id="clip0_2430_1165">
<rect width="717" height="208" fill="white"/>
</clipPath>
</defs>
</svg>
`,
                                                withExternalLayout: !0
                                            }), v(C.div, {
                                                className: "framer-qk3qll",
                                                "data-framer-name": "Raydium-RAY 1",
                                                children: [e(J, {
                                                    className: "framer-ldfmv",
                                                    "data-framer-name": "Group",
                                                    fill: "rgba(0,0,0,1)",
                                                    intrinsicHeight: 41,
                                                    intrinsicWidth: 35,
                                                    svg: `<svg width="35" height="41" viewBox="0 0 35 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M32.5333 15.5614V29.3854L17.1627 38.2601L1.78133 29.3854V11.6254L17.1627 2.74006L28.9813 9.56673L30.7627 8.54273L17.1627 0.681396L0 10.5907V30.4094L17.1627 40.3187L34.3253 30.4094V14.5267L32.5333 15.5614Z" fill="url(#paint0_linear_1883_334)"/>
<path d="M12.8519 29.3854H10.2812V20.756H18.8572C19.6679 20.7454 20.4466 20.4147 21.0119 19.8387C21.5879 19.2627 21.9079 18.484 21.9079 17.6734C21.9079 17.268 21.8332 16.8734 21.6839 16.5C21.5239 16.1267 21.2999 15.796 21.0119 15.5187C20.7346 15.2307 20.3932 15.0067 20.0306 14.8467C19.6572 14.6867 19.2626 14.612 18.8572 14.612H10.2812V11.988H18.8679C20.3719 11.9987 21.8119 12.596 22.8679 13.6627C23.9346 14.7294 24.5319 16.1694 24.5426 17.6627C24.5533 18.8147 24.2012 19.9347 23.5399 20.8734C22.9319 21.7694 22.0679 22.4734 21.0653 22.9C20.0733 23.22 19.0386 23.3694 17.9932 23.3587H12.8519V29.3854Z" fill="url(#paint1_linear_1883_334)"/>
<path d="M24.4917 29.1721H21.4944L19.1797 25.1294C20.097 25.0761 21.0037 24.8841 21.8677 24.5854L24.4917 29.1721Z" fill="url(#paint2_linear_1883_334)"/>
<path d="M30.7422 12.6815L32.5235 13.6735L34.2942 12.6921V10.6121L32.5235 9.58813L30.7529 10.6121V12.6815H30.7422Z" fill="url(#paint3_linear_1883_334)"/>
<defs>
<linearGradient id="paint0_linear_1883_334" x1="35.3492" y1="13.2273" x2="-1.05488" y2="27.7852" gradientUnits="userSpaceOnUse">
<stop stop-color="#7D4695"/>
<stop offset="0.4897" stop-color="#4267B0"/>
<stop offset="0.4898" stop-color="#4368B0"/>
<stop offset="1" stop-color="#60BFBB"/>
</linearGradient>
<linearGradient id="paint1_linear_1883_334" x1="34.645" y1="11.4698" x2="-1.75911" y2="26.0277" gradientUnits="userSpaceOnUse">
<stop stop-color="#7D4695"/>
<stop offset="0.4897" stop-color="#4267B0"/>
<stop offset="0.4898" stop-color="#4368B0"/>
<stop offset="1" stop-color="#60BFBB"/>
</linearGradient>
<linearGradient id="paint2_linear_1883_334" x1="38.2876" y1="20.5725" x2="1.88344" y2="35.1304" gradientUnits="userSpaceOnUse">
<stop stop-color="#7D4695"/>
<stop offset="0.4897" stop-color="#4267B0"/>
<stop offset="0.4898" stop-color="#4368B0"/>
<stop offset="1" stop-color="#60BFBB"/>
</linearGradient>
<linearGradient id="paint3_linear_1883_334" x1="34.4037" y1="10.868" x2="-2.00049" y2="25.4259" gradientUnits="userSpaceOnUse">
<stop stop-color="#7D4695"/>
<stop offset="0.4897" stop-color="#4267B0"/>
<stop offset="0.4898" stop-color="#4368B0"/>
<stop offset="1" stop-color="#60BFBB"/>
</linearGradient>
</defs>
</svg>
`,
                                                    withExternalLayout: !0
                                                }), e(b, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(d, {
                                                        children: e("p", {
                                                            style: {
                                                                "--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=",
                                                                "--framer-font-family": '"Space Grotesk", "Space Grotesk Placeholder", sans-serif',
                                                                "--framer-font-size": "40px",
                                                                "--framer-font-weight": "500"
                                                            },
                                                            children: "Raydium"
                                                        })
                                                    }),
                                                    className: "framer-u9n0a7",
                                                    "data-framer-name": "Raydium",
                                                    fonts: ["GF;Space Grotesk-500"],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0
                                                })]
                                            }), e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "stretch",
                                                    pixelHeight: 192,
                                                    pixelWidth: 908,
                                                    positionX: "center",
                                                    positionY: "center",
                                                    sizes: "226.2588px",
                                                    src: "/framerusercontent.com/images/05IphLPawakGd5FGIBnUBLgrOM.png",
                                                    srcSet: "/framerusercontent.com/images/05IphLPawakGd5FGIBnUBLgrOM.png?scale-down-to=512 512w,/framerusercontent.com/images/05IphLPawakGd5FGIBnUBLgrOM.png 908w"
                                                },
                                                className: "framer-146ioz7",
                                                "data-framer-name": "dexxcreener 1"
                                            })]
                                        })],
                                        speed: 100,
                                        style: {
                                            height: "100%",
                                            width: "100%"
                                        },
                                        width: "100%"
                                    })
                                })
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .88
                                    }
                                },
                                pS9PxnPNj: {
                                    __framer__parallaxTransformEnabled: void 0,
                                    style: {
                                        scale: .76
                                    }
                                },
                                Z8RUzHyTJ: {
                                    __framer__parallaxTransformEnabled: void 0,
                                    style: {
                                        scale: .48
                                    }
                                }
                            },
                            children: e(je, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 104,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO01vbmEtU2FucyBSZWd1bGFy",
                                            "--framer-font-family": '"Mona-Sans Regular", "Mona-Sans Regular Placeholder", sans-serif',
                                            "--framer-font-size": "35px",
                                            "--framer-letter-spacing": "-0.01em",
                                            "--framer-line-height": "61px",
                                            "--framer-text-color": "rgb(20, 22, 25)"
                                        },
                                        children: 'Welcome to $JHH, the memecoin inspired by the legendary Jen-Hsun Huang! As the visionary co-founder and CEO of NVIDIA, Huang has revolutionized the tech industry with groundbreaking advancements in GPU technology, AI, and more.Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American  businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of NVIDIA. '
                                    })
                                }),
                                className: "framer-1ghg2va",
                                "data-framer-name": 'Welcome to $JHH, the memecoin inspired by the legendary Jen-Hsun Huang! As the visionary co-founder and CEO of Nvidia, Huang has revolutionized the tech industry with groundbreaking advancements in GPU technology, AI, and more .Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of Nvidia.[3]',
                                effect: di,
                                fonts: ["CUSTOM;Mona-Sans Regular"],
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .88
                                    }
                                },
                                pS9PxnPNj: {
                                    __framer__parallaxTransformEnabled: void 0,
                                    style: {
                                        scale: .76
                                    }
                                },
                                Z8RUzHyTJ: {
                                    __framer__parallaxTransformEnabled: void 0,
                                    style: {
                                        scale: .48
                                    }
                                }
                            },
                            children: e(je, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 96,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO01vbmEtU2FucyBSZWd1bGFy",
                                            "--framer-font-family": '"Mona-Sans Regular", "Mona-Sans Regular Placeholder", sans-serif',
                                            "--framer-font-size": "35px",
                                            "--framer-letter-spacing": "-0.01em",
                                            "--framer-line-height": "61px",
                                            "--framer-text-color": "rgb(20, 22, 25)"
                                        },
                                        children: "$JHH celebrates Jen-hsun Huang\u2019s incredible journey and achievements, blending the spirit of innovation with the fun and community-driven nature of a memecoin. Join us in honoring a tech icon who is worth $105.8B while being part of a vibrant, meme-loving community. Dive into the world of $JHH, where tech innovation meets crypto fun!"
                                    })
                                }),
                                className: "framer-11dzowh",
                                "data-framer-name": "$JHH celebrates Jensen Huang\u2019s incredible journey and achievements, blending the spirit of innovation with the fun and community-driven nature of a memecoin. Join us in honoring a tech icon who is worth $105.8B while being part of a vibrant, meme-loving community. Dive into the world of $JHH, where tech innovation meets crypto fun!",
                                effect: hi,
                                fonts: ["CUSTOM;Mona-Sans Regular"],
                                transformTemplate: le,
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 847 + 217),
                                        pixelHeight: 1126,
                                        pixelWidth: 1108,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "277px",
                                        src: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png",
                                        srcSet: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png?scale-down-to=1024 1007w,/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png 1108w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 847 + 467),
                                        pixelHeight: 1126,
                                        pixelWidth: 1108,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "277px",
                                        src: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png",
                                        srcSet: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png?scale-down-to=1024 1007w,/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png 1108w"
                                    },
                                    style: {
                                        scale: .7
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 556 + 277),
                                        pixelHeight: 1126,
                                        pixelWidth: 1108,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "277px",
                                        src: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png",
                                        srcSet: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png?scale-down-to=1024 1007w,/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png 1108w"
                                    },
                                    style: {
                                        scale: .4
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__animate: {
                                    transition: We
                                },
                                __framer__animateOnce: !0,
                                __framer__enter: ua,
                                __framer__exit: ga,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 92,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: .5,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 1057 + 217),
                                    pixelHeight: 1126,
                                    pixelWidth: 1108,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "277px",
                                    src: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png",
                                    srcSet: "/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png?scale-down-to=1024 1007w,/framerusercontent.com/images/9luQ48AoyASnVIfMWbaf7AsyTdg.png 1108w"
                                },
                                className: "framer-1emkh12",
                                "data-framer-name": "Group 427320586"
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 847 + -93),
                                        pixelHeight: 1609,
                                        pixelWidth: 2965,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: `calc(${a?.width||"100vw"} + 1460px)`,
                                        src: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png",
                                        srcSet: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=512 512w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=1024 1024w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=2048 2048w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png 2965w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 847 + -133),
                                        pixelHeight: 1609,
                                        pixelWidth: 2965,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: `calc(${a?.width||"100vw"} + 1460px)`,
                                        src: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png",
                                        srcSet: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=512 512w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=1024 1024w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=2048 2048w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png 2965w"
                                    },
                                    style: {
                                        scale: .6
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 556 + -323),
                                        pixelHeight: 1609,
                                        pixelWidth: 2965,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: `calc(${a?.width||"100vw"} + 1460px)`,
                                        src: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png",
                                        srcSet: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=512 512w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=1024 1024w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=2048 2048w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png 2965w"
                                    },
                                    style: {
                                        scale: .4
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__animate: {
                                    transition: wa
                                },
                                __framer__animateOnce: !0,
                                __framer__enter: ui,
                                __framer__exit: gi,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 100,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: .5,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 1057 + -93),
                                    pixelHeight: 1609,
                                    pixelWidth: 2965,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: `calc(${a?.width||"100vw"} + 1460px)`,
                                    src: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png",
                                    srcSet: "/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=512 512w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=1024 1024w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png?scale-down-to=2048 2048w,/framerusercontent.com/images/iiIIJZHW9mucdZDmQaMmrrm8lhE.png 2965w"
                                },
                                className: "framer-1hl8q6d",
                                "data-framer-name": "Group 427320587"
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 847 + 872),
                                        pixelHeight: 1301,
                                        pixelWidth: 1301,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "326px",
                                        src: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png",
                                        srcSet: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=512 512w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=1024 1024w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png 1301w"
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 847 + 722),
                                        pixelHeight: 1301,
                                        pixelWidth: 1301,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "326px",
                                        src: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png",
                                        srcSet: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=512 512w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=1024 1024w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png 1301w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 556 + 452),
                                        pixelHeight: 1301,
                                        pixelWidth: 1301,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "326px",
                                        src: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png",
                                        srcSet: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=512 512w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=1024 1024w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png 1301w"
                                    },
                                    style: {
                                        scale: .5
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__animate: {
                                    transition: We
                                },
                                __framer__animateOnce: !0,
                                __framer__enter: xi,
                                __framer__exit: Ci,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: .5,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 1057 + 872),
                                    pixelHeight: 1301,
                                    pixelWidth: 1301,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "326px",
                                    src: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png",
                                    srcSet: "/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=512 512w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png?scale-down-to=1024 1024w,/framerusercontent.com/images/o5LzzsNhCYKNwd1nqmOclJHN0Ss.png 1301w"
                                },
                                className: "framer-f1zajk",
                                "data-framer-name": "JENSEN 1"
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .7
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .4
                                    }
                                }
                            },
                            children: e(we, {
                                __framer__adjustPosition: !1,
                                __framer__animate: {
                                    transition: We
                                },
                                __framer__animateOnce: !0,
                                __framer__enter: yi,
                                __framer__exit: wi,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 88,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: .5,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: "framer-16nyrhb",
                                children: e(J, {
                                    className: "framer-1woa252",
                                    "data-framer-name": "Group",
                                    fill: "rgba(0,0,0,1)",
                                    intrinsicHeight: 251,
                                    intrinsicWidth: 186,
                                    svg: `<svg width="186" height="251" viewBox="0 0 186 251" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M135.921 112.929C125.292 109.155 114.795 108.19 91.8042 109.586L82.3084 73.4753C90.3058 74.1495 106.741 77.062 110.637 86.7076L152.965 71.2652C154.089 67.8096 154.894 64.1293 156.599 56.3285C146.738 51.899 84.6215 34.4151 72.5316 36.3068L58.1943 6.78918L54.8323 7.66947L40.8695 20.5459L46.6944 42.7028C38.4347 45.6246 30.9991 49.5953 24.0224 54.7271C5.40539 68.0999 -3.04158 90.594 2.74581 112.61C7.96195 132.454 22.4304 146.305 42.1712 150.537C51.255 152.532 60.9007 153.094 75.5751 152.495L86.5412 194.196C82.3927 194.074 78.9839 193.053 75.6407 190.965C70.5182 187.603 67.5402 183.436 64.2158 174.417L34.9417 181.638L20.9789 194.514C24.1723 202.156 26.092 205.892 28.5081 209.732C35.2507 219.256 43.8475 225.951 54.4484 229.519C66.1636 233.668 79.2649 234.37 96.3835 231.655L101.253 250.178L126.978 243.407L140.941 230.531L122.277 225.521C160.522 212.316 178.4 184.026 169.456 150.022C164.587 131.527 153.33 119.175 135.903 112.919L135.921 112.929ZM64.7121 111.187C61.6217 111.056 59.8799 110.784 58.1943 110.297C52.3788 108.762 48.5673 105.044 47.0596 99.3219C44.8776 91.0248 48.174 84.0855 56.4056 79.6279L64.7121 111.196V111.187ZM112.463 188.118L102.536 150.388C106.722 150.388 108.942 150.697 111.863 151.305C118.119 152.71 122.324 157.037 124.178 164.079C127.072 175.073 123.195 182.986 112.463 188.127V188.118Z" fill="#FF8319" stroke="black" stroke-miterlimit="10"/>
<path d="M149.889 100.062C139.26 96.2877 128.762 95.3231 105.771 96.7185L96.2756 60.6081C104.273 61.2824 109.901 65.9929 113.788 75.6291L156.921 56.0382C147.744 38.189 135.42 28.0096 119.125 24.2824C108.581 21.8944 98.5887 21.5479 86.4988 23.4396L80.571 0.91748L54.8461 7.68817L60.671 29.8451C52.4113 32.7669 44.9757 36.7375 37.999 41.8694C19.382 55.2422 10.935 77.7362 16.7224 99.7526C21.9385 119.596 36.407 133.447 56.1478 137.68C65.2316 139.674 74.8772 140.236 89.5517 139.637L100.518 181.338C96.3692 181.216 92.9605 180.195 89.6173 178.107C84.4948 174.745 81.5168 170.578 78.1923 161.56L34.9555 181.647C38.1488 189.289 40.0686 193.025 42.4847 196.865C49.2273 206.389 57.8241 213.084 68.4249 216.652C80.1402 220.801 93.2414 221.503 110.36 218.787L115.23 237.311L140.955 230.54L136.254 212.654C174.499 199.449 192.376 171.159 183.433 137.155C178.563 118.66 167.307 106.308 149.879 100.052L149.889 100.062ZM78.6793 98.3105C75.5889 98.1794 73.8471 97.9078 72.1615 97.4208C66.346 95.885 62.5345 92.1672 61.0268 86.4454C58.8448 78.1482 62.1412 71.209 70.3728 66.7514L78.6793 98.3198V98.3105ZM126.43 175.242L116.503 137.511C120.689 137.511 122.909 137.82 125.831 138.429C132.086 139.834 136.291 144.16 138.145 151.202C141.039 162.197 137.162 170.11 126.43 175.251V175.242Z" fill="#FFCCA0" stroke="black" stroke-miterlimit="10"/>
</svg>
`,
                                    withExternalLayout: !0
                                })
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 847 + 1852 - 460.003),
                                        pixelHeight: 300,
                                        pixelWidth: 250,
                                        src: "/framerusercontent.com/images/DD8Kw6Yf3hopZbEPyQ4XD4ctPg.png"
                                    },
                                    style: {
                                        rotate: 14,
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 847 + 1635 - 480.003),
                                        pixelHeight: 300,
                                        pixelWidth: 250,
                                        src: "/framerusercontent.com/images/DD8Kw6Yf3hopZbEPyQ4XD4ctPg.png"
                                    },
                                    style: {
                                        rotate: 14,
                                        scale: .7
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 556 + 1205 - 250.003),
                                        pixelHeight: 300,
                                        pixelWidth: 250,
                                        src: "/framerusercontent.com/images/DD8Kw6Yf3hopZbEPyQ4XD4ctPg.png"
                                    },
                                    style: {
                                        rotate: 14,
                                        scale: .7
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__animate: {
                                    transition: We
                                },
                                __framer__animateOnce: !0,
                                __framer__enter: ua,
                                __framer__exit: ga,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 112,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: .5,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + 1057 + 2011 - 460.1299),
                                    pixelHeight: 300,
                                    pixelWidth: 250,
                                    src: "/framerusercontent.com/images/DD8Kw6Yf3hopZbEPyQ4XD4ctPg.png"
                                },
                                className: "framer-rke64g",
                                "data-framer-name": "image 15",
                                style: {
                                    rotate: 14
                                },
                                transformTemplate: le
                            })
                        })]
                    }), v("div", {
                        className: "framer-1r0ngut",
                        "data-framer-name": "Huang",
                        children: [e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 2688 + -436),
                                        pixelHeight: 1308,
                                        pixelWidth: 4096,
                                        sizes: `calc(${a?.width||"100vw"} + 1383px)`,
                                        src: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png",
                                        srcSet: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=512 512w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=1024 1024w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=2048 2048w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png 4096w"
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 2472 + -336),
                                        pixelHeight: 1308,
                                        pixelWidth: 4096,
                                        sizes: `calc(${a?.width||"100vw"} + 1383px)`,
                                        src: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png",
                                        srcSet: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=512 512w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=1024 1024w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=2048 2048w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png 4096w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 1760 + -266),
                                        pixelHeight: 1308,
                                        pixelWidth: 4096,
                                        sizes: `calc(${a?.width||"100vw"} + 1383px)`,
                                        src: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png",
                                        srcSet: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=512 512w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=1024 1024w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=2048 2048w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png 4096w"
                                    },
                                    style: {
                                        scale: .6
                                    }
                                }
                            },
                            children: e(X, {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + 3068 + -436),
                                    pixelHeight: 1308,
                                    pixelWidth: 4096,
                                    sizes: `calc(${a?.width||"100vw"} + 1383px)`,
                                    src: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png",
                                    srcSet: "/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=512 512w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=1024 1024w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png?scale-down-to=2048 2048w,/framerusercontent.com/images/FWXyCgDec6DU5IvH0nscwI6fo.png 4096w"
                                },
                                className: "framer-1bzo46l",
                                "data-framer-name": "image 17"
                            })
                        }), e(J, {
                            className: "framer-1he3va9",
                            "data-framer-name": "Ellipse 17",
                            fill: "rgba(0,0,0,1)",
                            intrinsicHeight: 1801,
                            intrinsicWidth: 1984,
                            svg: `<svg width="1984" height="1801" viewBox="0 0 1984 1801" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1878.34 429.153C2271.46 1935.75 1467.16 1797.02 959.948 1797.02C452.738 1797.02 -166.282 1702.88 41.5617 429.153C41.5617 192.42 452.738 0.510864 959.948 0.510864C1467.16 0.510864 1878.34 192.42 1878.34 429.153Z" fill="#35660C"/>
</svg>
`,
                            withExternalLayout: !0
                        }), e(J, {
                            className: "framer-1d2gczt",
                            "data-framer-name": "Ellipse 18",
                            fill: "rgba(0,0,0,1)",
                            intrinsicHeight: 3305,
                            intrinsicWidth: 1981,
                            svg: `<svg width="1981" height="3305" viewBox="0 0 1981 3305" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1889.34 428.833C2282.46 1935.43 1302.37 3304.17 795.156 3304.17C287.945 3304.17 -155.281 1702.56 52.5623 428.833C52.5623 192.1 463.738 0.190918 970.949 0.190918C1478.16 0.190918 1889.34 192.1 1889.34 428.833Z" fill="#6FD716"/>
</svg>
`,
                            withExternalLayout: !0
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .8
                                    },
                                    transformTemplate: void 0
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .6
                                    }
                                }
                            },
                            children: e(je, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 98,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                            "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                            "--framer-font-size": "387.16px",
                                            "--framer-line-height": "522.67px",
                                            "--framer-text-color": "rgb(104, 200, 22)"
                                        },
                                        children: "1"
                                    })
                                }),
                                className: "framer-1fdyt8q",
                                "data-framer-name": "1",
                                fonts: ["CUSTOM;Bebas Kai Regular"],
                                transformTemplate: le,
                                verticalAlignment: "center",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 2688 + 812),
                                        pixelHeight: 1910,
                                        pixelWidth: 2385,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "597px",
                                        src: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png",
                                        srcSet: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=512 512w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=1024 1024w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=2048 2048w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png 2385w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 2472 + 702),
                                        pixelHeight: 1910,
                                        pixelWidth: 2385,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "597px",
                                        src: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png",
                                        srcSet: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=512 512w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=1024 1024w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=2048 2048w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png 2385w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 1760 + 1002),
                                        pixelHeight: 1910,
                                        pixelWidth: 2385,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "597px",
                                        src: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png",
                                        srcSet: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=512 512w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=1024 1024w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=2048 2048w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png 2385w"
                                    },
                                    style: {
                                        scale: .54
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 96,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 3068 + 832),
                                    pixelHeight: 1910,
                                    pixelWidth: 2385,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "597px",
                                    src: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png",
                                    srcSet: "/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=512 512w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=1024 1024w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png?scale-down-to=2048 2048w,/framerusercontent.com/images/pJWCOlIreHW1L5sCbNXl9riqreg.png 2385w"
                                },
                                className: "framer-1emab41",
                                "data-framer-name": "telegram-cloud-document-4-5803142291736499398 1"
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .6
                                    }
                                }
                            },
                            children: e(je, {
                                __framer__spring: {
                                    damping: 120,
                                    delay: 0,
                                    duration: .3,
                                    ease: [.44, 0, .56, 1],
                                    mass: 1,
                                    stiffness: 600,
                                    type: "spring"
                                },
                                __framer__styleTransformEffectEnabled: !0,
                                __framer__transformTargets: [{
                                    target: {
                                        opacity: .2,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 120
                                    }
                                }, {
                                    ref: E,
                                    target: {
                                        opacity: 1,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 0
                                    }
                                }],
                                __framer__transformTrigger: "onScrollTarget",
                                __framer__transformViewportThreshold: .5,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO1Rlc3QgU8O2aG5lIEJyZWl0IEZldHQ=",
                                            "--framer-font-family": '"Test S\xF6hne Breit Fett", "Test S\xF6hne Breit Fett Placeholder", sans-serif',
                                            "--framer-font-size": "49.92px",
                                            "--framer-letter-spacing": "-0.01em",
                                            "--framer-line-height": "98%",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-transform": "uppercase"
                                        },
                                        children: e("span", {
                                            "data-text-fill": "true",
                                            style: {
                                                backgroundImage: "linear-gradient(0deg, rgb(252, 252, 115) 0%, rgb(107, 166, 0) 100%)"
                                            },
                                            children: "$TOkenomics"
                                        })
                                    })
                                }),
                                className: "framer-12oz0ap",
                                "data-framer-name": "[Linked] TRIBUTE TO THE AI KING",
                                fonts: ["CUSTOM;Test S\xF6hne Breit Fett"],
                                id: k,
                                ref: E,
                                transformTemplate: le,
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .6
                                    }
                                }
                            },
                            children: e(je, {
                                __framer__spring: {
                                    damping: 120,
                                    delay: 0,
                                    duration: .3,
                                    ease: [.44, 0, .56, 1],
                                    mass: 1,
                                    stiffness: 600,
                                    type: "spring"
                                },
                                __framer__styleTransformEffectEnabled: !0,
                                __framer__transformTargets: [{
                                    target: {
                                        opacity: .2,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 100
                                    }
                                }, {
                                    ref: U,
                                    target: {
                                        opacity: 1,
                                        rotate: 0,
                                        rotateX: 0,
                                        rotateY: 0,
                                        scale: 1,
                                        skewX: 0,
                                        skewY: 0,
                                        x: 0,
                                        y: 0
                                    }
                                }],
                                __framer__transformTrigger: "onScrollTarget",
                                __framer__transformViewportThreshold: .5,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO1Rlc3QgU8O2aG5lIEJyZWl0IEZldHQ=",
                                            "--framer-font-family": '"Test S\xF6hne Breit Fett", "Test S\xF6hne Breit Fett Placeholder", sans-serif',
                                            "--framer-font-size": "49.92px",
                                            "--framer-letter-spacing": "-0.01em",
                                            "--framer-line-height": "98%",
                                            "--framer-text-alignment": "center",
                                            "--framer-text-transform": "uppercase"
                                        },
                                        children: e("span", {
                                            "data-text-fill": "true",
                                            style: {
                                                backgroundImage: "linear-gradient(0deg, rgb(252, 252, 115) 0%, rgb(107, 166, 0) 100%)"
                                            },
                                            children: "How to buy $JHH"
                                        })
                                    })
                                }),
                                className: "framer-1kilfxr",
                                "data-framer-name": "[Linked] TRIBUTE TO THE AI KING",
                                fonts: ["CUSTOM;Test S\xF6hne Breit Fett"],
                                id: _,
                                ref: U,
                                transformTemplate: le,
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .6
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .56
                                    },
                                    transformTemplate: zr
                                }
                            },
                            children: v(C.div, {
                                className: "framer-3ghhzb",
                                "data-framer-name": "Frame 1321316629",
                                id: x,
                                ref: R,
                                transformTemplate: le,
                                children: [e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        Z8RUzHyTJ: {
                                            __framer__spring: {
                                                damping: 120,
                                                delay: 0,
                                                duration: .3,
                                                ease: [.44, 0, .56, 1],
                                                mass: 1,
                                                stiffness: 600,
                                                type: "spring"
                                            },
                                            __framer__transformTargets: [{
                                                target: {
                                                    opacity: .1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 120
                                                }
                                            }, {
                                                ref: E,
                                                target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0
                                                }
                                            }]
                                        }
                                    },
                                    children: v(we, {
                                        __framer__styleTransformEffectEnabled: !0,
                                        __framer__transformTargets: [{
                                            target: {
                                                opacity: .1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 120
                                            }
                                        }, {
                                            ref: R,
                                            target: {
                                                opacity: 1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 0
                                            }
                                        }],
                                        __framer__transformTrigger: "onScrollTarget",
                                        __framer__transformViewportThreshold: .5,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: "framer-5gxct8",
                                        "data-framer-name": "Frame 1321316626",
                                        children: [e(w, {
                                            breakpoint: l,
                                            overrides: {
                                                iHT9ZTatU: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2688 + 122 + 102.991 + 91 + 0),
                                                        pixelHeight: 616,
                                                        pixelWidth: 616,
                                                        sizes: "211.4492px",
                                                        src: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png",
                                                        srcSet: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png?scale-down-to=512 512w,/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png 616w"
                                                    }
                                                },
                                                pS9PxnPNj: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2472 + 92 + 102.991 + 91 + 0),
                                                        pixelHeight: 616,
                                                        pixelWidth: 616,
                                                        sizes: "211.4492px",
                                                        src: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png",
                                                        srcSet: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png?scale-down-to=512 512w,/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png 616w"
                                                    }
                                                },
                                                Z8RUzHyTJ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        pixelHeight: 616,
                                                        pixelWidth: 616,
                                                        sizes: "200px",
                                                        src: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png",
                                                        srcSet: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png?scale-down-to=512 512w,/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png 616w"
                                                    }
                                                }
                                            },
                                            children: e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: c((a ?.y || 0) + 3068 + 162 + 102.991 + 91 + 0),
                                                    pixelHeight: 616,
                                                    pixelWidth: 616,
                                                    sizes: "211.4492px",
                                                    src: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png",
                                                    srcSet: "/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png?scale-down-to=512 512w,/framerusercontent.com/images/RD3hMRsQkgP3CQuP5GdtxJU6ePI.png 616w"
                                                },
                                                className: "framer-j684c7",
                                                "data-framer-name": "image 10"
                                            })
                                        }), e("div", {
                                            className: "framer-14i9bsa",
                                            "data-framer-name": "Frame 1321316619",
                                            children: e(b, {
                                                __fromCanvasComponent: !0,
                                                children: e(d, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEhlYXZ5",
                                                            "--framer-font-family": '"SF Pro Rounded Heavy", "SF Pro Rounded Heavy Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                            "--framer-font-size": "41px",
                                                            "--framer-letter-spacing": "-0.05em",
                                                            "--framer-line-height": "46px",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-transform": "uppercase"
                                                        },
                                                        children: e("span", {
                                                            "data-text-fill": "true",
                                                            style: {
                                                                backgroundImage: "linear-gradient(0deg, rgb(130, 176, 98) 0%, rgb(203, 255, 120) 100%)"
                                                            },
                                                            children: "Liquidity burnt"
                                                        })
                                                    })
                                                }),
                                                className: "framer-kie767",
                                                "data-framer-name": "Liquidity burnt",
                                                fonts: ["CUSTOM;SF Pro Rounded Heavy"],
                                                verticalAlignment: "center",
                                                withExternalLayout: !0
                                            })
                                        })]
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        Z8RUzHyTJ: {
                                            __framer__spring: {
                                                damping: 120,
                                                delay: 0,
                                                duration: .3,
                                                ease: [.44, 0, .56, 1],
                                                mass: 1,
                                                stiffness: 600,
                                                type: "spring"
                                            },
                                            __framer__transformTargets: [{
                                                target: {
                                                    opacity: .1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 160
                                                }
                                            }, {
                                                ref: E,
                                                target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0
                                                }
                                            }]
                                        }
                                    },
                                    children: v(we, {
                                        __framer__styleTransformEffectEnabled: !0,
                                        __framer__transformTargets: [{
                                            target: {
                                                opacity: .1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 160
                                            }
                                        }, {
                                            ref: R,
                                            target: {
                                                opacity: 1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 0
                                            }
                                        }],
                                        __framer__transformTrigger: "onScrollTarget",
                                        __framer__transformViewportThreshold: .5,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: "framer-1ns3bh2",
                                        "data-framer-name": "Frame 1321316627",
                                        children: [e(w, {
                                            breakpoint: l,
                                            overrides: {
                                                iHT9ZTatU: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2688 + 122 + 160.1766 + 0 + 0),
                                                        pixelHeight: 566,
                                                        pixelWidth: 566,
                                                        sizes: "183.0781px",
                                                        src: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png",
                                                        srcSet: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png?scale-down-to=512 512w,/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png 566w"
                                                    }
                                                },
                                                pS9PxnPNj: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2472 + 92 + 160.1766 + 0 + 0),
                                                        pixelHeight: 566,
                                                        pixelWidth: 566,
                                                        sizes: "183.0781px",
                                                        src: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png",
                                                        srcSet: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png?scale-down-to=512 512w,/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png 566w"
                                                    }
                                                },
                                                Z8RUzHyTJ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        pixelHeight: 566,
                                                        pixelWidth: 566,
                                                        sizes: "183.0781px",
                                                        src: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png",
                                                        srcSet: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png?scale-down-to=512 512w,/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png 566w"
                                                    }
                                                }
                                            },
                                            children: e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: c((a ?.y || 0) + 3068 + 162 + 160.1766 + 0 + 0),
                                                    pixelHeight: 566,
                                                    pixelWidth: 566,
                                                    sizes: "183.0781px",
                                                    src: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png",
                                                    srcSet: "/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png?scale-down-to=512 512w,/framerusercontent.com/images/3E7NB3LEEjPq1x348tMX3gzNI.png 566w"
                                                },
                                                className: "framer-8tdgqh",
                                                "data-framer-name": "image 13"
                                            })
                                        }), e("div", {
                                            className: "framer-1o0cm3t",
                                            "data-framer-name": "Frame 1321316617",
                                            children: e(b, {
                                                __fromCanvasComponent: !0,
                                                children: e(d, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEhlYXZ5",
                                                            "--framer-font-family": '"SF Pro Rounded Heavy", "SF Pro Rounded Heavy Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                            "--framer-font-size": "41px",
                                                            "--framer-letter-spacing": "-0.05em",
                                                            "--framer-line-height": "47px",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-transform": "uppercase"
                                                        },
                                                        children: e("span", {
                                                            "data-text-fill": "true",
                                                            style: {
                                                                backgroundImage: "linear-gradient(0deg, rgb(130, 176, 98) 0%, rgb(203, 255, 120) 100%)"
                                                            },
                                                            children: "10 Trillion token supply"
                                                        })
                                                    })
                                                }),
                                                className: "framer-w3wwik",
                                                "data-framer-name": "300M token supply",
                                                fonts: ["CUSTOM;SF Pro Rounded Heavy"],
                                                verticalAlignment: "center",
                                                withExternalLayout: !0
                                            })
                                        })]
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        Z8RUzHyTJ: {
                                            __framer__spring: {
                                                damping: 120,
                                                delay: 0,
                                                duration: .3,
                                                ease: [.44, 0, .56, 1],
                                                mass: 1,
                                                stiffness: 600,
                                                type: "spring"
                                            },
                                            __framer__transformTargets: [{
                                                target: {
                                                    opacity: .1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 200
                                                }
                                            }, {
                                                ref: E,
                                                target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0
                                                }
                                            }]
                                        }
                                    },
                                    children: v(we, {
                                        __framer__styleTransformEffectEnabled: !0,
                                        __framer__transformTargets: [{
                                            target: {
                                                opacity: .1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 200
                                            }
                                        }, {
                                            ref: R,
                                            target: {
                                                opacity: 1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 0
                                            }
                                        }],
                                        __framer__transformTrigger: "onScrollTarget",
                                        __framer__transformViewportThreshold: .5,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: "framer-fmiu43",
                                        "data-framer-name": "Frame 1321316628",
                                        children: [e(w, {
                                            breakpoint: l,
                                            overrides: {
                                                iHT9ZTatU: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2688 + 122 + 0 + 0 + 0),
                                                        pixelHeight: 520,
                                                        pixelWidth: 520,
                                                        sizes: "178.4312px",
                                                        src: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png",
                                                        srcSet: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png?scale-down-to=512 512w,/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png 520w"
                                                    }
                                                },
                                                pS9PxnPNj: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2472 + 92 + 0 + 0 + 0),
                                                        pixelHeight: 520,
                                                        pixelWidth: 520,
                                                        sizes: "178.4312px",
                                                        src: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png",
                                                        srcSet: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png?scale-down-to=512 512w,/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png 520w"
                                                    }
                                                },
                                                Z8RUzHyTJ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        pixelHeight: 520,
                                                        pixelWidth: 520,
                                                        sizes: "178.4312px",
                                                        src: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png",
                                                        srcSet: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png?scale-down-to=512 512w,/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png 520w"
                                                    }
                                                }
                                            },
                                            children: e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: c((a ?.y || 0) + 3068 + 162 + 0 + 0 + 0),
                                                    pixelHeight: 520,
                                                    pixelWidth: 520,
                                                    sizes: "178.4312px",
                                                    src: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png",
                                                    srcSet: "/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png?scale-down-to=512 512w,/framerusercontent.com/images/FA0b1rFv2WHIPjmPYoGjRJrMeI.png 520w"
                                                },
                                                className: "framer-e0odzc",
                                                "data-framer-name": "image 12"
                                            })
                                        }), e("div", {
                                            className: "framer-f47ss",
                                            "data-framer-name": "Frame 1321316616",
                                            children: e(b, {
                                                __fromCanvasComponent: !0,
                                                children: v(d, {
                                                    children: [e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEhlYXZ5",
                                                            "--framer-font-family": '"SF Pro Rounded Heavy", "SF Pro Rounded Heavy Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                            "--framer-font-size": "41px",
                                                            "--framer-letter-spacing": "-0.05em",
                                                            "--framer-line-height": "56px",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-transform": "uppercase"
                                                        },
                                                        children: e("span", {
                                                            "data-text-fill": "true",
                                                            style: {
                                                                backgroundImage: "linear-gradient(0deg, rgb(130, 176, 98) 0%, rgb(203, 255, 120) 100%)"
                                                            },
                                                            children: "0/0 "
                                                        })
                                                    }), e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEhlYXZ5",
                                                            "--framer-font-family": '"SF Pro Rounded Heavy", "SF Pro Rounded Heavy Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                            "--framer-font-size": "41px",
                                                            "--framer-letter-spacing": "-0.05em",
                                                            "--framer-line-height": "56px",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-transform": "uppercase"
                                                        },
                                                        children: e("span", {
                                                            "data-text-fill": "true",
                                                            style: {
                                                                backgroundImage: "linear-gradient(0deg, rgb(130, 176, 98) 0%, rgb(203, 255, 120) 100%)"
                                                            },
                                                            children: "no taxes"
                                                        })
                                                    })]
                                                }),
                                                className: "framer-ya9qyq",
                                                "data-framer-name": "0/0 no taxes",
                                                fonts: ["CUSTOM;SF Pro Rounded Heavy"],
                                                verticalAlignment: "center",
                                                withExternalLayout: !0
                                            })
                                        })]
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        Z8RUzHyTJ: {
                                            __framer__spring: {
                                                damping: 120,
                                                delay: 0,
                                                duration: .3,
                                                ease: [.44, 0, .56, 1],
                                                mass: 1,
                                                stiffness: 600,
                                                type: "spring"
                                            },
                                            __framer__transformTargets: [{
                                                target: {
                                                    opacity: .1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 240
                                                }
                                            }, {
                                                ref: E,
                                                target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0
                                                }
                                            }]
                                        }
                                    },
                                    children: v(we, {
                                        __framer__styleTransformEffectEnabled: !0,
                                        __framer__transformTargets: [{
                                            target: {
                                                opacity: .1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 240
                                            }
                                        }, {
                                            ref: R,
                                            target: {
                                                opacity: 1,
                                                rotate: 0,
                                                rotateX: 0,
                                                rotateY: 0,
                                                scale: 1,
                                                skewX: 0,
                                                skewY: 0,
                                                x: 0,
                                                y: 0
                                            }
                                        }],
                                        __framer__transformTrigger: "onScrollTarget",
                                        __framer__transformViewportThreshold: .5,
                                        __perspectiveFX: !1,
                                        __targetOpacity: 1,
                                        className: "framer-17f7pax",
                                        "data-framer-name": "Frame 1321316625",
                                        children: [e(w, {
                                            breakpoint: l,
                                            overrides: {
                                                iHT9ZTatU: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2688 + 122 + 108.573 + 119 + 0),
                                                        pixelHeight: 580,
                                                        pixelWidth: 580,
                                                        sizes: "187.2852px",
                                                        src: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png",
                                                        srcSet: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png?scale-down-to=512 512w,/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png 580w"
                                                    }
                                                },
                                                pS9PxnPNj: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        loading: c((a ?.y || 0) + 2472 + 92 + 108.573 + 119 + 0),
                                                        pixelHeight: 580,
                                                        pixelWidth: 580,
                                                        sizes: "187.2852px",
                                                        src: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png",
                                                        srcSet: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png?scale-down-to=512 512w,/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png 580w"
                                                    }
                                                },
                                                Z8RUzHyTJ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "fill",
                                                        pixelHeight: 580,
                                                        pixelWidth: 580,
                                                        sizes: "187.2852px",
                                                        src: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png",
                                                        srcSet: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png?scale-down-to=512 512w,/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png 580w"
                                                    }
                                                }
                                            },
                                            children: e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    loading: c((a ?.y || 0) + 3068 + 162 + 108.573 + 119 + 0),
                                                    pixelHeight: 580,
                                                    pixelWidth: 580,
                                                    sizes: "187.2852px",
                                                    src: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png",
                                                    srcSet: "/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png?scale-down-to=512 512w,/framerusercontent.com/images/nE4Tx9q4Ry6pD9Fm4h1fycxHPw.png 580w"
                                                },
                                                className: "framer-sppgoh",
                                                "data-framer-name": "image 11"
                                            })
                                        }), e("div", {
                                            className: "framer-10jro95",
                                            "data-framer-name": "Frame 1321316618",
                                            children: e(b, {
                                                __fromCanvasComponent: !0,
                                                children: e(d, {
                                                    children: e("p", {
                                                        style: {
                                                            "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEhlYXZ5",
                                                            "--framer-font-family": '"SF Pro Rounded Heavy", "SF Pro Rounded Heavy Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                            "--framer-font-size": "41px",
                                                            "--framer-letter-spacing": "-0.05em",
                                                            "--framer-line-height": "43px",
                                                            "--framer-text-alignment": "center",
                                                            "--framer-text-transform": "uppercase"
                                                        },
                                                        children: e("span", {
                                                            "data-text-fill": "true",
                                                            style: {
                                                                backgroundImage: "linear-gradient(0deg, rgb(130, 176, 98) 0%, rgb(203, 255, 120) 100%)"
                                                            },
                                                            children: "Mint & Freeze Revoked"
                                                        })
                                                    })
                                                }),
                                                className: "framer-1h1ds8j",
                                                "data-framer-name": "Mint & Freeze Revoked",
                                                fonts: ["CUSTOM;SF Pro Rounded Heavy"],
                                                verticalAlignment: "center",
                                                withExternalLayout: !0
                                            })
                                        })]
                                    })
                                })]
                            })
                        }), e(J, {
                            className: "framer-jzo59d",
                            "data-framer-name": "Group",
                            opacity: 1,
                            svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1046 1132"><g transform="translate(15.625 272.532)" id="ss12219725549_1"><path d="M 230.905 419.538 C 231.517 419.15 232.328 419.331 232.716 419.943 C 233.104 420.555 232.923 421.366 232.311 421.754 C 231.699 422.142 230.888 421.961 230.5 421.349 C 230.112 420.737 230.294 419.926 230.905 419.538 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 230.636 411.171 C 231.095 410.88 231.703 411.016 231.994 411.475 C 232.285 411.934 232.149 412.542 231.69 412.833 C 231.231 413.124 230.623 412.988 230.332 412.529 C 230.041 412.07 230.177 411.462 230.636 411.171 Z" fill="rgb(255,255,255)"></path><path d="M 256.285 411.202 C 256.743 410.911 257.351 411.047 257.642 411.506 C 257.933 411.965 257.797 412.572 257.338 412.863 C 256.88 413.155 256.272 413.018 255.981 412.56 C 255.69 412.101 255.826 411.493 256.285 411.202 Z" fill="rgb(255,255,255)"></path><path d="M 209.925 442.162 C 210.384 441.871 210.992 442.007 211.283 442.466 C 211.574 442.925 211.438 443.532 210.979 443.824 C 210.52 444.115 209.913 443.979 209.622 443.52 C 209.33 443.061 209.466 442.453 209.925 442.162 Z" fill="rgb(255,255,255)"></path><path d="M 174.101 446.26 C 174.713 445.872 175.523 446.054 175.911 446.665 C 176.3 447.277 176.118 448.088 175.506 448.476 C 174.894 448.864 174.084 448.683 173.696 448.071 C 173.308 447.459 173.489 446.649 174.101 446.26 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 171.312 465.112 C 171.618 464.919 172.022 465.009 172.215 465.314 C 172.409 465.619 172.318 466.023 172.013 466.217 C 171.708 466.41 171.304 466.32 171.11 466.015 C 170.917 465.71 171.007 465.306 171.312 465.112 Z" fill="rgb(255,255,255)"></path><path d="M 215.547 399.011 C 215.852 398.817 216.256 398.908 216.45 399.213 C 216.643 399.518 216.553 399.922 216.248 400.116 C 215.943 400.309 215.538 400.219 215.345 399.914 C 215.151 399.609 215.242 399.205 215.547 399.011 Z" fill="rgb(255,255,255)"></path><path d="M 336.227 322.45 C 336.532 322.256 336.936 322.347 337.129 322.652 C 337.323 322.957 337.233 323.361 336.927 323.554 C 336.622 323.748 336.218 323.658 336.025 323.353 C 335.831 323.047 335.921 322.643 336.227 322.45 Z" fill="rgb(255,255,255)"></path><path d="M 415.531 314.068 C 415.836 313.875 416.241 313.965 416.434 314.27 C 416.628 314.575 416.537 314.979 416.232 315.173 C 415.927 315.367 415.523 315.276 415.329 314.971 C 415.136 314.666 415.226 314.262 415.531 314.068 Z" fill="rgb(255,255,255)"></path><path d="M 411.484 259.959 C 411.789 259.766 412.194 259.856 412.387 260.161 C 412.581 260.466 412.49 260.87 412.185 261.064 C 411.88 261.257 411.476 261.167 411.282 260.862 C 411.089 260.557 411.179 260.153 411.484 259.959 Z" fill="rgb(255,255,255)"></path><path d="M 39.985 529.791 C 40.29 529.598 40.694 529.688 40.888 529.993 C 41.081 530.298 40.991 530.702 40.686 530.896 C 40.381 531.089 39.976 530.999 39.783 530.694 C 39.589 530.389 39.68 529.985 39.985 529.791 Z" fill="rgb(255,255,255)"></path><path d="M 50.649 564.948 C 50.954 564.755 51.358 564.845 51.552 565.15 C 51.745 565.455 51.655 565.86 51.35 566.053 C 51.045 566.247 50.64 566.156 50.447 565.851 C 50.253 565.546 50.344 565.142 50.649 564.948 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 18.766 567.314 C 19.071 567.12 19.475 567.21 19.669 567.516 C 19.862 567.821 19.772 568.225 19.467 568.418 C 19.162 568.612 18.758 568.521 18.564 568.216 C 18.371 567.911 18.461 567.507 18.766 567.314 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 15.961 522.511 C 16.266 522.317 16.671 522.408 16.864 522.713 C 17.058 523.018 16.967 523.422 16.662 523.616 C 16.357 523.809 15.953 523.719 15.759 523.414 C 15.566 523.109 15.656 522.704 15.961 522.511 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 161.758 461.081 C 162.063 460.887 162.467 460.978 162.661 461.283 C 162.854 461.588 162.764 461.992 162.459 462.186 C 162.154 462.379 161.749 462.289 161.556 461.984 C 161.362 461.679 161.453 461.274 161.758 461.081 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 201.797 379.775 C 202.102 379.582 202.506 379.672 202.7 379.977 C 202.893 380.282 202.803 380.686 202.498 380.88 C 202.193 381.074 201.788 380.983 201.595 380.678 C 201.401 380.373 201.492 379.969 201.797 379.775 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 311.594 317.894 C 311.899 317.7 312.303 317.79 312.497 318.096 C 312.69 318.401 312.6 318.805 312.295 318.998 C 311.99 319.192 311.585 319.101 311.392 318.796 C 311.198 318.491 311.289 318.087 311.594 317.894 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 74.235 527.474 C 74.54 527.28 74.944 527.371 75.138 527.676 C 75.331 527.981 75.241 528.385 74.936 528.579 C 74.631 528.772 74.226 528.682 74.033 528.377 C 73.839 528.072 73.93 527.667 74.235 527.474 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 220.516 476.6 C 220.821 476.406 221.225 476.497 221.418 476.802 C 221.612 477.107 221.522 477.511 221.216 477.705 C 220.911 477.898 220.507 477.808 220.314 477.503 C 220.12 477.198 220.211 476.793 220.516 476.6 Z" fill="rgb(255,255,255)"></path><path d="M 306.461 423.625 C 306.766 423.431 307.17 423.521 307.364 423.827 C 307.557 424.132 307.467 424.536 307.162 424.729 C 306.857 424.923 306.452 424.832 306.259 424.527 C 306.065 424.222 306.156 423.818 306.461 423.625 Z" fill="rgb(255,255,255)"></path><path d="M 150.563 449.549 C 150.868 449.355 151.272 449.446 151.465 449.751 C 151.659 450.056 151.568 450.46 151.263 450.654 C 150.958 450.847 150.554 450.757 150.361 450.452 C 150.167 450.147 150.257 449.742 150.563 449.549 Z" fill="rgb(255,255,255)"></path><path d="M 111.813 474.131 C 112.118 473.937 112.522 474.027 112.715 474.333 C 112.909 474.638 112.818 475.042 112.513 475.235 C 112.208 475.429 111.804 475.339 111.611 475.033 C 111.417 474.728 111.507 474.324 111.813 474.131 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 88.195 537.245 C 88.5 537.051 88.905 537.142 89.098 537.447 C 89.292 537.752 89.201 538.156 88.896 538.35 C 88.591 538.543 88.187 538.453 87.993 538.147 C 87.8 537.842 87.89 537.438 88.195 537.245 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 222.055 456.986 C 222.36 456.793 222.764 456.883 222.958 457.188 C 223.151 457.493 223.061 457.897 222.756 458.091 C 222.45 458.285 222.046 458.194 221.853 457.889 C 221.659 457.584 221.75 457.18 222.055 456.986 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 153.305 433.057 C 153.61 432.864 154.014 432.954 154.208 433.259 C 154.401 433.564 154.311 433.969 154.006 434.162 C 153.7 434.356 153.296 434.265 153.103 433.96 C 152.909 433.655 153 433.251 153.305 433.057 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 82.813 470.017 C 83.118 469.824 83.522 469.914 83.716 470.219 C 83.909 470.524 83.819 470.929 83.514 471.122 C 83.209 471.316 82.805 471.225 82.611 470.92 C 82.417 470.615 82.508 470.211 82.813 470.017 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 90.281 517.286 C 90.586 517.092 90.991 517.183 91.184 517.488 C 91.378 517.793 91.287 518.197 90.982 518.391 C 90.677 518.584 90.273 518.494 90.079 518.189 C 89.886 517.884 89.976 517.479 90.281 517.286 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 435.656 300.522 C 435.961 300.328 436.366 300.419 436.559 300.724 C 436.753 301.029 436.662 301.433 436.357 301.627 C 436.052 301.82 435.648 301.73 435.454 301.425 C 435.261 301.12 435.351 300.715 435.656 300.522 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 360.93 379.758 C 361.235 379.565 361.639 379.655 361.833 379.96 C 362.026 380.265 361.936 380.67 361.631 380.863 C 361.325 381.057 360.921 380.966 360.728 380.661 C 360.534 380.356 360.625 379.952 360.93 379.758 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 405.609 286.2 C 405.914 286.006 406.319 286.097 406.512 286.402 C 406.706 286.707 406.615 287.111 406.31 287.305 C 406.005 287.498 405.601 287.408 405.407 287.103 C 405.214 286.798 405.304 286.394 405.609 286.2 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 262.398 370.062 C 263.009 369.674 263.82 369.855 264.208 370.467 C 264.596 371.079 264.415 371.889 263.803 372.277 C 263.191 372.666 262.381 372.484 261.992 371.872 C 261.604 371.261 261.786 370.45 262.398 370.062 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 305.593 365.947 C 306.205 365.559 307.015 365.74 307.404 366.352 C 307.792 366.964 307.61 367.774 306.998 368.162 C 306.387 368.551 305.576 368.369 305.188 367.757 C 304.8 367.146 304.981 366.335 305.593 365.947 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 317.605 385.496 C 318.064 385.205 318.671 385.341 318.962 385.8 C 319.254 386.259 319.118 386.866 318.659 387.157 C 318.2 387.448 317.592 387.312 317.301 386.854 C 317.01 386.395 317.146 385.787 317.605 385.496 Z" fill="rgb(255,255,255)"></path><path d="M 242.535 351.599 C 242.993 351.308 243.601 351.444 243.892 351.903 C 244.183 352.361 244.047 352.969 243.588 353.26 C 243.13 353.551 242.522 353.415 242.231 352.957 C 241.94 352.498 242.076 351.89 242.535 351.599 Z" fill="rgb(255,255,255)"></path><path d="M 419.3 223.941 C 419.759 223.65 420.367 223.786 420.658 224.244 C 420.949 224.703 420.813 225.311 420.354 225.602 C 419.895 225.893 419.288 225.757 418.997 225.298 C 418.705 224.84 418.841 224.232 419.3 223.941 Z" fill="rgb(255,255,255)"></path><path d="M 65.996 461.267 C 66.455 460.976 67.063 461.112 67.354 461.571 C 67.645 462.03 67.509 462.637 67.05 462.928 C 66.591 463.22 65.983 463.084 65.692 462.625 C 65.401 462.166 65.537 461.558 65.996 461.267 Z" fill="rgb(255,255,255)"></path><path d="M 0.457 520.7 C 0.916 520.409 1.523 520.545 1.815 521.003 C 2.106 521.462 1.97 522.07 1.511 522.361 C 1.052 522.652 0.444 522.516 0.153 522.057 C -0.138 521.599 -0.002 520.991 0.457 520.7 Z" fill="rgb(255,255,255)"></path><path d="M 5.09 548.814 C 5.548 548.523 6.156 548.659 6.447 549.118 C 6.738 549.576 6.602 550.184 6.144 550.475 C 5.685 550.766 5.077 550.63 4.786 550.172 C 4.495 549.713 4.631 549.105 5.09 548.814 Z" fill="rgb(255,255,255)"></path><path d="M 284.019 391.278 C 284.478 390.987 285.086 391.123 285.377 391.582 C 285.668 392.041 285.532 392.649 285.073 392.94 C 284.614 393.231 284.006 393.095 283.715 392.636 C 283.424 392.177 283.56 391.569 284.019 391.278 Z" fill="rgb(255,255,255)"></path><path d="M 161.706 411.421 C 162.165 411.13 162.773 411.266 163.064 411.724 C 163.355 412.183 163.219 412.791 162.76 413.082 C 162.302 413.373 161.694 413.237 161.403 412.778 C 161.112 412.32 161.248 411.712 161.706 411.421 Z" fill="rgb(255,255,255)"></path><path d="M 286.105 299.119 C 286.564 298.827 287.172 298.963 287.463 299.422 C 287.754 299.881 287.618 300.489 287.159 300.78 C 286.7 301.071 286.092 300.935 285.801 300.476 C 285.51 300.017 285.646 299.41 286.105 299.119 Z" fill="rgb(255,255,255)"></path><path d="M 456.683 243.707 C 457.142 243.416 457.75 243.552 458.041 244.011 C 458.332 244.469 458.196 245.077 457.737 245.368 C 457.278 245.659 456.67 245.523 456.379 245.064 C 456.088 244.606 456.224 243.998 456.683 243.707 Z" fill="rgb(255,255,255)"></path><path d="M 489.277 265.723 C 489.735 265.432 490.343 265.568 490.634 266.027 C 490.925 266.485 490.789 267.093 490.331 267.384 C 489.872 267.675 489.264 267.539 488.973 267.081 C 488.682 266.622 488.818 266.014 489.277 265.723 Z" fill="rgb(255,255,255)"></path><path d="M 362.929 355.968 C 363.541 355.58 364.351 355.761 364.739 356.373 C 365.128 356.985 364.946 357.796 364.334 358.184 C 363.723 358.572 362.912 358.391 362.524 357.779 C 362.136 357.167 362.317 356.356 362.929 355.968 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 387.859 395.276 C 388.47 394.887 389.281 395.069 389.669 395.681 C 390.057 396.293 389.876 397.103 389.264 397.491 C 388.652 397.879 387.842 397.698 387.453 397.086 C 387.065 396.474 387.247 395.664 387.859 395.276 Z" fill="rgb(255,255,255)"></path><path d="M 383.714 325.705 C 384.173 325.414 384.781 325.55 385.072 326.009 C 385.363 326.468 385.227 327.076 384.768 327.367 C 384.309 327.658 383.702 327.522 383.411 327.063 C 383.12 326.604 383.256 325.997 383.714 325.705 Z" fill="rgb(255,255,255)"></path><path d="M 424.257 330.262 C 424.869 329.874 425.679 330.055 426.068 330.667 C 426.456 331.279 426.274 332.089 425.663 332.477 C 425.051 332.865 424.24 332.684 423.852 332.072 C 423.464 331.46 423.645 330.65 424.257 330.262 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 454.132 256.191 C 454.744 255.803 455.554 255.985 455.943 256.596 C 456.331 257.208 456.149 258.019 455.538 258.407 C 454.926 258.795 454.115 258.614 453.727 258.002 C 453.339 257.39 453.52 256.579 454.132 256.191 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 388.655 296.174 C 389.267 295.786 390.078 295.967 390.466 296.579 C 390.854 297.191 390.673 298.002 390.061 298.39 C 389.449 298.778 388.638 298.597 388.25 297.985 C 387.862 297.373 388.044 296.562 388.655 296.174 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 64.937 488.337 C 65.549 487.949 66.36 488.13 66.748 488.742 C 67.136 489.354 66.955 490.165 66.343 490.553 C 65.731 490.941 64.92 490.759 64.532 490.148 C 64.144 489.536 64.325 488.725 64.937 488.337 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 39.406 547.234 C 40.018 546.846 40.828 547.027 41.217 547.639 C 41.605 548.251 41.423 549.062 40.811 549.45 C 40.2 549.838 39.389 549.657 39.001 549.045 C 38.613 548.433 38.794 547.622 39.406 547.234 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 441.96 287.197 C 442.572 286.809 443.383 286.991 443.771 287.602 C 444.159 288.214 443.978 289.025 443.366 289.413 C 442.754 289.801 441.943 289.62 441.555 289.008 C 441.167 288.396 441.348 287.586 441.96 287.197 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 130.507 515.836 C 131.119 515.448 131.929 515.629 132.318 516.241 C 132.706 516.853 132.524 517.663 131.913 518.052 C 131.301 518.44 130.49 518.258 130.102 517.647 C 129.714 517.035 129.895 516.224 130.507 515.836 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 122.585 536.388 C 123.197 536 124.008 536.182 124.396 536.793 C 124.784 537.405 124.603 538.216 123.991 538.604 C 123.379 538.992 122.568 538.811 122.18 538.199 C 121.792 537.587 121.973 536.777 122.585 536.388 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 95.687 503.767 C 96.299 503.379 97.109 503.56 97.497 504.172 C 97.885 504.784 97.704 505.595 97.092 505.983 C 96.48 506.371 95.67 506.19 95.282 505.578 C 94.893 504.966 95.075 504.155 95.687 503.767 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 130.621 482.377 C 131.079 482.086 131.687 482.222 131.978 482.681 C 132.269 483.139 132.133 483.747 131.674 484.038 C 131.216 484.329 130.608 484.193 130.317 483.735 C 130.026 483.276 130.162 482.668 130.621 482.377 Z" fill="rgb(255,255,255)"></path><path d="M 529.585 467.146 C 530.197 466.758 531.008 466.939 531.396 467.551 C 531.784 468.163 531.603 468.974 530.991 469.362 C 530.379 469.75 529.568 469.569 529.18 468.957 C 528.792 468.345 528.973 467.534 529.585 467.146 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 529.316 458.776 C 529.775 458.485 530.382 458.621 530.673 459.079 C 530.964 459.538 530.828 460.146 530.37 460.437 C 529.911 460.728 529.303 460.592 529.012 460.133 C 528.721 459.675 528.857 459.067 529.316 458.776 Z" fill="rgb(255,255,255)"></path><path d="M 554.964 458.81 C 555.423 458.518 556.031 458.654 556.322 459.113 C 556.613 459.572 556.477 460.18 556.018 460.471 C 555.559 460.762 554.952 460.626 554.661 460.167 C 554.37 459.708 554.506 459.101 554.964 458.81 Z" fill="rgb(255,255,255)"></path><path d="M 508.613 489.77 C 509.071 489.479 509.679 489.615 509.97 490.074 C 510.261 490.533 510.125 491.141 509.667 491.432 C 509.208 491.723 508.6 491.587 508.309 491.128 C 508.018 490.669 508.154 490.061 508.613 489.77 Z" fill="rgb(255,255,255)"></path><path d="M 472.773 493.869 C 473.384 493.481 474.195 493.662 474.583 494.274 C 474.971 494.886 474.79 495.696 474.178 496.084 C 473.566 496.473 472.756 496.291 472.368 495.679 C 471.979 495.067 472.161 494.257 472.773 493.869 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 469.992 512.72 C 470.297 512.527 470.701 512.617 470.895 512.922 C 471.089 513.227 470.998 513.631 470.693 513.825 C 470.388 514.018 469.984 513.928 469.79 513.623 C 469.597 513.318 469.687 512.914 469.992 512.72 Z" fill="rgb(255,255,255)"></path><path d="M 514.227 446.618 C 514.532 446.424 514.936 446.514 515.129 446.82 C 515.323 447.125 515.233 447.529 514.927 447.722 C 514.622 447.916 514.218 447.826 514.025 447.52 C 513.831 447.215 513.921 446.811 514.227 446.618 Z" fill="rgb(255,255,255)"></path><path d="M 634.906 370.056 C 635.211 369.863 635.616 369.953 635.809 370.258 C 636.003 370.563 635.912 370.967 635.607 371.161 C 635.302 371.354 634.898 371.264 634.704 370.959 C 634.511 370.654 634.601 370.25 634.906 370.056 Z" fill="rgb(255,255,255)"></path><path d="M 714.211 361.676 C 714.516 361.483 714.92 361.573 715.114 361.878 C 715.307 362.183 715.217 362.587 714.912 362.781 C 714.607 362.975 714.202 362.884 714.009 362.579 C 713.815 362.274 713.906 361.87 714.211 361.676 Z" fill="rgb(255,255,255)"></path><path d="M 710.156 307.564 C 710.461 307.371 710.866 307.461 711.059 307.766 C 711.253 308.071 711.162 308.476 710.857 308.669 C 710.552 308.863 710.148 308.772 709.954 308.467 C 709.761 308.162 709.851 307.758 710.156 307.564 Z" fill="rgb(255,255,255)"></path><path d="M 338.664 577.398 C 338.969 577.204 339.373 577.295 339.567 577.6 C 339.76 577.905 339.67 578.309 339.365 578.502 C 339.06 578.696 338.656 578.606 338.462 578.301 C 338.269 577.995 338.359 577.591 338.664 577.398 Z" fill="rgb(255,255,255)"></path><path d="M 349.328 612.556 C 349.633 612.362 350.037 612.453 350.231 612.758 C 350.425 613.063 350.334 613.467 350.029 613.66 C 349.724 613.854 349.32 613.764 349.126 613.458 C 348.933 613.153 349.023 612.749 349.328 612.556 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 317.445 614.921 C 317.75 614.728 318.155 614.818 318.348 615.123 C 318.542 615.429 318.451 615.833 318.146 616.026 C 317.841 616.22 317.437 616.129 317.243 615.824 C 317.05 615.519 317.14 615.115 317.445 614.921 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 314.641 570.119 C 314.946 569.925 315.35 570.016 315.543 570.321 C 315.737 570.626 315.647 571.03 315.341 571.224 C 315.036 571.417 314.632 571.327 314.439 571.022 C 314.245 570.716 314.336 570.312 314.641 570.119 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 460.437 508.688 C 460.743 508.494 461.147 508.584 461.34 508.89 C 461.534 509.195 461.443 509.599 461.138 509.792 C 460.833 509.986 460.429 509.896 460.236 509.59 C 460.042 509.285 460.132 508.881 460.437 508.688 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 500.477 427.385 C 500.782 427.191 501.186 427.281 501.379 427.587 C 501.573 427.892 501.483 428.296 501.177 428.489 C 500.872 428.683 500.468 428.593 500.275 428.287 C 500.081 427.982 500.171 427.578 500.477 427.385 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 610.273 365.5 C 610.579 365.306 610.983 365.397 611.176 365.702 C 611.37 366.007 611.279 366.411 610.974 366.605 C 610.669 366.798 610.265 366.708 610.071 366.403 C 609.878 366.098 609.968 365.694 610.273 365.5 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 372.906 575.081 C 373.211 574.887 373.616 574.978 373.809 575.283 C 374.003 575.588 373.912 575.992 373.607 576.186 C 373.302 576.379 372.898 576.289 372.704 575.984 C 372.511 575.679 372.601 575.275 372.906 575.081 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 519.195 524.207 C 519.5 524.013 519.905 524.104 520.098 524.409 C 520.292 524.714 520.201 525.118 519.896 525.312 C 519.591 525.505 519.187 525.415 518.993 525.11 C 518.8 524.805 518.89 524.401 519.195 524.207 Z" fill="rgb(255,255,255)"></path><path d="M 605.148 471.232 C 605.454 471.038 605.858 471.129 606.051 471.434 C 606.245 471.739 606.154 472.143 605.849 472.337 C 605.544 472.53 605.14 472.44 604.946 472.135 C 604.753 471.83 604.843 471.425 605.148 471.232 Z" fill="rgb(255,255,255)"></path><path d="M 449.242 497.155 C 449.547 496.962 449.951 497.052 450.145 497.357 C 450.339 497.662 450.248 498.066 449.943 498.26 C 449.638 498.453 449.234 498.363 449.04 498.058 C 448.847 497.753 448.937 497.349 449.242 497.155 Z" fill="rgb(255,255,255)"></path><path d="M 410.492 521.738 C 410.797 521.544 411.201 521.635 411.395 521.94 C 411.589 522.245 411.498 522.649 411.193 522.843 C 410.888 523.036 410.484 522.946 410.29 522.641 C 410.097 522.336 410.187 521.931 410.492 521.738 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 386.875 584.851 C 387.18 584.658 387.584 584.748 387.778 585.053 C 387.971 585.358 387.881 585.763 387.576 585.956 C 387.271 586.15 386.867 586.059 386.673 585.754 C 386.479 585.449 386.57 585.045 386.875 584.851 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 520.734 504.594 C 521.039 504.4 521.444 504.491 521.637 504.796 C 521.831 505.101 521.74 505.505 521.435 505.699 C 521.13 505.892 520.726 505.802 520.532 505.497 C 520.339 505.192 520.429 504.788 520.734 504.594 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 451.984 480.663 C 452.289 480.47 452.694 480.56 452.887 480.865 C 453.081 481.17 452.99 481.574 452.685 481.768 C 452.38 481.961 451.976 481.871 451.782 481.566 C 451.589 481.261 451.679 480.857 451.984 480.663 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 381.484 517.623 C 381.789 517.429 382.194 517.52 382.387 517.825 C 382.581 518.13 382.49 518.534 382.185 518.727 C 381.88 518.921 381.476 518.831 381.282 518.526 C 381.089 518.22 381.179 517.816 381.484 517.623 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 388.961 564.893 C 389.266 564.699 389.67 564.79 389.864 565.095 C 390.057 565.4 389.967 565.804 389.662 565.997 C 389.357 566.191 388.952 566.101 388.759 565.795 C 388.565 565.49 388.656 565.086 388.961 564.893 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 734.344 348.128 C 734.649 347.935 735.053 348.025 735.247 348.33 C 735.44 348.635 735.35 349.039 735.045 349.233 C 734.74 349.426 734.335 349.336 734.142 349.031 C 733.948 348.726 734.039 348.322 734.344 348.128 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 659.609 427.365 C 659.914 427.171 660.319 427.262 660.512 427.567 C 660.706 427.872 660.615 428.276 660.31 428.469 C 660.005 428.663 659.601 428.573 659.407 428.268 C 659.214 427.962 659.304 427.558 659.609 427.365 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 704.297 333.808 C 704.602 333.614 705.006 333.705 705.2 334.01 C 705.393 334.315 705.303 334.719 704.998 334.913 C 704.693 335.106 704.288 335.016 704.095 334.711 C 703.901 334.405 703.992 334.001 704.297 333.808 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 561.069 417.667 C 561.681 417.279 562.492 417.46 562.88 418.072 C 563.268 418.684 563.087 419.495 562.475 419.883 C 561.863 420.271 561.053 420.09 560.664 419.478 C 560.276 418.866 560.458 418.055 561.069 417.667 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 604.273 413.555 C 604.884 413.167 605.695 413.348 606.083 413.96 C 606.471 414.572 606.29 415.383 605.678 415.771 C 605.066 416.159 604.256 415.978 603.868 415.366 C 603.479 414.754 603.661 413.943 604.273 413.555 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 616.292 433.103 C 616.751 432.812 617.359 432.948 617.65 433.407 C 617.941 433.866 617.805 434.473 617.346 434.764 C 616.888 435.055 616.28 434.92 615.989 434.461 C 615.698 434.002 615.834 433.394 616.292 433.103 Z" fill="rgb(255,255,255)"></path><path d="M 541.222 399.207 C 541.681 398.916 542.289 399.052 542.58 399.511 C 542.871 399.97 542.735 400.577 542.276 400.868 C 541.817 401.159 541.209 401.023 540.918 400.565 C 540.627 400.106 540.763 399.498 541.222 399.207 Z" fill="rgb(255,255,255)"></path><path d="M 717.98 271.548 C 718.439 271.257 719.046 271.393 719.338 271.852 C 719.629 272.31 719.493 272.918 719.034 273.209 C 718.575 273.5 717.967 273.364 717.676 272.905 C 717.385 272.447 717.521 271.839 717.98 271.548 Z" fill="rgb(255,255,255)"></path><path d="M 364.683 508.874 C 365.142 508.583 365.75 508.719 366.041 509.178 C 366.332 509.636 366.196 510.244 365.737 510.535 C 365.278 510.826 364.67 510.69 364.379 510.231 C 364.088 509.773 364.224 509.165 364.683 508.874 Z" fill="rgb(255,255,255)"></path><path d="M 299.136 568.307 C 299.595 568.016 300.203 568.152 300.494 568.611 C 300.785 569.069 300.649 569.677 300.19 569.968 C 299.731 570.259 299.123 570.123 298.832 569.665 C 298.541 569.206 298.677 568.598 299.136 568.307 Z" fill="rgb(255,255,255)"></path><path d="M 303.769 596.421 C 304.228 596.13 304.836 596.266 305.127 596.725 C 305.418 597.184 305.282 597.792 304.823 598.083 C 304.364 598.374 303.756 598.238 303.465 597.779 C 303.174 597.32 303.31 596.712 303.769 596.421 Z" fill="rgb(255,255,255)"></path><path d="M 582.691 438.885 C 583.15 438.594 583.757 438.73 584.048 439.188 C 584.339 439.647 584.203 440.255 583.745 440.546 C 583.286 440.837 582.678 440.701 582.387 440.242 C 582.096 439.784 582.232 439.176 582.691 438.885 Z" fill="rgb(255,255,255)"></path><path d="M 460.386 459.028 C 460.845 458.737 461.453 458.873 461.744 459.332 C 462.035 459.79 461.899 460.398 461.44 460.689 C 460.981 460.98 460.373 460.844 460.082 460.385 C 459.791 459.927 459.927 459.319 460.386 459.028 Z" fill="rgb(255,255,255)"></path><path d="M 584.785 346.727 C 585.243 346.436 585.851 346.572 586.142 347.031 C 586.433 347.489 586.297 348.097 585.838 348.388 C 585.38 348.679 584.772 348.543 584.481 348.084 C 584.19 347.626 584.326 347.018 584.785 346.727 Z" fill="rgb(255,255,255)"></path><path d="M 755.363 291.313 C 755.821 291.022 756.429 291.158 756.72 291.617 C 757.011 292.075 756.875 292.683 756.417 292.974 C 755.958 293.265 755.35 293.129 755.059 292.67 C 754.768 292.212 754.904 291.604 755.363 291.313 Z" fill="rgb(255,255,255)"></path><path d="M 787.956 313.328 C 788.415 313.037 789.023 313.173 789.314 313.632 C 789.605 314.091 789.469 314.699 789.01 314.99 C 788.552 315.281 787.944 315.145 787.653 314.686 C 787.362 314.227 787.498 313.619 787.956 313.328 Z" fill="rgb(255,255,255)"></path><path d="M 661.609 403.575 C 662.22 403.187 663.031 403.369 663.419 403.98 C 663.807 404.592 663.626 405.403 663.014 405.791 C 662.402 406.179 661.592 405.998 661.203 405.386 C 660.815 404.774 660.997 403.963 661.609 403.575 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 686.538 442.883 C 687.15 442.495 687.961 442.676 688.349 443.288 C 688.737 443.9 688.556 444.71 687.944 445.098 C 687.332 445.487 686.521 445.305 686.133 444.693 C 685.745 444.081 685.926 443.271 686.538 442.883 Z" fill="rgb(255,255,255)"></path><path d="M 682.386 373.312 C 682.845 373.021 683.453 373.157 683.744 373.615 C 684.035 374.074 683.899 374.682 683.44 374.973 C 682.981 375.264 682.373 375.128 682.082 374.669 C 681.791 374.21 681.927 373.603 682.386 373.312 Z" fill="rgb(255,255,255)"></path><path d="M 722.937 377.868 C 723.548 377.48 724.359 377.661 724.747 378.273 C 725.135 378.885 724.954 379.695 724.342 380.084 C 723.73 380.472 722.92 380.29 722.532 379.678 C 722.143 379.067 722.325 378.256 722.937 377.868 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 752.804 303.799 C 753.416 303.41 754.226 303.592 754.614 304.204 C 755.003 304.815 754.821 305.626 754.209 306.014 C 753.598 306.402 752.787 306.221 752.399 305.609 C 752.011 304.997 752.192 304.187 752.804 303.799 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 687.335 343.781 C 687.947 343.393 688.758 343.574 689.146 344.186 C 689.534 344.798 689.353 345.608 688.741 345.996 C 688.129 346.385 687.318 346.203 686.93 345.591 C 686.542 344.979 686.723 344.169 687.335 343.781 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 363.616 535.945 C 364.228 535.557 365.039 535.738 365.427 536.35 C 365.815 536.962 365.634 537.773 365.022 538.161 C 364.41 538.549 363.599 538.368 363.211 537.756 C 362.823 537.144 363.004 536.333 363.616 535.945 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 338.085 594.841 C 338.697 594.453 339.508 594.635 339.896 595.246 C 340.284 595.858 340.103 596.669 339.491 597.057 C 338.879 597.445 338.068 597.264 337.68 596.652 C 337.292 596.04 337.473 595.23 338.085 594.841 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 740.648 334.805 C 741.259 334.417 742.07 334.598 742.458 335.21 C 742.846 335.822 742.665 336.633 742.053 337.021 C 741.441 337.409 740.631 337.227 740.243 336.616 C 739.854 336.004 740.036 335.193 740.648 334.805 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 429.187 563.443 C 429.799 563.054 430.609 563.236 430.997 563.848 C 431.385 564.46 431.204 565.27 430.592 565.658 C 429.98 566.046 429.17 565.865 428.782 565.253 C 428.393 564.641 428.575 563.831 429.187 563.443 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 421.265 583.997 C 421.877 583.609 422.687 583.79 423.075 584.402 C 423.464 585.014 423.282 585.824 422.67 586.213 C 422.058 586.601 421.248 586.419 420.86 585.808 C 420.472 585.196 420.653 584.385 421.265 583.997 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 394.366 551.373 C 394.978 550.985 395.789 551.166 396.177 551.778 C 396.565 552.39 396.384 553.201 395.772 553.589 C 395.16 553.977 394.349 553.795 393.961 553.184 C 393.573 552.572 393.754 551.761 394.366 551.373 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 429.308 529.983 C 429.767 529.692 430.375 529.828 430.666 530.287 C 430.957 530.745 430.821 531.353 430.362 531.644 C 429.903 531.935 429.295 531.799 429.004 531.34 C 428.713 530.882 428.849 530.274 429.308 529.983 Z" fill="rgb(255,255,255)"></path><path d="M 765.648 195.75 C 766.259 195.362 767.07 195.544 767.458 196.156 C 767.846 196.767 767.665 197.578 767.053 197.966 C 766.441 198.354 765.631 198.173 765.243 197.561 C 764.854 196.949 765.036 196.139 765.648 195.75 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 765.378 187.382 C 765.837 187.091 766.445 187.227 766.736 187.686 C 767.027 188.145 766.891 188.752 766.432 189.043 C 765.973 189.335 765.366 189.199 765.075 188.74 C 764.784 188.281 764.92 187.673 765.378 187.382 Z" fill="rgb(255,255,255)"></path><path d="M 791.027 187.414 C 791.486 187.123 792.093 187.259 792.384 187.717 C 792.675 188.176 792.539 188.784 792.081 189.075 C 791.622 189.366 791.014 189.23 790.723 188.771 C 790.432 188.313 790.568 187.705 791.027 187.414 Z" fill="rgb(255,255,255)"></path><path d="M 744.675 218.375 C 745.134 218.084 745.742 218.22 746.033 218.679 C 746.324 219.137 746.188 219.745 745.729 220.036 C 745.27 220.327 744.663 220.191 744.371 219.733 C 744.08 219.274 744.216 218.666 744.675 218.375 Z" fill="rgb(255,255,255)"></path><path d="M 708.843 222.474 C 709.455 222.086 710.265 222.267 710.654 222.879 C 711.042 223.491 710.86 224.301 710.248 224.69 C 709.637 225.078 708.826 224.896 708.438 224.285 C 708.05 223.673 708.231 222.862 708.843 222.474 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 706.055 241.325 C 706.36 241.132 706.764 241.222 706.957 241.527 C 707.151 241.832 707.061 242.237 706.756 242.43 C 706.45 242.624 706.046 242.533 705.853 242.228 C 705.659 241.923 705.75 241.519 706.055 241.325 Z" fill="rgb(255,255,255)"></path><path d="M 750.289 175.224 C 750.594 175.03 750.998 175.121 751.192 175.426 C 751.385 175.731 751.295 176.135 750.99 176.329 C 750.685 176.522 750.281 176.432 750.087 176.127 C 749.894 175.821 749.984 175.417 750.289 175.224 Z" fill="rgb(255,255,255)"></path><path d="M 870.969 98.662 C 871.274 98.468 871.678 98.559 871.872 98.864 C 872.065 99.169 871.975 99.573 871.67 99.767 C 871.364 99.96 870.96 99.87 870.767 99.565 C 870.573 99.26 870.664 98.855 870.969 98.662 Z" fill="rgb(255,255,255)"></path><path d="M 950.273 90.281 C 950.578 90.088 950.983 90.178 951.176 90.483 C 951.37 90.788 951.279 91.193 950.974 91.386 C 950.669 91.58 950.265 91.489 950.071 91.184 C 949.878 90.879 949.968 90.475 950.273 90.281 Z" fill="rgb(255,255,255)"></path><path d="M 946.234 36.171 C 946.539 35.977 946.944 36.068 947.137 36.373 C 947.331 36.678 947.24 37.082 946.935 37.276 C 946.63 37.469 946.226 37.379 946.032 37.074 C 945.839 36.769 945.929 36.364 946.234 36.171 Z" fill="rgb(255,255,255)"></path><path d="M 574.727 306.005 C 575.032 305.811 575.436 305.902 575.629 306.207 C 575.823 306.512 575.733 306.916 575.427 307.11 C 575.122 307.303 574.718 307.213 574.525 306.908 C 574.331 306.602 574.421 306.198 574.727 306.005 Z" fill="rgb(255,255,255)"></path><path d="M 585.391 341.16 C 585.696 340.967 586.1 341.057 586.293 341.362 C 586.487 341.667 586.397 342.072 586.091 342.265 C 585.786 342.459 585.382 342.368 585.189 342.063 C 584.995 341.758 585.086 341.354 585.391 341.16 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 553.516 343.526 C 553.821 343.332 554.225 343.423 554.418 343.728 C 554.612 344.033 554.522 344.437 554.216 344.631 C 553.911 344.824 553.507 344.734 553.314 344.429 C 553.12 344.124 553.211 343.719 553.516 343.526 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 550.711 298.723 C 551.016 298.53 551.42 298.62 551.614 298.925 C 551.807 299.231 551.717 299.635 551.412 299.828 C 551.107 300.022 550.702 299.931 550.509 299.626 C 550.315 299.321 550.406 298.917 550.711 298.723 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 696.5 237.294 C 696.805 237.101 697.209 237.191 697.403 237.496 C 697.596 237.801 697.506 238.206 697.201 238.399 C 696.896 238.593 696.492 238.502 696.298 238.197 C 696.104 237.892 696.195 237.488 696.5 237.294 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 736.539 155.997 C 736.844 155.804 737.248 155.894 737.442 156.199 C 737.635 156.504 737.545 156.908 737.24 157.102 C 736.935 157.295 736.531 157.205 736.337 156.9 C 736.144 156.595 736.234 156.191 736.539 155.997 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 846.344 94.105 C 846.649 93.912 847.053 94.002 847.247 94.307 C 847.44 94.613 847.35 95.017 847.045 95.21 C 846.739 95.404 846.335 95.313 846.142 95.008 C 845.948 94.703 846.039 94.299 846.344 94.105 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 608.969 303.687 C 609.274 303.494 609.678 303.584 609.872 303.889 C 610.065 304.194 609.975 304.599 609.67 304.792 C 609.365 304.986 608.96 304.895 608.767 304.59 C 608.573 304.285 608.664 303.881 608.969 303.687 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 755.258 252.813 C 755.563 252.619 755.967 252.71 756.161 253.015 C 756.354 253.32 756.264 253.724 755.959 253.918 C 755.654 254.111 755.249 254.021 755.056 253.716 C 754.862 253.41 754.953 253.006 755.258 252.813 Z" fill="rgb(255,255,255)"></path><path d="M 841.211 199.837 C 841.516 199.644 841.92 199.734 842.114 200.039 C 842.307 200.344 842.217 200.748 841.912 200.942 C 841.607 201.136 841.202 201.045 841.009 200.74 C 840.815 200.435 840.906 200.031 841.211 199.837 Z" fill="rgb(255,255,255)"></path><path d="M 685.305 225.762 C 685.61 225.568 686.014 225.659 686.208 225.964 C 686.401 226.269 686.311 226.673 686.006 226.867 C 685.7 227.06 685.296 226.97 685.103 226.665 C 684.909 226.36 685 225.956 685.305 225.762 Z" fill="rgb(255,255,255)"></path><path d="M 646.555 250.343 C 646.86 250.15 647.264 250.24 647.457 250.545 C 647.651 250.85 647.561 251.255 647.256 251.448 C 646.95 251.642 646.546 251.551 646.353 251.246 C 646.159 250.941 646.25 250.537 646.555 250.343 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 622.945 313.457 C 623.25 313.263 623.655 313.354 623.848 313.659 C 624.042 313.964 623.951 314.368 623.646 314.562 C 623.341 314.755 622.937 314.665 622.743 314.36 C 622.55 314.054 622.64 313.65 622.945 313.457 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 756.805 233.199 C 757.11 233.006 757.514 233.096 757.708 233.401 C 757.901 233.706 757.811 234.11 757.506 234.304 C 757.2 234.497 756.796 234.407 756.603 234.102 C 756.409 233.797 756.5 233.393 756.805 233.199 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 688.047 209.269 C 688.352 209.075 688.756 209.166 688.95 209.471 C 689.143 209.776 689.053 210.18 688.748 210.374 C 688.443 210.567 688.038 210.477 687.845 210.172 C 687.651 209.867 687.742 209.463 688.047 209.269 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 617.555 246.229 C 617.86 246.036 618.264 246.126 618.458 246.431 C 618.651 246.737 618.561 247.141 618.256 247.334 C 617.95 247.528 617.546 247.437 617.353 247.132 C 617.159 246.827 617.25 246.423 617.555 246.229 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 625.023 293.499 C 625.329 293.305 625.733 293.396 625.926 293.701 C 626.12 294.006 626.029 294.41 625.724 294.604 C 625.419 294.797 625.015 294.707 624.821 294.402 C 624.628 294.097 624.718 293.692 625.023 293.499 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 970.406 76.734 C 970.711 76.541 971.116 76.631 971.309 76.936 C 971.503 77.241 971.412 77.646 971.107 77.839 C 970.802 78.033 970.398 77.942 970.204 77.637 C 970.011 77.332 970.101 76.928 970.406 76.734 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 895.68 155.97 C 895.985 155.777 896.389 155.867 896.583 156.172 C 896.776 156.477 896.686 156.882 896.381 157.075 C 896.075 157.269 895.671 157.178 895.478 156.873 C 895.284 156.568 895.375 156.164 895.68 155.97 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 940.359 62.413 C 940.664 62.22 941.069 62.31 941.262 62.615 C 941.456 62.92 941.365 63.325 941.06 63.518 C 940.755 63.712 940.351 63.621 940.157 63.316 C 939.964 63.011 940.054 62.607 940.359 62.413 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 797.14 146.274 C 797.752 145.886 798.562 146.067 798.95 146.679 C 799.339 147.291 799.157 148.101 798.545 148.49 C 797.934 148.878 797.123 148.696 796.735 148.085 C 796.347 147.473 796.528 146.662 797.14 146.274 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 840.335 142.159 C 840.947 141.771 841.758 141.952 842.146 142.564 C 842.534 143.176 842.353 143.987 841.741 144.375 C 841.129 144.763 840.318 144.582 839.93 143.97 C 839.542 143.358 839.723 142.547 840.335 142.159 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 852.355 161.708 C 852.814 161.417 853.421 161.553 853.712 162.012 C 854.003 162.471 853.868 163.078 853.409 163.369 C 852.95 163.66 852.342 163.525 852.051 163.066 C 851.76 162.607 851.896 161.999 852.355 161.708 Z" fill="rgb(255,255,255)"></path><path d="M 777.285 127.813 C 777.743 127.522 778.351 127.658 778.642 128.116 C 778.933 128.575 778.797 129.183 778.338 129.474 C 777.88 129.765 777.272 129.629 776.981 129.17 C 776.69 128.711 776.826 128.104 777.285 127.813 Z" fill="rgb(255,255,255)"></path><path d="M 954.042 0.153 C 954.501 -0.138 955.109 -0.002 955.4 0.457 C 955.691 0.915 955.555 1.523 955.096 1.814 C 954.638 2.105 954.03 1.969 953.739 1.511 C 953.448 1.052 953.584 0.444 954.042 0.153 Z" fill="rgb(255,255,255)"></path><path d="M 600.746 237.479 C 601.204 237.188 601.812 237.324 602.103 237.783 C 602.394 238.242 602.258 238.85 601.799 239.141 C 601.341 239.432 600.733 239.296 600.442 238.837 C 600.151 238.378 600.287 237.77 600.746 237.479 Z" fill="rgb(255,255,255)"></path><path d="M 535.199 296.913 C 535.657 296.622 536.265 296.758 536.556 297.216 C 536.847 297.675 536.711 298.283 536.253 298.574 C 535.794 298.865 535.186 298.729 534.895 298.27 C 534.604 297.812 534.74 297.204 535.199 296.913 Z" fill="rgb(255,255,255)"></path><path d="M 539.839 325.026 C 540.298 324.735 540.906 324.871 541.197 325.329 C 541.488 325.788 541.352 326.396 540.893 326.687 C 540.434 326.978 539.827 326.842 539.536 326.383 C 539.245 325.925 539.381 325.317 539.839 325.026 Z" fill="rgb(255,255,255)"></path><path d="M 818.761 167.49 C 819.22 167.199 819.828 167.335 820.119 167.794 C 820.41 168.253 820.274 168.861 819.815 169.152 C 819.356 169.443 818.748 169.307 818.457 168.848 C 818.166 168.389 818.302 167.781 818.761 167.49 Z" fill="rgb(255,255,255)"></path><path d="M 696.449 187.633 C 696.907 187.342 697.515 187.478 697.806 187.937 C 698.097 188.396 697.961 189.004 697.503 189.295 C 697.044 189.586 696.436 189.45 696.145 188.991 C 695.854 188.532 695.99 187.924 696.449 187.633 Z" fill="rgb(255,255,255)"></path><path d="M 820.847 75.332 C 821.306 75.041 821.914 75.177 822.205 75.636 C 822.496 76.094 822.36 76.702 821.901 76.993 C 821.442 77.284 820.834 77.148 820.543 76.69 C 820.252 76.231 820.388 75.623 820.847 75.332 Z" fill="rgb(255,255,255)"></path><path d="M 991.425 19.918 C 991.885 19.627 992.495 19.763 992.785 20.222 C 993.075 20.68 992.935 21.288 992.475 21.579 C 992.025 21.87 991.415 21.734 991.125 21.276 C 990.835 20.817 990.965 20.209 991.425 19.918 Z" fill="rgb(255,255,255)"></path><path d="M 1024.025 41.933 C 1024.485 41.642 1025.095 41.778 1025.385 42.237 C 1025.675 42.696 1025.535 43.304 1025.085 43.595 C 1024.625 43.886 1024.015 43.75 1023.725 43.291 C 1023.435 42.832 1023.565 42.224 1024.025 41.933 Z" fill="rgb(255,255,255)"></path><path d="M 897.671 132.188 C 898.283 131.8 899.094 131.982 899.482 132.594 C 899.87 133.205 899.689 134.016 899.077 134.404 C 898.465 134.792 897.654 134.611 897.266 133.999 C 896.878 133.387 897.059 132.577 897.671 132.188 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 922.601 171.488 C 923.213 171.1 924.023 171.282 924.411 171.893 C 924.799 172.505 924.618 173.316 924.006 173.704 C 923.394 174.092 922.584 173.911 922.196 173.299 C 921.808 172.687 921.989 171.876 922.601 171.488 Z" fill="rgb(255,255,255)"></path><path d="M 918.456 101.917 C 918.915 101.626 919.523 101.762 919.814 102.221 C 920.105 102.68 919.969 103.288 919.51 103.579 C 919.052 103.87 918.444 103.734 918.153 103.275 C 917.862 102.816 917.998 102.208 918.456 101.917 Z" fill="rgb(255,255,255)"></path><path d="M 958.999 106.474 C 959.611 106.086 960.422 106.267 960.81 106.879 C 961.198 107.491 961.017 108.302 960.405 108.69 C 959.793 109.078 958.982 108.896 958.594 108.285 C 958.206 107.673 958.387 106.862 958.999 106.474 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 988.875 32.404 C 989.485 32.015 990.295 32.197 990.685 32.809 C 991.075 33.421 990.895 34.231 990.275 34.619 C 989.665 35.007 988.855 34.826 988.465 34.214 C 988.085 33.602 988.265 32.792 988.875 32.404 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 923.398 72.386 C 924.009 71.998 924.82 72.179 925.208 72.791 C 925.596 73.403 925.415 74.214 924.803 74.602 C 924.191 74.99 923.381 74.808 922.993 74.197 C 922.604 73.585 922.786 72.774 923.398 72.386 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 599.679 264.55 C 600.291 264.162 601.101 264.343 601.489 264.955 C 601.878 265.567 601.696 266.377 601.084 266.766 C 600.473 267.154 599.662 266.972 599.274 266.36 C 598.886 265.749 599.067 264.938 599.679 264.55 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 574.148 323.446 C 574.759 323.058 575.57 323.239 575.958 323.851 C 576.346 324.463 576.165 325.273 575.553 325.661 C 574.941 326.05 574.131 325.868 573.743 325.256 C 573.354 324.645 573.536 323.834 574.148 323.446 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 976.71 63.409 C 977.322 63.021 978.133 63.202 978.521 63.814 C 978.909 64.426 978.728 65.237 978.116 65.625 C 977.504 66.013 976.693 65.832 976.305 65.22 C 975.917 64.608 976.098 63.797 976.71 63.409 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 665.257 292.048 C 665.869 291.66 666.679 291.841 667.068 292.453 C 667.456 293.065 667.274 293.875 666.663 294.263 C 666.051 294.652 665.24 294.47 664.852 293.858 C 664.464 293.247 664.645 292.436 665.257 292.048 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 657.327 312.6 C 657.939 312.212 658.75 312.394 659.138 313.005 C 659.526 313.617 659.345 314.428 658.733 314.816 C 658.121 315.204 657.31 315.023 656.922 314.411 C 656.534 313.799 656.715 312.988 657.327 312.6 Z" fill="rgb(255,255,255)" opacity="0.11"></path><path d="M 630.429 279.98 C 631.041 279.592 631.851 279.773 632.239 280.385 C 632.628 280.997 632.446 281.807 631.834 282.196 C 631.223 282.584 630.412 282.402 630.024 281.791 C 629.636 281.179 629.817 280.368 630.429 279.98 Z" fill="rgb(255,255,255)" opacity="0.3"></path><path d="M 665.371 258.589 C 665.829 258.298 666.437 258.434 666.728 258.893 C 667.019 259.352 666.883 259.96 666.424 260.251 C 665.966 260.542 665.358 260.406 665.067 259.947 C 664.776 259.488 664.912 258.881 665.371 258.589 Z" fill="rgb(255,255,255)"></path></g></svg>',
                            svgContentId: 12219725549,
                            withExternalLayout: !0
                        }), e(J, {
                            className: "framer-fe0om4",
                            "data-framer-name": "Ellipse 19",
                            fill: "rgba(0,0,0,1)",
                            intrinsicHeight: 3305,
                            intrinsicWidth: 1981,
                            svg: `<svg width="1981" height="3305" viewBox="0 0 1981 3305" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1889.79 428.93C2282.91 1935.53 1302.82 3304.27 795.609 3304.27C288.398 3304.27 -154.828 1702.65 53.0154 428.93C53.0154 192.198 464.191 0.288574 971.402 0.288574C1478.61 0.288574 1889.79 192.198 1889.79 428.93Z" fill="#59B50A"/>
</svg>
`,
                            withExternalLayout: !0
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .8
                                    },
                                    transformTemplate: void 0
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .6
                                    }
                                }
                            },
                            children: e(je, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 98,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                            "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                            "--framer-font-size": "387.16px",
                                            "--framer-line-height": "522.67px",
                                            "--framer-text-color": "rgb(96, 197, 10)"
                                        },
                                        children: "2"
                                    })
                                }),
                                className: "framer-1uscr3u",
                                "data-framer-name": "2",
                                fonts: ["CUSTOM;Bebas Kai Regular"],
                                transformTemplate: le,
                                verticalAlignment: "center",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 2688 + 1212),
                                        pixelHeight: 2298,
                                        pixelWidth: 1910,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "478px",
                                        src: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png",
                                        srcSet: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=1024 851w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=2048 1702w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png 1910w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 2472 + 1112),
                                        pixelHeight: 2298,
                                        pixelWidth: 1910,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "478px",
                                        src: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png",
                                        srcSet: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=1024 851w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=2048 1702w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png 1910w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 1760 + 1321.5),
                                        pixelHeight: 2298,
                                        pixelWidth: 1910,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "478px",
                                        src: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png",
                                        srcSet: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=1024 851w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=2048 1702w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png 1910w"
                                    },
                                    style: {
                                        scale: .54
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 96,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 3068 + 1232),
                                    pixelHeight: 2298,
                                    pixelWidth: 1910,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "478px",
                                    src: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png",
                                    srcSet: "/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=1024 851w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png?scale-down-to=2048 1702w,/framerusercontent.com/images/2iQnYPcnftBezO8r4z1nUp51Uss.png 1910w"
                                },
                                className: "framer-1if7013",
                                "data-framer-name": "telegram-cloud-document-4-5803142291736499399 1"
                            })
                        }), e(J, {
                            className: "framer-16z9i2l",
                            "data-framer-name": "Ellipse 20",
                            fill: "rgba(0,0,0,1)",
                            intrinsicHeight: 3305,
                            intrinsicWidth: 1981,
                            svg: `<svg width="1981" height="3305" viewBox="0 0 1981 3305" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1890.05 429.028C2283.18 1935.63 1303.09 3304.36 795.875 3304.36C288.664 3304.36 -154.562 1702.75 53.2811 429.028C53.2811 192.296 464.457 0.38623 971.668 0.38623C1478.88 0.38623 1890.05 192.296 1890.05 429.028Z" fill="#448B06"/>
</svg>
`,
                            withExternalLayout: !0
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .8
                                    },
                                    transformTemplate: void 0
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .6
                                    },
                                    transformTemplate: zr
                                }
                            },
                            children: e(je, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 98,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                            "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                            "--framer-font-size": "387.16px",
                                            "--framer-line-height": "522.67px",
                                            "--framer-text-color": "rgb(53, 116, 0)"
                                        },
                                        children: "3"
                                    })
                                }),
                                className: "framer-tkyd2f",
                                "data-framer-name": "3",
                                fonts: ["CUSTOM;Bebas Kai Regular"],
                                transformTemplate: le,
                                verticalAlignment: "center",
                                withExternalLayout: !0
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 2688 + 1601),
                                        pixelHeight: 610,
                                        pixelWidth: 489,
                                        sizes: "597px",
                                        src: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png",
                                        srcSet: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png 489w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 2472 + 1501),
                                        pixelHeight: 610,
                                        pixelWidth: 489,
                                        sizes: "597px",
                                        src: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png",
                                        srcSet: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png 489w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fill",
                                        loading: c((a ?.y || 0) + 1760 + 1791),
                                        pixelHeight: 610,
                                        pixelWidth: 489,
                                        sizes: "597px",
                                        src: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png",
                                        srcSet: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png 489w"
                                    },
                                    style: {
                                        scale: .54
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 96,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + 3068 + 1731),
                                    pixelHeight: 610,
                                    pixelWidth: 489,
                                    sizes: "597px",
                                    src: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png",
                                    srcSet: "/framerusercontent.com/images/QxxfsueQGTLxA259Lr8iT1u4.png 489w"
                                },
                                className: "framer-18nzsvh",
                                "data-framer-name": "telegram-cloud-document-4-5803142291736499398 3"
                            })
                        }), e(J, {
                            className: "framer-1tzo9j5",
                            "data-framer-name": "Ellipse 21",
                            fill: "rgba(0,0,0,1)",
                            intrinsicHeight: 3305,
                            intrinsicWidth: 1981,
                            svg: `<svg width="1981" height="3305" viewBox="0 0 1981 3305" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1890.05 429.231C2283.18 1935.83 1303.09 3304.57 795.875 3304.57C288.664 3304.57 -154.562 1702.95 53.2811 429.231C53.2811 192.499 464.457 0.589355 971.668 0.589355C1478.88 0.589355 1890.05 192.499 1890.05 429.231Z" fill="#367004"/>
</svg>
`,
                            withExternalLayout: !0
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .9
                                    }
                                }
                            },
                            children: v(we, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 101,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: "framer-4z8bi5",
                                "data-framer-name": "Frame 1321316632",
                                transformTemplate: le,
                                children: [e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIFNlbWlib2xk",
                                                "--framer-font-family": '"SF Pro Rounded Semibold", "SF Pro Rounded Semibold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                "--framer-line-height": "21.6px",
                                                "--framer-text-color": "rgb(44, 97, 0)"
                                            },
                                            children: " "
                                        })
                                    }),
                                    className: "framer-bmo1l5",
                                    "data-framer-name": "1.",
                                    fonts: ["CUSTOM;SF Pro Rounded Semibold"],
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), v("div", {
                                    className: "framer-196s6wv",
                                    "data-framer-name": "Frame 1321316631",
                                    children: [e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                    "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                    "--framer-font-size": "48px",
                                                    "--framer-line-height": "43px",
                                                    "--framer-text-color": "rgb(22, 13, 6)",
                                                    "--framer-text-transform": "uppercase"
                                                },
                                                children: "You\u2019re going to need a wallet bro!"
                                            })
                                        }),
                                        className: "framer-1vz96gm",
                                        "data-framer-name": "You\u2019re going to need a wallet bro!",
                                        fonts: ["CUSTOM;Bebas Kai Regular"],
                                        verticalAlignment: "center",
                                        withExternalLayout: !0
                                    }), e(b, {
                                        __fromCanvasComponent: !0,
                                        children: v(d, {
                                            children: [v("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIFJlZ3VsYXI=",
                                                    "--framer-font-family": '"SF Pro Rounded Regular", "SF Pro Rounded Regular Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "18px",
                                                    "--framer-line-height": "21.6px",
                                                    "--framer-text-color": "rgb(44, 97, 0)"
                                                },
                                                children: [e("span", {
                                                    style: {
                                                        "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIFNlbWlib2xk",
                                                        "--framer-font-family": '"SF Pro Rounded Semibold", "SF Pro Rounded Semibold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif'
                                                    },
                                                    children: "Download a wallet app like Metamask, Solflare or you can use a telegram bot wallet. "
                                                }), "These can be downloaded from the app store or as chrome extensions for desktop users."]
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "R0Y7U0YgUHJvIFJvdW5kZWQtNjAw",
                                                    "--framer-font-family": '"SF Pro Rounded", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "18px",
                                                    "--framer-font-weight": "599",
                                                    "--framer-line-height": "21.6px",
                                                    "--framer-text-color": "rgb(44, 97, 0)"
                                                },
                                                children: e("br", {
                                                    className: "trailing-break"
                                                })
                                            }), e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIFNlbWlib2xk",
                                                    "--framer-font-family": '"SF Pro Rounded Semibold", "SF Pro Rounded Semibold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "18px",
                                                    "--framer-line-height": "21.6px",
                                                    "--framer-text-color": "rgb(44, 97, 0)"
                                                },
                                                children: "Download and create a wallet to begin."
                                            })]
                                        }),
                                        className: "framer-s8gmkv",
                                        "data-framer-name": "Download a wallet app like Metamask, Solflare or you can use a telegram bot wallet. These can be downloaded from the app store or as chrome extensions for desktop users. Download and create a wallet to begin.",
                                        fonts: ["CUSTOM;SF Pro Rounded Regular", "CUSTOM;SF Pro Rounded Semibold", "GF;SF Pro Rounded-600"],
                                        verticalAlignment: "center",
                                        withExternalLayout: !0
                                    })]
                                })]
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .9
                                    }
                                }
                            },
                            children: v(we, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 101,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: "framer-1r39lr2",
                                "data-framer-name": "Frame 1321316634",
                                transformTemplate: le,
                                children: [e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIFNlbWlib2xk",
                                                "--framer-font-family": '"SF Pro Rounded Semibold", "SF Pro Rounded Semibold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                "--framer-line-height": "21.6px",
                                                "--framer-text-color": "rgb(111, 215, 22)"
                                            },
                                            children: " "
                                        })
                                    }),
                                    className: "framer-1yoqoqs",
                                    "data-framer-name": "1.",
                                    fonts: ["CUSTOM;SF Pro Rounded Semibold"],
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), v("div", {
                                    className: "framer-uht9u4",
                                    "data-framer-name": "Frame 1321316631",
                                    children: [e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                    "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                    "--framer-font-size": "48px",
                                                    "--framer-line-height": "43px",
                                                    "--framer-text-color": "rgb(255, 255, 255)",
                                                    "--framer-text-transform": "uppercase"
                                                },
                                                children: "Swap $eth for $JHH"
                                            })
                                        }),
                                        className: "framer-1k05swu",
                                        "data-framer-name": "Swap $eth for $Huang",
                                        fonts: ["CUSTOM;Bebas Kai Regular"],
                                        verticalAlignment: "center",
                                        withExternalLayout: !0
                                    }), e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEJvbGQ=",
                                                    "--framer-font-family": '"SF Pro Rounded Bold", "SF Pro Rounded Bold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "18px",
                                                    "--framer-line-height": "21.6px",
                                                    "--framer-text-color": "rgb(111, 215, 22)"
                                                },
                                                children: "Open app.uniswap.org. Click 'Get stared', connect your wallet. Convert ETH to $JHH by pasting the contract address into the second box."
                                            })
                                        }),
                                        className: "framer-dig7qo",
                                        "data-framer-name": "Open app.uniswap.org. Click 'Get stared', connect your wallet. Convert ETH to $TARD by pasting the contract address into the second box.",
                                        fonts: ["CUSTOM;SF Pro Rounded Bold"],
                                        verticalAlignment: "center",
                                        withExternalLayout: !0
                                    })]
                                })]
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .9
                                    }
                                }
                            },
                            children: v(we, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 101,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: "framer-1979k37",
                                "data-framer-name": "Frame 1321316633",
                                transformTemplate: le,
                                children: [e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIFNlbWlib2xk",
                                                "--framer-font-family": '"SF Pro Rounded Semibold", "SF Pro Rounded Semibold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                "--framer-line-height": "21.6px",
                                                "--framer-text-color": "rgb(44, 97, 0)"
                                            },
                                            children: " "
                                        })
                                    }),
                                    className: "framer-149z7qi",
                                    "data-framer-name": "1.",
                                    fonts: ["CUSTOM;SF Pro Rounded Semibold"],
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), v("div", {
                                    className: "framer-zhnncs",
                                    "data-framer-name": "Frame 1321316631",
                                    children: [e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                    "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                    "--framer-font-size": "48px",
                                                    "--framer-line-height": "43px",
                                                    "--framer-text-color": "rgb(255, 255, 255)",
                                                    "--framer-text-transform": "uppercase"
                                                },
                                                children: "Get some ETH!"
                                            })
                                        }),
                                        className: "framer-3s5obj",
                                        "data-framer-name": "Get some ETH!",
                                        fonts: ["CUSTOM;Bebas Kai Regular"],
                                        verticalAlignment: "center",
                                        withExternalLayout: !0
                                    }), e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEJvbGQ=",
                                                    "--framer-font-family": '"SF Pro Rounded Bold", "SF Pro Rounded Bold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "18px",
                                                    "--framer-line-height": "21.6px",
                                                    "--framer-text-color": "rgb(44, 97, 0)"
                                                },
                                                children: "Purchase Ethereum through the Metamask wallet or alternatively send Ethereum to your new wallet from an exchange."
                                            })
                                        }),
                                        className: "framer-rv9wdr",
                                        "data-framer-name": "Purchase Ethereum through the Metamask wallet or alternatively send Ethereum to your new wallet from an exchange.",
                                        fonts: ["CUSTOM;SF Pro Rounded Bold"],
                                        verticalAlignment: "center",
                                        withExternalLayout: !0
                                    })]
                                })]
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 2688 + 1154),
                                        pixelHeight: 1112,
                                        pixelWidth: 968,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "242px",
                                        src: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png",
                                        srcSet: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png?scale-down-to=1024 891w,/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png 968w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 2472 + 1014),
                                        pixelHeight: 1112,
                                        pixelWidth: 968,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "242px",
                                        src: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png",
                                        srcSet: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png?scale-down-to=1024 891w,/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png 968w"
                                    },
                                    style: {
                                        scale: .7
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 1760 + 1244),
                                        pixelHeight: 1112,
                                        pixelWidth: 968,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "242px",
                                        src: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png",
                                        srcSet: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png?scale-down-to=1024 891w,/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png 968w"
                                    },
                                    style: {
                                        scale: .5
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 104,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "stretch",
                                    loading: c((a ?.y || 0) + 3068 + 1154),
                                    pixelHeight: 1112,
                                    pixelWidth: 968,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "242px",
                                    src: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png",
                                    srcSet: "/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png?scale-down-to=1024 891w,/framerusercontent.com/images/fZG0mH06vLo5K5JjRnlh3s9Co.png 968w"
                                },
                                className: "framer-pz6npu",
                                "data-framer-name": "u5bmRZA1OKFiCjUgymOgfDrcO4.png"
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 2688 + 1725),
                                        pixelHeight: 356,
                                        pixelWidth: 352,
                                        positionX: "center",
                                        positionY: "center",
                                        src: "/framerusercontent.com/images/zqq3YBPIaty0riNfw4cZnLudk.png"
                                    },
                                    style: {
                                        rotate: -7,
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 2472 + 1615),
                                        pixelHeight: 356,
                                        pixelWidth: 352,
                                        positionX: "center",
                                        positionY: "center",
                                        src: "/framerusercontent.com/images/zqq3YBPIaty0riNfw4cZnLudk.png"
                                    },
                                    style: {
                                        rotate: -7,
                                        scale: .8
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "stretch",
                                        loading: c((a ?.y || 0) + 1760 + 1715),
                                        pixelHeight: 356,
                                        pixelWidth: 352,
                                        positionX: "center",
                                        positionY: "center",
                                        src: "/framerusercontent.com/images/zqq3YBPIaty0riNfw4cZnLudk.png"
                                    },
                                    style: {
                                        rotate: -7,
                                        scale: .6
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 104,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "stretch",
                                    loading: c((a ?.y || 0) + 3068 + 1705),
                                    pixelHeight: 356,
                                    pixelWidth: 352,
                                    positionX: "center",
                                    positionY: "center",
                                    src: "/framerusercontent.com/images/zqq3YBPIaty0riNfw4cZnLudk.png"
                                },
                                className: "framer-1uwpo2o",
                                "data-framer-name": "vWgpB5uVX5XKUC5ChfTgpjuWo8.png",
                                style: {
                                    rotate: -7
                                }
                            })
                        }), e(J, {
                            className: "framer-6etjqx",
                            "data-framer-name": "Ellipse 16",
                            fill: "rgba(0,0,0,1)",
                            intrinsicHeight: 1914,
                            intrinsicWidth: 2051,
                            svg: `<svg width="2051" height="1914" viewBox="0 0 2051 1914" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2028.4 431.796C2177.34 1629.07 1559.15 1913.89 1051.94 1913.89C544.725 1913.89 -406.916 1389.4 191.623 431.796C191.623 193.407 602.799 0.154053 1110.01 0.154053C1617.22 0.154053 2028.4 193.407 2028.4 431.796Z" fill="#1C3D00"/>
</svg>
`,
                            withExternalLayout: !0
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .76
                                    }
                                }
                            },
                            children: v(C.div, {
                                className: "framer-10attmw",
                                "data-framer-name": "Frame 33792",
                                transformTemplate: le,
                                children: [e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 2688 + 2609 + 0 + 0
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 2472 + 2589 + 0 + 0
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 1760 + 2729 + 0 + 0
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 79,
                                        y: (a ?.y || 0) + 3068 + 2759 + 0 + 0,
                                        children: e(ze, {
                                            className: "framer-fknepk-container",
                                            nodeId: "fRMUmuO_g",
                                            scopeId: "augiA20Il",
                                            children: e(Ct, {
                                                height: "100%",
                                                id: "fRMUmuO_g",
                                                layoutId: "fRMUmuO_g",
                                                ucSX_ER9A: 'Jen-Hsun "Jensen" Huang was born February 17, 1963 is an American  businessman, electrical engineer, and philanthropist who is the president and chief executive officer (CEO) of Nvidia. ',
                                                variant: "rUDFowv2K",
                                                width: "100%",
                                                Yyk_TQ5eZ: "Who is Jen-Hsun $JHH?"
                                            })
                                        })
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 2688 + 2609 + 0 + 87.3276
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 2472 + 2589 + 0 + 87.3276
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 1760 + 2729 + 0 + 87.3276
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 79,
                                        y: (a ?.y || 0) + 3068 + 2759 + 0 + 87.3276,
                                        children: e(ze, {
                                            className: "framer-dats5c-container",
                                            nodeId: "MEZO9Hh_q",
                                            scopeId: "augiA20Il",
                                            children: e(Ct, {
                                                height: "100%",
                                                id: "MEZO9Hh_q",
                                                layoutId: "MEZO9Hh_q",
                                                ucSX_ER9A: "You can buy $JHH on decentralized exchanges like Uniswap as well as popular centralized exchanges like Probit Global. Check our Linktree for direct links and more information.",
                                                variant: "rUDFowv2K",
                                                width: "100%",
                                                Yyk_TQ5eZ: "Where can I Buy $JHH?"
                                            })
                                        })
                                    })
                                }), e(w, {
                                    breakpoint: l,
                                    overrides: {
                                        iHT9ZTatU: {
                                            y: (a ?.y || 0) + 2688 + 2609 + 0 + 174.6552
                                        },
                                        pS9PxnPNj: {
                                            y: (a ?.y || 0) + 2472 + 2589 + 0 + 174.6552
                                        },
                                        Z8RUzHyTJ: {
                                            y: (a ?.y || 0) + 1760 + 2729 + 0 + 174.6552
                                        }
                                    },
                                    children: e(Ee, {
                                        height: 79,
                                        y: (a ?.y || 0) + 3068 + 2759 + 0 + 174.6552,
                                        children: e(ze, {
                                            className: "framer-1t4h1xz-container",
                                            nodeId: "DOLM0AbMm",
                                            scopeId: "augiA20Il",
                                            children: e(Ct, {
                                                height: "100%",
                                                id: "DOLM0AbMm",
                                                layoutId: "DOLM0AbMm",
                                                ucSX_ER9A: "$JHH is on the Ethereum blockchain, ensuring fast transactions and low fees for our community.",
                                                variant: "rUDFowv2K",
                                                width: "100%",
                                                Yyk_TQ5eZ: "What chain is $JHH on?"
                                            })
                                        })
                                    })
                                })]
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        rotate: 1,
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        rotate: 1,
                                        scale: .6
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        rotate: 1,
                                        scale: .28
                                    }
                                }
                            },
                            children: v(C.div, {
                                className: "framer-wvg8we",
                                "data-framer-name": "Linked Path Group",
                                style: {
                                    rotate: 1
                                },
                                children: [e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "Y"
                                        })
                                    }),
                                    className: "framer-x4ufxk",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -23
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "o"
                                        })
                                    }),
                                    className: "framer-prpn5d",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -21
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "u"
                                        })
                                    }),
                                    className: "framer-qjsc48",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -19
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "\u2005"
                                        })
                                    }),
                                    className: "framer-11fcmpi",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -18
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "h"
                                        })
                                    }),
                                    className: "framer-epr9gq",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -16
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "a"
                                        })
                                    }),
                                    className: "framer-1x0dd4f",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -15
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "v"
                                        })
                                    }),
                                    className: "framer-6q581t",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -13
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "e"
                                        })
                                    }),
                                    className: "framer-qbiewv",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -12
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "\u2005"
                                        })
                                    }),
                                    className: "framer-jfn83n",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -11
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "n"
                                        })
                                    }),
                                    className: "framer-e7c079",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -10
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "o"
                                        })
                                    }),
                                    className: "framer-j51bxb",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -8
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "w"
                                        })
                                    }),
                                    className: "framer-na94n2",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -6
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--framer-font-size": "120.39611053466797px",
                                                "--framer-line-height": "162.53px"
                                            },
                                            children: e("span", {
                                                style: {
                                                    "--font-selector": "R0Y7QmViYXMgS2FpLXJlZ3VsYXI=",
                                                    "--framer-font-family": '"Bebas Kai"',
                                                    "--framer-font-size": "120.4px",
                                                    "--framer-letter-spacing": "-0.05em",
                                                    "--framer-text-color": "rgba(72, 139, 15, 1)"
                                                },
                                                children: "\u2005"
                                            })
                                        })
                                    }),
                                    className: "framer-1dnz987",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["GF;Bebas Kai-regular"],
                                    style: {
                                        rotate: -4
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "p"
                                        })
                                    }),
                                    className: "framer-1nrscew",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -3
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "a"
                                        })
                                    }),
                                    className: "framer-1x8jnkt",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: -1
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "i"
                                        })
                                    }),
                                    className: "framer-lzgrjl",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "d"
                                        })
                                    }),
                                    className: "framer-244i5",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 1
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "\u2005"
                                        })
                                    }),
                                    className: "framer-scyn93",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 3
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "y"
                                        })
                                    }),
                                    className: "framer-1wmeo5n",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 4
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "o"
                                        })
                                    }),
                                    className: "framer-n0m79n",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 5
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "u"
                                        })
                                    }),
                                    className: "framer-cizp0",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 7
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "r"
                                        })
                                    }),
                                    className: "framer-f4rgax",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 8
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--framer-font-size": "120.39611053466797px",
                                                "--framer-line-height": "162.53px"
                                            },
                                            children: e("span", {
                                                style: {
                                                    "--font-selector": "R0Y7QmViYXMgS2FpLXJlZ3VsYXI=",
                                                    "--framer-font-family": '"Bebas Kai"',
                                                    "--framer-font-size": "120.4px",
                                                    "--framer-letter-spacing": "-0.05em",
                                                    "--framer-text-color": "rgba(72, 139, 15, 1)"
                                                },
                                                children: "\u2005"
                                            })
                                        })
                                    }),
                                    className: "framer-juwyr9",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["GF;Bebas Kai-regular"],
                                    style: {
                                        rotate: 9
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "t"
                                        })
                                    }),
                                    className: "framer-1shu623",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 10
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "r"
                                        })
                                    }),
                                    className: "framer-s8k8ww",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 12
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "i"
                                        })
                                    }),
                                    className: "framer-5rp4ka",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 13
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "b"
                                        })
                                    }),
                                    className: "framer-nbl3fv",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 14
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "u"
                                        })
                                    }),
                                    className: "framer-1hdgb8t",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 15
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "t"
                                        })
                                    }),
                                    className: "framer-b0taw2",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 16
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "e"
                                        })
                                    }),
                                    className: "framer-16s8126",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 18
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                }), e(b, {
                                    __fromCanvasComponent: !0,
                                    children: e(d, {
                                        children: e("p", {
                                            style: {
                                                "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                                "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                                "--framer-font-size": "120.4px",
                                                "--framer-letter-spacing": "-0.05em",
                                                "--framer-line-height": "162.53px",
                                                "--framer-text-color": "rgb(72, 139, 15)"
                                            },
                                            children: "s"
                                        })
                                    }),
                                    className: "framer-i8rsx5",
                                    "data-framer-name": "[Copy] You have now paid your tributes",
                                    fonts: ["CUSTOM;Bebas Kai Regular"],
                                    style: {
                                        rotate: 19
                                    },
                                    verticalAlignment: "center",
                                    withExternalLayout: !0
                                })]
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 2688 + 5458 - 2811),
                                        pixelHeight: 1245,
                                        pixelWidth: 1253,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "313px",
                                        src: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png",
                                        srcSet: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=512 512w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=1024 1024w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png 1253w"
                                    },
                                    style: {
                                        scale: .8
                                    }
                                },
                                pS9PxnPNj: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 2472 + 5458 - 2745),
                                        pixelHeight: 1245,
                                        pixelWidth: 1253,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "313px",
                                        src: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png",
                                        srcSet: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=512 512w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=1024 1024w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png 1253w"
                                    },
                                    style: {
                                        scale: .7
                                    }
                                },
                                Z8RUzHyTJ: {
                                    background: {
                                        alt: "",
                                        fit: "fit",
                                        loading: c((a ?.y || 0) + 1760 + 2588.5),
                                        pixelHeight: 1245,
                                        pixelWidth: 1253,
                                        positionX: "center",
                                        positionY: "center",
                                        sizes: "313px",
                                        src: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png",
                                        srcSet: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=512 512w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=1024 1024w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png 1253w"
                                    },
                                    style: {
                                        scale: .48
                                    }
                                }
                            },
                            children: e(Se, {
                                __framer__adjustPosition: !1,
                                __framer__offset: 0,
                                __framer__parallaxTransformEnabled: !0,
                                __framer__speed: 108,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 3068 + 5458 - 2524),
                                    pixelHeight: 1245,
                                    pixelWidth: 1253,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: "313px",
                                    src: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png",
                                    srcSet: "/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=512 512w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png?scale-down-to=1024 1024w,/framerusercontent.com/images/NQm0dxE9ANXzYzp7iuVKuVRPQ.png 1253w"
                                },
                                className: "framer-1400xyn",
                                "data-framer-name": "Group"
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .5
                                    }
                                }
                            },
                            children: v(C.div, {
                                className: "framer-mn6z7l",
                                "data-framer-name": "Group 427320584",
                                children: [e("div", {
                                    className: "framer-1pgqc64",
                                    "data-framer-name": "Ellipse 5"
                                }), v("div", {
                                    className: "framer-93fblm",
                                    "data-border": !0,
                                    "data-framer-name": "Buttin",
                                    children: [e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEJvbGQ=",
                                                    "--framer-font-family": '"SF Pro Rounded Bold", "SF Pro Rounded Bold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "21.56px",
                                                    "--framer-line-height": "98%",
                                                    "--framer-text-alignment": "center"
                                                },
                                                children: "CA: C2nneybCJP2i6mk6Nu6SfTcxoNXNLjngnzwDgje2eNrr"
                                            })
                                        }),
                                        className: "framer-l92fd5",
                                        "data-framer-name": "CA: HyR7GQvsN8QSgTEc6gWXL9afm1LBNN7roXGXEGK6AntQ",
                                        fonts: ["CUSTOM;SF Pro Rounded Bold"],
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    }), e("div", {
                                        className: "framer-icf6aj",
                                        "data-framer-name": "Buttin",
                                        children: e(w, {
                                            breakpoint: l,
                                            overrides: {
                                                iHT9ZTatU: {
                                                    background: {
                                                        alt: "",
                                                        fit: "stretch",
                                                        loading: c((a ?.y || 0) + 2688 + 5458 - 2334 + 0 + 5.4526 + 0),
                                                        pixelHeight: 172,
                                                        pixelWidth: 200,
                                                        positionX: "center",
                                                        positionY: "center",
                                                        src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                    }
                                                },
                                                pS9PxnPNj: {
                                                    background: {
                                                        alt: "",
                                                        fit: "stretch",
                                                        loading: c((a ?.y || 0) + 2472 + 5458 - 2334 + 0 + 5.4526 + 0),
                                                        pixelHeight: 172,
                                                        pixelWidth: 200,
                                                        positionX: "center",
                                                        positionY: "center",
                                                        src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                    }
                                                },
                                                Z8RUzHyTJ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "stretch",
                                                        loading: c((a ?.y || 0) + 1760 + 5458 - 2334 + 0 + 5.4526 + 0),
                                                        pixelHeight: 172,
                                                        pixelWidth: 200,
                                                        positionX: "center",
                                                        positionY: "center",
                                                        src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                    }
                                                }
                                            },
                                            children: e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "stretch",
                                                    loading: c((a ?.y || 0) + 3068 + 5458 - 2164 + 0 + 5.4526 + 0),
                                                    pixelHeight: 172,
                                                    pixelWidth: 200,
                                                    positionX: "center",
                                                    positionY: "center",
                                                    src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                },
                                                className: "framer-116w6wy",
                                                "data-framer-name": "JENSEN 2"
                                            })
                                        })
                                    })]
                                })]
                            })
                        }), e(w, {
                            breakpoint: l,
                            overrides: {
                                iHT9ZTatU: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                pS9PxnPNj: {
                                    style: {
                                        scale: .9
                                    }
                                },
                                Z8RUzHyTJ: {
                                    style: {
                                        scale: .7
                                    }
                                }
                            },
                            children: e(b, {
                                __fromCanvasComponent: !0,
                                children: e(d, {
                                    children: e("p", {
                                        style: {
                                            "--font-selector": "Q1VTVE9NO0JlYmFzIEthaSBSZWd1bGFy",
                                            "--framer-font-family": '"Bebas Kai Regular", "Bebas Kai Regular Placeholder", sans-serif',
                                            "--framer-font-size": "62px",
                                            "--framer-line-height": "98%",
                                            "--framer-text-color": "rgb(255, 255, 255)"
                                        },
                                        children: "We have an active community on Telegram and Twitter, come and say hello!"
                                    })
                                }),
                                className: "framer-18eo5fe",
                                "data-framer-name": "We have an active community on Telegram and Twitter, come and say hello!",
                                fonts: ["CUSTOM;Bebas Kai Regular"],
                                verticalAlignment: "top",
                                withExternalLayout: !0
                            })
                        })]
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            iHT9ZTatU: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + 5948),
                                    pixelHeight: 725,
                                    pixelWidth: 1950,
                                    sizes: a ?.width || "100vw",
                                    src: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png",
                                    srcSet: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=512 512w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png 1950w"
                                }
                            },
                            pS9PxnPNj: {
                                background: {
                                    alt: "",
                                    fit: "fill",
                                    loading: c((a ?.y || 0) + 5702),
                                    pixelHeight: 725,
                                    pixelWidth: 1950,
                                    sizes: a ?.width || "100vw",
                                    src: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png",
                                    srcSet: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=512 512w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png 1950w"
                                }
                            },
                            Z8RUzHyTJ: {
                                background: {
                                    alt: "",
                                    fit: "fit",
                                    loading: c((a ?.y || 0) + 5063),
                                    pixelHeight: 725,
                                    pixelWidth: 1950,
                                    positionX: "center",
                                    positionY: "center",
                                    sizes: `calc(${a?.width||"100vw"} + 27px)`,
                                    src: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png",
                                    srcSet: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=512 512w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png 1950w"
                                }
                            }
                        },
                        children: e(Se, {
                            __framer__styleTransformEffectEnabled: !0,
                            __framer__transformTargets: [{
                                target: {
                                    opacity: 1,
                                    rotate: 0,
                                    rotateX: 0,
                                    rotateY: 0,
                                    scale: 1.2,
                                    skewX: 0,
                                    skewY: 0,
                                    x: 0,
                                    y: 140
                                }
                            }, {
                                ref: Y,
                                target: {
                                    opacity: 1,
                                    rotate: 0,
                                    rotateX: 0,
                                    rotateY: 0,
                                    scale: 1,
                                    skewX: 0,
                                    skewY: 0,
                                    x: 0,
                                    y: 0
                                }
                            }],
                            __framer__transformTrigger: "onScrollTarget",
                            __framer__transformViewportThreshold: 1,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            background: {
                                alt: "",
                                fit: "fill",
                                loading: c((a ?.y || 0) + 6458),
                                pixelHeight: 725,
                                pixelWidth: 1950,
                                sizes: a ?.width || "100vw",
                                src: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png",
                                srcSet: "/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=512 512w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png?scale-down-to=1024 1024w,/framerusercontent.com/images/kfyq6Os8zBybCVbzY2hfyEzLfA.png 1950w"
                            },
                            className: "framer-eqej8h",
                            "data-framer-name": "SN8SEtwcRiUqsWLhfzukmUnA.svg fill",
                            id: D,
                            ref: Y
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            pS9PxnPNj: {
                                style: {
                                    scale: .8
                                }
                            },
                            Z8RUzHyTJ: {
                                style: {
                                    scale: .8
                                }
                            }
                        },
               
                    }), e(Ee, {
                        children: e(ze, {
                            className: "framer-1bn53kh-container",
                            isAuthoredByUser: !0,
                            isModuleExternal: !0,
                            layoutScroll: !0,
                            nodeId: "ZCezUq2zT",
                            scopeId: "augiA20Il",
                            children: e(tt, {
                                height: "100%",
                                id: "ZCezUq2zT",
                                intensity: 10,
                                layoutId: "ZCezUq2zT",
                                width: "100%"
                            })
                        })
                    }), e(w, {
                        breakpoint: l,
                        overrides: {
                            iHT9ZTatU: {
                                animate: _i,
                                style: {
                                    scale: .9
                                }
                            },
                            pS9PxnPNj: {
                                animate: Ei,
                                style: {
                                    scale: .8
                                }
                            },
                            Z8RUzHyTJ: {
                                animate: Ii,
                                style: {
                                    scale: .72
                                }
                            }
                        },
                        children: v(Tr, {
                            animate: bi,
                            className: "framer-1ibfm5j",
                            "data-framer-appear-id": "1ibfm5j",
                            "data-framer-name": "Frame 1321316636",
                            initial: vi,
                            optimized: !0,
                            children: [e(se, {
                                href: "https://app.uniswap.org",
                                motionChild: !0,
                                nodeId: "b7x9tqvpe",
                                openInNewTab: !0,
                                scopeId: "augiA20Il",
                                children: v(C.a, {
                                    className: "framer-d5baqh framer-lux5qc",
                                    "data-border": !0,
                                    "data-framer-name": "Buttin",
                                    whileHover: xa,
                                    children: [e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEJvbGQ=",
                                                    "--framer-font-family": '"SF Pro Rounded Bold", "SF Pro Rounded Bold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "21.56px",
                                                    "--framer-line-height": "98%",
                                                    "--framer-text-alignment": "center"
                                                },
                                                children: "Buy $JHH"
                                            })
                                        }),
                                        className: "framer-djaoeo",
                                        "data-framer-name": "Buy $JHH",
                                        fonts: ["CUSTOM;SF Pro Rounded Bold"],
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    }), e("div", {
                                        className: "framer-1tr0rx",
                                        "data-framer-name": "Buttin",
                                        children: e(w, {
                                            breakpoint: l,
                                            overrides: {
                                                iHT9ZTatU: {
                                                    background: {
                                                        alt: "",
                                                        fit: "stretch",
                                                        loading: c((a ?.y || 0) + 630 + 0 + 5.4526 + 0),
                                                        pixelHeight: 172,
                                                        pixelWidth: 200,
                                                        positionX: "center",
                                                        positionY: "center",
                                                        src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                    }
                                                },
                                                pS9PxnPNj: {
                                                    background: {
                                                        alt: "",
                                                        fit: "stretch",
                                                        loading: c((a ?.y || 0) + 630 + 0 + 5.4526 + 0),
                                                        pixelHeight: 172,
                                                        pixelWidth: 200,
                                                        positionX: "center",
                                                        positionY: "center",
                                                        src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                    }
                                                },
                                                Z8RUzHyTJ: {
                                                    background: {
                                                        alt: "",
                                                        fit: "stretch",
                                                        loading: c((a ?.y || 0) + 470 + 0 + 5.4526 + 0),
                                                        pixelHeight: 172,
                                                        pixelWidth: 200,
                                                        positionX: "center",
                                                        positionY: "center",
                                                        src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                    }
                                                }
                                            },
                                            children: e(X, {
                                                background: {
                                                    alt: "",
                                                    fit: "stretch",
                                                    loading: c((a ?.y || 0) + 750 + 0 + 5.4526 + 0),
                                                    pixelHeight: 172,
                                                    pixelWidth: 200,
                                                    positionX: "center",
                                                    positionY: "center",
                                                    src: "/framerusercontent.com/images/Qt8xxQRp8GTmFLAJCjXQ9I4rw.png"
                                                },
                                                className: "framer-12l9r2q",
                                                "data-framer-name": "JENSEN 2"
                                            })
                                        })
                                    })]
                                })
                            }), e(se, {
                                href: "https://shop.jen-hsun.io",
                                motionChild: !0,
                                nodeId: "CHkSC4Sz_",
                                openInNewTab: !0,
                                scopeId: "augiA20Il",
                                children: v(C.a, {
                                    className: "framer-1w4ustx framer-lux5qc",
                                    "data-border": !0,
                                    "data-framer-name": "Buttin",
                                    whileHover: xa,
                                    children: [e(w, {
                                        breakpoint: l,
                                        overrides: {
                                            iHT9ZTatU: {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    intrinsicHeight: 409.6,
                                                    intrinsicWidth: 409.6,
                                                    loading: c((a ?.y || 0) + 630 + 0 + -178.5),
                                                    pixelHeight: 512,
                                                    pixelWidth: 512,
                                                    src: "/framerusercontent.com/images/dx5Nkn7f73foyC9y4YWYvW7qRoY.png"
                                                }
                                            },
                                            pS9PxnPNj: {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    intrinsicHeight: 409.6,
                                                    intrinsicWidth: 409.6,
                                                    loading: c((a ?.y || 0) + 630 + 0 + -178.5),
                                                    pixelHeight: 512,
                                                    pixelWidth: 512,
                                                    src: "/framerusercontent.com/images/dx5Nkn7f73foyC9y4YWYvW7qRoY.png"
                                                }
                                            },
                                            Z8RUzHyTJ: {
                                                background: {
                                                    alt: "",
                                                    fit: "fill",
                                                    intrinsicHeight: 409.6,
                                                    intrinsicWidth: 409.6,
                                                    loading: c((a ?.y || 0) + 470 + 0 + -178.5),
                                                    pixelHeight: 512,
                                                    pixelWidth: 512,
                                                    src: "/framerusercontent.com/images/dx5Nkn7f73foyC9y4YWYvW7qRoY.png"
                                                }
                                            }
                                        },
                                        children: e(X, {
                                            background: {
                                                alt: "",
                                                fit: "fill",
                                                intrinsicHeight: 409.6,
                                                intrinsicWidth: 409.6,
                                                loading: c((a ?.y || 0) + 750 + 0 + -178.5),
                                                pixelHeight: 512,
                                                pixelWidth: 512,
                                                src: "/framerusercontent.com/images/dx5Nkn7f73foyC9y4YWYvW7qRoY.png"
                                            },
                                            className: "framer-1r4sobv",
                                            "data-framer-name": "Image"
                                        })
                                    }), e(b, {
                                        __fromCanvasComponent: !0,
                                        children: e(d, {
                                            children: e("p", {
                                                style: {
                                                    "--font-selector": "Q1VTVE9NO1NGIFBybyBSb3VuZGVkIEJvbGQ=",
                                                    "--framer-font-family": '"SF Pro Rounded Bold", "SF Pro Rounded Bold Placeholder", "-apple-system", "BlinkMacSystemFont", sans-serif',
                                                    "--framer-font-size": "21.56px",
                                                    "--framer-line-height": "98%",
                                                    "--framer-text-alignment": "center"
                                                },
                                                children: "JHH Merch"
                                            })
                                        }),
                                        className: "framer-1u085e9",
                                        "data-framer-name": "JOIN TG",
                                        fonts: ["CUSTOM;SF Pro Rounded Bold"],
                                        verticalAlignment: "top",
                                        withExternalLayout: !0
                                    })]
                                })
                            })]
                        })
                    })]
                }), e("div", {
                    id: "overlay"
                })]
            })
        })
    }),
    zi = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-iEwUI.framer-lux5qc, .framer-iEwUI .framer-lux5qc { display: block; }", ".framer-iEwUI.framer-72rtr7 { background-color: #000000; height: 7183px; overflow: hidden; position: relative; width: 1505px; }", ".framer-iEwUI .framer-mg2frd { flex: none; height: 1291px; left: -339px; overflow: visible; position: absolute; right: -339px; top: -6px; }", ".framer-iEwUI .framer-1npencz { aspect-ratio: 1.7212775366162636 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 1057px); left: 182px; position: absolute; right: 182px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-my528a { flex: none; height: 1075px; left: 311px; mix-blend-mode: soft-light; opacity: 0.5; position: absolute; right: 311px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-wk7dds { flex: none; height: 664px; left: -19px; overflow: visible; position: absolute; right: -20px; top: 391px; }", ".framer-iEwUI .framer-zqzh6p { bottom: 0px; flex: none; height: 561px; left: -4px; position: absolute; right: -4px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-8w55xb-container { bottom: 4px; flex: none; height: 50px; left: 34px; position: absolute; width: 50px; }", ".framer-iEwUI .framer-uj2pfr { flex: none; height: 1426px; left: calc(51.162790697674446% - 1154px / 2); overflow: visible; position: absolute; top: 207px; width: 1154px; z-index: 1; }", ".framer-iEwUI .framer-1tmka6s { aspect-ratio: 0.8086927505105064 / 1; bottom: 0px; flex: none; left: 50%; position: absolute; top: 0px; transform: translateX(-50%); width: var(--framer-aspect-ratio-supported, 1153px); will-change: var(--framer-will-change-effect-override, transform); z-index: 1; }", ".framer-iEwUI .framer-1ec3au { flex: none; height: 90px; left: calc(50.03322259136215% - 974px / 2); overflow: visible; position: absolute; top: 338px; width: 974px; }", ".framer-iEwUI .framer-1aom062 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; text-shadow: 0px 4px 6px rgba(255, 255, 255, 0.2); top: 50%; transform: translate(-50%, -50%); white-space: pre; width: auto; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-r28lkc { flex: none; height: 82px; left: calc(50.03322259136215% - 438px / 2); overflow: visible; position: absolute; top: 269px; width: 438px; }", ".framer-iEwUI .framer-1q1q3nv { aspect-ratio: 5.315804974064125 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 82px); left: 0px; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-cwyupl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: absolute; right: 40px; top: 902px; width: min-content; }", ".framer-iEwUI .framer-1nmlhz0 { --framer-paragraph-spacing: 0px; flex: none; height: 35px; position: relative; white-space: pre-wrap; width: 58px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-1mj2e2t { flex: none; height: 34px; position: relative; width: 268px; }", ".framer-iEwUI .framer-14v4s4t { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; left: 50%; max-width: 1520px; overflow: visible; padding: 0px; position: absolute; top: 40px; transform: translateX(-50%); width: 90%; }", ".framer-iEwUI .framer-p3tywf { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-mtjwbk { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 47px); overflow: visible; position: relative; width: 47px; }", ".framer-iEwUI .framer-1affd0l { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-iEwUI .framer-19einn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px 38px 0px 38px; position: relative; width: min-content; }", ".framer-iEwUI .framer-8x3r0h, .framer-iEwUI .framer-p89u06, .framer-iEwUI .framer-nmfcyz, .framer-iEwUI .framer-u9n0a7, .framer-iEwUI .framer-1u085e9 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-iEwUI .framer-lhwfvs { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-iEwUI .framer-6m9h9-container, .framer-iEwUI .framer-19v8drp-container, .framer-iEwUI .framer-nadyv6-container, .framer-iEwUI .framer-1svf9fs-container { flex: none; height: 61px; position: relative; width: auto; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-1koh2ub { flex: 1 0 0px; height: 53px; overflow: visible; position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-vcfa8m-container { bottom: 0px; flex: none; position: absolute; right: 0px; top: 0px; width: 203px; }", ".framer-iEwUI .framer-g83euk { background-color: #e9eeee; flex: none; height: 2011px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 1057px; }", ".framer-iEwUI .framer-zk0e7r { aspect-ratio: 0.9090908680473646 / 1; bottom: -248px; flex: none; height: var(--framer-aspect-ratio-supported, 1081px); left: -141px; position: absolute; width: 983px; }", ".framer-iEwUI .framer-2lkp8g-container { bottom: 65px; flex: none; height: 94px; left: 220px; position: absolute; right: -8px; }", ".framer-iEwUI .framer-13qlkx0 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 96px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-iEwUI .framer-7o3hnb { aspect-ratio: 3.48125 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 50px); position: relative; width: 174px; }", ".framer-iEwUI .framer-1ouubkj { aspect-ratio: 5.36912727355957 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 40px); position: relative; width: 215px; }", ".framer-iEwUI .framer-kdotrc { flex: none; height: 58px; position: relative; width: 215px; }", ".framer-iEwUI .framer-pncrlz { aspect-ratio: 4.897260273972603 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 50px); overflow: visible; position: relative; width: 245px; }", ".framer-iEwUI .framer-fdggd5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }", ".framer-iEwUI .framer-tzv1yc { flex: none; height: 48px; position: relative; width: 49px; }", ".framer-iEwUI .framer-bby1yb { aspect-ratio: 3.4471153846153846 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 58px); position: relative; width: 200px; }", ".framer-iEwUI .framer-qk3qll { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 4px 15px 4px 15px; position: relative; width: min-content; }", ".framer-iEwUI .framer-ldfmv { flex: none; height: 41px; position: relative; width: 35px; }", ".framer-iEwUI .framer-146ioz7 { aspect-ratio: 4.713725407918294 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 48px); position: relative; width: 226px; }", ".framer-iEwUI .framer-1ghg2va { --framer-paragraph-spacing: 30px; flex: none; height: 579px; left: calc(51.82724252491696% - 927px / 2); position: absolute; top: 132px; white-space: pre-wrap; width: 927px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-11dzowh { --framer-paragraph-spacing: 30px; flex: none; height: auto; left: 50%; position: absolute; top: 1249px; transform: translateX(-50%); white-space: pre-wrap; width: 900px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-1emkh12 { flex: none; height: 282px; left: calc(12.624584717607995% - 277px / 2); position: absolute; top: 217px; width: 277px; }", ".framer-iEwUI .framer-1hl8q6d { flex: none; height: 1609px; left: -904px; position: absolute; right: -556px; top: -93px; }", ".framer-iEwUI .framer-f1zajk { flex: none; height: 234px; left: calc(62.52491694352161% - 326px / 2); position: absolute; top: 872px; width: 326px; }", ".framer-iEwUI .framer-16nyrhb { flex: none; height: 251px; left: calc(85.24916943521596% - 186px / 2); overflow: hidden; position: absolute; top: 1068px; width: 186px; }", ".framer-iEwUI .framer-1woa252 { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }", ".framer-iEwUI .framer-rke64g { aspect-ratio: 0.8333332745767277 / 1; bottom: 287px; flex: none; height: var(--framer-aspect-ratio-supported, 173px); left: 13%; position: absolute; transform: translateX(-50%); width: 144px; }", ".framer-iEwUI .framer-1r0ngut { background-color: #2a5c00; flex: none; height: 5458px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 3068px; }", ".framer-iEwUI .framer-1bzo46l { aspect-ratio: 3.135 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 921px); left: -691px; mix-blend-mode: overlay; position: absolute; right: -692px; top: -436px; }", ".framer-iEwUI .framer-1he3va9 { flex: none; height: 1801px; left: calc(50.03322259136215% - 1984px / 2); position: absolute; top: 1116px; width: 1984px; }", ".framer-iEwUI .framer-1d2gczt { flex: none; height: 3305px; left: -238px; position: absolute; right: -238px; top: calc(47.233418834738025% - 3305px / 2); }", ".framer-iEwUI .framer-1fdyt8q { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 872px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-iEwUI .framer-1emab41 { flex: none; height: 478px; left: calc(29.900332225913644% - 597px / 2); position: absolute; top: 832px; width: 597px; }", ".framer-iEwUI .framer-12oz0ap { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 84px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-iEwUI .framer-1kilfxr { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 745px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-iEwUI .framer-3ghhzb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 136px; height: min-content; justify-content: center; left: 50%; overflow: visible; padding: 0px; position: absolute; top: 162px; transform: translateX(-50%); width: min-content; }", ".framer-iEwUI .framer-5gxct8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 52px; height: min-content; justify-content: flex-end; overflow: visible; padding: 91px 0px 0px 0px; position: relative; width: 211px; }", ".framer-iEwUI .framer-j684c7 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 211px); position: relative; width: 100%; }", ".framer-iEwUI .framer-14i9bsa, .framer-iEwUI .framer-1o0cm3t, .framer-iEwUI .framer-f47ss, .framer-iEwUI .framer-10jro95 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 7px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-iEwUI .framer-kie767 { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 211px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-1ns3bh2, .framer-iEwUI .framer-fmiu43 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 52px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 209px; }", ".framer-iEwUI .framer-8tdgqh { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 183px); position: relative; width: 183px; }", ".framer-iEwUI .framer-w3wwik { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 325px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-e0odzc { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 178px); position: relative; width: 178px; }", ".framer-iEwUI .framer-ya9qyq { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 221px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-17f7pax { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 52px; height: min-content; justify-content: flex-start; overflow: visible; padding: 119px 0px 0px 0px; position: relative; width: 209px; }", ".framer-iEwUI .framer-sppgoh { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 187px); position: relative; width: 187px; }", ".framer-iEwUI .framer-1h1ds8j { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 305px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-jzo59d { flex: none; height: 1132px; left: 604px; position: absolute; top: -252px; width: 1046px; }", ".framer-iEwUI .framer-fe0om4 { flex: none; height: 3305px; left: -238px; position: absolute; right: -238px; top: calc(54.67204104067426% - 3305px / 2); }", ".framer-iEwUI .framer-1uscr3u { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 1298px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-iEwUI .framer-1if7013 { flex: none; height: 575px; left: calc(70.29900332225915% - 478px / 2); position: absolute; top: 1232px; width: 478px; }", ".framer-iEwUI .framer-16z9i2l { bottom: 415px; flex: none; height: 3305px; left: -238px; position: absolute; right: -238px; }", ".framer-iEwUI .framer-tkyd2f { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 50%; position: absolute; top: 1792px; transform: translateX(-50%); white-space: pre; width: auto; }", ".framer-iEwUI .framer-18nzsvh { flex: none; height: 478px; left: 152px; position: absolute; top: 1731px; width: 597px; }", ".framer-iEwUI .framer-1tzo9j5 { bottom: -84px; flex: none; height: 3305px; left: -238px; position: absolute; right: -238px; }", ".framer-iEwUI .framer-4z8bi5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: min-content; justify-content: flex-start; left: 67%; overflow: visible; padding: 0px; position: absolute; top: 1009px; transform: translateX(-50%); width: 340px; }", ".framer-iEwUI .framer-bmo1l5, .framer-iEwUI .framer-1yoqoqs, .framer-iEwUI .framer-1k05swu, .framer-iEwUI .framer-149z7qi, .framer-iEwUI .framer-3s5obj { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 390px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-196s6wv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 87%; }", ".framer-iEwUI .framer-1vz96gm { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 340px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-s8gmkv, .framer-iEwUI .framer-dig7qo, .framer-iEwUI .framer-rv9wdr { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 341px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-1r39lr2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: min-content; justify-content: flex-start; left: 70%; overflow: visible; padding: 0px; position: absolute; top: 1882px; transform: translateX(-50%); width: 390px; }", ".framer-iEwUI .framer-uht9u4, .framer-iEwUI .framer-zhnncs { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-iEwUI .framer-1979k37 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: min-content; justify-content: flex-start; left: 32%; overflow: visible; padding: 0px; position: absolute; top: 1454px; transform: translateX(-50%); width: 390px; }", ".framer-iEwUI .framer-pz6npu { flex: none; height: 278px; left: calc(85.84717607973424% - 242px / 2); mix-blend-mode: color-burn; overflow: hidden; position: absolute; top: 1154px; width: 242px; }", ".framer-iEwUI .framer-1uwpo2o { border-bottom-left-radius: 44px; border-bottom-right-radius: 44px; border-top-left-radius: 44px; border-top-right-radius: 44px; flex: none; height: 89px; left: 245px; mix-blend-mode: color-burn; overflow: hidden; position: absolute; top: 1705px; width: 88px; will-change: var(--framer-will-change-override, transform); }", ".framer-iEwUI .framer-6etjqx { bottom: 989px; flex: none; height: 1914px; left: -383px; position: absolute; right: -163px; }", ".framer-iEwUI .framer-10attmw { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; left: 71%; overflow: visible; padding: 0px; position: absolute; top: 2759px; transform: translateX(-50%); width: min-content; }", ".framer-iEwUI .framer-fknepk-container, .framer-iEwUI .framer-dats5c-container, .framer-iEwUI .framer-1t4h1xz-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-iEwUI .framer-wvg8we { flex: none; height: 286px; left: calc(49.966777408637896% - 1259px / 2); overflow: visible; position: absolute; top: calc(45.10809820447052% - 286px / 2); width: 1259px; }", ".framer-iEwUI .framer-x4ufxk { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 30px; position: absolute; top: 120px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-prpn5d { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 65px; position: absolute; top: 105px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-qjsc48 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 109px; position: absolute; top: 89px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-11fcmpi { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 153px; position: absolute; top: 78px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-epr9gq { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 178px; position: absolute; top: 66px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1x0dd4f { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 223px; position: absolute; top: 55px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-6q581t { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 264px; position: absolute; top: 44px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-qbiewv { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 306px; position: absolute; top: 35px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-jfn83n { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 347px; position: absolute; top: 29px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-e7c079 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 372px; position: absolute; top: 22px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-j51bxb { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 420px; position: absolute; top: 15px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-na94n2 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 466px; position: absolute; top: 8px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1dnz987 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 532px; position: absolute; top: 4px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1nrscew { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 556px; position: absolute; top: 2px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1x8jnkt { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 597px; position: absolute; top: 1px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-lzgrjl { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 638px; position: absolute; top: 0px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-244i5 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 666px; position: absolute; top: 1px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-scyn93 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 712px; position: absolute; top: 2px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1wmeo5n { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 735px; position: absolute; top: 4px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-n0m79n { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 771px; position: absolute; top: 7px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-cizp0 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 816px; position: absolute; top: 12px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-f4rgax { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 866px; position: absolute; top: 18px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-juwyr9 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 906px; position: absolute; top: 23px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1shu623 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 931px; position: absolute; top: 29px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-s8k8ww { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 967px; position: absolute; top: 37px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-5rp4ka { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 1008px; position: absolute; top: 43px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-nbl3fv { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 1028px; position: absolute; top: 50px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1hdgb8t { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 1071px; position: absolute; top: 62px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-b0taw2 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 1118px; position: absolute; top: 74px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-16s8126 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 1152px; position: absolute; top: 85px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-i8rsx5 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 1190px; position: absolute; top: 97px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1400xyn { bottom: 2213px; flex: none; height: 311px; left: calc(49.368770764119624% - 313px / 2); position: absolute; width: 313px; }", ".framer-iEwUI .framer-mn6z7l { bottom: 2111px; flex: none; height: 53px; left: calc(49.966777408637896% - 713px / 2); overflow: visible; position: absolute; width: 713px; }", ".framer-iEwUI .framer-1pgqc64 { -webkit-filter: blur(17.29237174987793px); background-color: #68ff68; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; border-top-left-radius: 100%; border-top-right-radius: 100%; filter: blur(17.29237174987793px); flex: none; height: 22px; left: 29px; position: absolute; top: 27px; width: 656px; }", ".framer-iEwUI .framer-93fblm { --border-bottom-width: 0.8983050584793091px; --border-color: #000000; --border-left-width: 0.8983050584793091px; --border-right-width: 0.8983050584793091px; --border-style: solid; --border-top-width: 0.8983050584793091px; background-color: #daffda; border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; flex: none; height: 53px; left: 0px; overflow: hidden; position: absolute; top: 0px; width: 713px; will-change: var(--framer-will-change-override, transform); }", ".framer-iEwUI .framer-l92fd5 { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 64px; position: absolute; top: 16px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-icf6aj, .framer-iEwUI .framer-1tr0rx { background-color: #aad2aa; border-bottom-left-radius: 11px; border-bottom-right-radius: 11px; border-top-left-radius: 11px; border-top-right-radius: 11px; flex: none; height: 42px; left: 6px; overflow: hidden; position: absolute; top: 5px; width: 43px; will-change: var(--framer-will-change-override, transform); }", ".framer-iEwUI .framer-116w6wy, .framer-iEwUI .framer-12l9r2q { aspect-ratio: 1.18719387663094 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 42px); left: -4px; position: absolute; top: 0px; width: 50px; }", ".framer-iEwUI .framer-18eo5fe { --framer-paragraph-spacing: 0px; flex: none; height: 261px; left: calc(27.308970099667796% - 492.1640625px / 2); position: absolute; top: 2898px; white-space: pre-wrap; width: 492px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-eqej8h { flex: none; height: 736px; left: 0px; position: absolute; right: 0px; top: 6458px; }", ".framer-iEwUI .framer-4aeje3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 114px; justify-content: center; left: 50%; overflow: visible; padding: 0px; position: absolute; top: 6451px; transform: translateX(-50%); width: min-content; }", ".framer-iEwUI .framer-529hj4 { --framer-paragraph-spacing: 0px; flex: none; height: 50px; position: relative; white-space: pre-wrap; width: 926px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-120v4tz { --framer-paragraph-spacing: 0px; flex: none; height: 63px; position: relative; white-space: pre-wrap; width: 1060px; word-break: break-word; word-wrap: break-word; }", ".framer-iEwUI .framer-1bn53kh-container { flex: none; height: auto; left: 0px; position: fixed; top: 0px; width: auto; }", ".framer-iEwUI .framer-1ibfm5j { flex: none; height: 53px; left: calc(49.966777408637896% - 851px / 2); overflow: visible; position: absolute; top: 750px; width: 851px; will-change: var(--framer-will-change-effect-override, transform); z-index: 1; }", ".framer-iEwUI .framer-d5baqh { --border-bottom-width: 0.8983050584793091px; --border-color: #bbffbb; --border-left-width: 0.8983050584793091px; --border-right-width: 0.8983050584793091px; --border-style: solid; --border-top-width: 0.8983050584793091px; background-color: #daffda; border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; flex: none; height: 53px; overflow: hidden; position: absolute; right: 0px; text-decoration: none; top: 0px; width: 201px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-djaoeo { --framer-paragraph-spacing: 0px; flex: none; height: auto; left: 68px; position: absolute; top: 16px; white-space: pre; width: auto; }", ".framer-iEwUI .framer-1w4ustx { --border-bottom-width: 0.8983050584793091px; --border-color: #bbffbb; --border-left-width: 0.8983050584793091px; --border-right-width: 0.8983050584793091px; --border-style: solid; --border-top-width: 0.8983050584793091px; align-content: center; align-items: center; background-color: #daffda; border-bottom-left-radius: 13px; border-bottom-right-radius: 13px; border-top-left-radius: 13px; border-top-right-radius: 13px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: 53px; justify-content: center; left: 0px; overflow: hidden; padding: 0px; position: absolute; text-decoration: none; top: 0px; width: 201px; will-change: var(--framer-will-change-effect-override, transform); }", ".framer-iEwUI .framer-1r4sobv { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 42px); overflow: visible; position: relative; width: 42px; }", "@supports (background: -webkit-named-image(i)) and (not (scale:1)) { .framer-iEwUI .framer-cwyupl, .framer-iEwUI .framer-p3tywf, .framer-iEwUI .framer-1affd0l, .framer-iEwUI .framer-19einn, .framer-iEwUI .framer-lhwfvs, .framer-iEwUI .framer-13qlkx0, .framer-iEwUI .framer-fdggd5, .framer-iEwUI .framer-qk3qll, .framer-iEwUI .framer-3ghhzb, .framer-iEwUI .framer-5gxct8, .framer-iEwUI .framer-14i9bsa, .framer-iEwUI .framer-1ns3bh2, .framer-iEwUI .framer-1o0cm3t, .framer-iEwUI .framer-fmiu43, .framer-iEwUI .framer-f47ss, .framer-iEwUI .framer-17f7pax, .framer-iEwUI .framer-10jro95, .framer-iEwUI .framer-4z8bi5, .framer-iEwUI .framer-196s6wv, .framer-iEwUI .framer-1r39lr2, .framer-iEwUI .framer-uht9u4, .framer-iEwUI .framer-1979k37, .framer-iEwUI .framer-zhnncs, .framer-iEwUI .framer-10attmw, .framer-iEwUI .framer-4aeje3, .framer-iEwUI .framer-1w4ustx { gap: 0px; } .framer-iEwUI .framer-cwyupl > * { margin: 0px; margin-left: calc(9.062678337097168px / 2); margin-right: calc(9.062678337097168px / 2); } .framer-iEwUI .framer-cwyupl > :first-child, .framer-iEwUI .framer-p3tywf > :first-child, .framer-iEwUI .framer-19einn > :first-child, .framer-iEwUI .framer-lhwfvs > :first-child, .framer-iEwUI .framer-13qlkx0 > :first-child, .framer-iEwUI .framer-fdggd5 > :first-child, .framer-iEwUI .framer-qk3qll > :first-child, .framer-iEwUI .framer-3ghhzb > :first-child, .framer-iEwUI .framer-1w4ustx > :first-child { margin-left: 0px; } .framer-iEwUI .framer-cwyupl > :last-child, .framer-iEwUI .framer-p3tywf > :last-child, .framer-iEwUI .framer-19einn > :last-child, .framer-iEwUI .framer-lhwfvs > :last-child, .framer-iEwUI .framer-13qlkx0 > :last-child, .framer-iEwUI .framer-fdggd5 > :last-child, .framer-iEwUI .framer-qk3qll > :last-child, .framer-iEwUI .framer-3ghhzb > :last-child, .framer-iEwUI .framer-1w4ustx > :last-child { margin-right: 0px; } .framer-iEwUI .framer-p3tywf > * { margin: 0px; margin-left: calc(18px / 2); margin-right: calc(18px / 2); } .framer-iEwUI .framer-1affd0l > * { margin: 0px; margin-bottom: calc(-1px / 2); margin-top: calc(-1px / 2); } .framer-iEwUI .framer-1affd0l > :first-child, .framer-iEwUI .framer-5gxct8 > :first-child, .framer-iEwUI .framer-14i9bsa > :first-child, .framer-iEwUI .framer-1ns3bh2 > :first-child, .framer-iEwUI .framer-1o0cm3t > :first-child, .framer-iEwUI .framer-fmiu43 > :first-child, .framer-iEwUI .framer-f47ss > :first-child, .framer-iEwUI .framer-17f7pax > :first-child, .framer-iEwUI .framer-10jro95 > :first-child, .framer-iEwUI .framer-4z8bi5 > :first-child, .framer-iEwUI .framer-196s6wv > :first-child, .framer-iEwUI .framer-1r39lr2 > :first-child, .framer-iEwUI .framer-uht9u4 > :first-child, .framer-iEwUI .framer-1979k37 > :first-child, .framer-iEwUI .framer-zhnncs > :first-child, .framer-iEwUI .framer-10attmw > :first-child, .framer-iEwUI .framer-4aeje3 > :first-child { margin-top: 0px; } .framer-iEwUI .framer-1affd0l > :last-child, .framer-iEwUI .framer-5gxct8 > :last-child, .framer-iEwUI .framer-14i9bsa > :last-child, .framer-iEwUI .framer-1ns3bh2 > :last-child, .framer-iEwUI .framer-1o0cm3t > :last-child, .framer-iEwUI .framer-fmiu43 > :last-child, .framer-iEwUI .framer-f47ss > :last-child, .framer-iEwUI .framer-17f7pax > :last-child, .framer-iEwUI .framer-10jro95 > :last-child, .framer-iEwUI .framer-4z8bi5 > :last-child, .framer-iEwUI .framer-196s6wv > :last-child, .framer-iEwUI .framer-1r39lr2 > :last-child, .framer-iEwUI .framer-uht9u4 > :last-child, .framer-iEwUI .framer-1979k37 > :last-child, .framer-iEwUI .framer-zhnncs > :last-child, .framer-iEwUI .framer-10attmw > :last-child, .framer-iEwUI .framer-4aeje3 > :last-child { margin-bottom: 0px; } .framer-iEwUI .framer-19einn > *, .framer-iEwUI .framer-fdggd5 > *, .framer-iEwUI .framer-qk3qll > * { margin: 0px; margin-left: calc(10px / 2); margin-right: calc(10px / 2); } .framer-iEwUI .framer-lhwfvs > * { margin: 0px; margin-left: calc(8px / 2); margin-right: calc(8px / 2); } .framer-iEwUI .framer-13qlkx0 > * { margin: 0px; margin-left: calc(96px / 2); margin-right: calc(96px / 2); } .framer-iEwUI .framer-3ghhzb > * { margin: 0px; margin-left: calc(136px / 2); margin-right: calc(136px / 2); } .framer-iEwUI .framer-5gxct8 > *, .framer-iEwUI .framer-1ns3bh2 > *, .framer-iEwUI .framer-fmiu43 > *, .framer-iEwUI .framer-17f7pax > * { margin: 0px; margin-bottom: calc(52px / 2); margin-top: calc(52px / 2); } .framer-iEwUI .framer-14i9bsa > *, .framer-iEwUI .framer-1o0cm3t > *, .framer-iEwUI .framer-f47ss > *, .framer-iEwUI .framer-10jro95 > * { margin: 0px; margin-bottom: calc(7.059098720550537px / 2); margin-top: calc(7.059098720550537px / 2); } .framer-iEwUI .framer-4z8bi5 > *, .framer-iEwUI .framer-1r39lr2 > *, .framer-iEwUI .framer-1979k37 > * { margin: 0px; margin-bottom: calc(44px / 2); margin-top: calc(44px / 2); } .framer-iEwUI .framer-196s6wv > *, .framer-iEwUI .framer-uht9u4 > *, .framer-iEwUI .framer-zhnncs > * { margin: 0px; margin-bottom: calc(12px / 2); margin-top: calc(12px / 2); } .framer-iEwUI .framer-10attmw > * { margin: 0px; margin-bottom: calc(8.327603340148926px / 2); margin-top: calc(8.327603340148926px / 2); } .framer-iEwUI .framer-4aeje3 > * { margin: 0px; margin-bottom: calc(-18px / 2); margin-top: calc(-18px / 2); } .framer-iEwUI .framer-1w4ustx > * { margin: 0px; margin-left: calc(20px / 2); margin-right: calc(20px / 2); } }", '.framer-iEwUI[data-border="true"]::after, .framer-iEwUI [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }', "@media (min-width: 1200px) and (max-width: 1504px) { .framer-iEwUI.framer-72rtr7 { height: 6605px; width: 1200px; } .framer-iEwUI .framer-1npencz { height: var(--framer-aspect-ratio-supported, 955px); left: 118px; right: 118px; top: -54px; } .framer-iEwUI .framer-wk7dds, .framer-iEwUI .framer-zqzh6p { height: 389px; } .framer-iEwUI .framer-1tmka6s { bottom: unset; height: var(--framer-aspect-ratio-supported, 1426px); top: -110px; width: 1153px; } .framer-iEwUI .framer-1ec3au { left: calc(50.00000000000002% - 974px / 2); top: 278px; } .framer-iEwUI .framer-r28lkc { left: calc(50.00000000000002% - 438px / 2); top: 209px; } .framer-iEwUI .framer-cwyupl { right: 30px; top: 772px; } .framer-iEwUI .framer-14v4s4t { left: 50%; top: 30px; width: 90%; } .framer-iEwUI .framer-g83euk { height: 1852px; top: 847px; } .framer-iEwUI .framer-zk0e7r { bottom: -305px; left: -211px; } .framer-iEwUI .framer-1ghg2va { left: calc(51.16666666666669% - 911px / 2); width: 911px; } .framer-iEwUI .framer-11dzowh { left: 50%; top: 1089px; } .framer-iEwUI .framer-1emkh12 { left: calc(8.41666666666669% - 277px / 2); } .framer-iEwUI .framer-16nyrhb { bottom: 692px; left: calc(90.25000000000001% - 186px / 2); top: unset; } .framer-iEwUI .framer-rke64g { bottom: 287px; left: 10%; width: 144px; } .framer-iEwUI .framer-1r0ngut { top: 2688px; } .framer-iEwUI .framer-1bzo46l { height: var(--framer-aspect-ratio-supported, 824px); } .framer-iEwUI .framer-1fdyt8q { left: 50%; top: 882px; } .framer-iEwUI .framer-1emab41 { left: calc(29.833333333333357% - 597px / 2); top: 812px; } .framer-iEwUI .framer-3ghhzb { left: 50%; top: 122px; } .framer-iEwUI .framer-fe0om4 { top: calc(54.305606449248835% - 3305px / 2); } .framer-iEwUI .framer-1uscr3u { left: 50%; top: 1268px; } .framer-iEwUI .framer-1if7013 { left: calc(72.00000000000001% - 478px / 2); top: 1212px; } .framer-iEwUI .framer-16z9i2l { bottom: 455px; } .framer-iEwUI .framer-tkyd2f { left: 50%; top: 1672px; } .framer-iEwUI .framer-18nzsvh { top: 1601px; } .framer-iEwUI .framer-1tzo9j5 { bottom: 56px; } .framer-iEwUI .framer-4z8bi5 { left: 68%; top: 969px; } .framer-iEwUI .framer-1r39lr2 { left: 72%; top: 1792px; } .framer-iEwUI .framer-1979k37 { left: 31%; top: 1414px; } .framer-iEwUI .framer-pz6npu { left: calc(88.33333333333336% - 242px / 2); } .framer-iEwUI .framer-1uwpo2o { left: 145px; top: 1725px; } .framer-iEwUI .framer-6etjqx { bottom: 1149px; } .framer-iEwUI .framer-10attmw { left: 71%; top: 2609px; } .framer-iEwUI .framer-wvg8we { left: calc(49.916666666666686% - 1259px / 2); top: 2189px; } .framer-iEwUI .framer-1400xyn { bottom: 2500px; left: calc(49.916666666666686% - 313px / 2); } .framer-iEwUI .framer-mn6z7l { bottom: 2281px; left: calc(49.916666666666686% - 713px / 2); } .framer-iEwUI .framer-18eo5fe { height: 261px; left: calc(27.333333333333353% - 492px / 2); top: 2628px; width: 492px; } .framer-iEwUI .framer-eqej8h { top: 5948px; } .framer-iEwUI .framer-4aeje3 { left: 50%; top: 5961px; } .framer-iEwUI .framer-1ibfm5j { left: calc(49.916666666666686% - 851px / 2); top: 630px; } .framer-iEwUI .framer-1r4sobv { height: var(--framer-aspect-ratio-supported, 410px); }}", "@media (min-width: 810px) and (max-width: 1199px) { .framer-iEwUI.framer-72rtr7 { height: 6223px; width: 810px; } .framer-iEwUI .framer-1npencz { height: var(--framer-aspect-ratio-supported, 967px); left: -87px; right: -88px; top: -66px; } .framer-iEwUI .framer-my528a { height: 875px; } .framer-iEwUI .framer-wk7dds { height: 389px; } .framer-iEwUI .framer-zqzh6p { bottom: -67px; height: 317px; } .framer-iEwUI .framer-uj2pfr { left: -163px; right: -181px; top: 167px; width: unset; } .framer-iEwUI .framer-1tmka6s { bottom: unset; height: var(--framer-aspect-ratio-supported, 1426px); top: -110px; width: 1153px; } .framer-iEwUI .framer-1ec3au { left: -82px; right: -82px; top: 258px; width: unset; } .framer-iEwUI .framer-r28lkc { left: calc(50.00000000000002% - 438px / 2); top: 209px; } .framer-iEwUI .framer-cwyupl { right: 10px; top: 772px; } .framer-iEwUI .framer-14v4s4t { left: 50%; top: 30px; width: 115%; } .framer-iEwUI .framer-g83euk { height: 1635px; top: 847px; } .framer-iEwUI .framer-zk0e7r { bottom: -328px; left: -242px; } .framer-iEwUI .framer-2lkp8g-container { bottom: 45px; left: 56px; right: -114px; } .framer-iEwUI .framer-1ghg2va { left: -37px; right: -53px; top: 12px; width: unset; } .framer-iEwUI .framer-11dzowh { left: 50%; top: 989px; } .framer-iEwUI .framer-1emkh12 { left: calc(8.395061728395085% - 277px / 2); top: 467px; } .framer-iEwUI .framer-1hl8q6d { left: -784px; right: -676px; top: -133px; } .framer-iEwUI .framer-f1zajk { left: calc(68.641975308642% - 326px / 2); top: 722px; } .framer-iEwUI .framer-16nyrhb { left: unset; right: -66px; top: calc(51.51187904967605% - 251px / 2); } .framer-iEwUI .framer-rke64g { bottom: 307px; left: 0%; width: 144px; } .framer-iEwUI .framer-1r0ngut { top: 2472px; } .framer-iEwUI .framer-1bzo46l { height: var(--framer-aspect-ratio-supported, 700px); top: -336px; } .framer-iEwUI .framer-1d2gczt { top: 786px; } .framer-iEwUI .framer-1fdyt8q { left: 240px; top: 762px; transform: unset; } .framer-iEwUI .framer-1emab41 { left: calc(7.530864197530887% - 597px / 2); top: 702px; } .framer-iEwUI .framer-1kilfxr { left: 50%; top: 585px; } .framer-iEwUI .framer-3ghhzb { gap: 106px; left: 50%; top: 92px; } .framer-iEwUI .framer-fe0om4 { top: calc(51.74056430927082% - 3305px / 2); } .framer-iEwUI .framer-1uscr3u { left: 411px; top: 1148px; transform: unset; } .framer-iEwUI .framer-1if7013 { left: calc(84.32098765432102% - 478px / 2); top: 1112px; } .framer-iEwUI .framer-16z9i2l { bottom: 595px; } .framer-iEwUI .framer-tkyd2f { left: 227px; top: 1552px; transform: unset; } .framer-iEwUI .framer-18nzsvh { left: -180px; top: 1501px; } .framer-iEwUI .framer-1tzo9j5 { bottom: 196px; } .framer-iEwUI .framer-4z8bi5 { left: 67%; top: 849px; } .framer-iEwUI .framer-1r39lr2 { left: 71%; top: 1672px; } .framer-iEwUI .framer-1979k37 { left: 29%; top: 1324px; } .framer-iEwUI .framer-pz6npu { left: calc(95.8024691358025% - 242px / 2); top: 1014px; } .framer-iEwUI .framer-1uwpo2o { left: 145px; top: 1615px; } .framer-iEwUI .framer-6etjqx { bottom: 1339px; } .framer-iEwUI .framer-10attmw { left: 36%; top: 2589px; } .framer-iEwUI .framer-wvg8we { left: calc(48.76543209876545% - 1259px / 2); top: 1999px; } .framer-iEwUI .framer-1400xyn { bottom: 2434px; left: calc(82.09876543209879% - 313px / 2); } .framer-iEwUI .framer-mn6z7l { bottom: 2281px; left: calc(50.00000000000002% - 713px / 2); } .framer-iEwUI .framer-18eo5fe { height: 261px; left: calc(50.00000000000002% - 719px / 2); top: 2358px; width: 719px; } .framer-iEwUI .framer-eqej8h { bottom: -140px; height: unset; top: 5702px; } .framer-iEwUI .framer-4aeje3 { left: 50%; top: 5701px; } .framer-iEwUI .framer-120v4tz { width: 804px; } .framer-iEwUI .framer-1ibfm5j { left: calc(49.916666666666686% - 851px / 2); top: 630px; } .framer-iEwUI .framer-1r4sobv { height: var(--framer-aspect-ratio-supported, 410px); } @supports (background: -webkit-named-image(i)) and (not (scale:1)) { .framer-iEwUI .framer-3ghhzb { gap: 0px; } .framer-iEwUI .framer-3ghhzb > * { margin: 0px; margin-left: calc(106px / 2); margin-right: calc(106px / 2); } .framer-iEwUI .framer-3ghhzb > :first-child { margin-left: 0px; } .framer-iEwUI .framer-3ghhzb > :last-child { margin-right: 0px; } }}", "@media (max-width: 809px) { .framer-iEwUI.framer-72rtr7 { height: 5362px; width: 390px; } .framer-iEwUI .framer-1npencz { height: var(--framer-aspect-ratio-supported, 629px); left: -6px; right: -8px; top: -31px; } .framer-iEwUI .framer-my528a { height: 875px; } .framer-iEwUI .framer-wk7dds { height: 389px; top: 231px; } .framer-iEwUI .framer-zqzh6p { bottom: 63px; height: 145px; } .framer-iEwUI .framer-8w55xb-container { bottom: unset; height: 10px; left: 36px; top: -303px; width: 83px; } .framer-iEwUI .framer-uj2pfr { left: -163px; right: -181px; top: -113px; width: unset; } .framer-iEwUI .framer-1tmka6s { bottom: unset; height: var(--framer-aspect-ratio-supported, 1426px); top: -110px; width: 1153px; } .framer-iEwUI .framer-1ec3au { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 50%; padding: 0px; top: 187px; transform: translateX(-50%); width: min-content; } .framer-iEwUI .framer-1aom062 { left: unset; position: relative; top: unset; transform: unset; } .framer-iEwUI .framer-r28lkc { left: -24px; right: -24px; top: 149px; width: unset; } .framer-iEwUI .framer-cwyupl { right: 27px; top: 262px; } .framer-iEwUI .framer-14v4s4t { left: 50%; top: 30px; width: 148%; } .framer-iEwUI .framer-p3tywf { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 14px; } .framer-iEwUI .framer-mtjwbk { height: var(--framer-aspect-ratio-supported, 40px); width: 40px; } .framer-iEwUI .framer-1affd0l { align-content: flex-start; align-items: flex-start; justify-content: flex-start; } .framer-iEwUI .framer-19einn { justify-content: flex-start; padding: 0px; } .framer-iEwUI .framer-g83euk { height: 1205px; top: 556px; } .framer-iEwUI .framer-zk0e7r { bottom: -448px; left: -382px; } .framer-iEwUI .framer-2lkp8g-container { bottom: -5px; left: -107px; right: -193px; } .framer-iEwUI .framer-1ghg2va { left: -165px; right: -165px; top: -68px; width: unset; } .framer-iEwUI .framer-11dzowh { left: 50%; top: 529px; width: 720px; } .framer-iEwUI .framer-1emkh12 { left: calc(5.641025641025664% - 277px / 2); top: 277px; } .framer-iEwUI .framer-1hl8q6d { left: -764px; right: -696px; top: -323px; } .framer-iEwUI .framer-f1zajk { left: calc(68.71794871794874% - 326px / 2); top: 452px; } .framer-iEwUI .framer-16nyrhb { left: unset; right: -66px; top: 477px; } .framer-iEwUI .framer-rke64g { bottom: 77px; left: 7%; width: 144px; } .framer-iEwUI .framer-1r0ngut { top: 1760px; } .framer-iEwUI .framer-1bzo46l { height: var(--framer-aspect-ratio-supported, 566px); top: -266px; } .framer-iEwUI .framer-1d2gczt { top: calc(47.59985342616345% - 3305px / 2); } .framer-iEwUI .framer-1fdyt8q { left: 47%; top: 1002px; } .framer-iEwUI .framer-1emab41 { left: calc(22.820512820512842% - 597px / 2); top: 1002px; } .framer-iEwUI .framer-12oz0ap { left: 50%; top: 74px; } .framer-iEwUI .framer-1kilfxr { left: 50%; top: 805px; } .framer-iEwUI .framer-3ghhzb { align-content: unset; align-items: unset; display: grid; gap: 106px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(auto-fill, 200px); left: 50%; top: 7%; transform: translate(-50%, -50%); width: 650px; } .framer-iEwUI .framer-5gxct8, .framer-iEwUI .framer-17f7pax { align-self: start; height: 100%; justify-self: start; width: 100%; } .framer-iEwUI .framer-j684c7 { height: var(--framer-aspect-ratio-supported, 200px); } .framer-iEwUI .framer-1ns3bh2 { align-self: start; height: 100%; justify-content: flex-end; justify-self: start; width: 100%; } .framer-iEwUI .framer-fmiu43 { align-self: start; height: 100%; justify-self: start; padding: 120px 0px 0px 0px; width: 100%; } .framer-iEwUI .framer-e0odzc { height: var(--framer-aspect-ratio-supported, 179px); } .framer-iEwUI .framer-sppgoh { height: var(--framer-aspect-ratio-supported, 188px); } .framer-iEwUI .framer-fe0om4 { bottom: 781px; top: unset; } .framer-iEwUI .framer-1uscr3u { left: 50%; top: 1378px; } .framer-iEwUI .framer-1if7013 { left: calc(76.6666666666667% - 478px / 2); top: calc(29.479662880175912% - 575px / 2); } .framer-iEwUI .framer-16z9i2l { bottom: 385px; } .framer-iEwUI .framer-tkyd2f { left: 50%; top: 38%; transform: translate(-50%, -50%); } .framer-iEwUI .framer-18nzsvh { left: -254px; top: calc(37.193111029681226% - 478px / 2); } .framer-iEwUI .framer-1tzo9j5 { bottom: -64px; } .framer-iEwUI .framer-4z8bi5 { left: 50%; top: 959px; width: 381px; } .framer-iEwUI .framer-196s6wv, .framer-iEwUI .framer-1vz96gm, .framer-iEwUI .framer-s8gmkv, .framer-iEwUI .framer-529hj4 { width: 100%; } .framer-iEwUI .framer-1r39lr2 { left: 53%; top: 1842px; } .framer-iEwUI .framer-1979k37 { left: 53%; top: 1444px; } .framer-iEwUI .framer-pz6npu { left: calc(83.07692307692311% - 242px / 2); top: 1244px; } .framer-iEwUI .framer-1uwpo2o { left: 15px; top: 1715px; } .framer-iEwUI .framer-6etjqx { bottom: 1149px; left: -323px; right: -223px; } .framer-iEwUI .framer-10attmw { left: 50%; top: 2729px; } .framer-iEwUI .framer-wvg8we { left: calc(48.71794871794874% - 1259px / 2); top: 2179px; } .framer-iEwUI .framer-1400xyn { bottom: unset; left: calc(52.56410256410259% - 313px / 2); top: calc(50.27482594356909% - 311px / 2); } .framer-iEwUI .framer-mn6z7l { bottom: 2281px; left: calc(50.00000000000002% - 713px / 2); } .framer-iEwUI .framer-18eo5fe { height: 261px; left: calc(50.00000000000002% - 529px / 2); top: 2498px; width: 529px; } .framer-iEwUI .framer-eqej8h { height: 403px; left: -14px; right: -13px; top: 5063px; } .framer-iEwUI .framer-4aeje3 { height: min-content; left: 50%; top: 4981px; width: 114%; } .framer-iEwUI .framer-120v4tz { height: auto; width: 100%; } .framer-iEwUI .framer-1ibfm5j { left: -43px; right: -42px; top: 470px; width: unset; } .framer-iEwUI .framer-1r4sobv { height: var(--framer-aspect-ratio-supported, 410px); } @supports (background: -webkit-named-image(i)) and (not (scale:1)) { .framer-iEwUI .framer-1ec3au, .framer-iEwUI .framer-p3tywf, .framer-iEwUI .framer-3ghhzb { gap: 0px; } .framer-iEwUI .framer-1ec3au > * { margin: 0px; margin-bottom: calc(10px / 2); margin-top: calc(10px / 2); } .framer-iEwUI .framer-1ec3au > :first-child, .framer-iEwUI .framer-p3tywf > :first-child { margin-top: 0px; } .framer-iEwUI .framer-1ec3au > :last-child, .framer-iEwUI .framer-p3tywf > :last-child { margin-bottom: 0px; } .framer-iEwUI .framer-p3tywf > * { margin: 0px; margin-bottom: calc(14px / 2); margin-top: calc(14px / 2); } .framer-iEwUI .framer-3ghhzb > *, .framer-iEwUI .framer-3ghhzb > :first-child, .framer-iEwUI .framer-3ghhzb > :last-child { margin: 0px; } }}"],
    At = re(Mi, zi, "framer-iEwUI"),
    P3 = At;
At.displayName = "Home";
At.defaultProps = {
    height: 7183,
    width: 1505
};
ge(At, [{
    explicitInter: !0,
    fonts: [{
        family: "Test S\xF6hne Breit Fett",
        source: "custom",
        url: "https://framerusercontent.com/assets/bPIVHYg1KpuruCISsk3YkGBshk.woff2"
    }, {
        family: "Knicknack Regular",
        source: "custom",
        url: "https://framerusercontent.com/assets/LE24Z9lmQabgGLxnRDumvqBdECM.woff2"
    }, {
        family: "SF Pro Display Regular",
        source: "custom",
        url: "https://framerusercontent.com/assets/4IDXs5daE3BJ9EAKImCCtkG48.woff2"
    }, {
        family: "Test S\xF6hne Breit Halbfett",
        source: "custom",
        url: "https://framerusercontent.com/assets/sidSZZWMdqFBP86zqUyIl5jyKPY.woff2"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
        url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2",
        weight: "600"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
        url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2",
        weight: "600"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+1F00-1FFF",
        url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2",
        weight: "600"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+0370-03FF",
        url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2",
        weight: "600"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
        url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2",
        weight: "600"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
        url: "https://framerusercontent.com/assets/1ZFS7N918ojhhd0nQWdj3jz4w.woff2",
        weight: "600"
    }, {
        family: "Inter",
        source: "framer",
        style: "normal",
        unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
        url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2",
        weight: "600"
    }, {
        family: "Space Grotesk",
        source: "google",
        style: "normal",
        url: "https://fonts.gstatic.com/s/spacegrotesk/v21/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-gOoraIAEj7aUUsmNsFjTDJK.woff2",
        weight: "500"
    }, {
        family: "Mona-Sans Regular",
        source: "custom",
        url: "https://framerusercontent.com/assets/03lZLetHsa5URUm3v0FFLeNHJo.woff2"
    }, {
        family: "Bebas Kai Regular",
        source: "custom",
        url: "https://framerusercontent.com/assets/7S2vkfaYHIhHHXfh12MRPWbZmgA.woff2"
    }, {
        family: "SF Pro Rounded Heavy",
        source: "custom",
        url: "https://framerusercontent.com/assets/FSa2TAbTwyLVtVG2XSo4RSZmzG0.woff2"
    }, {
        family: "SF Pro Rounded Semibold",
        source: "custom",
        url: "https://framerusercontent.com/assets/PQoZ254YuKe6X6tXNZT7hjy2PE.woff2"
    }, {
        family: "SF Pro Rounded Regular",
        source: "custom",
        url: "https://framerusercontent.com/assets/pvnFUHfyHVtCyKnzIjWE2h25l4M.woff2"
    }, {
        family: "SF Pro Rounded Bold",
        source: "custom",
        url: "https://framerusercontent.com/assets/2yrnCpSGuWpECxJAQy5BVJTlKg.woff2"
    }, {
        family: "BR Firma Semi Bold",
        source: "custom",
        url: "https://framerusercontent.com/assets/fkAAIe9zk8VImNwm8uzkIkxflyA.woff2"
    }]
}, ...Hn, ...Nn, ...Vn, ...Zn, ...Bn, ...On, ...An, ...jn, ...Wn], {
    supportsExplicitInterCodegen: !0
});
var N3 = {
    exports: {
        Props: {
            type: "tsType",
            annotations: {
                framerContractVersion: "1"
            }
        },
        default: {
            type: "reactComponent",
            name: "FrameraugiA20Il",
            slots: [],
            annotations: {
                framerIntrinsicHeight: "7183",
                framerCanvasComponentVariantDetails: '{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"iHT9ZTatU":{"layout":["fixed","fixed"]},"pS9PxnPNj":{"layout":["fixed","fixed"]},"Z8RUzHyTJ":{"layout":["fixed","fixed"]}}}',
                framerIntrinsicWidth: "1505",
                framerDisplayContentsDiv: "false",
                framerResponsiveScreen: "",
                framerColorSyntax: "true",
                framerAutoSizeImages: "true",
                framerAcceptsLayoutTemplate: "false",
                framerContractVersion: "1",
                framerScrollSections: '{"Q53FZbh8y":{"pattern":":Q53FZbh8y","name":"token-text"},"H3PBOQ4gN":{"pattern":":H3PBOQ4gN","name":"buy-token"},"IbbEgpWrp":{"pattern":":IbbEgpWrp","name":"tokenomics"},"rfXljEemp":{"pattern":":rfXljEemp","name":"end"}}',
                framerImmutableVariables: "true",
                framerComponentViewportWidth: "true"
            }
        },
        __FramerMetadata__: {
            type: "variable"
        }
    }
};
export {
    N3 as __FramerMetadata__, P3 as
    default
};
//# sourceMappingURL=mnVvQ3vfyy-4D85DfNA2b4lI_qHXOFo3P-pCoHIR70M.V5XOSXJO.mjs.map