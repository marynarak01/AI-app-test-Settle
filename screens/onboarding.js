/* ════════════════════════════════════════════════════════════════════════
   ONBOARDING — Splash, Sign up, OTP
   Professional but warm tone. No casual receipt mock on splash.
   ════════════════════════════════════════════════════════════════════════ */

SCREENS['s-splash'] = `
${sbar()}
<div class="scroll" style="display:flex;flex-direction:column">
  <div style="flex:1;padding:24px 28px;display:flex;flex-direction:column;justify-content:space-between">

    <!-- top: wordmark -->
    <div style="display:flex;align-items:center;gap:10px;padding-top:8px">
      <div style="width:32px;height:32px;border-radius:9px;background:var(--accent);display:flex;align-items:center;justify-content:center;color:var(--accent-ink);font-weight:700">
        <span style="font-size:14px">S</span>
      </div>
      <span style="font-size:15px;font-weight:600;letter-spacing:-0.01em">Settle</span>
    </div>

    <!-- middle: pitch -->
    <div style="margin-top:64px">
      <div class="h1-eyebrow" style="margin-bottom:18px">Shared expenses, settled</div>
      <h1 style="font-size:46px;font-weight:600;letter-spacing:-0.035em;line-height:1.02;color:var(--ink);max-width:340px">
        Track what's owed.<br>
        <span style="color:var(--accent)">Settle without asking.</span>
      </h1>
      <p style="font-size:16px;color:var(--ink-3);line-height:1.55;margin-top:18px;max-width:300px;letter-spacing:-0.005em">
        Log an expense once. Settle handles reminders and collection. Friends can pay in seconds — no account required.
      </p>
    </div>

    <!-- bottom: CTAs -->
    <div style="padding-top:48px;padding-bottom:8px">
      <button class="btn btn-primary" data-go="s-signup">
        Create an account
      </button>
      <div class="sp12"></div>
      <button class="btn btn-outline" data-go="s-otp">
        Sign in
      </button>
      <div style="text-align:center;font-size:11px;color:var(--ink-4);margin-top:22px;line-height:1.55">
        By continuing you agree to our <span style="color:var(--ink-3);text-decoration:underline">Terms</span> and <span style="color:var(--ink-3);text-decoration:underline">Privacy Policy</span>.
      </div>
    </div>

  </div>
</div>
`;


SCREENS['s-signup'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-splash">${icon('back')}</button>
  <span class="nav-title">Step 1 of 2</span>
  <span style="min-width:44px"></span>
</div>
<div class="scroll">
  <div style="padding:8px 24px 24px">
    <h1 class="h1" style="margin-bottom:10px">Create your account</h1>
    <p class="h1-sub" style="margin-bottom:32px;margin-top:0">
      Tell us your name and number. Friends will see your name beside their share of an expense.
    </p>

    <label class="field-label">Your name</label>
    <input class="field" type="text" placeholder="First name" autocomplete="given-name" value="" id="su-name">

    <div class="sp20"></div>

    <label class="field-label">Phone number</label>
    <div style="display:flex;gap:8px;margin-bottom:0">
      <button style="background:var(--surface);border-radius:12px;padding:14px 14px;font-size:16px;display:flex;align-items:center;gap:6px;flex-shrink:0;height:52px;color:var(--ink);font-family:inherit;letter-spacing:-0.01em">
        🇺🇦 +380 ${icon('chevDown')}
      </button>
      <input class="field" type="tel" placeholder="00 000 0000" style="margin:0;flex:1" id="su-phone">
    </div>
    <div style="font-size:12px;color:var(--ink-4);margin-top:10px;padding:0 4px;line-height:1.55">
      We'll send a one-time verification code via SMS.
    </div>
  </div>
</div>
<div class="action-bar">
  <button class="btn btn-primary" data-go="s-otp">Send verification code</button>
</div>
`;


SCREENS['s-otp'] = `
${sbar()}
<div class="nav">
  <button class="nav-back" data-go="s-signup">${icon('back')}</button>
  <span class="nav-title">Step 2 of 2</span>
  <span style="min-width:44px"></span>
</div>
<div class="scroll">
  <div style="padding:8px 24px 24px">
    <h1 class="h1" style="margin-bottom:10px">Enter your code</h1>
    <p class="h1-sub" style="margin-bottom:8px;margin-top:0">
      We sent a 6-digit code to <span style="color:var(--ink);font-weight:500">+380 67 000 0000</span>.
    </p>

    <div class="otp-wrap">
      <input class="otp empty" maxlength="1" type="tel" value="" autofocus>
      <input class="otp empty" maxlength="1" type="tel" value="">
      <input class="otp empty" maxlength="1" type="tel" value="">
      <input class="otp empty" maxlength="1" type="tel" value="">
      <input class="otp empty" maxlength="1" type="tel" value="">
      <input class="otp empty" maxlength="1" type="tel" value="">
    </div>

    <div style="text-align:center;font-size:14px;color:var(--ink-3);margin-top:10px">
      Didn't receive it? <span style="color:var(--ink);font-weight:600">Resend in 0:42</span>
    </div>

    <div class="sp32"></div>

    <div style="background:var(--surface);border-radius:14px;padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
      <div style="width:28px;height:28px;border-radius:8px;background:var(--surface-3);display:flex;align-items:center;justify-content:center;color:var(--ink-2);flex-shrink:0">${icon('shield')}</div>
      <div>
        <div style="font-size:13px;font-weight:600;color:var(--ink);letter-spacing:-0.005em">Sign in without a password</div>
        <div style="font-size:12px;color:var(--ink-3);margin-top:3px;line-height:1.5">Your number is the only credential. It also helps friends find you when settling up.</div>
      </div>
    </div>
  </div>
</div>
<div class="action-bar">
  <button class="btn btn-primary dim" data-go="s-home-empty">Verify and continue</button>
</div>
`;
