function viewLogin(){return`<main class="pub auth-solo gl-solo">${GL_BG}<div class="gl-card gl-sm" id="lform"><button type="button" class="gl-back" data-act="rback" aria-label="Back">${GL_BACK}</button>
  ${glBrand("sm")}
  ${GL_GOOGLE}
  <div class="gl-div"><span>Or continue with email</span></div>
  <div class="gl-f"><div class="gl-fr"><label for="lid">Email or username</label><input class="gl-in" id="lid" type="text" inputmode="email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"></div>
  <div class="gl-fr"><label for="lpw">Password</label>${glPw("lpw","current-password")}</div>
  <div class="gl-err err" id="lerr" role="alert"></div><button class="gl-btn" data-act="login">Log in</button>
  </div>
  <p class="gl-foot">New here? <button type="button" class="gl-lnk" data-go="register">Create an account</button></p>
  </div></main>`}
function viewRegister(){const e=!!S.glOpen;return`<main class="pub auth-solo gl-solo">${GL_BG}<div class="gl-card gl-reg${e?" is-open":""}" id="rform"><button type="button" class="gl-back" data-act="rback" aria-label="Back">${GL_BACK}</button>
  ${glBrand()}
  <div class="gl-start">${GL_GOOGLE}<button type="button" class="gl-or" data-act="glemail">Or continue with email</button></div>
  <div class="gl-f gl-email">
   <div class="gl-two"><div class="gl-fr"><label for="rn">Full name</label><input class="gl-in" id="rn" autocomplete="name"></div><div class="gl-fr"><label for="ru">Username</label><input class="gl-in" id="ru" autocapitalize="none" autocomplete="username"></div></div>
   <div class="gl-fr"><label for="re">Email</label><input class="gl-in" id="re" type="email" autocomplete="email"></div>
   <div class="gl-two"><div class="gl-fr"><label for="rd">Date of birth</label><input class="gl-in" id="rd" type="date" max="${new Date().toISOString().slice(0,10)}"></div><div class="gl-fr"><label for="rc">Country</label><select class="gl-in" id="rc" autocomplete="country-name">${countryOpts(guessCountry())}</select></div></div>
   <div class="gl-two"><div class="gl-fr"><label for="rs">State <small>(optional)</small></label><input class="gl-in" id="rs" autocomplete="address-level1"></div><div class="gl-fr"><label for="rp">Phone</label><input class="gl-in" id="rp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+${DIAL[guessCountry()]} …"></div></div>
   <div class="gl-two"><div class="gl-fr"><label for="rw">Password</label>${glPw("rw","new-password")}</div><div class="gl-fr"><label for="rw2">Confirm</label>${glPw("rw2","new-password")}</div></div>
   <label class="gl-chk"><input type="checkbox" id="ra"><span>I confirm that I am 18 years or older.</span></label>
   <label class="gl-chk"><input type="checkbox" id="rr"><span>I accept the <button type="button" class="gl-lnk" data-act="legal" data-k="rules">community rules</button> and <button type="button" class="gl-lnk" data-act="legal" data-k="terms">Terms &amp; Conditions</button>. Breaking them can lead to a warning, restrictions, suspension or deletion of my account.</span></label>
   <div class="capw"><div id="nmCaptcha"></div></div>
   <div class="gl-err err" id="rerr" role="alert"></div>
   <button type="button" class="gl-btn" data-act="register">Create account</button>
  </div>
  <p class="gl-foot">Already a member? <button type="button" class="gl-lnk" data-go="login">Log in</button></p></div></main>`}
