/**
 * 8장 이후 단원이 함께 쓰는 틀 (units/kit.js)
 * ch8.js · ch9.js · ch10.js 에는 내용만 적고, 화면 모양과 체험 동작은 여기서 만든다.
 * 체험(lab) 종류: pick(상황 고르기) · check(점검표) · sort(분류 문제) · custom(단원 전용)
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  function flow4(uid, nodes, noArrow) {
    var xs = [12, 264, 516, 768];
    var w = 220;
    var arrows = noArrow ? '' : [0, 1, 2].map(function (i) {
      return '<path class="flow-line" d="M ' + (xs[i] + w + 3) + ' 148 L ' + (xs[i + 1] - 3) + ' 148" stroke="var(--blue)" stroke-width="2.5"/>';
    }).join('');
    return '<svg class="diag-svg" viewBox="0 0 1000 300">' + arrows + nodes.map(function (n, i) {
      var x = xs[i];
      var cx = x + w / 2;
      return '<g class="svg-node" onclick="openNodePopup(\'' + uid + '\',' + i + ')">' +
        '<rect x="' + x + '" y="54" width="' + w + '" height="188" rx="3" fill="var(--card)" stroke="var(--blue)" stroke-width="1.6"/>' +
        '<rect x="' + (x + 12) + '" y="72" width="' + (w - 24) + '" height="58" rx="3" fill="var(--blue-soft)"/>' +
        '<text x="' + cx + '" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)">' + W.esc(n[0]) + '</text>' +
        '<text x="' + cx + '" y="117" text-anchor="middle" font-size="11.5" fill="var(--text-2)">' + W.esc(n[1]) + '</text>' +
        '<text x="' + cx + '" y="176" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text-1)">' + W.esc(n[2]) + '</text>' +
        '<text x="' + cx + '" y="203" text-anchor="middle" font-size="12.5" fill="var(--text-2)">' + W.esc(n[3]) + '</text>' +
      '</g>';
    }).join('') + '</svg>';
  }

  function btn(uid, active, label, args) {
    return '<button type="button" class="opt-btn ' + (active ? 'active' : '') + '" onclick="wikiAct(\'' + uid + '\',' + args + ')">' + label + '</button>';
  }
  function card(head, body) {
    return '<div class="lab-card"><div class="lab-head"><span>' + head + '</span></div><div class="lab-body">' + body + '</div></div>';
  }

  var LABS = {
    // opts: [[버튼 글, 결과 제목, 결과 HTML], ...]
    pick: {
      init: function () { return { i: 0 }; },
      handlers: { pick: function (s, wiki, i) { s.i = i; wiki.renderMain(); } },
      html: function (uid, lab, s) {
        var o = lab.opts[s.i];
        return card(lab.ask, '<div class="btn-row">' + lab.opts.map(function (x, i) { return btn(uid, i === s.i, x[0], "'pick'," + i); }).join('') + '</div>') +
          card(o[1], '<div style="font-size:15px;line-height:1.75;">' + o[2] + '</div>');
      }
    },
    // items: [[점검 문장, 안 했을 때 생기는 일], ...]
    check: {
      init: function () { return { on: {} }; },
      handlers: { tick: function (s, wiki, i) { s.on[i] = !s.on[i]; wiki.renderMain(); } },
      html: function (uid, lab, s) {
        var left = lab.items.filter(function (x, i) { return !s.on[i]; });
        return card(lab.ask, lab.items.map(function (x, i) {
          return '<label class="ios-toggle-row"><span>' + x[0] + '</span><input type="checkbox" class="ios-switch" ' + (s.on[i] ? 'checked' : '') + ' onchange="wikiAct(\'' + uid + '\',\'tick\',' + i + ')" /></label>';
        }).join('')) +
        card((lab.items.length - left.length) + ' / ' + lab.items.length + ' 확인', left.length
          ? '<div style="font-size:15px;line-height:1.75;"><strong>남은 항목을 건너뛰면</strong><ul style="margin:8px 0 0;padding-left:20px;">' + left.map(function (x) { return '<li>' + x[1] + '</li>'; }).join('') + '</ul></div>'
          : '<div style="font-size:15px;line-height:1.75;">' + lab.done + '</div>');
      }
    },
    // cats: [분류 이름], items: [[문장, 정답 번호, 이유], ...]
    sort: {
      init: function () { return { n: 0, pick: null, ok: 0 }; },
      handlers: {
        choose: function (s, wiki, c, ans) { if (s.pick === null) { s.pick = c; if (c === ans) s.ok++; } wiki.renderMain(); },
        next: function (s, wiki) { s.n++; s.pick = null; wiki.renderMain(); },
        again: function (s, wiki) { s.n = 0; s.ok = 0; s.pick = null; wiki.renderMain(); }
      },
      html: function (uid, lab, s) {
        if (s.n >= lab.items.length) {
          return card('결과', '<div style="font-size:17px;font-weight:700;">' + lab.items.length + '문제 중 ' + s.ok + '개를 맞혔습니다.</div><div class="btn-row"><button type="button" class="pill-btn primary" onclick="wikiAct(\'' + uid + '\',\'again\')">다시 풀기</button></div>') +
            card('정답 모아 보기', '<table class="cmp-table"><tbody>' + lab.items.map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + lab.cats[x[1]] + '</td></tr>'; }).join('') + '</tbody></table>');
        }
        var q = lab.items[s.n];
        return card(lab.ask + ' (' + (s.n + 1) + ' / ' + lab.items.length + ')',
          '<div style="font-size:17px;font-weight:700;line-height:1.6;">' + q[0] + '</div><div class="btn-row">' +
          lab.cats.map(function (c, i) { return btn(uid, s.pick === i, c, "'choose'," + i + ',' + q[1]); }).join('') + '</div>') +
          card('풀이', s.pick === null
            ? '<div style="font-size:15px;color:var(--text-2);">왼쪽에서 하나를 고르면 이유가 나옵니다.</div>'
            : '<div style="font-size:15px;line-height:1.75;"><strong>' + (s.pick === q[1] ? '맞습니다.' : '정답은 "' + lab.cats[q[1]] + '"입니다.') + '</strong> ' + q[2] + '</div><div class="btn-row"><button type="button" class="pill-btn primary" onclick="wikiAct(\'' + uid + '\',\'next\')">' + (s.n + 1 < lab.items.length ? '다음 문제' : '결과 보기') + '</button></div>');
      }
    }
  };

  W.kitCard = card;
  W.kitBtn = btn;

  W.addUnit = function (id, c) {
    var L = c.lab.type === 'custom' ? c.lab : LABS[c.lab.type];
    W.registerUnit(id, {
      analogy: { text: c.analogy },
      popups: c.nodes.map(function (n, i) { return { step: (c.noArrow ? '' : (i + 1) + '단계 · ') + n[0], title: n[2], desc: n[4], ex: n[5] }; }),
      tools: c.tools.map(function (t) { return { tier: t[0], cat: t[1], name: t[2], badges: t[3], desc: t[4], when: t[5], start: t[6], tip: t[7] || '' }; }),
      initialState: L.init,
      handlers: L.handlers,
      render: function (u, wiki) {
        var s = wiki.getLabState(id);
        return wiki.renderJumpBar('비교와 질문') +
          wiki.renderHeroSection(u, c.headline, c.sub, c.points.map(function (p) { return { k: p[0], v: p[1] }; }), c.terms) +
          '<section id="sec-diagram" class="section-block"><h2 class="sec-title">' + c.diagTitle + '</h2><div class="diag-box"><div class="diag-top"><span style="color:var(--text-2);">' + c.diagSub + '</span></div>' + flow4(id, c.nodes, c.noArrow) + '</div></section>' +
          (c.more || []).map(function (m) {
            return '<section class="section-block"><h2 class="sec-title">' + m.title + '</h2>' + (m.lead ? '<p class="sec-desc">' + m.lead + '</p>' : '') +
              (m.items ? '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:26px 40px;">' + m.items.map(function (x) {
                return '<div style="border-top:1px solid var(--text-1);padding-top:12px;"><h3 style="margin:0 0 6px;font-size:17px;">' + x[0] + '</h3><p style="margin:0;font-size:15px;line-height:1.75;color:var(--text-2);">' + x[1] + '</p></div>';
              }).join('') + '</div>' : '') +
              (m.code ? '<pre class="code-pre">' + wiki.esc(m.code) + '</pre>' : '') +
              (m.note ? '<div class="tip-box" style="margin-top:18px;">' + m.note + '</div>' : '') + '</section>';
          }).join('') +
          '<section id="sec-compare" class="section-block"><h2 class="sec-title">' + c.cmpTitle + '</h2><div class="two-col"><div class="card-panel"><table class="cmp-table"><thead><tr>' +
            c.cmpHead.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
            c.cmpRows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
            '<div class="qa-stack">' + c.qas.map(function (q) { return '<div class="qa-item"><div class="qa-q">' + q[0] + '</div><div class="qa-a">' + q[1] + '</div></div>'; }).join('') + '</div></div></section>' +
          '<section id="sec-lab" class="section-block"><h2 class="sec-title">체험하기</h2><p class="sec-desc">' + c.lab.desc + '</p><div class="lab-grid">' + L.html(id, c.lab, s, wiki) + '</div></section>' +
          '<section id="sec-tools" class="section-block"><h2 class="sec-title">추천 도구와 핵심 요약</h2><div class="tools-grid">' + wiki.renderToolDirectory(id) +
            '<div class="card-panel"><div class="panel-heading"><span>오늘 기억할 것</span></div><ul class="sum-list">' + c.sum.map(function (x, i) { return '<li><span class="sum-num">' + (i + 1) + '</span><span>' + x + '</span></li>'; }).join('') + '</ul>' +
            '<div class="tip-box" style="margin-top:16px;"><strong>확인한 자료 (2026-12)</strong><br/>' + c.refs.map(function (r) { return '<a href="' + r[1] + '" target="_blank" rel="noopener noreferrer" style="color:var(--blue);text-decoration:underline;margin-right:12px;">' + r[0] + '</a>'; }).join('') + '</div></div></div></section>' +
          wiki.renderArticleFooter(u);
      }
    });
  };
})(window.WIKI);
