"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuillMermaid = void 0;
var formats_1 = require("@/formats");
var modules_1 = require("@/modules");
var quill_1 = require("quill");
var mermaid_svg_1 = require("./svg/mermaid.svg");
var QuillMermaid = /** @class */ (function () {
    function QuillMermaid(quill, options) {
        var _this = this;
        this.quill = quill;
        this.options = this.resolveOptions(options);
        var toolbar = this.quill.getModule('toolbar');
        if (toolbar) {
            toolbar.addHandler(formats_1.MermaidChartFormat.blotName, function () {
                var range = _this.quill.getSelection(true);
                _this.quill.insertEmbed(range.index, formats_1.MermaidChartFormat.blotName, '');
            });
        }
        this.quill.root.addEventListener('click', function (evt) {
            if (!_this.quill.scroll.isEnabled())
                return;
            var path = evt.composedPath();
            if (!path || path.length <= 0)
                return;
            var chartNode = path.find(function (node) {
                var blot = quill_1.default.find(node);
                return blot instanceof formats_1.MermaidChartFormat;
            });
            if (chartNode) {
                var mermaidBlot = quill_1.default.find(chartNode);
                if (_this.mermaidBlot === mermaidBlot) {
                    return;
                }
                _this.updateMermaidSelector(mermaidBlot);
            }
            else {
                _this.destroyMermaidSelector();
            }
        }, false);
    }
    QuillMermaid.register = function () {
        var _a;
        var icons = quill_1.default.import('ui/icons');
        icons[formats_1.MermaidChartFormat.blotName] = mermaid_svg_1.default;
        quill_1.default.register((_a = {},
            _a["formats/".concat(formats_1.MermaidChartFormat.blotName)] = formats_1.MermaidChartFormat,
            _a), true);
    };
    QuillMermaid.prototype.resolveOptions = function (options) {
        if (options === void 0) { options = {}; }
        return Object.assign({
            selectorOptions: {},
            histroyStackOptions: {},
        }, options);
    };
    QuillMermaid.prototype.updateMermaidSelector = function (mermaidBlot) {
        var _this = this;
        if (this.mermaidSelector) {
            this.destroyMermaidSelector();
        }
        if (mermaidBlot) {
            this.mermaidBlot = mermaidBlot;
            this.mermaidSelector = new modules_1.MermaidSelector(this.quill, this.mermaidBlot, __assign(__assign({}, this.options.selectorOptions), { onDestroy: function () { return _this.destroyMermaidSelector(); } }), this.options.histroyStackOptions);
        }
    };
    QuillMermaid.prototype.destroyMermaidSelector = function () {
        if (this.mermaidSelector) {
            this.mermaidSelector.destroy();
            this.mermaidBlot = undefined;
            this.mermaidSelector = undefined;
        }
    };
    return QuillMermaid;
}());
exports.QuillMermaid = QuillMermaid;
