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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var plugin_node_resolve_1 = require("@rollup/plugin-node-resolve");
var plugin_terser_1 = require("@rollup/plugin-terser");
var plugin_typescript_1 = require("@rollup/plugin-typescript");
var autoprefixer_1 = require("autoprefixer");
var glob_1 = require("glob");
var gulp_1 = require("gulp");
var gulp_clean_css_1 = require("gulp-clean-css");
var gulp_postcss_1 = require("gulp-postcss");
var gulp_rename_1 = require("gulp-rename");
var gulp_sass_1 = require("gulp-sass");
var rollup_1 = require("rollup");
var rollup_plugin_dts_1 = require("rollup-plugin-dts");
var rollup_plugin_svg_import_1 = require("rollup-plugin-svg-import");
var sass_1 = require("sass");
var sassPlugin = (0, gulp_sass_1.default)(sass_1.default);
var __dirname = (0, node_path_1.dirname)((0, node_url_1.fileURLToPath)(import.meta.url));
var distBundle = (0, node_path_1.resolve)(__dirname, './dist');
var demoBundle = (0, node_path_1.resolve)(__dirname, './docs');
var buildDts = function () { return __awaiter(void 0, void 0, void 0, function () {
    var bundle;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, rollup_1.rollup)({
                    input: './src/index.ts',
                    external: [/^quill/],
                    treeshake: true,
                    plugins: [(0, rollup_plugin_dts_1.dts)({ tsconfig: './tsconfig.json' })],
                })];
            case 1:
                bundle = _a.sent();
                return [2 /*return*/, bundle.write({
                        file: (0, node_path_1.resolve)(distBundle, 'index.d.ts'),
                        sourcemap: false,
                        format: 'es',
                    })];
        }
    });
}); };
var buildTs = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (isDev) {
        var plugins, bundle;
        if (isDev === void 0) { isDev = false; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    plugins = [
                        (0, plugin_typescript_1.default)({ tsconfig: './tsconfig.json' }),
                        (0, plugin_node_resolve_1.nodeResolve)(),
                        (0, rollup_plugin_svg_import_1.default)({ stringify: true }),
                        (0, plugin_terser_1.default)(),
                    ];
                    return [4 /*yield*/, (0, rollup_1.rollup)({
                            input: './src/index.ts',
                            external: [/^quill/],
                            treeshake: true,
                            plugins: plugins,
                        })];
                case 1:
                    bundle = _a.sent();
                    if (!!isDev) return [3 /*break*/, 3];
                    return [4 /*yield*/, bundle.write({
                            file: (0, node_path_1.resolve)(distBundle, 'index.umd.js'),
                            sourcemap: true,
                            format: 'umd',
                            name: 'QuillMermaid',
                            exports: 'named',
                            globals: {
                                quill: 'Quill',
                            },
                        })];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3: return [4 /*yield*/, bundle.write({
                        file: (0, node_path_1.resolve)(demoBundle, 'index.umd.js'),
                        sourcemap: true,
                        format: 'umd',
                        name: 'QuillMermaid',
                        globals: {
                            quill: 'Quill',
                        },
                        exports: 'named',
                    })];
                case 4:
                    _a.sent();
                    return [2 /*return*/, bundle.write({
                            file: (0, node_path_1.resolve)(distBundle, 'index.js'),
                            sourcemap: true,
                            format: 'es',
                        })];
            }
        });
    });
};
var buildTheme = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (isDev) {
        var bunlde, _a;
        if (isDev === void 0) { isDev = false; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = gulp_1.src;
                    return [4 /*yield*/, (0, glob_1.glob)('src/style/index.scss', { absolute: true })];
                case 1: return [4 /*yield*/, _a.apply(void 0, [_b.sent()])
                        .pipe(sassPlugin().on('error', sassPlugin.logError))
                        .pipe((0, gulp_postcss_1.default)([(0, autoprefixer_1.default)()]))
                        .pipe((0, gulp_rename_1.default)(function (p) {
                        if (p.dirname.startsWith('src\\')) {
                            p.dirname = p.dirname.replace(/src\\/, '');
                        }
                    }))];
                case 2:
                    bunlde = _b.sent();
                    if (!!isDev) return [3 /*break*/, 4];
                    return [4 /*yield*/, bunlde
                            .pipe((0, gulp_clean_css_1.default)({}, function (details) {
                            console.log("".concat(details.name, ": ").concat(details.stats.originalSize / 1000, " KB -> ").concat(details.stats.minifiedSize / 1000, " KB"));
                        }))
                            .pipe((0, gulp_1.dest)(distBundle))];
                case 3:
                    _b.sent();
                    _b.label = 4;
                case 4: return [2 /*return*/, bunlde.pipe((0, gulp_1.dest)(demoBundle))];
            }
        });
    });
};
var dev = function () {
    (0, gulp_1.watch)('./src/**/*.ts', (0, gulp_1.parallel)(buildTs.bind(undefined, true), buildDts));
    (0, gulp_1.watch)('./src/**/*.scss', buildTheme.bind(undefined, true));
};
(0, gulp_1.task)('dev', (0, gulp_1.series)(dev));
(0, gulp_1.task)('default', (0, gulp_1.parallel)(buildTs.bind(undefined, false), buildDts, buildTheme.bind(undefined, false), buildTs.bind(undefined, true), buildTheme.bind(undefined, true)));
