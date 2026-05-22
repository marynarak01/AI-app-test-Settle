/* ════════════════════════════════════════════════════════════════════════
   PROFILE — account, payment, preferences, support
   Generous header. Professional tone.
   ════════════════════════════════════════════════════════════════════════ */

SCREENS['s-profile'] = `
${sbar()}
<div class="h1-wrap" style="display:flex;justify-content:space-between;align-items:flex-end">
  <h1 class="h1">Account</h1>
</div>

<div class="scroll">
  <!-- Profile card -->
  <div style="margin:0 16px 12px;background:var(--surface);border-radius:18px;padding:20px;display:flex;align-items:center;gap:16px">
    <div class="av av-lg" style="background:var(--t-coral-bg);color:var(--t-coral);width:64px;height:64px;font-size:24px">M</div>
    <div style="flex:1;min-width:0">
      <div style="font-size:18px;font-weight:600;letter-spacing:-0.018em;line-height:1.2">Maya Smith</div>
      <div style="font-size:13px;color:var(--ink-3);margin-top:4px">+380 67 000 0000</div>
      <div style="display:inline-flex;align-items:center;gap:5px;background:var(--pos-tint);color:var(--pos);font-size:10px;font-weight:600;padding:3px 8px;border-radius:100px;margin-top:10px">
        ${icon('shield')} Verified account
      </div>
    </div>
    <button class="nav-icon-btn">${icon('edit')}</button>
  </div>

  <!-- Stats strip -->
  <div style="margin:0 16px 12px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
    <div style="background:var(--surface);border-radius:14px;padding:12px">
      <div class="num" style="font-size:18px;font-weight:600">37</div>
      <div style="font-size:11px;color:var(--ink-3);letter-spacing:-0.005em;margin-top:4px">expenses</div>
    </div>
    <div style="background:var(--surface);border-radius:14px;padding:12px">
      <div class="num" style="font-size:18px;font-weight:600">$12.4k</div>
      <div style="font-size:11px;color:var(--ink-3);letter-spacing:-0.005em;margin-top:4px">settled</div>
    </div>
    <div style="background:var(--surface);border-radius:14px;padding:12px">
      <div class="num" style="font-size:18px;font-weight:600;color:var(--pos)">98%</div>
      <div style="font-size:11px;color:var(--ink-3);letter-spacing:-0.005em;margin-top:4px">on-time</div>
    </div>
  </div>

  <!-- Money -->
  <div class="sec"><span>Payment</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('card')}</div>
      <div class="row-text">
        <div class="row-title">Cards &amp; methods</div>
        <div class="row-sub">Apple Pay · Visa ·· 1234</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('bank')}</div>
      <div class="row-text">
        <div class="row-title">Payouts</div>
        <div class="row-sub">Privatbank ·· 8821</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('globe')}</div>
      <div class="row-text">
        <div class="row-title">Default currency</div>
      </div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">$ USD</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('history')}</div>
      <div class="row-text">
        <div class="row-title">Transaction history</div>
        <div class="row-sub">All payments and receipts</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <!-- Preferences -->
  <div class="sec"><span>Preferences</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('bell')}</div>
      <div class="row-text">
        <div class="row-title">Notifications</div>
        <div class="row-sub">Push, email, SMS</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('send')}</div>
      <div class="row-text">
        <div class="row-title">Reminder tone</div>
        <div class="row-sub">How automated reminders are worded</div>
      </div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Friendly</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('moon')}</div>
      <div class="row-text">
        <div class="row-title">Appearance</div>
      </div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">Dark</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('globe')}</div>
      <div class="row-text">
        <div class="row-title">Language</div>
      </div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">English</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <!-- Privacy & security -->
  <div class="sec"><span>Privacy &amp; security</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('lock')}</div>
      <div class="row-text">
        <div class="row-title">Face ID</div>
        <div class="row-sub">Lock the app on open</div>
      </div>
      <div class="toggle on"></div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('shield')}</div>
      <div class="row-text">
        <div class="row-title">Data &amp; privacy</div>
        <div class="row-sub">What we collect and how</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <!-- Support -->
  <div class="sec"><span>Support</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('help')}</div>
      <div class="row-text">
        <div class="row-title">Help centre</div>
        <div class="row-sub">Typical response within 2 hours</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('star')}</div>
      <div class="row-text">
        <div class="row-title">Send feedback</div>
        <div class="row-sub">Help shape future updates</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <!-- Sign out -->
  <div style="padding:16px;margin-top:6px">
    <button class="btn btn-outline" style="color:var(--neg);border-color:rgba(255,111,92,0.18)">
      ${icon('logout')} Sign out
    </button>
  </div>

  <div style="text-align:center;font-size:11px;color:var(--ink-4);padding:0 24px 12px">
    Settle v1.4 · build 2026.20.05
  </div>

  <div class="sp80"></div>
</div>
${tabbar('profile')}
`;
