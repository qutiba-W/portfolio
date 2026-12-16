// Phone layout (under 768px). Laptops and iPads never run this and keep the
// full page. It only rearranges what is already on the page; nothing is
// removed from the HTML, so the content is the same on every device.
(function () {
    if (!window.matchMedia || !window.matchMedia('(max-width: 767px)').matches) return;
    document.documentElement.classList.add('is-phone');

    // Home galleries: the folded "Show all" items join the first row, and the
    // row becomes one sideways-swipe strip instead of a tall stack of photos.
    document.querySelectorAll('.fold').forEach(function (d) {
        var first = d.previousElementSibling, more = d.querySelector('.grid');
        if (!first || !first.classList.contains('grid') || !more) return;
        while (more.firstElementChild) first.appendChild(more.firstElementChild);
        d.parentNode.removeChild(d);
    });
    document.querySelectorAll('#controls .grid, #fluids .grid, #skills .grid').forEach(function (g) {
        g.classList.add('rail');
        var n = g.children.length, hint = document.createElement('p');
        hint.className = 'rail-hint';
        hint.textContent = 'Swipe sideways · ' + n + ' items';
        g.parentNode.insertBefore(hint, g.nextSibling);
    });

    // Project pages: each section folds to its heading, so the page opens as a
    // short list of topics. The first is open; tap a heading to open the rest.
    document.querySelectorAll('article > section').forEach(function (s, i) {
        var h = s.querySelector(':scope > h2');
        if (!h) return;
        s.classList.add('acc');
        if (i > 0) s.classList.add('acc-shut');
        h.setAttribute('role', 'button');
        h.tabIndex = 0;
        h.setAttribute('aria-expanded', i > 0 ? 'false' : 'true');
        function toggle() {
            var shut = s.classList.toggle('acc-shut');
            h.setAttribute('aria-expanded', shut ? 'false' : 'true');
            // Graphs inside were drawn while hidden; this makes them redraw at
            // the right width.
            if (!shut) window.dispatchEvent(new Event('resize'));
        }
        h.addEventListener('click', toggle);
        h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
})();
