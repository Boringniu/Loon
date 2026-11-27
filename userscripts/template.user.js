
// ==UserScript==
// @name         油猴通用脚本模板
// @namespace    https://github.com/Boringniu/Loon
// @version      1.0.0
// @description  GitHub 公共 JS + CSS 模板
// @match        https://example.com/*
// @require      https://raw.githubusercontent.com/Boringniu/Loon/main/userscripts/js/helper.js
// @resource     commonCSS https://raw.githubusercontent.com/Boringniu/Loon/main/userscripts/css/common.css
// @grant        GM_getResourceText
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    'use strict';

    // 加载公共 CSS
    const css = GM_getResourceText('commonCSS');
    if (css) GM_addStyle(css);

    // 检查公共 JS
    if (!window.UserScriptUtils) {
        console.error('公共 JS 加载失败');
        return;
    }

    const Utils = window.UserScriptUtils;

    // 脚本初始化
    Utils.log('公共 JS 和 CSS 加载成功');

    // 具体功能写在这里

})();

