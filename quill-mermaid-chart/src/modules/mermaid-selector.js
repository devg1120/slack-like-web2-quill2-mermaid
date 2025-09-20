"use strict";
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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _MermaidSelector_internalDestroy;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MermaidSelector = void 0;
var utils_1 = require("@/utils");
var close_svg_1 = require("../svg/close.svg");
var edit_svg_1 = require("../svg/edit.svg");
var MermaidSelector = /** @class */ (function () {
    function MermaidSelector(quill, mermaidBlot, options, histroyStackOptions) {
        this.quill = quill;
        this.mermaidBlot = mermaidBlot;
        _MermaidSelector_internalDestroy.set(this, false);
        this.scrollHandler = [];
        this.root = null;
        this.options = this.resolveOptions(options);
        this.histroyStackOptions = histroyStackOptions;
        this.root = this.quill.addContainer(utils_1.bem.be('toolbox'));
        this.createSelector();
    }
    MermaidSelector.prototype.resolveOptions = function (options) {
        return Object.assign({
            onDestroy: function () { },
            onRemove: function () { return false; },
            onEdit: function () { },
            template: utils_1.chartTemplate,
        }, options);
    };
    MermaidSelector.prototype.addContainer = function (classes) {
        if (!this.root)
            return;
        var el = document.createElement('div');
        for (var _i = 0, _a = classes.split(' '); _i < _a.length; _i++) {
            var classname = _a[_i];
            el.classList.add(classname);
        }
        this.root.appendChild(el);
        return el;
    };
    MermaidSelector.prototype.update = function () {
        var _this = this;
        if (!this.selector)
            return;
        var mermaidNode = this.mermaidBlot.domNode;
        var mermaidRect = mermaidNode.getBoundingClientRect();
        var _a = getRelativeRect(mermaidRect, this.quill.root), x = _a.x, y = _a.y;
        var _b = this.quill.root, scrollTop = _b.scrollTop, scrollLeft = _b.scrollLeft;
        Object.assign(this.selector.style, {
            left: "".concat(x + scrollLeft, "px"),
            top: "".concat(y + scrollTop, "px"),
            width: "".concat(mermaidRect.width, "px"),
            height: "".concat(mermaidRect.height, "px"),
        });
        utils_1.clearScrollEvent.call(this);
        utils_1.addScrollEvent.call(this, this.quill.root, function () {
            if (!_this.selector)
                return;
            Object.assign(_this.selector.style, {
                left: "".concat(x + scrollLeft * 2 - _this.quill.root.scrollLeft, "px"),
                top: "".concat(y + scrollTop * 2 - _this.quill.root.scrollTop, "px"),
            });
        });
        var header = this.selector.querySelector(".".concat(utils_1.bem.be('select-header')));
        if (header) {
            header.classList.remove(utils_1.bem.is('hidden'));
            if (this.mermaidBlot.mode !== 'edit') {
                header.classList.add(utils_1.bem.is('hidden'));
            }
        }
        var editBtn = this.selector.querySelector(".".concat(utils_1.bem.be('select-edit')));
        if (editBtn) {
            editBtn.classList.remove(utils_1.bem.is('edit'));
            if (this.mermaidBlot.mode === 'edit') {
                editBtn.classList.add(utils_1.bem.is('edit'));
            }
        }
    };
    MermaidSelector.prototype.createSelector = function () {
        var _this = this;
        this.selector = this.addContainer(utils_1.bem.be('select'));
        if (!this.selector)
            return;
        var header = document.createElement('div');
        header.classList.add(utils_1.bem.be('select-header'));
        if (this.mermaidBlot.mode !== 'edit') {
            header.classList.add(utils_1.bem.is('hidden'));
        }
        var template = document.createElement('select');
        template.classList.add(utils_1.bem.be('select-template'));
        var option = document.createElement('option');
        option.textContent = 'Template';
        option.setAttribute('hidden', 'true');
        option.setAttribute('selected', 'true');
        template.appendChild(option);
        template.setAttribute('placeholder', 'Template');
        for (var _i = 0, _a = Object.entries(this.options.template); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            var option_1 = document.createElement('option');
            option_1.value = value;
            option_1.textContent = key;
            template.appendChild(option_1);
        }
        template.addEventListener('change', function (e) {
            var target = e.target;
            var value = target.value;
            if (value) {
                if (!_this.mermaidBlot.textInput)
                    return;
                _this.mermaidBlot.textInput.record(_this.mermaidBlot.textInput.el.value, [_this.mermaidBlot.textInput.el.selectionStart, _this.mermaidBlot.textInput.el.selectionEnd]);
                _this.mermaidBlot.textInput.el.value = value;
                _this.mermaidBlot.updatePreview(value);
            }
            target.selectedIndex = 0;
        });
        header.appendChild(template);
        this.selector.appendChild(header);
        var editBtn = createBtnIcon({
            iconStr: edit_svg_1.default,
            classList: [utils_1.bem.be('select-edit')],
            click: function () {
                if (_this.mermaidBlot.mode === 'chart') {
                    _this.mermaidBlot.changeMode('edit');
                }
                else {
                    _this.mermaidBlot.changeMode('chart');
                }
                _this.options.onEdit(_this.mermaidBlot, _this.mermaidBlot.mode === 'edit');
                _this.update();
            },
        });
        var removeBtn = createBtnIcon({
            iconStr: close_svg_1.default,
            classList: [utils_1.bem.be('select-close')],
            click: function () { return __awaiter(_this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.options.onRemove(this.mermaidBlot)];
                        case 1:
                            if (_a.sent())
                                return [2 /*return*/];
                            this.mermaidBlot.remove();
                            __classPrivateFieldSet(this, _MermaidSelector_internalDestroy, true, "f");
                            this.destroy();
                            return [2 /*return*/];
                    }
                });
            }); },
        });
        this.selector.appendChild(removeBtn);
        this.selector.appendChild(editBtn);
        this.update();
        this.resizeOb = new ResizeObserver(function () {
            _this.update();
        });
        this.resizeOb.observe(this.mermaidBlot.domNode);
    };
    MermaidSelector.prototype.destroy = function () {
        utils_1.clearScrollEvent.call(this);
        if (this.resizeOb) {
            this.resizeOb.disconnect();
        }
        if (this.root) {
            this.root.remove();
        }
        if (__classPrivateFieldGet(this, _MermaidSelector_internalDestroy, "f")) {
            __classPrivateFieldSet(this, _MermaidSelector_internalDestroy, false, "f");
        }
    };
    return MermaidSelector;
}());
exports.MermaidSelector = MermaidSelector;
_MermaidSelector_internalDestroy = new WeakMap();
function getRelativeRect(targetRect, container) {
    var containerRect = container.getBoundingClientRect();
    return {
        x: targetRect.x - containerRect.x - container.scrollLeft,
        y: targetRect.y - containerRect.y - container.scrollTop,
        x1: targetRect.x - containerRect.x - container.scrollLeft + targetRect.width,
        y1: targetRect.y - containerRect.y - container.scrollTop + targetRect.height,
        width: targetRect.width,
        height: targetRect.height,
    };
}
function createBtnIcon(options) {
    var _a;
    var iconStr = options.iconStr, classList = options.classList, click = options.click;
    var btn = document.createElement('span');
    (_a = btn.classList).add.apply(_a, __spreadArray([utils_1.bem.be('select-btn')], classList, false));
    var icon = document.createElement('i');
    icon.classList.add(utils_1.bem.be('icon'));
    icon.innerHTML = iconStr;
    btn.appendChild(icon);
    btn.addEventListener('click', click);
    return btn;
}
