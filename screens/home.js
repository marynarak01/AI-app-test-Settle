/* ════════════════════════════════════════════════════════════════════════
   HOME — dashboard, empty state, activity, offline
   Generous header spacing. Calmer balance. Professional tone.
   ════════════════════════════════════════════════════════════════════════ */

SCREENS['s-home'] = `
${sbar()}

<!-- ── Top user header (generous spacing) ── -->
<div class="user-hdr">
  <div class="user-hdr-id">
    <div class="av av-lg" style="background:var(--t-coral-bg);color:var(--t-coral);width:48px;height:48px;font-size:17px">M</div>
    <div>
      <div class="name">Maya</div>
      <div class="meta">Friday, 12 November</div>
    </div>
  </div>
  <div class="user-hdr-actions">
    <button class="nav-icon-btn">${icon('search')}</button>
    <button class="nav-icon-btn" data-go="s-notifications" style="position:relative">${icon('bell')}<span style="position:absolute;top:6px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--ink);border:2px solid var(--bg)"></span></button>
  </div>
</div>

<div class="scroll">

  <!-- ── Balance hero — refined, calm typography ── -->
  <div class="balance">
    <div class="balance-eyebrow">Net balance</div>
    <div class="balance-amount num">
      <span class="cur">$</span><span class="sign">+940</span>
    </div>
    <div class="balance-sub">across 2 people and 2 groups</div>

    <div class="balance-split">
      <div class="balance-split-card">
        <div class="balance-split-label">
          <span class="dot" style="background:var(--pos)"></span> Owed to you
        </div>
        <div class="balance-split-num num" style="color:var(--pos)">$1,260</div>
      </div>
      <div class="balance-split-card">
        <div class="balance-split-label">
          <span class="dot" style="background:var(--neg)"></span> You owe
        </div>
        <div class="balance-split-num num" style="color:var(--neg)">$320</div>
      </div>
    </div>
  </div>

  <!-- ── Quick actions ── -->
  <div style="display:flex;gap:8px;padding:0 16px 4px">
    <button class="btn btn-tertiary" data-go="s-add-amount" style="height:46px;font-size:14px;font-weight:600">
      ${icon('plus')} Add expense
    </button>
    <button class="btn btn-tertiary" data-go="s-settle-cash" style="height:46px;font-size:14px;font-weight:600">
      ${icon('handshake')} Settle up
    </button>
  </div>

  <!-- ── People ── -->
  <div class="sec">
    <span>People</span>
    <span class="sec-action">See all</span>
  </div>
  <div class="card">
    <div class="row" data-go="s-friend-alex">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
      <div class="row-text">
        <div class="row-title">Alex Smith</div>
        <div class="row-sub">Reminder sent 2 days ago</div>
      </div>
      <div class="row-right">
        <div class="amt amt-pos num">+$480</div>
        <span class="pill pill-warn">${icon('clock')} pending</span>
      </div>
    </div>
    <div class="row">
      <div class="av" style="background:var(--t-amber-bg);color:var(--t-amber)">D</div>
      <div class="row-text">
        <div class="row-title">Dima Smith</div>
        <div class="row-sub">Coffee · this morning</div>
      </div>
      <div class="row-right">
        <div class="amt amt-mute num">$0</div>
        <span class="pill pill-mute">${icon('check')} settled</span>
      </div>
    </div>
  </div>

  <!-- ── Groups ── -->
  <div class="sec">
    <span>Groups</span>
    <span class="sec-action" data-go="s-groups-list">See all</span>
  </div>
  <div class="card">
    <div class="row" data-go="s-group-detail">
      <div class="av av-sq" style="background:var(--t-coral-bg);color:var(--t-coral)">${icon('plane')}</div>
      <div class="row-text">
        <div class="row-title">Lviv Trip 2025</div>
        <div class="row-sub">7 people · active</div>
      </div>
      <div class="row-right">
        <div class="amt amt-pos num">+$780</div>
        <span class="pill pill-pos">owed to you</span>
      </div>
    </div>
    <div class="row" data-go="s-apt-detail">
      <div class="av av-sq" style="background:var(--t-blue-bg);color:var(--t-blue)">${icon('building')}</div>
      <div class="row-text">
        <div class="row-title">Apartment — Kyiv</div>
        <div class="row-sub">4 people · recurring monthly</div>
      </div>
      <div class="row-right">
        <div class="amt amt-neg num">−$320</div>
        <span class="pill pill-neg">you owe</span>
      </div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:var(--t-violet-bg);color:var(--t-violet)">${icon('mountain')}</div>
      <div class="row-text">
        <div class="row-title">Carpathians weekend</div>
        <div class="row-sub">5 people · settled</div>
      </div>
      <div class="row-right">
        <div class="amt amt-mute num">$0</div>
        <span class="pill pill-mute">all clear</span>
      </div>
    </div>
  </div>

  <!-- ── Recent activity preview ── -->
  <div class="sec">
    <span>Recent activity</span>
    <span class="sec-action" data-go="s-notifications">View all</span>
  </div>
  <div class="card">
    <div class="activity-row">
      <div class="activity-icon" style="background:rgba(255,255,255,0.06);color:var(--ink-2)">${icon('arrowUp')}</div>
      <div class="activity-body">
        <div class="activity-text">You added <b>Dinner at Vapor</b></div>
        <div class="activity-time">2 days ago · Alex owes $480</div>
      </div>
      <div class="activity-amount num amt-pos">+$480</div>
    </div>
    <div class="activity-row">
      <div class="activity-icon" style="background:var(--info-tint);color:var(--info)">${icon('bell')}</div>
      <div class="activity-body">
        <div class="activity-text">Reminder sent to <b>Alex</b></div>
        <div class="activity-time">2 days ago</div>
      </div>
    </div>
  </div>

  <div class="sp80"></div>
  <div class="sp32"></div>
</div>

${tabbar('home')}
`;


SCREENS['s-home-empty'] = `
${sbar()}

<!-- ── Top user header — spacious ── -->
<div class="user-hdr">
  <div class="user-hdr-id">
    <div class="av av-lg" style="background:var(--t-coral-bg);color:var(--t-coral);width:48px;height:48px;font-size:17px">M</div>
    <div>
      <div class="name">Welcome, Maya</div>
      <div class="meta">Let's set things up</div>
    </div>
  </div>
  <button class="nav-icon-btn">${icon('search')}</button>
</div>

<div class="scroll">
  <!-- ── Hero — empty net balance with breathing room ── -->
  <div class="balance" style="margin-top:24px">
    <div class="balance-eyebrow">Net balance</div>
    <div class="balance-amount num">
      <span class="cur">$</span><span>0</span>
    </div>
  </div>

  <!-- Primary CTA -->
  <div style="margin:0 16px 8px">
    <button class="btn btn-primary" data-go="s-add-amount" style="height:60px;justify-content:space-between;padding:0 20px;font-weight:600">
      <span style="display:flex;align-items:center;gap:12px">
        <span style="width:32px;height:32px;border-radius:10px;background:rgba(7,18,11,0.14);display:flex;align-items:center;justify-content:center">${icon('plus')}</span>
        Add your first expense
      </span>
      ${icon('arrowR')}
    </button>
  </div>

  <div class="card" style="margin-top:12px">
    <div class="row" data-go="s-new-group">
      <div class="av av-sq" style="background:var(--surface-3);color:var(--ink)">${icon('users')}</div>
      <div class="row-text">
        <div class="row-title">Create a group</div>
        <div class="row-sub">For trips, dinners, or roommates</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:var(--surface-3);color:var(--ink)">${icon('userPlus')}</div>
      <div class="row-text">
        <div class="row-title">Invite a friend</div>
        <div class="row-sub">No app required for them to settle</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <!-- How it works -->
  <div class="sec"><span>How Settle works</span></div>
  <div class="card" style="padding:6px 0">
    <div style="display:flex;gap:14px;padding:14px 16px;align-items:flex-start">
      <div style="width:28px;height:28px;border-radius:50%;background:var(--surface-3);color:var(--ink);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;flex-shrink:0">1</div>
      <div>
        <div style="font-size:14px;font-weight:600;color:var(--ink);letter-spacing:-0.005em">Log the expense once</div>
        <div style="font-size:13px;color:var(--ink-3);margin-top:3px;line-height:1.5">Snap the receipt, select who's in, and choose how to split.</div>
      </div>
    </div>
    <div style="display:flex;gap:14px;padding:14px 16px;align-items:flex-start">
      <div style="width:28px;height:28px;border-radius:50%;background:var(--surface-3);color:var(--ink);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;flex-shrink:0">2</div>
      <div>
        <div style="font-size:14px;font-weight:600;color:var(--ink);letter-spacing:-0.005em">Settle handles follow-up</div>
        <div style="font-size:13px;color:var(--ink-3);margin-top:3px;line-height:1.5">Polite, automated reminders are sent on your behalf.</div>
      </div>
    </div>
    <div style="display:flex;gap:14px;padding:14px 16px;align-items:flex-start">
      <div style="width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;flex-shrink:0">3</div>
      <div>
        <div style="font-size:14px;font-weight:600;color:var(--ink);letter-spacing:-0.005em">Friends pay in seconds</div>
        <div style="font-size:13px;color:var(--ink-3);margin-top:3px;line-height:1.5">A secure link — Apple Pay or card. No installation required.</div>
      </div>
    </div>
  </div>

  <div class="sp64"></div>
</div>

${tabbar('home')}
`;


SCREENS['s-notifications'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-home">${icon('back')}</button>
  <span class="nav-title">Activity</span>
  <button class="nav-icon-btn">${icon('filter')}</button>
</div>

<div class="scroll">
  <div class="sec" style="padding-top:8px"><span>This week</span></div>
  <div class="card">
    <div class="activity-row">
      <div class="activity-icon" style="background:var(--pos-tint);color:var(--pos)">${icon('check')}</div>
      <div class="activity-body">
        <div class="activity-text"><b>Sasha</b> paid you $120</div>
        <div class="activity-time">Yesterday at 6:42 PM · Apartment — Kyiv</div>
      </div>
      <div class="activity-amount num amt-pos">+$120</div>
    </div>
    <div class="activity-row">
      <div class="activity-icon" style="background:var(--info-tint);color:var(--info)">${icon('bell')}</div>
      <div class="activity-body">
        <div class="activity-text">Reminder sent to <b>Alex</b> for <b>Dinner at Vapor</b></div>
        <div class="activity-time">2 days ago · automatic</div>
      </div>
    </div>
    <div class="activity-row">
      <div class="activity-icon" style="background:rgba(255,255,255,0.06);color:var(--ink-2)">${icon('arrowUp')}</div>
      <div class="activity-body">
        <div class="activity-text">You added <b>Dinner at Vapor</b>, split with Alex</div>
        <div class="activity-time">3 days ago · 9:14 PM</div>
      </div>
      <div class="activity-amount num">$960</div>
    </div>
  </div>

  <div class="sec"><span>Last week</span></div>
  <div class="card">
    <div class="activity-row">
      <div class="activity-icon" style="background:var(--pos-tint);color:var(--pos)">${icon('check')}</div>
      <div class="activity-body">
        <div class="activity-text"><b>Carpathians weekend</b> fully settled</div>
        <div class="activity-time">8 days ago · all 5 members paid</div>
      </div>
    </div>
    <div class="activity-row">
      <div class="activity-icon" style="background:rgba(255,255,255,0.06);color:var(--ink-2)">${icon('arrowDown')}</div>
      <div class="activity-body">
        <div class="activity-text"><b>Tom</b> added <b>Internet — November</b></div>
        <div class="activity-time">9 days ago · you owe $80</div>
      </div>
      <div class="activity-amount num amt-neg">−$80</div>
    </div>
    <div class="activity-row">
      <div class="activity-icon" style="background:var(--info-tint);color:var(--info)">${icon('userPlus')}</div>
      <div class="activity-body">
        <div class="activity-text"><b>Lena</b> joined Lviv Trip 2025</div>
        <div class="activity-time">11 days ago</div>
      </div>
    </div>
    <div class="activity-row">
      <div class="activity-icon" style="background:rgba(255,255,255,0.06);color:var(--ink-2)">${icon('arrowUp')}</div>
      <div class="activity-body">
        <div class="activity-text">You added <b>Groceries — Silpo</b>, split 4 ways</div>
        <div class="activity-time">12 days ago</div>
      </div>
      <div class="activity-amount num">$1,240</div>
    </div>
  </div>

  <div class="sp80"></div>
</div>
${tabbar('activity')}
`;


SCREENS['s-offline'] = `
${sbar()}
<div class="offline-strip">${icon('offline')} You're offline — showing last sync</div>

<!-- Generous header even in offline state -->
<div class="user-hdr">
  <div class="user-hdr-id">
    <div class="av av-lg" style="background:var(--t-coral-bg);color:var(--t-coral);width:48px;height:48px;font-size:17px">M</div>
    <div>
      <div class="name">Maya</div>
      <div class="meta">Friday, 12 November</div>
    </div>
  </div>
  <button class="nav-icon-btn">${icon('search')}</button>
</div>

<div class="scroll">
  <div class="balance">
    <div class="balance-eyebrow">Net balance · last synced 14h ago</div>
    <div class="balance-amount num">
      <span class="cur">$</span><span class="sign">+940</span>
    </div>
    <div class="balance-sub" style="color:var(--neg)">Tap to retry connection</div>
  </div>

  <div class="banner" style="border:1px solid var(--neg-tint);background:rgba(255,111,92,0.04)">
    <div class="banner-icon" style="background:var(--neg-tint);color:var(--neg)">${icon('warn')}</div>
    <div class="banner-body-wrap">
      <div class="banner-title">No internet connection</div>
      <div class="banner-body">You can review existing balances. New expenses and reminders will queue and send when you're back online.</div>
      <div class="banner-cta">${icon('refresh')} Try again</div>
    </div>
  </div>

  <div class="sec"><span>People</span></div>
  <div class="card" style="opacity:0.55;pointer-events:none">
    <div class="row">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">A</div>
      <div class="row-text">
        <div class="row-title">Alex Smith</div>
        <div class="row-sub">Reminder queued — will send once online</div>
      </div>
      <div class="row-right">
        <div class="amt amt-pos num">+$480</div>
        <span class="pill pill-mute">${icon('clock')} queued</span>
      </div>
    </div>
  </div>

  <div class="sp80"></div>
</div>
${tabbar('home')}
`;
