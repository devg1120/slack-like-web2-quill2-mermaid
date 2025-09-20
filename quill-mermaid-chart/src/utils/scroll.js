"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addScrollEvent = addScrollEvent;
exports.clearScrollEvent = clearScrollEvent;
;
function addScrollEvent(dom, handle) {
    dom.addEventListener('scroll', handle);
    this.scrollHandler.push([dom, handle]);
}
function clearScrollEvent() {
    for (var i = 0; i < this.scrollHandler.length; i++) {
        var _a = this.scrollHandler[i], dom = _a[0], handle = _a[1];
        dom.removeEventListener('scroll', handle);
    }
    this.scrollHandler = [];
}
