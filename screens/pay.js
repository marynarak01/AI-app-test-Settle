/* ════════════════════════════════════════════════════════════════════════
   PAY FLOW — apt detail, pay method (full-width cards), processing, success
   Mark-as-cash per person. Recurring share-first.
   ════════════════════════════════════════════════════════════════════════ */

SCREENS['s-apt-detail'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-home">${icon('back')}</button>
  <span class="nav-title">Apartment — Kyiv</span>
  <button class="nav-icon-btn" data-go="s-group-settings">${icon('dots')}</button>
</div>

<div class="scroll">
  <div style="padding:8px 24px 18px">
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:18px">
      <div class="av av-sq av-xl" style="background:var(--t-blue-bg);color:var(--t-blue);width:64px;height:64px">${icon('building')}</div>
      <div>
        <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.06em;text-transform:uppercase;font-weight:500;margin-bottom:4px">Household · 4 members · monthly</div>
        <div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;color:var(--ink)">Apartment — Kyiv</div>
      </div>
    </div>

    <!-- "You owe" hero with strong CTA -->
    <div style="background:var(--surface);border-radius:18px;padding:18px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px">
        <div>
          <div style="font-size:11px;color:var(--neg);letter-spacing:0.06em;text-transform:uppercase;font-weight:600;margin-bottom:6px">You owe Tom</div>
          <div class="num" style="font-size:36px;font-weight:600;letter-spacing:-0.03em;color:var(--ink);line-height:1">$320.00</div>
          <div style="font-size:12px;color:var(--ink-3);margin-top:6px">November rent share</div>
        </div>
        <div style="display:inline-flex;align-items:center;gap:5px;background:var(--neg-tint);color:var(--neg);font-size:10px;font-weight:600;padding:5px 9px;border-radius:100px">
          ${icon('clock')} Due in 3 days
        </div>
      </div>
      <button class="btn btn-primary" data-go="s-pay-select">Pay $320 now</button>
    </div>
  </div>

  <!-- Members — subtle paid/unpaid distinction (no "all settled" subtitle) -->
  <div class="sec">
    <span>Members · 4</span>
  </div>
  <div class="card">
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name">Maya (you)</div>
        <div class="split-sub">Owes for November</div>
      </div>
      <div class="split-right">
        <div class="amt amt-neg num">−$320</div>
      </div>
    </div>
    <div class="split-row is-unpaid">
      <div class="av" style="background:var(--t-amber-bg);color:var(--t-amber)">T</div>
      <div class="split-info">
        <div class="split-name">Tom Smith</div>
        <div class="split-sub">Paid landlord · collecting from group</div>
      </div>
      <div class="split-right">
        <div class="amt amt-pos num">+$960</div>
      </div>
    </div>
    <div class="split-row is-paid">
      <div class="av" style="background:var(--t-violet-bg);color:var(--t-violet)">S</div>
      <div class="split-info">
        <div class="split-name">Sasha Smith</div>
        <div class="split-sub">Settled 4 days ago</div>
      </div>
      <div class="split-right">
        <span class="pill pill-pos">${icon('check')} settled</span>
      </div>
    </div>
    <div class="split-row is-unpaid">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">D</div>
      <div class="split-info">
        <div class="split-name">Dima Smith</div>
        <div class="split-sub">Owes for November</div>
        <button class="mark-paid" style="margin-top:6px" data-go="s-settle-cash-person">
          ${icon('handshake')} Mark Dima as paid
        </button>
      </div>
      <div class="split-right">
        <div class="amt amt-neg num">−$320</div>
      </div>
    </div>
  </div>

  <!-- Recurring banner -->
  <div class="banner" style="margin-top:12px">
    <div class="banner-icon" style="background:var(--info-tint);color:var(--info)">${icon('repeat')}</div>
    <div class="banner-body-wrap">
      <div class="banner-title">Renews on the 1st of every month</div>
      <div class="banner-body">$1,280 split 4 ways — $320 each. Edit the schedule in group settings.</div>
      <div class="banner-cta" data-go="s-recurring">
        <span>View schedule</span>
        ${icon('arrowR')}
      </div>
    </div>
  </div>

  <div class="sec">
    <span>Recent</span>
    <span class="sec-action">Past 12 months</span>
  </div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('home2')}</div>
      <div class="row-text">
        <div class="row-title">Rent — November</div>
        <div class="row-sub">Tom paid · 1 November</div>
      </div>
      <div class="row-right">
        <div class="amt num">$1,280</div>
        <span class="pill pill-warn">2 pending</span>
      </div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('bolt')}</div>
      <div class="row-text">
        <div class="row-title">Electricity — October</div>
        <div class="row-sub">Sasha paid · 28 October</div>
      </div>
      <div class="row-right">
        <div class="amt num">$84</div>
        <span class="pill pill-mute">settled</span>
      </div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('globe')}</div>
      <div class="row-text">
        <div class="row-title">Internet — November</div>
        <div class="row-sub">Tom paid · 5 November</div>
      </div>
      <div class="row-right">
        <div class="amt num">$120</div>
        <span class="pill pill-mute">settled</span>
      </div>
    </div>
  </div>

  <div class="sp80"></div>
</div>
${tabbar('groups')}
`;


/* ─────────────────────────────────────────────────────────────────────
   PAY METHOD — full-width cards, refined
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-pay-select'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-apt-detail">${icon('back')}</button>
  <span class="nav-title">Pay Tom</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <div style="padding:8px 24px 22px;text-align:center">
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:10px">Paying Tom</div>
    <div style="font-size:14px;color:var(--ink-2);margin-bottom:16px">For Apartment — Kyiv · November</div>
    <div class="num" style="font-size:54px;font-weight:600;letter-spacing:-0.04em;line-height:1">$320.00</div>
    <button style="display:inline-flex;align-items:center;gap:5px;margin-top:14px;background:var(--surface);padding:6px 12px;border-radius:100px;font-size:12px;color:var(--ink-2);font-family:inherit">
      ${icon('edit')} Adjust amount
    </button>
  </div>

  <div class="sec"><span>Payment method</span></div>

  <div class="pay-card-list">
    <button class="pay-card selected">
      <div class="pay-card-icon" style="background:#000;color:#fff">${icon('apple')}</div>
      <div class="pay-card-info">
        <div class="pay-card-name">Apple Pay</div>
        <div class="pay-card-sub">Recommended · ·· 4892</div>
      </div>
      <div class="pay-check checked">${icon('check')}</div>
    </button>

    <button class="pay-card">
      <div class="pay-card-icon">${icon('card')}</div>
      <div class="pay-card-info">
        <div class="pay-card-name">Visa ·· 1234</div>
        <div class="pay-card-sub">Default card</div>
      </div>
      <div class="pay-check"></div>
    </button>

    <button class="pay-card">
      <div class="pay-card-icon">${icon('bank')}</div>
      <div class="pay-card-info">
        <div class="pay-card-name">Bank transfer</div>
        <div class="pay-card-sub">1 – 2 business days · no fee</div>
      </div>
      <div class="pay-check"></div>
    </button>
  </div>

  <div class="sec"><span>Or</span></div>

  <div class="pay-card-list">
    <button class="pay-card" data-go="s-settle-cash">
      <div class="pay-card-icon">${icon('cash')}</div>
      <div class="pay-card-info">
        <div class="pay-card-name">Paid outside Settle</div>
        <div class="pay-card-sub">Mark as settled — cash, transfer, etc.</div>
      </div>
      ${icon('chevR')}
    </button>
  </div>

  <div class="notice" style="margin-top:8px">
    ${icon('shield')} Bank-grade encryption. Settle never stores your card details.
  </div>

  <div style="margin:8px 16px 12px;background:var(--surface);border-radius:14px;padding:14px 16px">
    <div class="meta-row" style="padding:5px 0;min-height:0;border:none">
      <span class="meta-key">Amount</span>
      <span class="meta-val num">$320.00</span>
    </div>
    <div class="meta-row" style="padding:5px 0;min-height:0;border:none">
      <span class="meta-key">Settle fee</span>
      <span class="meta-val" style="color:var(--pos)">Free</span>
    </div>
    <div class="meta-row" style="padding:8px 0 0;min-height:0;border-top:1px dashed var(--hairline);margin-top:6px">
      <span style="font-size:14px;color:var(--ink);font-weight:500">Total</span>
      <span class="meta-val num" style="font-size:16px;font-weight:600">$320.00</span>
    </div>
  </div>

  <div class="sp32"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-pay-processing">
    Pay $320 with Apple Pay
  </button>
</div>
`;


SCREENS['s-pay-processing'] = `
${sbar()}
<div class="success-wrap">
  <div class="spinner" style="margin-bottom:28px"></div>
  <div class="success-title">Processing payment</div>
  <div class="success-sub">
    Sending $320 to Tom. Authenticating with your bank — this typically takes a few seconds.
  </div>
  <div style="display:flex;align-items:center;gap:8px;background:var(--surface);padding:10px 16px;border-radius:100px;font-size:13px;color:var(--ink-2)">
    ${icon('lock')} Secured by Apple Pay
  </div>
</div>
`;


SCREENS['s-pay-success'] = `
${sbar()}
<div class="success-wrap">
  <div class="success-icon pop">${icon('check')}</div>
  <div class="success-title">Payment complete</div>
  <div class="success-sub">November rent has been settled. Tom will be notified.</div>

  <div style="margin:0 0 24px;background:var(--surface);border-radius:18px;overflow:hidden;width:100%;max-width:320px">
    <div style="padding:16px 18px 12px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.08em;font-weight:500">Receipt</span>
        <span class="num" style="font-size:11px;color:var(--ink-3)">#SET-04821</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">From</span><span class="meta-val">Maya (you)</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">To</span><span class="meta-val">Tom Smith</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">For</span><span class="meta-val">Rent · November</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">Via</span><span class="meta-val">Apple Pay</span>
      </div>
    </div>
    <div style="padding:14px 18px;background:rgba(255,255,255,0.02);display:flex;justify-content:space-between;align-items:center;border-top:1px dashed var(--hairline)">
      <span style="font-size:13px;color:var(--ink-3)">Paid</span>
      <span class="num" style="font-size:22px;font-weight:600;color:var(--ink)">$320.00</span>
    </div>
  </div>

  <button class="btn btn-primary" style="max-width:320px" data-go="s-apt-detail">Back to group</button>
  <div class="sp12"></div>
  <button class="btn-text" data-go="s-home" style="color:var(--ink-3)">Return home</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   MARK AS CASH — clearer context: "How did Dima pay you $320?"
   Per-person flow: answers HOW it was paid for a specific person.
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-settle-cash'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-apt-detail">${icon('close')}</button>
  <span class="nav-title">Mark as paid</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <!-- Clear context: who, what, what we're doing -->
  <div style="padding:16px 24px 20px;text-align:center">
    <div class="av av-xl" style="background:var(--t-amber-bg);color:var(--t-amber);margin:0 auto 14px">T</div>
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:6px">How did you pay Tom?</div>
    <div class="num" style="font-size:42px;font-weight:600;letter-spacing:-0.04em;line-height:1">$320.00</div>
    <div style="font-size:13px;color:var(--ink-3);margin-top:10px">For Apartment — Kyiv · November</div>
  </div>

  <!-- Method choices, edge-to-edge feel -->
  <div class="sec"><span>Method</span></div>
  <div style="padding:0 16px 8px;display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <button onclick="this.parentElement.querySelectorAll('button').forEach(b=>{b.style.background='var(--surface)';b.style.border='1.5px solid transparent'});this.style.background='var(--surface-2)';this.style.border='1.5px solid var(--accent)'"
            style="background:var(--surface-2);border:1.5px solid var(--accent);border-radius:14px;padding:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:var(--ink);font-family:inherit;cursor:pointer">
      <div style="width:32px;height:32px;border-radius:10px;background:var(--surface-3);color:var(--ink);display:flex;align-items:center;justify-content:center">${icon('cash')}</div>
      <div style="text-align:left">
        <div style="font-size:14px;font-weight:600">Cash</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:2px">In person</div>
      </div>
    </button>
    <button onclick="this.parentElement.querySelectorAll('button').forEach(b=>{b.style.background='var(--surface)';b.style.border='1.5px solid transparent'});this.style.background='var(--surface-2)';this.style.border='1.5px solid var(--accent)'"
            style="background:var(--surface);border-radius:14px;padding:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:var(--ink);font-family:inherit;cursor:pointer">
      <div style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.05);color:var(--ink-2);display:flex;align-items:center;justify-content:center">${icon('bank')}</div>
      <div style="text-align:left">
        <div style="font-size:14px;font-weight:600">Bank transfer</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:2px">Outside Settle</div>
      </div>
    </button>
    <button onclick="this.parentElement.querySelectorAll('button').forEach(b=>{b.style.background='var(--surface)';b.style.border='1.5px solid transparent'});this.style.background='var(--surface-2)';this.style.border='1.5px solid var(--accent)'"
            style="background:var(--surface);border-radius:14px;padding:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:var(--ink);font-family:inherit;cursor:pointer">
      <div style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.05);color:var(--ink-2);display:flex;align-items:center;justify-content:center">${icon('phone')}</div>
      <div style="text-align:left">
        <div style="font-size:14px;font-weight:600">Another app</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:2px">Monobank, Privat, etc.</div>
      </div>
    </button>
    <button onclick="this.parentElement.querySelectorAll('button').forEach(b=>{b.style.background='var(--surface)';b.style.border='1.5px solid transparent'});this.style.background='var(--surface-2)';this.style.border='1.5px solid var(--accent)'"
            style="background:var(--surface);border-radius:14px;padding:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:var(--ink);font-family:inherit;cursor:pointer">
      <div style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.05);color:var(--ink-2);display:flex;align-items:center;justify-content:center">${icon('handshake')}</div>
      <div style="text-align:left">
        <div style="font-size:14px;font-weight:600">Forgiven</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:2px">Cancel the balance</div>
      </div>
    </button>
  </div>

  <div class="sec"><span>When</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('calendar')}</div>
      <div class="row-text">
        <div class="row-title">Date</div>
      </div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Today, 12 November</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sec"><span>Note · optional</span></div>
  <div style="padding:0 16px">
    <textarea class="field" placeholder="Add a note for your records…" rows="3" style="resize:none;min-height:72px;font-family:inherit"></textarea>
  </div>

  <div class="banner" style="margin-top:6px">
    <div class="banner-icon" style="background:var(--surface-3);color:var(--ink)">${icon('send')}</div>
    <div class="banner-body-wrap">
      <div class="banner-title">Tom will be notified</div>
      <div class="banner-body">"Maya marked $320 as paid in cash." Tom can confirm or dispute.</div>
    </div>
  </div>

  <div class="sp80"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-settle-cash-done">Mark as settled in cash</button>
</div>
`;


/* Variant — entering from a specific member row in apt-detail (Dima)
   Shows "How did Dima pay you?" framing */
SCREENS['s-settle-cash-person'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-apt-detail">${icon('close')}</button>
  <span class="nav-title">Mark Dima as paid</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <div style="padding:16px 24px 20px;text-align:center">
    <div class="av av-xl" style="background:var(--t-blue-bg);color:var(--t-blue);margin:0 auto 14px">D</div>
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:6px">How did Dima pay you?</div>
    <div class="num" style="font-size:42px;font-weight:600;letter-spacing:-0.04em;line-height:1">$320.00</div>
    <div style="font-size:13px;color:var(--ink-3);margin-top:10px">For Apartment — Kyiv · November</div>
  </div>

  <div class="sec"><span>Method</span></div>
  <div style="padding:0 16px 8px;display:grid;grid-template-columns:1fr 1fr;gap:8px">
    ${[
      {ic:'cash',     lbl:'Cash',          sub:'In person',           sel:true,  color:'accent'},
      {ic:'bank',     lbl:'Bank transfer', sub:'Outside Settle',      sel:false, color:'ink-2'},
      {ic:'phone',    lbl:'Another app',   sub:'Monobank, Privat',    sel:false, color:'ink-2'},
      {ic:'handshake',lbl:'Forgiven',      sub:'Cancel the balance',  sel:false, color:'ink-2'},
    ].map(o=>`
      <button onclick="this.parentElement.querySelectorAll('button').forEach(b=>{b.style.background='var(--surface)';b.style.border='1.5px solid transparent'});this.style.background='var(--surface-2)';this.style.border='1.5px solid var(--accent)'"
              style="background:${o.sel?'var(--surface-2)':'var(--surface)'};border:1.5px solid ${o.sel?'var(--accent)':'transparent'};border-radius:14px;padding:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:var(--ink);font-family:inherit;cursor:pointer">
        <div style="width:32px;height:32px;border-radius:10px;background:${o.color==='accent'?'var(--accent-tint)':'rgba(255,255,255,0.05)'};color:var(--${o.color});display:flex;align-items:center;justify-content:center">${icon(o.ic)}</div>
        <div style="text-align:left">
          <div style="font-size:14px;font-weight:600">${o.lbl}</div>
          <div style="font-size:11px;color:var(--ink-3);margin-top:2px">${o.sub}</div>
        </div>
      </button>
    `).join('')}
  </div>

  <div class="sec"><span>When</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('calendar')}</div>
      <div class="row-text"><div class="row-title">Date</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Today, 12 November</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="banner" style="margin-top:6px">
    <div class="banner-icon" style="background:var(--surface-3);color:var(--ink)">${icon('send')}</div>
    <div class="banner-body-wrap">
      <div class="banner-title">Dima will be notified</div>
      <div class="banner-body">Dima will see "Maya marked $320 as paid in cash." They can confirm or dispute.</div>
    </div>
  </div>

  <div class="sp80"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-settle-cash-done">Mark as settled in cash</button>
</div>
`;


/* Outcome screen for mark-as-cash */
SCREENS['s-settle-cash-done'] = `
${sbar()}
<div class="success-wrap">
  <div class="success-icon pop">${icon('handshake')}</div>
  <div class="success-title">Settled in cash</div>
  <div class="success-sub">Balance updated. Dima will be notified to confirm.</div>

  <div class="card" style="width:100%;max-width:320px;margin:0 0 24px">
    <div class="meta-row">
      <span class="meta-key">Settled</span>
      <span class="meta-val num">$320.00</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Method</span>
      <span class="meta-val">Cash · in person</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">When</span>
      <span class="meta-val">Today, 12 November</span>
    </div>
  </div>

  <button class="btn btn-primary" style="max-width:320px" data-go="s-apt-detail">Back to group</button>
  <div class="sp12"></div>
  <button class="btn-text" data-go="s-home" style="color:var(--ink-3)">Return home</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   RECURRING — Your share primary, full amount secondary
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-recurring'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-apt-detail">${icon('back')}</button>
  <span class="nav-title">Recurring</span>
  <span class="nav-action">Save</span>
</div>

<div class="scroll">
  <!-- Header with status -->
  <div style="padding:14px 24px 4px;text-align:center">
    <div style="display:inline-flex;align-items:center;gap:6px;background:var(--info-tint);color:var(--info);font-size:11px;font-weight:600;padding:5px 11px;border-radius:100px;margin-bottom:14px">
      ${icon('repeat')} Active · monthly
    </div>
    <div style="font-size:18px;font-weight:600;letter-spacing:-0.018em;margin-bottom:4px">Rent</div>
    <div style="font-size:12px;color:var(--ink-3)">Renews on the 1st</div>
  </div>

  <!-- Share-first amount: your share is the primary number, full bill is secondary -->
  <div class="share-first">
    <div class="share-label">Your share each month</div>
    <div class="share-amount num">$320.00</div>
    <div class="share-of">
      from a total of <b>$1,280</b> split 4 ways
    </div>
  </div>

  <div class="sec"><span>Schedule</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('repeat')}</div>
      <div class="row-text"><div class="row-title">Repeat</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Monthly</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('calendar')}</div>
      <div class="row-text"><div class="row-title">On day</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">1st</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('clock')}</div>
      <div class="row-text">
        <div class="row-title">Reminder</div>
        <div class="row-sub">3 days before</div>
      </div>
      <div class="toggle on"></div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('flag')}</div>
      <div class="row-text"><div class="row-title">Ends</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Never</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sec"><span>Next 3 occurrences</span></div>
  <div class="card">
    <div class="row">
      <div style="width:48px;text-align:center">
        <div style="font-size:11px;color:var(--ink-3);text-transform:uppercase;font-weight:500;letter-spacing:0.06em">Dec</div>
        <div class="num" style="font-size:22px;font-weight:600;line-height:1">1</div>
      </div>
      <div class="row-text">
        <div class="row-title">Rent — December</div>
        <div class="row-sub">In 19 days · your share $320</div>
      </div>
      <div class="amt num amt-mute">$1,280</div>
    </div>
    <div class="row" style="opacity:0.7">
      <div style="width:48px;text-align:center">
        <div style="font-size:11px;color:var(--ink-3);text-transform:uppercase;font-weight:500;letter-spacing:0.06em">Jan</div>
        <div class="num" style="font-size:22px;font-weight:600;line-height:1">1</div>
      </div>
      <div class="row-text">
        <div class="row-title">Rent — January</div>
        <div class="row-sub">In 50 days · your share $320</div>
      </div>
      <div class="amt num amt-mute">$1,280</div>
    </div>
    <div class="row" style="opacity:0.5">
      <div style="width:48px;text-align:center">
        <div style="font-size:11px;color:var(--ink-3);text-transform:uppercase;font-weight:500;letter-spacing:0.06em">Feb</div>
        <div class="num" style="font-size:22px;font-weight:600;line-height:1">1</div>
      </div>
      <div class="row-text">
        <div class="row-title">Rent — February</div>
        <div class="row-sub">In 81 days · your share $320</div>
      </div>
      <div class="amt num amt-mute">$1,280</div>
    </div>
  </div>

  <div style="padding:16px;margin-top:8px">
    <button class="btn btn-outline" style="color:var(--neg);border-color:var(--neg-tint)">
      ${icon('close')} Stop recurring
    </button>
  </div>

  <div class="sp32"></div>
</div>
`;
