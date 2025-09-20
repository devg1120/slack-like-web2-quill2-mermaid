"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.svgStringToBase64 = void 0;
var js_base64_1 = require("js-base64");
var getBase64SVG = function (svg, width, height) {
    if (svg) {
        svg = svg.cloneNode(true);
    }
    if (height) {
        svg.setAttribute('height', "".concat(height, "px"));
    }
    if (width) {
        svg.setAttribute('width', "".concat(width, "px"));
    }
    var svgString = svg.outerHTML
        .replaceAll('<br>', '<br/>')
        .replaceAll(/<img([^>]*)>/g, function (m, g) { return "<img ".concat(g, " />"); });
    return (0, js_base64_1.toBase64)("".concat(svgString));
};
var svgStringToBase64 = function (text) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(text, 'text/html');
    var canvas = document.createElement('canvas');
    var svg = doc.querySelector('svg');
    if (!svg) {
        throw new Error('svg not found');
    }
    var width = Number(svg.getAttribute('width'));
    var height = Number(svg.getAttribute('height'));
    if (Number.isNaN(width)) {
        width = 0;
    }
    if (Number.isNaN(height)) {
        height = 0;
    }
    canvas.width = width;
    canvas.height = height;
    var context = canvas.getContext('2d');
    if (!context) {
        throw new Error('context not found');
    }
    context.fillStyle = "hsl(".concat(window.getComputedStyle(document.body).getPropertyValue('--b1'), ")");
    context.fillRect(0, 0, canvas.width, canvas.height);
    return {
        url: "data:image/svg+xml;base64,".concat(getBase64SVG(svg, canvas.width, canvas.height)),
        width: width,
        height: height,
    };
};
exports.svgStringToBase64 = svgStringToBase64;
