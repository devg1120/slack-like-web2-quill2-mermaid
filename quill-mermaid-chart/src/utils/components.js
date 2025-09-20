"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLoading = void 0;
var createLoading = function (target) {
    var mask = document.createElement('div');
    mask.classList.add('qmc-loading-mask');
    var icon = document.createElement('div');
    icon.classList.add('qmc-loading-icon');
    mask.appendChild(icon);
    var close = function () {
        mask.remove();
    };
    target.appendChild(mask);
    return {
        close: close,
    };
};
exports.createLoading = createLoading;
