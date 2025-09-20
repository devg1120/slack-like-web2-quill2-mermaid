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
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderMermaidInNode = renderMermaidInNode;
exports.renderMermaidChart = renderMermaidChart;
var components_1 = require("./components");
var svg_1 = require("./svg");
function renderMermaidInNode(node, id, value, chart, options) {
    var _this = this;
    var close = (0, components_1.createLoading)(node).close;
    return new Promise(function (resolve) { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, renderMermaidChart(id, value, chart, options)];
                case 1:
                    _a.sent();
                    close();
                    if (node.scrollWidth > node.offsetWidth) {
                        node.scrollLeft = (node.scrollWidth - node.offsetWidth) / 2;
                    }
                    resolve();
                    return [2 /*return*/];
            }
        });
    }); });
}
function renderMermaidChart(id_1, value_1, chart_1) {
    return __awaiter(this, arguments, void 0, function (id, value, chart, _a) {
        var result, valid, _b, url, width, height, img, error_1;
        var _c = _a === void 0 ? {} : _a, config = _c.config;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    result = null;
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 5, , 6]);
                    window.mermaid.initialize(Object.assign({}, {
                        startOnLoad: false,
                        flowchart: { useMaxWidth: false },
                        sequence: { useMaxWidth: false },
                        gantt: { useMaxWidth: false },
                        journey: { useMaxWidth: false },
                        timeline: { useMaxWidth: false },
                        class: { useMaxWidth: false },
                        state: { useMaxWidth: false },
                        er: { useMaxWidth: false },
                        pie: { useMaxWidth: false },
                        quadrantChart: { useMaxWidth: false },
                        xyChart: { useMaxWidth: false },
                        requirement: { useMaxWidth: false },
                        architecture: { useMaxWidth: false },
                        mindmap: { useMaxWidth: false },
                        kanban: { useMaxWidth: false },
                        gitGraph: { useMaxWidth: false },
                        c4: { useMaxWidth: false },
                        sankey: { useMaxWidth: false },
                        packet: { useMaxWidth: false },
                        block: { useMaxWidth: false },
                    }, config));
                    return [4 /*yield*/, window.mermaid.parse(value)];
                case 2:
                    valid = _d.sent();
                    if (!valid) return [3 /*break*/, 4];
                    return [4 /*yield*/, window.mermaid.render("chart-".concat(id), value, chart)];
                case 3:
                    result = _d.sent();
                    _d.label = 4;
                case 4:
                    if (result) {
                        _b = (0, svg_1.svgStringToBase64)(result.svg), url = _b.url, width = _b.width, height = _b.height;
                        img = new Image();
                        img.src = url;
                        if (width > 800 && height > 800) {
                            Object.assign(chart.style, {
                                width: "800px",
                                height: "800px",
                            });
                        }
                        else if (width > height) {
                            Object.assign(chart.style, {
                                width: "".concat(width, "px"),
                                height: null,
                            });
                        }
                        else {
                            Object.assign(chart.style, {
                                height: "".concat(height, "px"),
                                width: null,
                            });
                        }
                        chart.appendChild(img);
                    }
                    return [3 /*break*/, 6];
                case 5:
                    error_1 = _d.sent();
                    console.error(error_1);
                    chart.innerHTML = error_1.message;
                    return [3 /*break*/, 6];
                case 6: return [2 /*return*/, result];
            }
        });
    });
}
