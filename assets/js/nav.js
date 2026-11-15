/* nav.js — 主站导航，Apple.com 风格
 * 桌面端：导航链接直接显示，仅汉堡按钮悬停打开 mega dropdown
 * 移动端：汉堡点击打开全宽抽屉，链接逐项淡入（学苹果）
 * 移动端滚动：下滑隐藏顶栏，上滑显示
 * 断点统一 834px，与 CSS 一致
 */
(function () {
  var path = window.location.pathname;
  var BASE = /^\/README\//.test(path) ? "/README/" : "/";
  var SITE = BASE;

  var prefersReduced = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function buildHTML(t) {
    var T = {
      nav: {
        projects: t("nav.projects"),
        stack:    t("nav.stack"),
        about:    t("nav.about"),
        github:   t("nav.github")
      },
      brand:   t("nav.brand"),
      eyebrow: t("nav.explore"),
      heading: t("nav.allProjects"),
      big: [
        { label: t("nav.runprocess"), href: SITE + "projects/runprocess.html" },
        { label: t("nav.processSH"),  href: SITE + "projects/processsh.html" },
        { label: t("nav.swiftZip"),   href: SITE + "projects/swift-zip-manager.html" }
      ],
      cols: [
        { title: t("nav.inDev"), links: [
          { label: t("nav.taskview"), href: SITE + "projects/taskview.html" },
          { label: t("nav.remoteLinkKit"), href: SITE + "projects/remotelinkkit.html" }
        ]},
        { title: t("nav.other"), links: [
          { label: t("nav.fucklang"), href: SITE + "projects/fucklang.html" },
          { label: "FuckLang for VS Code", href: SITE + "projects/fucklang-vscode.html" } // 新增扩展入口
        ]},
        { title: t("nav.more"), links: [
          { label: t("nav.community"),       href: SITE + "comments/" },
          { label: t("nav.allProjectsLink"), href: SITE + "projects/" },
          { label: t("nav.stack"),           href: SITE + "#stack" },
          { label: t("nav.about"),           href: SITE + "about/" }
        ]},
        { title: t("nav.source"), links: [
          { label: t("nav.repoSwiftZip"),   href: "https://github.com/CaoHaoran-Dev/Swift-Zip-Manager" },
          { label: t("nav.repoRunprocess"), href: "https://github.com/CaoHaoran-Dev/RunProcess" },
          { label: t("nav.repoProcessSH"),  href: "https://github.com/CaoHaoran-Dev/ProcessSH" },
          { label: t("nav.repoTaskview"),   href: "https://github.com/CaoHaoran-Dev/TaskView" },
          { label: t("nav.repoRemote"),     href: "https://github.com/CaoHaoran-Dev/RemoteLinkKit" },
          { label: t("nav.repoDemo"),       href: "https://github.com/CaoHaoran-Dev/RunProcess-WebDemo" }
        ]}
      ],
      drawer: { title: t("nav.menu"), close: t("nav.close") }
    };

    function isActive(seg) { return path.indexOf(seg) !== -1; }

    var bigLinksHTML = T.big.map(function (l) {
      return '<a class="mega-item" href="' + l.href + '">' + l.label + '</a>';
    }).join("");

    var columnsHTML = T.cols.map(function (g) {
      var items = g.links.map(function (l) {
        var ext = l.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : '';
        return '<li><a href="' + l.href + '"' + ext + '>' + l.label + '</a></li>';
      }).join("");
      return '<div class="mega-col">' +
               '<div class="mega-col-title">' + g.title + '</div>' +
               '<ul>' + items + '</ul>' +
             '</div>';
    }).join("");

    var megaHTML =
      '<div class="nav-dropdown">' +
        '<div class="nav-dropdown-wrap">' +
          '<div class="nav-dropdown-inner">' +
            '<div class="mega-eyebrow">' + T.eyebrow + '</div>' +
            '<div class="mega-heading">' + T.heading + '</div>' +
            '<div class="mega-grid">' +
              '<div class="mega-big">' + bigLinksHTML + '</div>' +
              '<div class="mega-cols">' + columnsHTML + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var linksHTML =
      '<a href="' + SITE + 'projects/"' + (isActive("projects") ? ' class="active"' : '') + '>' + T.nav.projects + '</a>' +
      '<a href="' + SITE + '#stack">' + T.nav.stack + '</a>' +
      '<a href="' + SITE + 'about/"' + (isActive("about") ? ' class="active"' : '') + '>' + T.nav.about + '</a>' +
      '<a href="https://github.com/CaoHaoran-Dev" target="_blank" rel="noopener">' + T.nav.github + '</a>';

    var drawerBig = T.big.map(function (l) {
      return '<a href="' + l.href + '">' + l.label + '</a>';
    }).join("");

    var drawerCols = T.cols.map(function (g) {
      var items = g.links.map(function (l) {
        var ext = l.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : '';
        return '<li><a href="' + l.href + '"' + ext + '>' + l.label + '</a></li>';
      }).join("");
      return '<div class="drawer-group">' +
               '<div class="drawer-group-title">' + g.title + '</div>' +
               '<ul>' + items + '</ul>' +
             '</div>';
    }).join("");

    var drawerHTML =
      '<div class="mobile-drawer">' +
        '<div class="mobile-drawer-body">' +
          '<div class="drawer-big">' + drawerBig + '</div>' +
          '<div class="drawer-cols">' + drawerCols + '</div>' +
        '</div>' +
      '</div>';

    return '<div class="nav-shell">' +
             '<header class="global-nav">' +
               '<div class="global-nav-inner">' +
                 '<a href="' + SITE + '" class="brand">' + T.brand + '</a>' +
                 '<nav class="desktop-nav">' + linksHTML + '</nav>' +
                 '<button class="nav-burger" aria-label="' + T.drawer.title + '" aria-expanded="false">' +
                   '<span></span><span></span>' +
                 '</button>' +
               '</div>' +
             '</header>' +
           '</div>' +
           megaHTML +
           '<div class="nav-backdrop"></div>' +
           drawerHTML;
  }

  function bindEvents() {
    var shell = document.querySelector('.nav-shell');
    var burger = document.querySelector('.nav-burger');
    var dropdown = document.querySelector('.nav-dropdown');
    var backdrop = document.querySelector('.nav-backdrop');
    var drawer = document.querySelector('.mobile-drawer');

    var isMobile = function () {
      return window.matchMedia('(max-width: 834px)').matches;
    };

    var setExpanded = function (open) {
      if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    var drawerItems = drawer
      ? drawer.querySelectorAll('.drawer-big a, .drawer-group-title, .drawer-group li')
      : [];

    function clearDrawerDelays() {
      drawerItems.forEach(function (el) {
        el.style.transitionDelay = '';
      });
    }

    function staggerIn() {
      if (!drawerItems.length) return;
      if (prefersReduced) { clearDrawerDelays(); return; }
      drawerItems.forEach(function (el, i) {
        el.style.transitionDelay = (200 + i * 20) + 'ms';
      });
      window.setTimeout(clearDrawerDelays, 200 + drawerItems.length * 20 + 260);
    }

    function staggerOut() {
      if (!drawerItems.length) return;
      if (prefersReduced) { clearDrawerDelays(); return; }
      var total = drawerItems.length;
      drawerItems.forEach(function (el, i) {
        var dur = Math.min(160 + (total - i) * 20, 240);
        el.style.transitionDelay = '0ms';
        el.style.transitionDuration = dur + 'ms';
      });
      window.setTimeout(function () {
        drawerItems.forEach(function (el) {
          el.style.transitionDelay = '';
          el.style.transitionDuration = '';
        });
      }, 260);
    }

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('is-open');
      if (burger) {
        burger.classList.add('is-open');
        burger.setAttribute('aria-expanded', 'true');
      }
      staggerIn();
    }

    function closeDrawer() {
      if (!drawer) return;
      staggerOut();
      drawer.classList.remove('is-open');
      if (burger) {
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    }

    if (burger && dropdown) {
      var closeTimer = null;

      var openDD = function () {
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        dropdown.classList.add('is-open');
        if (backdrop) backdrop.classList.add('is-open');
        setExpanded(true);
      };

      var closeDD = function (delay) {
        if (closeTimer) clearTimeout(closeTimer);
        closeTimer = setTimeout(function () {
          dropdown.classList.remove('is-open');
          if (backdrop) backdrop.classList.remove('is-open');
          setExpanded(false);
          closeTimer = null;
        }, delay == null ? 150 : delay);
      };

      var toggleDD = function () {
        if (dropdown.classList.contains('is-open')) closeDD(0);
        else openDD();
      };

      var onEnter = function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        if (isMobile()) return;
        openDD();
      };
      var onLeave = function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        if (isMobile()) return;
        closeDD();
      };

      burger.addEventListener('pointerenter', onEnter);
      burger.addEventListener('pointerleave', onLeave);
      dropdown.addEventListener('pointerenter', onEnter);
      dropdown.addEventListener('pointerleave', onLeave);

      burger.addEventListener('click', function (e) {
        e.preventDefault();
        if (isMobile()) {
          if (drawer) {
            if (drawer.classList.contains('is-open')) closeDrawer();
            else openDrawer();
          }
          return;
        }
        toggleDD();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDD(0);
      });

      document.addEventListener('pointerdown', function (e) {
        if (isMobile()) return;
        if (!dropdown.classList.contains('is-open')) return;
        if (shell && shell.contains(e.target)) return;
        if (dropdown.contains(e.target)) return;
        closeDD(0);
      });

      if (backdrop) {
        backdrop.addEventListener('click', function () { closeDD(0); });
      }
    }

    if (drawer) {
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer || e.target.classList.contains('mobile-drawer-body')) {
          closeDrawer();
        }
      });

      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDrawer();
      });
    }

    window.addEventListener('resize', function () {
      if (isMobile()) {
        if (dropdown) dropdown.classList.remove('is-open');
        if (backdrop) backdrop.classList.remove('is-open');
        setExpanded(false);
      } else {
        closeDrawer();
        if (shell) shell.classList.remove('nav-hidden');
      }
    }, { passive: true });

    if (shell) {
      var lastY = window.scrollY;
      var ticking = false;

      window.addEventListener('scroll', function () {
        if (!isMobile()) {
          shell.classList.remove('nav-hidden');
          return;
        }
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY;
          if (y < 10) {
            shell.classList.remove('nav-hidden');
            lastY = y;
            ticking = false;
            return;
          }
          if (y > lastY && y > 44) {
            shell.classList.add('nav-hidden');
          } else if (y < lastY) {
            shell.classList.remove('nav-hidden');
          }
          lastY = y;
          ticking = false;
        });
      }, { passive: true });
    }
  }

  function inject() {
    window.i18n.ready(function (t) {
      document.body.insertAdjacentHTML("afterbegin", buildHTML(t));
      bindEvents();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();