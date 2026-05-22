/* ════════════════════════════════════════════════════════════════════════
   GROUPS — list, empty state, new, add people, detail, settings
   Interactive photo & add-people. Empty group name. Polished member flow.
   ════════════════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────────────────
   GROUPS — EMPTY STATE (new addition)
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-groups-empty'] = `
${sbar()}
<div class="h1-wrap" style="display:flex;justify-content:space-between;align-items:flex-end">
  <h1 class="h1">Groups</h1>
  <button class="nav-icon-btn">${icon('search')}</button>
</div>

<div class="scroll">
  <div class="empty" style="padding:32px 32px 24px;flex:0">
    <div class="empty-icon">${icon('users')}</div>
    <div class="empty-title">No groups yet</div>
    <div class="empty-sub">Create a group for a trip, dinner, or shared household. Settle calculates balances and handles reminders.</div>
  </div>

  <div class="sec" style="padding-top:8px"><span>Get started</span></div>

  <button class="tile" data-go="s-new-group">
    <div class="tile-icon" style="background:var(--t-coral-bg);color:var(--t-coral)">${icon('plane')}</div>
    <div class="tile-info">
      <div class="tile-title">Trip</div>
      <div class="tile-sub">Multi-day plans · settle at the end</div>
    </div>
    ${icon('chevR')}
  </button>
  <button class="tile" data-go="s-new-group">
    <div class="tile-icon" style="background:var(--t-blue-bg);color:var(--t-blue)">${icon('building')}</div>
    <div class="tile-info">
      <div class="tile-title">Household</div>
      <div class="tile-sub">Rent, utilities · recurring expenses</div>
    </div>
    ${icon('chevR')}
  </button>
  <button class="tile" data-go="s-new-group">
    <div class="tile-icon" style="background:var(--t-violet-bg);color:var(--t-violet)">${icon('users')}</div>
    <div class="tile-info">
      <div class="tile-title">Friends</div>
      <div class="tile-sub">Dinners, events, regular meet-ups</div>
    </div>
    ${icon('chevR')}
  </button>
  <button class="tile" data-go="s-new-group">
    <div class="tile-icon" style="background:var(--t-teal-bg);color:var(--t-teal)">${icon('category')}</div>
    <div class="tile-info">
      <div class="tile-title">Other</div>
      <div class="tile-sub">Any shared expense</div>
    </div>
    ${icon('chevR')}
  </button>

  <div class="sp64"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-new-group">${icon('plus')} Create a group</button>
</div>
${tabbar('groups')}
`;


/* ─────────────────────────────────────────────────────────────────────
   GROUPS — LIST WITH GROUPS
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-groups-list'] = `
${sbar()}
<div class="h1-wrap" style="display:flex;justify-content:space-between;align-items:flex-end">
  <div>
    <h1 class="h1">Groups</h1>
    <div class="h1-sub" style="margin-top:4px">3 active · $460 outstanding</div>
  </div>
  <button class="nav-icon-btn">${icon('search')}</button>
</div>

<div class="scroll">
  <div style="margin:0 16px 12px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
    <div style="background:var(--surface);border-radius:14px;padding:12px">
      <div style="font-size:10px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.06em;font-weight:500;margin-bottom:6px">Owed to you</div>
      <div class="num" style="font-size:17px;font-weight:600;color:var(--pos)">+$780</div>
    </div>
    <div style="background:var(--surface);border-radius:14px;padding:12px">
      <div style="font-size:10px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.06em;font-weight:500;margin-bottom:6px">You owe</div>
      <div class="num" style="font-size:17px;font-weight:600;color:var(--neg)">−$320</div>
    </div>
    <div style="background:var(--surface);border-radius:14px;padding:12px">
      <div style="font-size:10px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.06em;font-weight:500;margin-bottom:6px">Settled</div>
      <div class="num" style="font-size:17px;font-weight:600;color:var(--ink-2)">5</div>
    </div>
  </div>

  <div style="display:flex;gap:6px;padding:0 16px 12px;overflow-x:auto">
    <button class="pill pill-ink" style="font-size:11px">All · 3</button>
    <button class="pill pill-mute" style="font-size:11px">Active · 2</button>
    <button class="pill pill-mute" style="font-size:11px">Settled · 1</button>
    <button class="pill pill-mute" style="font-size:11px">Recurring · 1</button>
  </div>

  <div class="card">
    <div class="row" data-go="s-group-detail">
      <div class="av av-sq av-lg" style="background:var(--t-coral-bg);color:var(--t-coral)">${icon('plane')}</div>
      <div class="row-text">
        <div class="row-title">Lviv Trip 2025</div>
        <div class="row-sub">8 – 12 November · 7 members</div>
        <div class="av-stack" style="margin-top:6px">
          <div class="av av-xs" style="background:var(--t-blue-bg);color:var(--t-blue)">L</div>
          <div class="av av-xs" style="background:var(--t-amber-bg);color:var(--t-amber)">S</div>
          <div class="av av-xs" style="background:var(--t-violet-bg);color:var(--t-violet)">D</div>
          <div class="av av-xs" style="background:var(--surface-3);color:var(--ink-2);font-size:9px">+4</div>
        </div>
      </div>
      <div class="row-right">
        <div class="amt amt-pos num">+$780</div>
        <span class="pill pill-pos">owed to you</span>
      </div>
    </div>
    <div class="row" data-go="s-apt-detail">
      <div class="av av-sq av-lg" style="background:var(--t-blue-bg);color:var(--t-blue)">${icon('building')}</div>
      <div class="row-text">
        <div class="row-title">Apartment — Kyiv</div>
        <div class="row-sub">Monthly recurring · 4 members</div>
        <div style="display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,0.04);padding:3px 8px;border-radius:100px;margin-top:6px;font-size:10px;color:var(--ink-3);font-weight:500">
          ${icon('repeat')} Renews 1 December
        </div>
      </div>
      <div class="row-right">
        <div class="amt amt-neg num">−$320</div>
        <span class="pill pill-neg">you owe</span>
      </div>
    </div>
    <div class="row">
      <div class="av av-sq av-lg" style="background:var(--t-violet-bg);color:var(--t-violet)">${icon('mountain')}</div>
      <div class="row-text">
        <div class="row-title">Carpathians weekend</div>
        <div class="row-sub">24 – 27 October · 5 members</div>
        <div style="display:inline-flex;align-items:center;gap:5px;background:var(--pos-tint);padding:3px 8px;border-radius:100px;margin-top:6px;font-size:10px;color:var(--pos);font-weight:600">
          ${icon('check')} Fully settled
        </div>
      </div>
      <div class="row-right">
        <div class="amt amt-mute num">$0</div>
        <span class="pill pill-mute">all clear</span>
      </div>
    </div>
  </div>

  <div style="padding:8px 16px 12px">
    <button class="btn btn-outline" data-go="s-new-group" style="border:1.5px dashed rgba(255,255,255,0.1)">
      ${icon('plus')} New group
    </button>
  </div>

  <div class="sp64"></div>
</div>
${tabbar('groups')}
`;


/* ─────────────────────────────────────────────────────────────────────
   NEW GROUP — empty name, interactive photo
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-new-group'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-groups-list">${icon('close')}</button>
  <span class="nav-title">New group</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <div class="sec" style="padding-top:8px"><span>Type</span></div>
  <div style="padding:0 16px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px">
    ${[
      {ic:'plane',    lbl:'Trip',      color:'t-coral',  sel:true},
      {ic:'building', lbl:'Household', color:'t-blue',   sel:false},
      {ic:'users',    lbl:'Friends',   color:'t-violet', sel:false},
      {ic:'category', lbl:'Other',     color:'t-teal',   sel:false},
    ].map((c,i)=>`
      <button onclick="this.parentElement.querySelectorAll('button').forEach(b=>{b.style.background='var(--surface)';b.style.border='1.5px solid transparent';b.querySelector('span').style.color='var(--ink-2)'});this.style.background='var(--surface-2)';this.style.border='1.5px solid var(--accent)';this.querySelector('span').style.color='var(--ink)'"
              style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 4px;background:${c.sel?'var(--surface-2)':'var(--surface)'};border:1.5px solid ${c.sel?'var(--accent)':'transparent'};border-radius:14px;cursor:pointer;font-family:inherit;color:var(--ink)">
        <div style="width:36px;height:36px;border-radius:11px;background:var(--${c.color}-bg);color:var(--${c.color});display:flex;align-items:center;justify-content:center">${icon(c.ic)}</div>
        <span style="font-size:11px;font-weight:600;color:${c.sel?'var(--ink)':'var(--ink-2)'}">${c.lbl}</span>
      </button>
    `).join('')}
  </div>

  <div class="sec"><span>Name &amp; photo</span></div>
  <div style="padding:0 16px;display:flex;gap:12px;margin-bottom:8px;align-items:flex-start">
    <!-- Interactive photo: opens file picker (cosmetic for prototype) -->
    <label class="photo-slot" style="cursor:pointer;position:relative;overflow:hidden" for="grp-photo">
      <input id="grp-photo" type="file" accept="image/*" style="position:absolute;inset:0;opacity:0;cursor:pointer" onchange="if(this.files[0]){const r=new FileReader();r.onload=(e)=>{this.parentElement.style.backgroundImage='url('+e.target.result+')';this.parentElement.style.backgroundSize='cover';this.parentElement.style.backgroundPosition='center';this.parentElement.querySelector('.photo-slot-inner').style.opacity='0'};r.readAsDataURL(this.files[0])}">
      <div class="photo-slot-inner" style="display:flex;flex-direction:column;align-items:center;gap:4px;transition:opacity 0.2s">
        ${icon('camera')}
        <span class="photo-slot-lbl">Photo</span>
      </div>
    </label>
    <input class="field" type="text" placeholder="Group name (e.g. Lviv Trip 2025)" id="grp-name" style="margin:0;flex:1" autocomplete="off">
  </div>
  <div style="padding:0 20px;font-size:11px;color:var(--ink-4);margin-bottom:8px">
    Optional photo — appears next to the group in lists.
  </div>

  <div class="sec"><span>Settings</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('globe')}</div>
      <div class="row-text"><div class="row-title">Currency</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">$ USD</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('calendar')}</div>
      <div class="row-text">
        <div class="row-title">Dates</div>
        <div class="row-sub">Optional — for reminders</div>
      </div>
      <div style="font-size:14px;color:var(--ink-3);font-weight:500">Add</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('repeat')}</div>
      <div class="row-text">
        <div class="row-title">Recurring</div>
        <div class="row-sub">Rent, utilities, subscriptions</div>
      </div>
      <div class="toggle"></div>
    </div>
  </div>

  <div class="sec">
    <span>Members</span>
    <span class="sec-action" data-go="s-add-people">+ Add people</span>
  </div>
  <div class="card">
    <div class="row">
      <div class="av av-sm" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="row-text">
        <div class="row-title">Maya <span style="font-size:12px;color:var(--ink-3);font-weight:400">(you)</span></div>
        <div class="row-sub">Organiser</div>
      </div>
      <span class="pill pill-pos">${icon('check')} joined</span>
    </div>
    <div class="row" data-go="s-add-people">
      <div class="av av-sm" style="background:var(--surface-3);color:var(--ink);width:32px;height:32px">${icon('userPlus')}</div>
      <div class="row-text">
        <div class="row-title" style="color:var(--ink)">Add or invite people</div>
        <div class="row-sub">From contacts, phone, or share a link</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sp64"></div>
</div>

<div class="action-bar">
  <button class="btn btn-secondary" data-go="s-group-detail">Create group</button>
</div>
`;


/* ─────────────────────────────────────────────────────────────────────
   ADD PEOPLE — fully interactive
   - Selected chips update live
   - Each contact row toggles & updates counter
   - "Done" returns to group with subtle toast
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-add-people'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-new-group">${icon('back')}</button>
  <span class="nav-title">Add people</span>
  <span class="nav-action" data-go="s-new-group" id="ap-done" style="color:var(--ink)">Done · <span id="ap-done-count">2</span></span>
</div>

<div style="padding:6px 16px 14px;flex-shrink:0">
  <div style="display:flex;align-items:center;gap:8px;background:var(--surface);border-radius:12px;padding:10px 14px;color:var(--ink-3)">
    ${icon('search')}
    <input type="text" placeholder="Search contacts or paste phone number" oninput="filterContacts(this.value)" style="background:transparent;border:none;outline:none;color:var(--ink);font-size:15px;flex:1;font-family:inherit">
  </div>
</div>

<div id="ap-selected-strip" style="padding:0 16px 8px;display:flex;flex-wrap:wrap;gap:6px;flex-shrink:0;align-items:center;min-height:32px">
  <span style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.06em;font-weight:500">Added:</span>
  <!-- chips render here -->
</div>

<div class="scroll">
  <div class="invite-strip" style="margin-top:8px">
    <button class="invite-btn">
      <div class="invite-btn-icon" style="background:var(--surface-3);color:var(--ink)">${icon('share')}</div>
      <span class="invite-btn-lbl">Share</span>
    </button>
    <button class="invite-btn">
      <div class="invite-btn-icon" style="background:var(--info-tint);color:var(--info)">${icon('link')}</div>
      <span class="invite-btn-lbl">Copy link</span>
    </button>
    <button class="invite-btn">
      <div class="invite-btn-icon" style="background:var(--warn-tint);color:var(--warn)">${icon('qr')}</div>
      <span class="invite-btn-lbl">QR code</span>
    </button>
  </div>

  <div class="sec"><span>Recent contacts</span></div>
  <div class="card" id="ap-contacts">
    ${[
      {id:'sasha', name:'Sasha Smith', sub:'In Carpathians weekend', color:'t-violet', initial:'S', sel:true},
      {id:'lena',  name:'Lena Smith',     sub:'Frequent',               color:'t-teal',   initial:'L', sel:true},
      {id:'dima',  name:'Dima Smith',  sub:'Coffee earlier today',    color:'t-amber',  initial:'D', sel:false},
      {id:'tom',   name:'Tom Smith',  sub:'In 2 groups',             color:'t-blue',   initial:'T', sel:false},
      {id:'alex',  name:'Alex Smith',     sub:'Frequent · owes you $480',color:'t-pink',   initial:'A', sel:false},
    ].map(p=>`
      <div class="contact-row" data-contact="${p.id}" data-name="${p.name.split(' ')[0]}" data-initial="${p.initial}" data-color="${p.color}" onclick="toggleContact(this)">
        <div class="contact-check ${p.sel?'checked':''}">${icon('check')}</div>
        <div class="av av-sm" style="background:var(--${p.color}-bg);color:var(--${p.color})">${p.initial}</div>
        <div class="contact-info">
          <div class="contact-name">${p.name}</div>
          <div class="contact-sub">${p.sub}</div>
        </div>
      </div>
    `).join('')}
  </div>

  <div class="sec"><span>From your phone</span></div>
  <div class="card">
    <div class="contact-row" data-contact="natasha" data-name="Natasha" data-initial="N" data-color="ink" onclick="toggleContact(this)">
      <div class="contact-check">${icon('check')}</div>
      <div class="av av-sm" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">N</div>
      <div class="contact-info">
        <div class="contact-name">Natasha Smith</div>
        <div class="contact-sub">+380 67 222 1011</div>
      </div>
    </div>
    <div class="contact-row" data-contact="mira" data-name="Mira" data-initial="M" data-color="ink" onclick="toggleContact(this)">
      <div class="contact-check">${icon('check')}</div>
      <div class="av av-sm" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">M</div>
      <div class="contact-info">
        <div class="contact-name">Mira Smith</div>
        <div class="contact-sub">+380 50 119 3382</div>
      </div>
    </div>
  </div>

  <div style="padding:8px 16px 12px">
    <button class="btn btn-outline" style="border:1.5px dashed rgba(255,255,255,0.1);justify-content:flex-start;gap:14px;padding:0 16px">
      <div class="av av-sm" style="background:var(--surface-3);color:var(--ink)">${icon('userPlus')}</div>
      <div style="text-align:left">
        <div style="font-size:14px;font-weight:600;color:var(--ink)">Add by phone or email</div>
        <div style="font-size:11px;color:var(--ink-3);font-weight:400;margin-top:2px">No installation required for them</div>
      </div>
    </button>
  </div>

  <div class="sp64"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-new-group" onclick="showAddedToast()">
    <span id="ap-cta-text">Add 2 people</span>
  </button>
</div>

<script>
  // Live selected count + chip strip
  if(!window._apInit){
    window._apInit = true;
    window.toggleContact = function(row){
      const chk = row.querySelector('.contact-check');
      chk.classList.toggle('checked');
      renderSelected();
    };
    window.filterContacts = function(q){
      q = (q||'').toLowerCase();
      document.querySelectorAll('#ap-contacts .contact-row').forEach(r=>{
        const name = r.querySelector('.contact-name').textContent.toLowerCase();
        r.style.display = name.includes(q) ? '' : 'none';
      });
    };
    window.renderSelected = function(){
      const strip = document.getElementById('ap-selected-strip');
      if(!strip) return;
      const selected = [...document.querySelectorAll('#s-add-people .contact-row .contact-check.checked')]
        .map(c=>c.closest('.contact-row'));
      const label = '<span style="font-size:11px;color:var(--ink-3);text-transform:uppercase;letter-spacing:0.06em;font-weight:500">Added:</span>';
      strip.innerHTML = label + (selected.length===0
        ? '<span style="font-size:12px;color:var(--ink-4)">No one yet — tap a contact to add</span>'
        : selected.map(r=>{
            const name = r.dataset.name;
            const initial = r.dataset.initial;
            const color = r.dataset.color;
            const isSpecial = color==='ink';
            const initialBg = isSpecial ? 'rgba(255,255,255,0.06)' : 'var(--'+color+'-bg)';
            const initialFg = isSpecial ? 'var(--ink-2)' : 'var(--'+color+')';
            return '<div style="display:flex;align-items:center;gap:6px;background:var(--surface);color:var(--ink);border-radius:100px;padding:4px 10px 4px 4px"><div class="av av-xs" style="background:'+initialBg+';color:'+initialFg+'">'+initial+'</div><span style="font-size:11px;font-weight:600">'+name+'</span><span style="color:var(--ink-3);width:14px;height:14px;display:flex;align-items:center;justify-content:center">×</span></div>';
          }).join(''));
      const count = selected.length;
      const cnt = document.getElementById('ap-done-count');
      if(cnt) cnt.textContent = count;
      const cta = document.getElementById('ap-cta-text');
      if(cta) cta.textContent = count===0 ? 'Skip' : 'Add '+count+' '+(count===1?'person':'people');
    };
    window.showAddedToast = function(){
      const count = document.querySelectorAll('#s-add-people .contact-check.checked').length;
      if(count===0) return;
      const t = document.createElement('div');
      t.className = 'toast';
      t.innerHTML = '${icon('check').replace(/'/g,'')} '+count+' '+(count===1?'person':'people')+' added';
      document.querySelector('.iphone-screen').appendChild(t);
      setTimeout(()=>t.remove(), 1800);
    };
    // initial render on next tick after screen mounts
    setTimeout(()=>{ if(document.getElementById('s-add-people')) renderSelected(); }, 50);
  }
</script>
`;


/* ─────────────────────────────────────────────────────────────────────
   GROUP DETAIL — Lviv Trip
   - "3 more" → expandable list affordance
   - Members shown with subtle paid/unpaid difference
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-group-detail'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-groups-list">${icon('back')}</button>
  <span class="nav-title">Lviv Trip 2025</span>
  <button class="nav-icon-btn" data-go="s-group-settings">${icon('dots')}</button>
</div>

<div class="scroll">
  <div style="padding:8px 24px 18px">
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:18px">
      <div class="av av-sq av-xl" style="background:var(--t-coral-bg);color:var(--t-coral);width:64px;height:64px">${icon('plane')}</div>
      <div>
        <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.06em;text-transform:uppercase;font-weight:500;margin-bottom:4px">Trip · 8 – 12 Nov · 7 members</div>
        <div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;color:var(--ink)">Lviv Trip 2025</div>
      </div>
    </div>

    <div style="background:var(--surface);border-radius:18px;padding:18px;display:flex;justify-content:space-between;align-items:center">
      <div>
        <div style="font-size:11px;color:var(--ink-3);letter-spacing:0.06em;text-transform:uppercase;font-weight:500;margin-bottom:4px">You're owed</div>
        <div class="num" style="font-size:36px;font-weight:600;letter-spacing:-0.03em;color:var(--pos);line-height:1">+$780</div>
        <div style="font-size:12px;color:var(--ink-3);margin-top:6px">from 2 members</div>
      </div>
      <button class="btn btn-primary" style="width:auto;padding:0 16px;height:42px;font-size:14px" data-go="s-settle-cash">
        ${icon('handshake')} Settle up
      </button>
    </div>
  </div>

  <!-- Members — subtle paid/unpaid distinction -->
  <div class="sec">
    <span>Members · 7</span>
    <span class="sec-action" data-go="s-add-people">+ Add</span>
  </div>
  <div class="card">
    <div class="split-row">
      <div class="av" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="split-info">
        <div class="split-name">Maya <span style="font-size:12px;color:var(--ink-3);font-weight:400">(you · organiser)</span></div>
        <div class="split-sub">Paid $1,240 across 6 expenses</div>
      </div>
      <div class="split-right">
        <div class="amt amt-pos num">+$780</div>
      </div>
    </div>
    <div class="split-row is-unpaid">
      <div class="av" style="background:var(--t-blue-bg);color:var(--t-blue)">L</div>
      <div class="split-info">
        <div class="split-name">Lena Smith</div>
        <div class="split-sub">$120 paid · $180 outstanding</div>
      </div>
      <div class="split-right">
        <div class="amt amt-neg num">−$180</div>
        <span class="pill pill-warn">${icon('clock')} due</span>
      </div>
    </div>
    <div class="split-row is-unpaid">
      <div class="av" style="background:var(--t-amber-bg);color:var(--t-amber)">S</div>
      <div class="split-info">
        <div class="split-name">Sasha Smith</div>
        <div class="split-sub">Not yet paid</div>
      </div>
      <div class="split-right">
        <div class="amt amt-neg num">−$200</div>
        <span class="pill pill-warn">${icon('clock')} pending</span>
      </div>
    </div>
    <div class="split-row is-paid">
      <div class="av" style="background:var(--t-violet-bg);color:var(--t-violet)">D</div>
      <div class="split-info">
        <div class="split-name">Dima Smith</div>
        <div class="split-sub">Settled 3 days ago</div>
      </div>
      <div class="split-right">
        <div class="amt amt-mute num">$0</div>
        <span class="pill pill-pos">settled</span>
      </div>
    </div>

    <!-- Collapsed "see all" row — clearer label -->
    <div class="split-row" style="cursor:pointer" onclick="document.querySelectorAll('#s-group-detail .more-mem').forEach(m=>m.style.display='flex');this.style.display='none'">
      <div class="av-stack">
        <div class="av av-sm" style="background:var(--t-teal-bg);color:var(--t-teal);width:32px;height:32px">T</div>
        <div class="av av-sm" style="background:var(--t-pink-bg);color:var(--t-pink);width:32px;height:32px">O</div>
        <div class="av av-sm" style="background:var(--t-lime-bg);color:var(--t-lime);width:32px;height:32px">P</div>
      </div>
      <div class="split-info" style="margin-left:4px">
        <div class="split-name" style="color:var(--ink);font-size:14px">Show 3 more members</div>
        <div class="split-sub">Tom, Olia, Petro</div>
      </div>
      <div class="row-arrow" style="color:var(--ink)">${icon('chevDown')}</div>
    </div>

    <!-- Hidden additional members -->
    <div class="split-row is-paid more-mem" style="display:none">
      <div class="av" style="background:var(--t-teal-bg);color:var(--t-teal)">T</div>
      <div class="split-info">
        <div class="split-name">Tom Smith</div>
        <div class="split-sub">Settled</div>
      </div>
      <div class="split-right"><div class="amt amt-mute num">$0</div><span class="pill pill-pos">settled</span></div>
    </div>
    <div class="split-row is-paid more-mem" style="display:none">
      <div class="av" style="background:var(--t-pink-bg);color:var(--t-pink)">O</div>
      <div class="split-info">
        <div class="split-name">Olia Smith</div>
        <div class="split-sub">Settled</div>
      </div>
      <div class="split-right"><div class="amt amt-mute num">$0</div><span class="pill pill-pos">settled</span></div>
    </div>
    <div class="split-row is-paid more-mem" style="display:none">
      <div class="av" style="background:var(--t-lime-bg);color:var(--t-lime)">P</div>
      <div class="split-info">
        <div class="split-name">Petro Smith</div>
        <div class="split-sub">Settled</div>
      </div>
      <div class="split-right"><div class="amt amt-mute num">$0</div><span class="pill pill-pos">settled</span></div>
    </div>
  </div>

  <div class="sec">
    <span>Expenses · 12</span>
    <span class="sec-action" data-go="s-add-amount">+ Add</span>
  </div>
  <div class="card">
    ${[
      {name:'Hotel — 4 nights',  cat:'home2', day:'11 Nov', amt:'1,240', who:'You paid',   split:'split 7 ways'},
      {name:'Train tickets',     cat:'plane', day:'8 Nov',  amt:'420',   who:'You paid',   split:'split 5 ways'},
      {name:'Dinner · Bachevsky',cat:'food',  day:'10 Nov', amt:'320',   who:'Lena paid',  split:'4 ways'},
      {name:'Taxi rides',        cat:'car',   day:'9 Nov',  amt:'85',    who:'Sasha paid', split:'split 3 ways'},
      {name:'Coffee · Lviv Croissants',cat:'food',day:'10 Nov',amt:'42', who:'Dima paid',  split:'4 ways'},
    ].map(e=>`
      <div class="row">
        <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2)">${icon(e.cat)}</div>
        <div class="row-text">
          <div class="row-title">${e.name}</div>
          <div class="row-sub">${e.day} · ${e.who} · ${e.split}</div>
        </div>
        <div class="row-right">
          <div class="amt num">$${e.amt}</div>
        </div>
      </div>
    `).join('')}
  </div>

  <div class="sp80"></div>
</div>

<div class="action-bar">
  <button class="btn btn-primary" data-go="s-add-amount">${icon('plus')} Add expense</button>
</div>
${tabbar('groups')}
`;


/* ─────────────────────────────────────────────────────────────────────
   GROUP SETTINGS
   ───────────────────────────────────────────────────────────────────── */
SCREENS['s-group-settings'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-group-detail">${icon('back')}</button>
  <span class="nav-title">Group settings</span>
  <span style="min-width:44px"></span>
</div>

<div class="scroll">
  <div style="padding:14px 24px 18px;text-align:center">
    <div class="av av-sq av-xl" style="background:var(--t-coral-bg);color:var(--t-coral);margin:0 auto 14px;width:64px;height:64px">${icon('plane')}</div>
    <div style="font-size:18px;font-weight:600;letter-spacing:-0.018em">Lviv Trip 2025</div>
    <div style="font-size:12px;color:var(--ink-3);margin-top:4px">Trip · 7 members · 8 – 12 November</div>
    <button class="btn-text" style="margin-top:8px;color:var(--ink-2)">Edit name &amp; photo</button>
  </div>

  <div class="sec"><span>Group</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('globe')}</div>
      <div class="row-text"><div class="row-title">Currency</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">$ USD</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('calendar')}</div>
      <div class="row-text"><div class="row-title">Dates</div></div>
      <div style="font-size:14px;color:var(--ink);font-weight:500">8 – 12 November</div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sec"><span>Reminders &amp; behaviour</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('bell')}</div>
      <div class="row-text">
        <div class="row-title">Automatic reminders</div>
        <div class="row-sub">Every 3 days, up to 3 reminders</div>
      </div>
      <div class="toggle on"></div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('handshake')}</div>
      <div class="row-text">
        <div class="row-title">Simplify debts</div>
        <div class="row-sub">Reduce transactions when settling</div>
      </div>
      <div class="toggle on"></div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:rgba(255,255,255,0.05);color:var(--ink-2);width:32px;height:32px">${icon('repeat')}</div>
      <div class="row-text">
        <div class="row-title">Recurring</div>
        <div class="row-sub">For utilities, rent, subscriptions</div>
      </div>
      <div class="toggle"></div>
    </div>
  </div>

  <div class="sec"><span>Members</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sm" style="background:var(--t-coral-bg);color:var(--t-coral)">M</div>
      <div class="row-text">
        <div class="row-title">Maya (you)</div>
        <div class="row-sub">Organiser</div>
      </div>
      <span class="pill pill-pos">admin</span>
    </div>
    <div class="row" data-go="s-add-people">
      <div class="av av-sm" style="background:rgba(255,255,255,0.05);color:var(--ink)">${icon('userPlus')}</div>
      <div class="row-text">
        <div class="row-title" style="color:var(--ink)">Add or invite people</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sec"><span style="color:var(--neg)">Danger zone</span></div>
  <div class="card">
    <div class="row">
      <div class="av av-sq" style="background:var(--neg-tint);color:var(--neg);width:32px;height:32px">${icon('logout')}</div>
      <div class="row-text">
        <div class="row-title" style="color:var(--neg)">Leave group</div>
        <div class="row-sub">Outstanding balances must be settled first</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
    <div class="row">
      <div class="av av-sq" style="background:var(--neg-tint);color:var(--neg);width:32px;height:32px">${icon('trash')}</div>
      <div class="row-text">
        <div class="row-title" style="color:var(--neg)">Delete group</div>
        <div class="row-sub">Permanently removes all expenses</div>
      </div>
      <div class="row-arrow">${icon('chevR')}</div>
    </div>
  </div>

  <div class="sp64"></div>
</div>
`;
