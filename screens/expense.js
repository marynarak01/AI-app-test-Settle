/* ════════════════════════════════════════════════════════════════════════
   EXPENSE — detail, reminder sent, edit/delete, friend profile
   Professional tone. Rebalanced split-row visual weights.
   ════════════════════════════════════════════════════════════════════════ */

SCREENS['s-expense-detail'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-home">${icon('back')}</button>
  <span class="nav-title">Expense</span>
  <button class="nav-icon-btn" data-go="s-edit-expense">${icon('dots')}</button>
</div>

<div class="scroll">
  <div class="detail-hero">
    <div class="detail-hero-cat">
      ${icon('food')} Food &amp; drink
    </div>
    <div class="detail-hero-title">Dinner at Vapor</div>
    <div class="detail-hero-amount"><span class="cur">$</span>960</div>
    <div class="detail-hero-meta">3 days ago · Tuesday, 12 November · with Alex</div>
  </div>

  <!-- ── Actions row (under dinner details) ── -->
  <div style="padding:0 16px 12px;display:flex;gap:8px">
    <button class="btn btn-tertiary" data-go="s-edit-expense" style="height:46px;font-size:14px;font-weight:600">
      ${icon('edit')} Edit
    </button>
    <button class="btn btn-tertiary" data-go="s-settle-cash" style="height:46px;font-size:14px;font-weight:600">
      ${icon('cash')} Mark as paid
    </button>
  </div>

  <!-- ── Status banner ── -->
  <div class="banner banner-accent">
    <div class="banner-icon">${icon('handshake')}</div>
    <div class="banner-body-wrap">
      <div class="banner-title">Reminder scheduled</div>
      <div class="banner-body">Alex was last reminded 2 days ago. Next automated reminder: Friday.</div>
      <div class="banner-cta" data-go="s-reminder-sent">
        <span>Send a reminder now</span>
        ${icon('arrowR')}
      </div>
    </div>
  </div>

  <!-- ── Split breakdown — rebalanced visual weight ── -->
  <div class="sec"><span>Split breakdown</span></div>
  <div class="card">
    <!-- Maya row: equal weight to Alex row -->
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name" style="color:var(--ink)">Maya <span style="font-size:12px;color:var(--ink-3);font-weight:400">(you)</span></div>
        <div class="split-sub" style="color:var(--ink-2);font-weight:500">Paid for everyone · $960.00</div>
      </div>
      <div class="split-right">
        <div class="amt num" style="color:var(--ink)">$480.00</div>
        <span class="pill pill-mute">your share</span>
      </div>
    </div>
    <!-- Alex row: equal weight -->
    <div class="split-row">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
      <div class="split-info">
        <div class="split-name" style="color:var(--ink)">Alex Smith</div>
        <div class="split-sub">Owes you · reminded 2 days ago</div>
      </div>
      <div class="split-right">
        <div class="amt num" style="color:var(--ink)">$480.00</div>
        <span class="pill pill-warn">${icon('clock')} pending</span>
      </div>
    </div>
  </div>

  <!-- ── Receipt-style meta ── -->
  <div style="margin:12px 16px 12px;background:var(--surface);border-radius:16px;padding:0;overflow:hidden">
    <div style="padding:14px 16px 12px;border-bottom:1px dashed var(--hairline)">
      <div style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.08em;font-weight:500;margin-bottom:10px">Details</div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">Paid by</span>
        <span class="meta-val">Maya (you)</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">Split</span>
        <span class="meta-val">Equally between 2</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">Each share</span>
        <span class="meta-val num">$480.00</span>
      </div>
      <div class="meta-row" style="padding:6px 0;min-height:0">
        <span class="meta-key">Added</span>
        <span class="meta-val">12 Nov, 9:14 PM</span>
      </div>
    </div>
    <div style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
      <span style="font-size:13px;color:var(--ink-3)">Total</span>
      <span class="amt num" style="font-size:18px">$960.00</span>
    </div>
  </div>

  <!-- ── Actions row ── -->

  <div class="sp64"></div>
  <div class="sp32"></div>
</div>
${tabbar('home')}
`;


SCREENS['s-reminder-sent'] = `
${sbar()}
<div class="success-wrap">
  <div class="success-icon pop">${icon('send')}</div>
  <div class="success-title">Reminder sent</div>
  <div class="success-sub">
    A reminder has been sent to Alex via SMS. You'll be notified once payment is received.
  </div>

  <div class="card" style="width:100%;max-width:320px;margin:0 0 24px">
    <div class="meta-row">
      <span class="meta-key">Reminder</span>
      <span class="meta-val">2 of 3</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Next automatic</span>
      <span class="meta-val">Friday</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Tone</span>
      <span class="meta-val">Friendly · default</span>
    </div>
  </div>

  <button class="btn btn-primary" style="max-width:320px" data-go="s-expense-detail">Back to expense</button>
  <div class="sp12"></div>
  <button class="btn-text" data-go="s-home" style="color:var(--ink-3)">Return home</button>
</div>
`;


SCREENS['s-edit-expense'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-expense-detail">${icon('close')}</button>
  <span class="nav-title">Edit expense</span>
  <span class="nav-action" data-go="s-expense-detail" style="color:var(--ink)">Save</span>
</div>

<div class="scroll">
  <div style="padding:8px 24px 18px;text-align:center">
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:8px">Amount</div>
    <div class="amt-display-num num" style="font-size:54px;justify-content:center"><span class="cur">$</span>960</div>
    <div style="font-size:12px;color:var(--ink-3);margin-top:8px">Tap to change</div>
  </div>

  <div class="sec"><span>Details</span></div>
  <div class="card">
    <div class="row">
      <div class="row-text"><div class="row-title">Name</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Dinner at Vapor</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="row-text"><div class="row-title">Date</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">12 November 2025</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="row-text"><div class="row-title">Group</div></div>
      <div style="font-size:14px;color:var(--ink-3);font-weight:500">None</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sec"><span>Split</span></div>
  <div class="card">
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name">Maya <span style="font-size:12px;color:var(--ink-3);font-weight:400">paid</span></div>
      </div>
      <div class="split-right">
        <div style="display:flex;align-items:center;gap:8px;background:var(--bg-2);border-radius:10px;padding:6px 10px">
          <span style="font-size:12px;color:var(--ink-3)">$</span>
          <input type="text" value="480.00" style="background:transparent;border:none;outline:none;color:var(--ink);font-size:14px;font-weight:600;width:60px;text-align:right;font-variant-numeric:tabular-nums">
        </div>
      </div>
    </div>
    <div class="split-row">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
      <div class="split-info">
        <div class="split-name">Alex Smith</div>
      </div>
      <div class="split-right">
        <div style="display:flex;align-items:center;gap:8px;background:var(--bg-2);border-radius:10px;padding:6px 10px">
          <span style="font-size:12px;color:var(--ink-3)">$</span>
          <input type="text" value="480.00" style="background:transparent;border:none;outline:none;color:var(--ink);font-size:14px;font-weight:600;width:60px;text-align:right;font-variant-numeric:tabular-nums">
        </div>
      </div>
    </div>
  </div>

  <div style="padding:16px;margin-top:8px">
    <button class="btn btn-outline" style="color:var(--neg);border-color:var(--neg-tint)" onclick="document.getElementById('delete-sheet').style.display='flex'">
      ${icon('trash')} Delete expense
    </button>
  </div>

  <div class="sp32"></div>
</div>

<!-- ── Delete confirmation sheet ── -->
<div class="sheet-overlay" id="delete-sheet" style="display:none">
  <div class="sheet">
    <div class="sheet-handle"></div>
    <div class="sheet-hdr">
      <span style="min-width:60px"></span>
      <span class="sheet-title">Delete expense</span>
      <button class="sheet-close" onclick="document.getElementById('delete-sheet').style.display='none'">Cancel</button>
    </div>
    <div class="confirm-body">
      <div style="width:56px;height:56px;border-radius:50%;background:var(--neg-tint);color:var(--neg);display:flex;align-items:center;justify-content:center;margin:8px auto 16px">${icon('trash')}</div>
      <div class="confirm-title" style="text-align:center">Delete "Dinner at Vapor"?</div>
      <div class="confirm-sub" style="text-align:center;margin-bottom:24px">Alex will be notified that the $480 balance has been cancelled. This action cannot be undone.</div>
      <button class="btn btn-neg" data-go="s-home">${icon('trash')} Delete</button>
      <div class="sp8"></div>
      <button class="btn btn-tertiary" onclick="document.getElementById('delete-sheet').style.display='none'">Keep expense</button>
      <div class="sp24"></div>
    </div>
  </div>
</div>
`;


SCREENS['s-friend-alex'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-home">${icon('back')}</button>
  <span class="nav-title">Friend</span>
  <button class="nav-icon-btn">${icon('dots')}</button>
</div>

<div class="scroll">
  <div style="padding:8px 24px 24px;text-align:center">
    <div class="av av-xl" style="background:var(--t-blue-bg);color:var(--t-blue);margin:0 auto 16px">A</div>
    <div style="font-size:22px;font-weight:600;letter-spacing:-0.025em">Alex Smith</div>
    <div style="font-size:13px;color:var(--ink-3);margin-top:6px">+380 99 555 1234 · Connected August 2024</div>

    <div style="background:var(--surface);border-radius:18px;padding:18px;margin-top:22px;display:flex;justify-content:space-between;align-items:center;text-align:left">
      <div>
        <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.06em;text-transform:uppercase;font-weight:500;margin-bottom:6px">Alex owes you</div>
        <div class="num" style="font-size:32px;font-weight:600;letter-spacing:-0.03em;color:var(--pos);line-height:1">$480.00</div>
      </div>
      <button class="btn btn-primary" style="width:auto;padding:0 16px;height:42px;font-size:14px" data-go="s-reminder-sent">
        ${icon('send')} Remind
      </button>
    </div>

    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="btn btn-tertiary" style="height:44px;font-size:13px;font-weight:600">${icon('message')} Message</button>
      <button class="btn btn-tertiary" style="height:44px;font-size:13px;font-weight:600">${icon('phone')} Call</button>
      <button class="btn btn-tertiary" style="height:44px;font-size:13px;font-weight:600">${icon('handshake')} Settle</button>
    </div>
  </div>

  <div class="sec">
    <span>Open</span>
    <span class="sec-action">1 expense</span>
  </div>
  <div class="card">
    <div class="row" data-go="s-expense-detail">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('food')}</div>
      <div class="row-text">
        <div class="row-title">Dinner at Vapor</div>
        <div class="row-sub">3 days ago · $960 total</div>
      </div>
      <div class="row-right">
        <div class="amt amt-pos num">+$480</div>
        <span class="pill pill-warn">pending</span>
      </div>
    </div>
  </div>

  <div class="sec">
    <span>History</span>
    <span class="sec-action">All time</span>
  </div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('cart')}</div>
      <div class="row-text">
        <div class="row-title">Groceries — Silpo</div>
        <div class="row-sub">12 days ago · paid</div>
      </div>
      <div class="row-right">
        <div class="amt amt-mute num">$140</div>
        <span class="pill pill-mute">settled</span>
      </div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('ticket')}</div>
      <div class="row-text">
        <div class="row-title">Concert tickets</div>
        <div class="row-sub">24 October · paid</div>
      </div>
      <div class="row-right">
        <div class="amt amt-mute num">$220</div>
        <span class="pill pill-mute">settled</span>
      </div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon('food')}</div>
      <div class="row-text">
        <div class="row-title">Brunch — Honey Café</div>
        <div class="row-sub">12 October · paid</div>
      </div>
      <div class="row-right">
        <div class="amt amt-mute num">$84</div>
        <span class="pill pill-mute">settled</span>
      </div>
    </div>
  </div>

  <div style="padding:0 16px;margin-top:8px">
    <div style="background:var(--surface);border-radius:14px;padding:14px;display:flex;justify-content:space-between;align-items:center">
      <div>
        <div style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.06em;font-weight:500;margin-bottom:4px">Lifetime</div>
        <div style="font-size:13px;color:var(--ink-2)">12 expenses · $2,360 split together</div>
      </div>
    </div>
  </div>

  <div class="sp64"></div>
</div>
`;
