(() => {
    // 修改为你的实际建站时间
    const start = new Date('2026-12-04T00:00:00+08:00');

    function updateRuntime() {
        const element = document.getElementById('blog-runtime');
        if (!element) return;

        const elapsed = Math.max(
            0, Math.floor((Date.now() - start.getTime()) / 1000)
        );

        const days = Math.floor(elapsed / 86400);
        const hours = Math.floor(elapsed / 3600) % 24;
        const minutes = Math.floor(elapsed / 60) % 60;
        const seconds = elapsed % 60;

        element.textContent =
            `🦉 持续营业：${days} 天 ${hours} 时 ${minutes} 分 ${seconds} 秒 🦉`;
    }

    updateRuntime();
    setInterval(updateRuntime, 1000);
})();