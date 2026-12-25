/* Устанавливает тему до первой отрисовки и переключает её по кнопке.
   Подключается в <head> без defer, чтобы не было вспышки не той темы. */
(function () {
    var root = document.documentElement;

    function read(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function write(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* приватный режим */ }
    }

    var theme = read('theme') ||
        (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    root.dataset.theme = theme;

    document.addEventListener('DOMContentLoaded', function () {
        var toggle = document.getElementById('theme-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', function () {
            // Класс включает цветовые переходы — только на время переключения.
            root.classList.add('theming');
            theme = root.dataset.theme === 'light' ? 'dark' : 'light';
            root.dataset.theme = theme;
            write('theme', theme);
            setTimeout(function () { root.classList.remove('theming'); }, 400);
        });
    });
})();
