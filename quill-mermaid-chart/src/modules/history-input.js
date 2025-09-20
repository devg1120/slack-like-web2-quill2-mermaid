"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistroyInput = void 0;
var utils_1 = require("@/utils");
var HistroyInput = /** @class */ (function () {
    function HistroyInput(el, options) {
        var _this = this;
        this.lastRecorded = 0;
        this.options = this.resolveOptions(options);
        el[utils_1.historyStackKey] = {
            redo: [],
            undo: [],
        };
        this.el = el;
        this.el.addEventListener('beforeinput', function (e) {
            if (e.isComposing)
                return;
            var undoValue = _this.el.value;
            var undoRange = [_this.el.selectionStart, _this.el.selectionEnd];
            var timestamp = Date.now();
            if (_this.lastRecorded + _this.options.delay > timestamp && _this.el[utils_1.historyStackKey].undo.length > 0) {
                var item = _this.el[utils_1.historyStackKey].undo.pop();
                if (item) {
                    undoValue = item.value;
                    undoRange = item.range;
                }
            }
            else {
                _this.lastRecorded = timestamp;
            }
            _this.record(undoValue, undoRange);
        });
        var compositionStartItem = {
            value: '',
            range: [0, 0],
        };
        this.el.addEventListener('compositionstart', function () {
            compositionStartItem = { value: _this.el.value, range: [_this.el.selectionStart, _this.el.selectionEnd] };
        });
        this.el.addEventListener('compositionend', function () {
            _this.record(compositionStartItem.value, compositionStartItem.range);
        });
    }
    HistroyInput.prototype.resolveOptions = function (options) {
        if (options === void 0) { options = {}; }
        return Object.assign({
            maxStack: 100,
            delay: 1000,
        }, options);
    };
    HistroyInput.prototype.record = function (value, range) {
        this.el[utils_1.historyStackKey].redo = [];
        this.el[utils_1.historyStackKey].undo.push({ value: value, range: range });
        if (this.el[utils_1.historyStackKey].undo.length > this.options.maxStack) {
            this.el[utils_1.historyStackKey].undo.shift();
        }
    };
    HistroyInput.prototype.undo = function () {
        var _a;
        var item = this.el[utils_1.historyStackKey].undo.pop();
        if (!item)
            return;
        this.el[utils_1.historyStackKey].redo.push({
            value: this.el.value,
            range: [this.el.selectionStart, this.el.selectionEnd],
        });
        this.el.value = item.value;
        (_a = this.el).setSelectionRange.apply(_a, item.range);
    };
    HistroyInput.prototype.redo = function () {
        var _a;
        var item = this.el[utils_1.historyStackKey].redo.pop();
        if (!item)
            return;
        this.el[utils_1.historyStackKey].undo.push({
            value: this.el.value,
            range: [this.el.selectionStart, this.el.selectionEnd],
        });
        this.el.value = item.value;
        (_a = this.el).setSelectionRange.apply(_a, item.range);
    };
    return HistroyInput;
}());
exports.HistroyInput = HistroyInput;
