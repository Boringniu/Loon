
// 油猴公共工具库
(function () {
    'use strict';

    window.UserScriptUtils = {
        // 延迟执行
        sleep: (ms) => new Promise(resolve => setTimeout(resolve, ms)),

        // 等待网页元素出现
        waitForElement: function (selector, timeout = 10000) {
            return new Promise((resolve, reject) => {
                const start = Date.now();

                const timer = setInterval(() => {
                    const element = document.querySelector(selector);

                    if (element) {
                        clearInterval(timer);
                        resolve(element);
                    } else if (Date.now() - start >= timeout) {
                        clearInterval(timer);
                        reject(new Error('元素等待超时：' + selector));
                    }
                }, 300);
            });
        },

        // 输出调试信息
        log: (...args) => console.log('[UserScript]', ...args)
    };
})();
