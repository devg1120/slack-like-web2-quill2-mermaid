"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bem = exports.createBEM = void 0;
var createBEM = function (n, b) {
    var prefix = n ? "".concat(n, "-") : '';
    return {
        /** n-b */
        b: function () { return "".concat(prefix).concat(b); },
        /** n-b__e */
        be: function (e) { return e ? "".concat(prefix).concat(b, "__").concat(e) : ''; },
        /** n-b--m */
        bm: function (m) { return m ? "".concat(prefix).concat(b, "--").concat(m) : ''; },
        /** n-b__e--m */
        bem: function (e, m) { return e && m ? "".concat(prefix).concat(b, "__").concat(e, "--").concat(m) : ''; },
        /** n-s */
        ns: function (s) { return s ? "".concat(prefix).concat(s) : ''; },
        /** n-b-s */
        bs: function (s) { return s ? "".concat(prefix).concat(b, "-").concat(s) : ''; },
        /** --n-v */
        cv: function (v) { return v ? "--".concat(prefix).concat(v) : ''; },
        /** is-n */
        is: function (n) { return "is-".concat(n); },
    };
};
exports.createBEM = createBEM;
exports.bem = (0, exports.createBEM)('qmc', 'mermaid');
