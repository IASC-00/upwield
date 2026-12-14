/* ============================================================
   Upwield social profiles. The ONE place they live.
   Every list of social links on the site (footer, watch page,
   /links/ hub) is built from PROFILES below.

   An account goes on the site only when its `live` flag is true.
   Flip it the day the account exists and is filled in. Until any
   flag is true, every social list stays hidden and the
   [data-social-empty] notes stay visible.

   Markup it fills:
     <div data-social hidden> ... <ul data-social-list></ul> ... </div>
     <p data-social-empty>shown only while nothing is live</p>
   Test hook (localhost / 127.0.0.1 only): ?socialpreview=1 renders
   every profile as if live, to check the layout.
   ============================================================ */
(function () {
  var PROFILES = [
    { id: 'youtube',   name: 'YouTube',   handle: '@upwield', url: 'https://www.youtube.com/@upwield',          live: true  },
    { id: 'bluesky',   name: 'Bluesky',   handle: '@upwield.com', url: 'https://bsky.app/profile/upwield.com', live: true  },
    { id: 'x',         name: 'X',         handle: '@upwield', url: 'https://x.com/upwield',                     live: false },
    { id: 'instagram', name: 'Instagram', handle: '@upwield', url: 'https://www.instagram.com/upwield/',        live: false },
    { id: 'facebook',  name: 'Facebook',  handle: 'upwield',  url: 'https://www.facebook.com/upwield',          live: false },
    { id: 'pinterest', name: 'Pinterest', handle: 'upwield',  url: 'https://www.pinterest.com/upwield/',        live: true  }
  ];

  var preview = false;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    try { preview = new URLSearchParams(location.search).get('socialpreview') === '1'; } catch (e) {}
  }
  var live = PROFILES.filter(function (p) { return p.live || preview; });

  function build() {
    if (!live.length) return; // nothing live: lists stay hidden, empty notes stay shown
    var boxes = document.querySelectorAll('[data-social]');
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var list = box.querySelector('[data-social-list]') || box;
      var showHandle = box.getAttribute('data-social') === 'full';
      for (var j = 0; j < live.length; j++) {
        var p = live[j];
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = p.url;
        a.rel = 'me noopener';
        a.target = '_blank';
        a.className = 'social-' + p.id;
        var nm = document.createElement('span');
        nm.className = 'sn';
        nm.textContent = p.name;
        a.appendChild(nm);
        if (showHandle) {
          var h = document.createElement('span');
          h.className = 'sh';
          h.textContent = p.handle;
          a.appendChild(h);
        }
        var sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = ' (opens in a new tab)';
        a.appendChild(sr);
        li.appendChild(a);
        list.appendChild(li);
      }
      box.hidden = false;
    }
    var empties = document.querySelectorAll('[data-social-empty]');
    for (var k = 0; k < empties.length; k++) empties[k].hidden = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
