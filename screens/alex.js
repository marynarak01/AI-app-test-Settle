/* ════════════════════════════════════════════════════════════════════════
   ALEX POV — recipient view (no app installed)
   s-alex-request    Minimal: from-whom + amount + 1 line of context + Pay
   s-alex-details    Full breakdown (when Alex wants to see why)
   s-alex-dispute    Functional: choose a reason and submit
   s-alex-pay        Pay method selection
   s-alex-done       Receipt
   ════════════════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────────────────
   REQUEST — minimal first screen
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-alex-request'] = `
${sbar()}

<!-- Identity strip -->
<div style="padding:16px 16px 0;display:flex;align-items:center;justify-content:space-between;flex-shrink:0">
  <div style="display:flex;align-items:center;gap:8px">
    <div style="width:24px;height:24px;border-radius:7px;background:var(--accent);display:flex;align-items:center;justify-content:center;color:var(--accent-ink);font-weight:700;font-size:11px">S</div>
    <span style="font-size:12px;color:var(--ink-3);font-weight:500">Settle · payment request</span>
  </div>
  <button class="nav-icon-btn">${icon('close')}</button>
</div>

<div class="scroll">
  <!-- Sender -->
  <div style="padding:40px 24px 0;text-align:center">
    <div class="av av-xl" style="background:var(--t-coral-bg);color:var(--t-coral);margin:0 auto 16px">M</div>
    <div style="font-size:13px;color:var(--ink-3);margin-bottom:6px">Payment request from</div>
    <div style="font-size:18px;font-weight:600;letter-spacing:-0.015em">Maya Smith</div>
  </div>

  <!-- Amount -->
  <div style="padding:32px 24px 8px;text-align:center">
    <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;margin-bottom:14px">Amount due</div>
    <div class="num" style="font-size:64px;font-weight:600;letter-spacing:-0.04em;line-height:1">$480.00</div>
    <div style="font-size:14px;color:var(--ink-2);margin-top:14px;line-height:1.5;max-width:280px;margin-left:auto;margin-right:auto">
      Your share of <b style="color:var(--ink);font-weight:600">Dinner at Vapor</b> on 12 November.
    </div>
  </div>

  <div class="sp32"></div>
</div>

<!-- Stacked actions: primary pay, secondary details, tertiary dispute -->
<div class="action-bar" style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px">
  <button class="btn btn-primary" data-go="s-alex-pay">${icon('apple')} Pay $480 with Apple Pay</button>
  <div style="display:flex;gap:8px">
    <button class="btn btn-tertiary" data-go="s-alex-details" style="height:46px;font-size:13px;font-weight:600">See details</button>
    <button class="btn btn-tertiary" data-go="s-alex-dispute" style="height:46px;font-size:13px;font-weight:600">Question this</button>
  </div>
  <div style="text-align:center;font-size:11px;color:var(--ink-4);margin-top:6px">
    ${icon('shield')} Bank-grade encryption · no account required
  </div>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   DETAILS — full breakdown when Alex taps "See details"
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-alex-details'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-alex-request">${icon('back')}</button>
  <span class="nav-title">Details</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <div class="detail-hero">
    <div class="detail-hero-cat">
      ${icon('food')} Food &amp; drink
    </div>
    <div class="detail-hero-title">Dinner at Vapor</div>
    <div class="detail-hero-amount"><span class="cur">$</span>960</div>
    <div class="detail-hero-meta">12 November · added by Maya Smith</div>
  </div>

  <div class="sec"><span>Breakdown</span></div>
  <div class="card">
    <div class="meta-row">
      <span class="meta-key">Bill total</span>
      <span class="meta-val num">$960.00</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Split method</span>
      <span class="meta-val">Equally · 2 people</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Maya's share</span>
      <span class="meta-val num amt-mute">$480.00</span>
    </div>
    <div class="meta-row">
      <span style="font-size:14px;color:var(--ink);font-weight:500">Your share</span>
      <span class="num" style="font-size:16px;font-weight:600;color:var(--ink)">$480.00</span>
    </div>
  </div>

  <div class="sec"><span>Receipt</span></div>
  <div class="card" style="padding:14px 16px;display:flex;align-items:center;gap:14px">
    <div style="width:48px;height:48px;border-radius:12px;background:var(--surface-3);display:flex;align-items:center;justify-content:center;color:var(--ink-3)">${icon('camera')}</div>
    <div style="flex:1">
      <div style="font-size:14px;font-weight:500;color:var(--ink);letter-spacing:-0.005em">Vapor receipt · 12 Nov 9:14 PM</div>
      <div style="font-size:12px;color:var(--ink-3);margin-top:2px">Tap to view</div>
    </div>
    ${icon('chevR')}
  </div>

  <div class="sec"><span>Why no app?</span></div>
  <div style="margin:0 16px 12px;padding:14px 16px;background:var(--surface);border-radius:14px">
    <div style="font-size:13px;color:var(--ink-2);line-height:1.55;letter-spacing:-0.005em">
      Settle uses secure one-time links so you can pay without installing anything. We never store your card details. Maya is verified.
    </div>
  </div>

  <div class="sp64"></div>
</div>

<div class="action-bar" style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px">
  <button class="btn btn-primary" data-go="s-alex-pay">${icon('apple')} Pay $480 with Apple Pay</button>
  <button class="btn btn-tertiary" data-go="s-alex-dispute" style="height:46px;font-size:13px;font-weight:600">Question this</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   DISPUTE — functional: choose a reason, write a note, send to Maya
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-alex-dispute'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-alex-request">${icon('back')}</button>
  <span class="nav-title">Question this request</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <div style="padding:14px 24px 4px">
    <h1 style="font-size:22px;font-weight:600;letter-spacing:-0.022em;line-height:1.2;margin-bottom:8px">What seems off?</h1>
    <p style="font-size:14px;color:var(--ink-3);line-height:1.5;letter-spacing:-0.005em">
      Maya will see your message and can amend the request. No money moves until this is resolved.
    </p>
  </div>

  <div class="sec"><span>Reason</span></div>
  <div class="card" id="dispute-reasons">
    ${[
      {id:'wrong-amount', lbl:'The amount looks wrong',     sub:'I think I owe a different amount'},
      {id:'not-mine',     lbl:"I wasn't there",             sub:"I shouldn't be on this expense"},
      {id:'already-paid', lbl:'I already paid for this',     sub:'In cash or another way'},
      {id:'split-wrong',  lbl:'The split is wrong',          sub:'My share should be different'},
      {id:'other',        lbl:'Something else',              sub:"I'll write a note below"},
    ].map((r,i)=>`
      <div class="row" onclick="document.querySelectorAll('#dispute-reasons .reason-check').forEach(c=>{c.classList.remove('checked');c.innerHTML=''});this.querySelector('.reason-check').classList.add('checked');this.querySelector('.reason-check').innerHTML='${icon('check').replace(/'/g,'')}'">
        <div class="reason-check ${i===0?'checked':''}" style="width:22px;height:22px;border-radius:50%;border:1.5px solid var(--hairline);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--accent-ink);background:${i===0?'var(--accent)':'transparent'};border-color:${i===0?'var(--accent)':'var(--hairline)'}">${i===0?icon('check'):''}</div>
        <div class="row-text">
          <div class="row-title" style="font-size:14px">${r.lbl}</div>
          <div class="row-sub">${r.sub}</div>
        </div>
      </div>
    `).join('')}
  </div>

  <div class="sec"><span>Add a note · optional</span></div>
  <div style="padding:0 16px">
    <textarea class="field" placeholder="Hi Maya — quick check..." rows="4" style="resize:none;min-height:96px;font-family:inherit"></textarea>
  </div>

  <div class="banner" style="margin-top:6px">
    <div class="banner-icon" style="background:var(--info-tint);color:var(--info)">${icon('send')}</div>
    <div class="banner-body-wrap">
      <div class="banner-title">Maya will be notified</div>
      <div class="banner-body">She'll receive your message and can confirm, amend, or cancel the request. No charge will be processed until then.</div>
    </div>
  </div>

  <div class="sp80"></div>
</div>

<div class="action-bar" style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px">
  <button class="btn btn-primary" data-go="s-alex-dispute-sent">${icon('send')} Send to Maya</button>
  <button class="btn btn-tertiary" data-go="s-alex-request" style="height:46px;font-size:13px;font-weight:600">Cancel</button>
</div>
`;


SCREENS['s-alex-dispute-sent'] = `
${sbar()}
<div class="success-wrap">
  <div class="success-icon pop" style="background:var(--info-tint);color:var(--info)">${icon('send')}</div>
  <div class="success-title">Sent to Maya</div>
  <div class="success-sub">
    Maya has been notified. She'll review and respond. No charge will be processed until this is resolved.
  </div>

  <div class="card" style="width:100%;max-width:320px;margin:0 0 24px">
    <div class="meta-row">
      <span class="meta-key">Request</span>
      <span class="meta-val">Dinner at Vapor</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Amount on hold</span>
      <span class="meta-val num">$480.00</span>
    </div>
    <div class="meta-row">
      <span class="meta-key">Reason</span>
      <span class="meta-val">Amount looks wrong</span>
    </div>
  </div>

  <button class="btn btn-tertiary" style="max-width:320px" data-go="s-alex-request">Close</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   PAY — method selection
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-alex-pay'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-alex-request">${icon('back')}</button>
  <span class="nav-title">Pay Maya</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <!-- Full-width hero section -->
  <div style="background:var(--surface);padding:24px 24px 28px;text-align:center;margin:0 0 16px">
    <div class="av av-xl" style="background:var(--t-coral-bg);color:var(--t-coral);margin:0 auto 14px">M</div>
    <div style="font-size:13px;color:var(--ink-3);margin-bottom:6px">Paying Maya for</div>
    <div style="font-size:16px;font-weight:600;letter-spacing:-0.015em;margin-bottom:18px">Dinner at Vapor</div>
    <div class="num" style="font-size:54px;font-weight:600;letter-spacing:-0.04em;line-height:1">$480.00</div>
  </div>

  <div class="sec" style="padding-top:0"><span>Payment method</span></div>

  <div class="pay-card-list">
    <button class="pay-card selected">
      <div class="pay-card-icon" style="background:#000;color:#fff">${icon('apple')}</div>
      <div class="pay-card-info">
        <div class="pay-card-name">Apple Pay</div>
        <div class="pay-card-sub">Touch ID or Face ID</div>
      </div>
      <div class="pay-check checked">${icon('check')}</div>
    </button>

    <button class="pay-card">
      <div class="pay-card-icon">${icon('card')}</div>
      <div class="pay-card-info">
        <div class="pay-card-name">Pay by card</div>
        <div class="pay-card-sub">Visa, Mastercard, Amex</div>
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

  <div class="notice" style="margin-top:8px">
    ${icon('lock')} Secured by 256-bit encryption · regulated by the FCA
  </div>

  <div style="margin:8px 16px 12px;background:var(--surface);border-radius:14px;padding:14px 16px">
    <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:6px">
      <span style="font-size:13px;color:var(--ink-3)">Total to pay</span>
      <span class="num" style="font-size:22px;font-weight:600">$480.00</span>
    </div>
    <div style="font-size:11px;color:var(--ink-4);letter-spacing:-0.005em">
      No fees. Maya receives the full $480.00.
    </div>
  </div>

  <div class="sp32"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-alex-done">
    ${icon('apple')} Pay with Apple Pay
  </button>
</div>
`;


SCREENS['s-alex-done'] = `
${sbar()}
<div class="success-wrap">
  <div class="success-icon pop">${icon('check')}</div>
  <div class="success-title">Payment sent</div>
  <div class="success-sub">
    $480.00 has been sent to Maya. She has been notified.
  </div>

  <div style="margin:0 0 24px;background:var(--surface);border-radius:18px;overflow:hidden;width:100%;max-width:320px">
    <div style="padding:16px 18px 12px;display:flex;align-items:center;gap:12px;border-bottom:1px dashed var(--hairline)">
      <div class="av av-sm" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div style="flex:1;text-align:left">
        <div style="font-size:14px;font-weight:600;color:var(--ink)">Maya Smith</div>
        <div style="font-size:11px;color:var(--ink-3);margin-top:1px">Dinner at Vapor</div>
      </div>
      <div class="num" style="font-size:18px;font-weight:600;color:var(--ink)">$480.00</div>
    </div>
    <div style="padding:14px 18px">
      <div class="meta-row" style="padding:5px 0;min-height:0;border:none">
        <span class="meta-key">Paid via</span>
        <span class="meta-val">Apple Pay</span>
      </div>
      <div class="meta-row" style="padding:5px 0;min-height:0;border:none">
        <span class="meta-key">Reference</span>
        <span class="meta-val num">SET-04823</span>
      </div>
      <div class="meta-row" style="padding:5px 0;min-height:0;border:none">
        <span class="meta-key">Processed</span>
        <span class="meta-val">Just now</span>
      </div>
    </div>
  </div>

  <!-- Optional install -->
  <div style="margin:0 0 16px;background:var(--surface);border-radius:18px;padding:14px 16px;display:flex;align-items:center;gap:12px;width:100%;max-width:320px;text-align:left">
    <div style="width:36px;height:36px;border-radius:10px;background:var(--surface-3);color:var(--ink);display:flex;align-items:center;justify-content:center">${icon('bolt')}</div>
    <div style="flex:1">
      <div style="font-size:14px;font-weight:600;color:var(--ink)">Install Settle for faster payments</div>
      <div style="font-size:11px;color:var(--ink-3);margin-top:2px">Optional — Maya already has confirmation.</div>
    </div>
    <button class="btn-text" style="width:auto;padding:6px 10px;font-size:12px;color:var(--ink)">Install</button>
  </div>

  <button class="btn-text" data-go="s-alex-request" style="color:var(--ink-3)">Close</button>
</div>
`;
