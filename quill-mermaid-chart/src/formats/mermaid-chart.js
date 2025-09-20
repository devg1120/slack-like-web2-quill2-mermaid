"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MermaidChartFormat = void 0;
var history_input_1 = require("@/modules/history-input");
var utils_1 = require("@/utils");
var quill_1 = require("quill");
var BlockEmbed = quill_1.default.import('blots/block/embed');
var MermaidChartFormat = /** @class */ (function (_super) {
    __extends(MermaidChartFormat, _super);
    function MermaidChartFormat() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.mode = 'chart';
        return _this;
    }
    MermaidChartFormat.create = function (value) {
        if (!value)
            value = utils_1.chartTemplate[Object.keys(utils_1.chartTemplate)[0]];
        var node = _super.create.call(this);
        node.setAttribute('contenteditable', 'false');
        node[utils_1.mermaidDataKey] = value;
        var id = (0, utils_1.randomId)();
        node.dataset.id = id;
        var chart = document.createElement('div');
        chart.classList.add(utils_1.bem.be('chart-box'));
        var chartInner = document.createElement('div');
        chartInner.classList.add(utils_1.bem.be('chart-inner'));
        chart.appendChild(chartInner);
        node.appendChild(chart);
        (0, utils_1.renderMermaidInNode)(chart, id, value, chartInner);
        return node;
    };
    MermaidChartFormat.value = function (domNode) {
        return domNode[utils_1.mermaidDataKey] || '';
    };
    Object.defineProperty(MermaidChartFormat.prototype, "id", {
        get: function () {
            return this.domNode.dataset.id;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MermaidChartFormat.prototype, "text", {
        get: function () {
            return this.domNode[utils_1.mermaidDataKey];
        },
        enumerable: false,
        configurable: true
    });
    MermaidChartFormat.prototype.getChart = function () {
        return this.domNode.querySelector(":scope > .".concat(utils_1.bem.be('chart-box')));
    };
    MermaidChartFormat.prototype.getChartInner = function () {
        return this.domNode.querySelector(":scope .".concat(utils_1.bem.be('chart-inner')));
    };
    MermaidChartFormat.prototype.getEditor = function () {
        return this.domNode.querySelector(":scope > .".concat(utils_1.bem.be('editor')));
    };
    MermaidChartFormat.prototype.bindInputEvent = function (textInput) {
        var _this = this;
        var renderPreview = (0, utils_1.debounce)(function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.updatePreview(textInput.el.value)];
                    case 1:
                        _a.sent();
                        // TODO: quill internal change selection range?
                        textInput.el.blur();
                        setTimeout(function () { return textInput.el.focus(); });
                        return [2 /*return*/];
                }
            });
        }); }, 500);
        textInput.el.addEventListener('keydown', function (e) { return __awaiter(_this, void 0, void 0, function () {
            var isNeedUpdate, _a, selectionStart, selectionEnd, input;
            return __generator(this, function (_b) {
                e.stopPropagation();
                isNeedUpdate = false;
                if (e.code === 'Tab') {
                    e.preventDefault();
                    _a = textInput.el, selectionStart = _a.selectionStart, selectionEnd = _a.selectionEnd;
                    input = e.target;
                    input.value = "".concat(input.value.slice(0, selectionStart), "  ").concat(input.value.slice(selectionEnd));
                    input.setSelectionRange(selectionStart + 2, selectionStart + 2);
                    isNeedUpdate = true;
                }
                if (e[utils_1.SHORTKEY] && e.code === 'KeyZ') {
                    if (e.shiftKey) {
                        textInput.redo();
                    }
                    else {
                        textInput.undo();
                    }
                    e.preventDefault();
                    isNeedUpdate = true;
                }
                if (isNeedUpdate) {
                    renderPreview();
                }
                return [2 /*return*/];
            });
        }); }, { capture: true });
        textInput.el.addEventListener('input', function () {
            renderPreview();
        });
        // stopPropagation to quill
        textInput.el.addEventListener('copy', function (e) { return e.stopPropagation(); });
        textInput.el.addEventListener('cut', function (e) { return e.stopPropagation(); });
        textInput.el.addEventListener('paste', function (e) { return e.stopPropagation(); });
    };
    MermaidChartFormat.prototype.createEditor = function () {
        var _this = this;
        if (this.getEditor())
            return;
        var editor = document.createElement('div');
        editor.classList.add(utils_1.bem.be('editor'));
        this.textInput = new history_input_1.HistroyInput(document.createElement('textarea'));
        this.textInput.el.classList.add(utils_1.bem.be('editor-input'));
        this.textInput.el.value = this.domNode[utils_1.mermaidDataKey];
        this.bindInputEvent(this.textInput);
        editor.appendChild(this.textInput.el);
        editor.addEventListener('click', function () {
            if (_this.textInput) {
                _this.textInput.el.focus();
            }
        });
        this.domNode.insertBefore(editor, this.domNode.firstChild);
        this.mode = 'edit';
    };
    MermaidChartFormat.prototype.updatePreview = function (value) {
        var chart = this.getChart();
        var chartInner = this.getChartInner();
        if (!chart || !chartInner)
            return;
        this.domNode[utils_1.mermaidDataKey] = value;
        return (0, utils_1.renderMermaidInNode)(chart, this.id, value, chartInner);
    };
    MermaidChartFormat.prototype.removeEditor = function () {
        var editor = this.getEditor();
        if (editor) {
            editor.remove();
            this.mode = 'chart';
        }
    };
    MermaidChartFormat.prototype.changeMode = function (mode) {
        if (mode === 'edit') {
            if (this.mode === 'chart') {
                this.createEditor();
            }
        }
        else if (mode === 'chart' && this.mode === 'edit') {
            this.removeEditor();
        }
    };
    MermaidChartFormat.tagName = 'mc-chard';
    MermaidChartFormat.blotName = 'mermaid-chart';
    MermaidChartFormat.className = utils_1.bem.be('chart');
    return MermaidChartFormat;
}(BlockEmbed));
exports.MermaidChartFormat = MermaidChartFormat;
