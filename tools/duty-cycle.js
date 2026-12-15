/* Will It Weld: welder duty cycle calculator (tool 2).
   Shows each duty-cycle rating exactly as the maker states it, and does the minutes arithmetic for it.
   It never estimates other outputs. Nothing typed or picked leaves the page; it makes no requests of its own.
   Mounts into [data-tool="duty-cycle"] or .wiw-tool-duty-cycle. Exposes window.WIWDutyCycle for tests. */
(function () {
  'use strict';
  var M = [["ArcCaptain MIG160","/arccaptain-mig160","Not stated by maker",[],"https://www.arccaptain.com/products/mig160-4-in-1-dual-voltage-mig-welder"],["ArcCaptain MIG205DP Pro Ultimate Kit","/arccaptain-mig205dp-pro-ultimate-kit","Not stated by maker",[],"https://www.arccaptain.com/products/mig205dp-pro-ultimate-multi-process-welding-kit"],["ArcCaptain MIG205MP Ultimate Kit","/arccaptain-mig205mp-ultimate-kit","Not stated by maker",[],"https://www.arccaptain.com/products/mig205mp-all-in-one-welding-cutting-ultimate-kit"],["ArcCaptain MIG250 All In One Kit","/arccaptain-mig250-all-in-one-kit","Not stated by maker",[],"https://www.arccaptain.com/products/mig250-garage-workshop-welding-kit"],["ArcCaptain TIG200P AC/DC Foot Pedal Kit","/arccaptain-tig200p-ac-dc-foot-pedal-kit","TIG 200 A @ 25%; stick 160 A @ 25% (input voltage not stated by maker)",[["TIG 200 A @ 25%",200.0,25.0],["stick 160 A @ 25% (input voltage not stated by maker)",160.0,25.0]],"https://www.arccaptain.com/products/tig200p-ac-dc-tig-welder-foot-pedal-kit"],["Eastwood Elite MP140i DC","/eastwood-elite-mp140i-dc","MIG 64 A @ 60%; TIG 78 A @ 60%; stick 53 A @ 60%",[["MIG 64 A @ 60%",64.0,60.0],["TIG 78 A @ 60%",78.0,60.0],["stick 53 A @ 60%",53.0,60.0]],"https://www.eastwood.com/eastwood-elite-mp140i-dc-multi-process-welder.html"],["Eastwood MIG 180","/eastwood-mig-180","130 A @ 60% (240 V); 65 A @ 60% (120 V)",[["130 A @ 60% (240 V)",130.0,60.0],["65 A @ 60% (120 V)",65.0,60.0]],"https://www.eastwood.com/eastwood-mig-welder-180-amp.html"],["ESAB Rebel EMP 205ic AC/DC","/esab-rebel-emp-205ic-ac-dc","125 A @ 60% (MIG, stick and TIG; input voltage not stated)",[["125 A @ 60% (MIG, stick and TIG",125.0,60.0]],"https://www.weldersupply.com/Content/files/ProductPDFs/RebelEMP205icFactSheet.pdf"],["ESAB Rogue EM 140","/esab-rogue-em-140","90 A @ 30%; 64 A @ 60%",[["90 A @ 30%",90.0,30.0],["64 A @ 60%",64.0,60.0]],"https://shopus.esab.com/rogue-em-140"],["ESAB Rogue EM 210 PRO","/esab-rogue-em-210-pro","136 A @ 60% (230 V); 82 A @ 60% (120 V)",[["136 A @ 60% (230 V)",136.0,60.0],["82 A @ 60% (120 V)",82.0,60.0]],"https://shopus.esab.com/rogue-em-210"],["ESAB Rogue ET 201iP PRO","/esab-rogue-et-201ip-pro","TIG 129 A @ 60% (230 V); 90 A @ 60% (120 V)",[["TIG 129 A @ 60% (230 V)",129.0,60.0],["90 A @ 60% (120 V)",90.0,60.0]],"https://shopus.esab.com/arc-welding-equipment/tig-welders-gtaw/rogue-et-201ip-pro"],["Everlast Cyclone 140E","/everlast-cyclone-140e","140 A @ 25%; 90 A @ 60%",[["140 A @ 25%",140.0,25.0],["90 A @ 60%",90.0,60.0]],"https://everlastgenerators.com/cyclone-140e"],["Everlast PowerARC 140STi","/everlast-powerarc-140sti","140 A @ 35%; 110 A @ 60% (240 V)",[["140 A @ 35%",140.0,35.0],["110 A @ 60% (240 V)",110.0,60.0]],"https://everlastgenerators.com/powerarc-140sti"],["Everlast Typhoon 330","/everlast-typhoon-330","TIG 270 A @ 60%; stick 220 A @ 60%",[["TIG 270 A @ 60%",270.0,60.0],["stick 220 A @ 60%",220.0,60.0]],"https://everlastgenerators.com/typhoon-330"],["Everlast Typhoon 500","/everlast-typhoon-500","TIG 400 A @ 60% (240 V 1-phase)",[["TIG 400 A @ 60% (240 V 1-phase)",400.0,60.0]],"https://everlastgenerators.com/typhoon-500"],["Forney Easy Weld 100 FC-i","/forney-easy-weld-100-fc-i","90 A @ 30%",[["90 A @ 30%",90.0,30.0]],"https://www.forneyind.com/easy-weld-100-fc-i"],["Forney Easy Weld 141 FC-i","/forney-easy-weld-141-fc-i","90 A @ 30%",[["90 A @ 30%",90.0,30.0]],"https://www.forneyind.com/easy-weld-141-fc-i"],["Harbor Freight Titanium Easy-Flux 125","/harbor-freight-titanium-easy-flux-125","90 A @ 30%",[["90 A @ 30%",90.0,30.0]],"https://www.harborfreight.com/125-amp-easy-flux-core-inverter-welder-120v-316-in-capacity-15-lb-57861.html"],["Hobart Handler 125","/hobart-handler-125","80 A @ 25%",[["80 A @ 25%",80.0,25.0]],"https://www.hobartwelders.com/en-us/equipment/welders/mig-gmaw/handler/handler-125-mig-welder-m00211/handler-125-500573"],["Hobart Handler 140EZ","/hobart-handler-140ez","90 A @ 30%",[["90 A @ 30%",90.0,30.0]],"https://contenthub.itwwelding.com/api/public/content/hobart-welding-products/spec-sheet/PIM/7259b4-handler-140ez-299171.pdf"],["Hobart Handler 210i","/hobart-handler-210i","210 A @ 25% (240 V); 90 A @ 25% (120 V, 20 A circuit)",[["210 A @ 25% (240 V)",210.0,25.0],["90 A @ 25% (120 V, 20 A circuit)",90.0,25.0]],"https://contenthub.itwwelding.com/api/public/content/hobart-welding-products/spec-sheet/PIM/8c8276-handler-210i-403313.pdf"],["Hobart IronMan 240","/hobart-ironman-240","200 A @ 60%",[["200 A @ 60%",200.0,60.0]],"https://contenthub.itwwelding.com/api/public/content/hobart-welding-products/spec-sheet/PIM/a43585-ironman-240-287788.pdf"],["Hobart Multi-Handler 200","/hobart-multi-handler-200","MIG 165 A @ 30% (240 V); 110 A @ 30% (120 V)",[["MIG 165 A @ 30% (240 V)",165.0,30.0],["110 A @ 30% (120 V)",110.0,30.0]],"https://contenthub.itwwelding.com/api/public/content/hobart-welding-products/spec-sheet/PIM/b8940e-multi-handler-200-287909.pdf"],["Hobart Stickmate 160","/hobart-stickmate-160","160 A @ 15% (240 V); 80 A @ 15% (120 V)",[["160 A @ 15% (240 V)",160.0,15.0],["80 A @ 15% (120 V)",80.0,15.0]],"https://contenthub.itwwelding.com/api/public/content/hobart-welding-products/spec-sheet/PIM/2a9f86-stickmate-160-298022.pdf"],["Klutch MIG 140i","/klutch-mig-140i","Not stated by maker",[],"https://www.northerntool.com/products/klutch-mig-140i-flux-cored-mig-welder-inverter-120v-30-140-amp-output-4856738"],["Lincoln Electric Easy-MIG 140","/lincoln-easy-mig-140","90 A @ 20%",[["90 A @ 20%",90.0,20.0]],"https://ch-delivery.lincolnelectric.com/api/public/content/8c643a8e266e47a49c7f2bdccfc429b5"],["Lincoln Electric POWER MIG 211i","/lincoln-power-mig-211i","175 A @ 30% (input voltage not stated by maker)",[["175 A @ 30% (input voltage not stated by maker)",175.0,30.0]],"https://ch-delivery.lincolnelectric.com/api/public/content/206adcc3cf90462a9e7f45bf49bf321b"],["Lincoln Electric POWER MIG 215 MPi","/lincoln-power-mig-215-mpi","215 A @ 30% (input voltage not stated by maker)",[["215 A @ 30% (input voltage not stated by maker)",215.0,30.0]],"https://ch-delivery.lincolnelectric.com/api/public/content/fc24a30abf0d42d8af81476372a4a97a"],["Lincoln Electric POWER MIG 220 AC/DC","/lincoln-power-mig-220-ac-dc","MIG 230 A @ 15%; TIG 210 A @ 20%; stick 200 A @ 15% (240 V)",[["MIG 230 A @ 15%",230.0,15.0],["TIG 210 A @ 20%",210.0,20.0],["stick 200 A @ 15% (240 V)",200.0,15.0]],"https://ch-delivery.lincolnelectric.com/api/public/content/da25c2dcaeca4dc181787284b62c0135"],["Lincoln Electric WELD-PAK 90i FC","/lincoln-weld-pak-90i-fc","90 A @ 30%",[["90 A @ 30%",90.0,30.0]],"https://ch-delivery.lincolnelectric.com/api/public/content/c8ccc29fe85340c081152ffea34e861c"],["Lotos MIG140","/lotos-mig140","Not stated by maker",[],"https://uwelding.com/products/mig140"],["Miller Millermatic 142","/miller-millermatic-142","100 A @ 60%",[["100 A @ 60%",100.0,60.0]],"https://www.millerwelds.com/equipment/welders/mig-gmaw/millermatic-142-mig-welder-m90601"],["Miller Millermatic 211 PRO","/miller-millermatic-211-pro","160 A @ 60% (240 V); 110 A @ 60% (120 V)",[["160 A @ 60% (240 V)",160.0,60.0],["110 A @ 60% (120 V)",110.0,60.0]],"https://contenthub.itwwelding.com/api/public/content/miller-electric-mfg-llc/spec-sheet/PIM/09c6b7-dc12-61.pdf"],["Miller Millermatic 252","/miller-millermatic-252","200 A @ 60%; 250 A @ 40%",[["200 A @ 60%",200.0,60.0],["250 A @ 40%",250.0,40.0]],"https://www.millerwelds.com/equipment/welders/mig-gmaw/millermatic-252-mig-welder-m00218"],["Miller Millermatic 255","/miller-millermatic-255","230 A @ 60%",[["230 A @ 60%",230.0,60.0]],"https://www.millerwelds.com/equipment/welders/mig-gmaw/millermatic-255-mig-welder-m30174"],["PrimeWeld MIG160","/primeweld-mig160","Not stated by maker",[],"https://primeweld.com/products/mig160-flux-core-mig-welder"],["PrimeWeld MIG230 AC/DC Pulse","/primeweld-mig230-ac-dc-pulse","MIG and TIG 148 A @ 60% (220 V); 90 A @ 60% (110 V)",[["MIG and TIG 148 A @ 60% (220 V)",148.0,60.0],["90 A @ 60% (110 V)",90.0,60.0]],"https://primeweld.com/products/mig230-ac-dc-pulse-mig-tig-stick-welder"],["PrimeWeld MIG285","/primeweld-mig285","Not stated by maker",[],"https://primeweld.com/products/primeweld-mig-285"],["PrimeWeld STICK225","/primeweld-stick225","160 A @ 60% (220 V); 120 A @ 60% (110 V)",[["160 A @ 60% (220 V)",160.0,60.0],["120 A @ 60% (110 V)",120.0,60.0]],"https://primeweld.com/products/225st-220v-110v-stick-welder"],["SSimder MIG-140 Pro","/ssimder-mig-140-pro","MIG 140 A @ 60% (220 V)",[["MIG 140 A @ 60% (220 V)",140.0,60.0]],"https://cdn.shopify.com/s/files/1/0584/5997/9926/files/mig-140-pro-operation-manual.pdf?v=1788173735"],["SSimder MIG-140S","/ssimder-mig-140s","Not stated by maker",[],"https://www.ssimder.com/products/ssimder-mig-140-gasless-3-in-1-pulse-mig-welder"],["SSimder MIG-250","/ssimder-mig-250","MIG 160 A @ 60% (220 V); 140 A @ 60% (110 V)",[["MIG 160 A @ 60% (220 V)",160.0,60.0],["140 A @ 60% (110 V)",140.0,60.0]],"https://cdn.shopify.com/s/files/1/0584/5997/9926/files/mig-250-operation-manual.pdf?v=1788173694"],["SSimder SD-4050 Pro","/ssimder-sd-4050-pro","MIG 200 A @ 60% (220 V); 155 A @ 60% (110 V)",[["MIG 200 A @ 60% (220 V)",200.0,60.0],["155 A @ 60% (110 V)",155.0,60.0]],"https://cdn.shopify.com/s/files/1/0584/5997/9926/files/sd-4050-pro-2026-operation-manual.pdf?v=1788173617"],["SSimder TIG-250AC","/ssimder-tig-250ac","Not stated by maker",[],"https://www.ssimder.com/pages/product-dimensions-tig-250ac"],["Weldpro MIG155GSV","/weldpro-mig155gsv","155 A @ 30% (input voltage not stated by maker)",[["155 A @ 30% (input voltage not stated by maker)",155.0,30.0]],"https://www.weldpro.com/l13002-mig155gsv-migstick-30-155a-115230v"],["YesWelder ARC-205DS PRO","/yeswelder-arc-205ds-pro","Stick 205 A @ 60% (220 V); 145 A @ 60% (110 V)",[["Stick 205 A @ 60% (220 V)",205.0,60.0],["145 A @ 60% (110 V)",145.0,60.0]],"https://yeswelder.com/products/arc-welder-205a"],["YesWelder FIRSTESS DP200","/yeswelder-firstess-dp200","MIG 130 A @ 60% (240 V); 78 A @ 60% (120 V)",[["MIG 130 A @ 60% (240 V)",130.0,60.0],["78 A @ 60% (120 V)",78.0,60.0]],"https://yeswelder.com/products/dual-pulse-welder-dp200"],["YesWelder FIRSTESS MP200 PRO","/yeswelder-firstess-mp200-pro","130 A @ 60% (240 V); 98 A @ 60% (120 V)",[["130 A @ 60% (240 V)",130.0,60.0],["98 A @ 60% (120 V)",98.0,60.0]],"https://yeswelder.com/products/firstess-mp200"],["YesWelder FLUX-135PRO","/yeswelder-flux-135pro","135 A @ 60% (110 V)",[["135 A @ 60% (110 V)",135.0,60.0]],"https://yeswelder.com/products/gasless-mig-welder-135a"],["YesWelder MIG-205DS PRO","/yeswelder-mig-205ds-pro","MIG 205 A @ 60% (220 V); 160 A @ 60% (110 V)",[["MIG 205 A @ 60% (220 V)",205.0,60.0],["160 A @ 60% (110 V)",160.0,60.0]],"https://yeswelder.com/products/mig-welder-mig205"],["YesWelder YWM-160","/yeswelder-ywm-160","MIG 160 A @ 60% (220 V); 120 A @ 60% (110 V)",[["MIG 160 A @ 60% (220 V)",160.0,60.0],["120 A @ 60% (110 V)",120.0,60.0]],"https://yeswelder.com/products/multi-process-mig-welder-ywm-160"]];   // [title, url, maker words, [[segment, amps, pct], ...], spec source url]

  function num(v) {
    if (v === null || v === undefined) return null;
    var s = String(v).replace(/[%\s,]/g, '').replace(/a$/i, '');
    if (s === '') return null;
    var n = Number(s); return isFinite(n) ? n : NaN;
  }
  function calc(pct, period) {
    var p = num(pct), t = num(period);
    if (p === null) return { error: 'Enter a duty cycle percent.' };
    if (isNaN(p) || p <= 0 || p > 100) return { error: 'Enter a duty cycle between 1 and 100%.' };
    if (t === null) t = 10;
    if (isNaN(t) || t <= 0 || t > 60) return { error: 'Enter a rating period between 1 and 60 minutes.' };
    var on = Math.round(p / 100 * t * 60), total = Math.round(t * 60);
    return { pct: p, period: t, onSec: on, offSec: total - on };
  }
  function dur(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    if (m && s) return m + ' min ' + s + ' s';
    if (m) return m + ' min';
    return s + ' s';
  }
  function per(t) { return (Math.round(t * 100) / 100) + '-minute'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sentence(r) {
    return '<strong>' + dur(r.onSec) + ' welding</strong>, then ' + dur(r.offSec) + ' off, in each ' + per(r.period) + ' period';
  }
  function bar(r) {
    var w = Math.max(0, Math.min(100, r.pct));
    return '<div class="wdc-bar" aria-hidden="true"><span style="width:' + w + '%"></span></div>';
  }
  function card(label, r) {
    return '<div class="wdc-r"><p class="wdc-rl">' + esc(label) + '</p><p class="wdc-rv">' + sentence(r) + '</p>' + bar(r) + '</div>';
  }

  function mount(el) {
    if (el.getAttribute('data-ready')) return; el.setAttribute('data-ready', '1');
    var id = 'wdc' + Math.random().toString(36).slice(2, 7);
    var opts = '<option value="">Choose a welder</option>';
    M.forEach(function (m, i) { opts += '<option value="' + i + '">' + esc(m[0]) + '</option>'; });
    el.innerHTML =
      '<form class="wdc" novalidate>' +
      '<h2 class="wdc-t">Minutes on and off, from the maker’s rating</h2>' +
      '<p class="wdc-sub">Pick a welder to see each duty-cycle rating its maker states, as minutes on and off. Or type a rating from a spec sheet.</p>' +
      '<div class="wdc-grid">' +
      '<label class="wdc-f wdc-wide" for="' + id + 'm"><span class="wdc-l">Welder</span><select id="' + id + 'm" name="m">' + opts + '</select></label>' +
      '<label class="wdc-f" for="' + id + 'p"><span class="wdc-l">Or type a duty cycle (%)</span><input id="' + id + 'p" name="p" inputmode="decimal" autocomplete="off" placeholder="e.g. 60"></label>' +
      '<label class="wdc-f" for="' + id + 'a"><span class="wdc-l">At output (A), optional</span><input id="' + id + 'a" name="a" inputmode="decimal" autocomplete="off" placeholder="e.g. 130"></label>' +
      '<label class="wdc-f" for="' + id + 't"><span class="wdc-l">Rating period (minutes)</span><input id="' + id + 't" name="t" inputmode="decimal" autocomplete="off" value="10"><span class="wdc-h">Check the maker’s manual for the period it uses. 10 is filled in to start.</span></label>' +
      '</div>' +
      '<div class="wdc-out" aria-live="polite"></div>' +
      '<p class="wdc-how">Minutes welding = duty cycle % × the rating period. For example, 60% of 10 minutes is 6 minutes.</p>' +
      '<p class="wdc-note">We show only the ratings the maker states, at the output the maker names. We don’t estimate other outputs. Nothing you pick or type leaves this page.</p>' +
      '</form>';
    var f = el.querySelector('form'), out = el.querySelector('.wdc-out');
    function upd(src) {
      var e = f.elements, t = e.t.value;
      if (src === 'm' && e.m.value !== '') { e.p.value = ''; e.a.value = ''; }
      if ((src === 'p' || src === 'a') && e.p.value !== '') e.m.value = '';
      if (e.m.value !== '') {
        var m = M[+e.m.value], h = '<p class="wdc-src">The maker states: <q>' + esc(m[2]) + '</q></p>';
        if (!m[3].length) {
          h += '<p class="wdc-prompt">The maker doesn’t state a duty cycle for this welder, so there’s nothing to work out.</p>';
        } else {
          var cs = '';
          for (var i = 0; i < m[3].length; i++) {
            var r = calc(m[3][i][2], t);
            if (r.error) { cs = null; h = '<p class="wdc-prompt">' + r.error + '</p>'; break; }
            cs += card(m[3][i][0], r);
          }
          if (cs !== null) h += '<div class="wdc-rs">' + cs + '</div>';
        }
        h += '<p class="wdc-links"><a href="' + esc(m[1]) + '">' + esc(m[0]) + ' listing</a>' +
          (m[4] ? '<a href="' + esc(m[4]) + '" rel="nofollow noopener" target="_blank">Maker’s spec page</a>' : '') + '</p>';
        out.innerHTML = h; return;
      }
      if (e.p.value === '') { out.innerHTML = '<p class="wdc-prompt">Pick a welder or type a duty cycle to see the minutes.</p>'; return; }
      var r2 = calc(e.p.value, t);
      if (r2.error) { out.innerHTML = '<p class="wdc-prompt">' + r2.error + '</p>'; return; }
      var a = num(e.a.value);
      if (a !== null && (isNaN(a) || a <= 0 || a > 1000)) { out.innerHTML = '<p class="wdc-prompt">Enter the output in amps, or leave it empty.</p>'; return; }
      var label = (a !== null ? a + ' A @ ' : '') + r2.pct + '%';
      out.innerHTML = card(label, r2) + (a !== null ? '<p class="wdc-h">This applies at ' + a + ' A only, the output the rating names.</p>' : '');
    }
    f.addEventListener('input', function (ev) { upd(ev.target.name); });
    f.addEventListener('change', function (ev) { upd(ev.target.name); });
    f.addEventListener('submit', function (ev) { ev.preventDefault(); });
    var q = (location.search.match(/[?&]welder=([a-z0-9-]+)/) || [])[1];
    if (q) M.forEach(function (m, i) { if (m[1] === '/' + q) f.elements.m.value = String(i); });
    upd(f.elements.m.value !== '' ? 'm' : '');
  }
  function scan() {
    var els = document.querySelectorAll('[data-tool="duty-cycle"],.wiw-tool-duty-cycle');
    for (var i = 0; i < els.length; i++) mount(els[i]);
  }
  window.WIWDutyCycle = { calc: calc, dur: dur, machines: M, scan: scan };
  (window.WIWTools = window.WIWTools || {})['duty-cycle'] = { scan: scan };
  scan();
})();
