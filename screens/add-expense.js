/* ════════════════════════════════════════════════════════════════════════
   ADD EXPENSE — 4-step flow
   Screen 1: Amount + Name (scan receipt prominent, no quick-amounts, no keypad by default)
   Screen 2: Details (no category, receipt surfaced, people preview, "Add People" CTA)
   Screen 3: Split (unchanged)
   Screen 4: Review (unchanged)
   ════════════════════════════════════════════════════════════════════════ */

function progressDots(active){
  return `<div style="display:flex;gap:6px;justify-content:center;padding:6px 0 4px">
    ${[1,2,3,4].map(i=>`<div style="width:${i===active?'20px':'6px'};height:6px;border-radius:3px;background:${i===active?'var(--ink)':i<active?'var(--ink-3)':'rgba(255,255,255,0.08)'};transition:all 0.2s"></div>`).join('')}
  </div>`;
}


/* ─────────────────────────────────────────────────────────────────────
   SCREEN 1 — AMOUNT
   - Amount placeholder ($0.00), tap to focus
   - Scan receipt button prominent
   - Title field on this screen (enables scan autofill)
   - NO custom keypad shown by default; use native iOS overlay on tap
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-add-amount'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-home">${icon('close')}</button>
  <span class="nav-title">New expense</span>
  <span style="min-width:44px"></span>
</div>
${progressDots(1)}

<div class="scroll">
  <!-- Amount display: large, tappable, empty by default -->
  <div class="amt-display" style="padding:28px 24px 16px">
    <div class="amt-display-label">Amount</div>
    <button id="amt-tap" onclick="this.querySelector('input').focus()" style="background:transparent;width:100%;display:flex;justify-content:center;align-items:flex-start;gap:4px;font-family:inherit;cursor:text;padding:0">
      <span style="color:var(--ink-4);font-weight:500;font-size:0.4em;margin-top:0.5em;font-size:28px">$</span>
      <input id="amt-input"
             inputmode="decimal"
             placeholder="0.00"
             style="background:transparent;border:none;outline:none;font-family:inherit;font-size:68px;font-weight:600;letter-spacing:-0.04em;color:var(--ink);text-align:center;width:auto;max-width:260px;font-variant-numeric:tabular-nums;line-height:1;caret-color:var(--accent)">
    </button>
    <button class="amt-display-currency" style="margin-top:18px">USD ${icon('chevDown')}</button>
  </div>

  <!-- Scan receipt — prominent -->
  <div style="padding:24px 16px 0">
    <button data-go="s-add-details" style="width:100%;background:var(--surface);border-radius:18px;padding:16px;display:flex;align-items:center;gap:14px;font-family:inherit;color:var(--ink);cursor:pointer;border:1.5px dashed rgba(31,186,115,0.4);transition:background 0.15s">
      <div style="width:48px;height:48px;border-radius:14px;background:var(--surface-3);color:var(--ink);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        ${icon('camera')}
      </div>
      <div style="flex:1;text-align:left">
        <div style="font-size:15px;font-weight:600;letter-spacing:-0.01em;display:flex;align-items:center;gap:6px">
          Scan a receipt
          <span style="background:var(--pos-tint);color:var(--pos);font-size:9px;font-weight:600;padding:2px 6px;border-radius:100px;letter-spacing:0.04em;text-transform:uppercase">AI</span>
        </div>
        <div style="font-size:12px;color:var(--ink-3);margin-top:3px">Auto-fill amount and merchant name</div>
      </div>
      ${icon('chevR')}
    </button>
  </div>

  <!-- Title / description field -->
  <div style="padding:24px 16px 0">
    <label class="field-label">What was it for?</label>
    <input class="field" type="text" placeholder="e.g. Dinner at Vapor" id="amt-name" autocomplete="off">
  </div>

  <div class="sp48"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-add-details">
    Continue
  </button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   SCREEN 2 — DETAILS
   - No category field
   - Receipt upload surfaced (visible card, not buried)
   - Participants preview visible
   - CTA reads "Add People"
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-add-details'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-add-amount">${icon('back')}</button>
  <span class="nav-title">New expense</span>
  <span style="min-width:44px"></span>
</div>
${progressDots(2)}

<div class="scroll">
  <!-- Summary chip: expense title + amount -->
  <div style="padding:18px 24px 4px;text-align:center">
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:8px">Dinner at Vapor</div>
    <div class="num" style="font-size:38px;font-weight:600;letter-spacing:-0.03em;line-height:1">$960.00</div>
  </div>

  <!-- Receipt upload — surfaced -->
  <div class="sec"><span>Receipt</span></div>
  <div style="padding:0 16px 8px;display:flex;gap:8px">
    <button style="flex:1;background:var(--surface);border-radius:14px;padding:18px 14px;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:inherit;color:var(--ink);cursor:pointer;border:1.5px dashed rgba(255,255,255,0.1)">
      <div style="width:36px;height:36px;border-radius:10px;background:var(--surface-3);color:var(--ink-2);display:flex;align-items:center;justify-content:center">${icon('camera')}</div>
      <div style="text-align:center">
        <div style="font-size:13px;font-weight:600">Take photo</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:2px">Scan with AI</div>
      </div>
    </button>
    <button style="flex:1;background:var(--surface);border-radius:14px;padding:18px 14px;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:inherit;color:var(--ink);cursor:pointer;border:1.5px dashed rgba(255,255,255,0.1)">
      <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,0.06);color:var(--ink-2);display:flex;align-items:center;justify-content:center">${icon('inbox')}</div>
      <div style="text-align:center">
        <div style="font-size:13px;font-weight:600">From library</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:2px">Existing photo</div>
      </div>
    </button>
  </div>

  <!-- Participants preview — visible -->
  <div class="sec">
    <span>Participants · 1</span>
    <span class="sec-action" data-go="s-add-split">+ Add people</span>
  </div>
  <div class="card">
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name">Maya <span style="font-size:12px;color:var(--ink-3);font-weight:400">(you)</span></div>
        <div class="split-sub">Default — paid for everyone</div>
      </div>
      <span class="pill pill-pos">${icon('check')} paid</span>
    </div>
    <div class="row" data-go="s-add-split" style="background:rgba(255,255,255,0.015)">
      <div class="av av-sm" style="background:var(--surface-3);color:var(--ink);width:32px;height:32px">${icon('userPlus')}</div>
      <div class="row-text">
        <div class="row-title" style="color:var(--ink);font-weight:600;font-size:14px">Add a person</div>
        <div class="row-sub">From contacts or invite a new friend</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <!-- More options (cleaner, no category) -->
  <div class="sec"><span>Details</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('users')}</div>
      <div class="row-text"><div class="row-title">Group</div></div>
      <div style="font-size:14px;color:var(--ink-3);font-weight:500">None</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('calendar')}</div>
      <div class="row-text"><div class="row-title">Date</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Today, 12 November</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('repeat')}</div>
      <div class="row-text">
        <div class="row-title">Recurring</div>
      </div>
      <div style="font-size:14px;color:var(--ink-3);font-weight:500">No</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sp64"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-add-split">${icon('userPlus')} Add People</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   SCREEN 3 — SPLIT (kept, polished tone)
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-add-split'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-add-details">${icon('back')}</button>
  <span class="nav-title">New expense</span>
  <span style="min-width:44px"></span>
</div>
${progressDots(3)}

<div class="scroll">
  <div style="padding:18px 24px 6px">
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:6px">Dinner at Vapor · $960.00</div>
    <div style="font-size:20px;font-weight:600;letter-spacing:-0.018em">Who's included?</div>
  </div>

  <div style="padding:16px 16px 4px;display:flex;flex-wrap:wrap;gap:8px">
    <div style="display:flex;align-items:center;gap:8px;background:var(--surface);border-radius:100px;padding:5px 12px 5px 5px">
      <div class="av av-xs" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <span style="font-size:12px;font-weight:600">Maya</span>
      <span style="font-size:10px;color:var(--ink-3)">paid</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;background:var(--surface);border-radius:100px;padding:5px 8px 5px 5px">
      <div class="av av-xs" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
      <span style="font-size:12px;font-weight:600">Alex</span>
      <button style="color:var(--ink-3);width:18px;height:18px;display:flex;align-items:center;justify-content:center">${icon('close')}</button>
    </div>
    <button style="background:var(--surface);border-radius:100px;padding:5px 12px;font-size:12px;color:var(--ink);font-weight:600;display:flex;align-items:center;gap:5px;font-family:inherit" data-go="s-add-people">
      ${icon('plus')} Add
    </button>
  </div>

  <div class="sec"><span>Paid by</span></div>
  <div class="card">
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name">Maya (you)</div>
        <div class="split-sub">Tap to change who paid</div>
      </div>
      <div class="pay-check checked">${icon('check')}</div>
    </div>
  </div>

  <div class="sec"><span>Split method</span></div>
  <div style="padding:0 16px 12px">
    <div class="seg">
      <div class="seg-item active">Equally</div>
      <div class="seg-item">Custom %</div>
      <div class="seg-item">By amount</div>
      <div class="seg-item">Shares</div>
    </div>
  </div>

  <div class="card">
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name">Maya</div>
        <div class="split-sub">50% of $960</div>
      </div>
      <div class="split-right">
        <div class="amt num">$480.00</div>
      </div>
    </div>
    <div class="split-row">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
      <div class="split-info">
        <div class="split-name">Alex</div>
        <div class="split-sub">50% of $960</div>
      </div>
      <div class="split-right">
        <div class="amt num">$480.00</div>
      </div>
    </div>
  </div>

  <div style="margin:8px 16px 0;display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:var(--surface);border-radius:12px">
    <span style="font-size:12px;color:var(--ink-3);letter-spacing:-0.005em">Total assigned</span>
    <span style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--pos)">
      ${icon('check')} $960.00 of $960.00
    </span>
  </div>

  <div class="sp64"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-add-review">Review</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   SCREEN 4 — REVIEW (kept, polished)
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-add-review'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-add-split">${icon('back')}</button>
  <span class="nav-title">Review</span>
  <span style="min-width:44px"></span>
</div>
${progressDots(4)}

<div class="scroll">
  <div style="padding:14px 24px 24px;text-align:center">
    <div style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border-radius:100px;padding:5px 11px;font-size:11px;color:var(--ink-2);margin-bottom:16px;font-weight:500">
      ${icon('calendar')} Today, 12 November
    </div>
    <div style="font-size:22px;font-weight:600;letter-spacing:-0.025em;color:var(--ink);margin-bottom:10px">Dinner at Vapor</div>
    <div class="num" style="font-size:56px;font-weight:600;letter-spacing:-0.04em;line-height:1">$960.00</div>
  </div>

  <div style="margin:0 16px 12px;background:var(--surface);border-radius:18px;overflow:hidden">
    <div style="padding:14px 18px 12px">
      <div style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.08em;font-weight:500;margin-bottom:12px">Breakdown</div>
      <div class="meta-row" style="padding:8px 0;min-height:0">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="av av-xs" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
          <span class="meta-key" style="color:var(--ink)">Maya (you) paid</span>
        </div>
        <span class="meta-val num">$960.00</span>
      </div>
      <div class="meta-row" style="padding:8px 0;min-height:0">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="av av-xs" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
          <span class="meta-key" style="color:var(--ink)">Maya's share</span>
        </div>
        <span class="meta-val num">$480.00</span>
      </div>
      <div class="meta-row" style="padding:8px 0;min-height:0;border-bottom:1px dashed var(--hairline);padding-bottom:14px">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="av av-xs" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
          <span class="meta-key" style="color:var(--ink)">Alex's share</span>
        </div>
        <span class="meta-val num">$480.00</span>
      </div>
    </div>
    <div style="padding:14px 18px;background:rgba(255,255,255,0.02);display:flex;justify-content:space-between;align-items:center">
      <span style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.08em;font-weight:500">Alex owes you</span>
      <span class="num" style="font-size:22px;font-weight:600;color:var(--pos);letter-spacing:-0.025em">$480.00</span>
    </div>
  </div>

  <div class="sec"><span>After saving</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:var(--surface-3);color:var(--ink);width:32px;height:32px">${icon('send')}</div>
      <div class="row-text">
        <div class="row-title">Notify Alex immediately</div>
        <div class="row-sub">SMS with a secure payment link</div>
      </div>
      <div class="toggle on"></div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('refresh')}</div>
      <div class="row-text">
        <div class="row-title">Automatic reminders</div>
        <div class="row-sub">Every 3 days, up to 3 reminders</div>
      </div>
      <div class="toggle on"></div>
    </div>
  </div>

  <div class="sp64"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-add-success">Save expense</button>
</div>
`;


SCREENS['s-add-success'] = `
${sbar()}
<div class="success-wrap">
  <div class="success-icon pop">${icon('check')}</div>
  <div class="success-title">Expense saved</div>
  <div class="success-sub">
    Alex has been notified via SMS. You'll receive a notification once payment is received.
  </div>

  <div class="card" style="width:100%;max-width:320px;margin:0 0 28px">
    <div class="meta-row">
      <span class="meta-key">Expense</span>
      <span class="meta-val">Dinner at Vapor · $960</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Alex's share</span>
      <span class="meta-val num" style="color:var(--pos)">$480.00</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Next reminder</span>
      <span class="meta-val">Friday · automatic</span>
    </div>
  </div>

  <button class="btn btn-primary" style="max-width:320px" data-go="s-expense-detail">View expense</button>
  <div class="sp12"></div>
  <button class="btn-text" data-go="s-home" style="color:var(--ink-3)">Return home</button>
</div>
`;
