import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<div class="topbar">
    <div class="container"><span>📍 કાલોલ, ગુજરાત · Discover businesses around you</span><span>આપણું કાલોલ, આપણી ઓળખ · આપણી સ્થાનિક દુકાનો, આપણી શાન</span></div>
  </div>
  <header>
    <div class="container nav">
      <a class="brand" href="#home" aria-label="Kalol Connect home"><span class="brand-mark">K</span><span>KALOL CONNECT<small>સ્થાનિક શોધો · સ્થાનિકને સાથ આપો</small></span></a>
      <button class="lang-toggle" id="languageToggle" type="button" aria-label="Switch language">ENGLISH</button>
      <nav class="navlinks" aria-label="Main navigation">
        <a href="#explore">Explore · શોધો</a><a href="#offers">Offers · ઑફર્સ</a><a href="#pricing">Pricing · ભાવ</a><a href="#how">How it works · રીત</a>
        <a class="btn btn-primary" href="https://forms.gle/JZ2N3u24Mu3RhqeAA" target="_blank" rel="noopener noreferrer">તમારો વ્યવસાય ઉમેરો ↗</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="container hero-grid">
        <div>
          <div class="eyebrow"><span class="dot"></span> કાલોલનું લોકલ બિઝનેસ ગાઇડ · YOUR LOCAL GUIDE</div>
          <h1>કાલોલમાં શોધો <span>તમારી પસંદનું.</span></h1>
          <p class="hero-copy">કાલોલની દુકાનો, સ્વાદિષ્ટ ખાણીપીણી, ઉપયોગી સેવાઓ અને ખાસ ઑફર્સ — બધું એક જ જગ્યાએ. નજીકના વ્યવસાયોને શોધો અને આપણા શહેરના વેપારીઓને પ્રોત્સાહન આપો.</p>
          <div class="hero-actions"><a class="btn btn-primary" href="#explore">વ્યવસાયો શોધો <span>→</span></a><a class="btn btn-light" href="https://forms.gle/JZ2N3u24Mu3RhqeAA" target="_blank" rel="noopener noreferrer">હું વેપારી છું ↗</a></div>
          <div class="hero-note">આપણું શહેર, આપણી ઓળખ · કાલોલના સ્થાનિક વેપારને એક નવી ઓળખ.</div>
        </div>
        <div class="hero-card">
          <div class="hero-photo"><div><span>📍</span>YOUR PHOTO GOES HERE<br><small>Kalol town / local landmark</small></div></div>
          <h3>Something local is happening.</h3><p>Find places, people and offers close to home.</p>
          <div class="mini-tags"><span>Local shops</span><span>Food & cafés</span><span>Special offers</span></div>
        </div>
      </div>
    </section>

    <div class="container search-wrap">
      <div class="search-box"><span class="search-icon">⌕</span><input id="searchInput" type="search" placeholder="દુકાન, ખાણીપીણી કે સેવા શોધો... / Search local businesses" aria-label="Search businesses"><button class="btn btn-primary" onclick="searchBusinesses()">શોધો</button></div>
    </div>

    <section id="categories">
      <div class="container">
        <div class="section-head"><div><div class="kicker">તમારી પસંદગીની કેટેગરી · Explore by category</div><h2>શું શોધવું છે આજે?</h2><p>કાલોલમાં દુકાનો, સેવાઓ અને આસપાસની જગ્યાઓ સરળતાથી શોધો.</p></div></div>
        <div class="categories">
          <button class="category" data-category="Food"><span class="emoji">🍽️</span><strong>ખાણીપીણી · Food & cafés</strong><small>રેસ્ટોરન્ટ, બેકરી</small></button>
          <button class="category" data-category="Shopping"><span class="emoji">🛍️</span><strong>ખરીદી · Shopping</strong><small>કપડાં, ભેટો અને વધુ</small></button>
          <button class="category" data-category="Electronics"><span class="emoji">📱</span><strong>ઇલેક્ટ્રોનિક્સ</strong><small>મોબાઇલ, ગેજેટ્સ</small></button>
          <button class="category" data-category="Education"><span class="emoji">📚</span><strong>શિક્ષણ · Education</strong><small>ક્લાસિસ, સ્ટેશનરી</small></button>
          <button class="category" data-category="Services"><span class="emoji">🛠️</span><strong>સેવાઓ · Services</strong><small>રિપેરિંગ અને નિષ્ણાતો</small></button>
          <button class="category" data-category="Health"><span class="emoji">➕</span><strong>આરોગ્ય · Health</strong><small>ક્લિનિક, મેડિકલ</small></button>
        </div>
      </div>
    </section>

    <section class="business-section" id="explore">
      <div class="container">
        <div class="section-head"><div><div class="kicker">કાલોલના સ્થાનિક વ્યવસાયો · Local directory</div><h2>આપણા શહેરના વ્યવસાયો</h2><p>આ નમૂનાના કાર્ડ છે. અહીં ચકાસેલી સ્થાનિક દુકાનો અને સેવાઓની વિગતો ઉમેરવામાં આવશે.</p></div><a class="text-link" href="#join">તમારો વ્યવસાય ઉમેરો →</a></div>
        <div class="filters">
          <button class="filter active" data-filter="All">બધા વ્યવસાયો</button>
          <button class="filter" data-filter="Food">Food</button>
          <button class="filter" data-filter="Shopping">Shopping</button>
          <button class="filter" data-filter="Electronics">Electronics</button>
          <button class="filter" data-filter="Education">Education</button>
          <button class="filter" data-filter="Services">Services</button>
        </div>
        <div class="business-grid" id="businessGrid">
          <article class="business-card" data-category="Food" data-name="Sample cafe">
            <div class="business-image"><span class="badge">SAMPLE LISTING</span><div><span class="placeholder-icon">☕</span>Replace with café photo</div></div>
            <div class="business-info"><h3>Sample Café Name</h3><p>Food & cafés · Add a short description here.</p><div class="business-meta"><span>📍 Kalol · Address to be added</span><a class="text-link" href="#join">Details →</a></div></div>
          </article>
          <article class="business-card" data-category="Shopping" data-name="Sample clothing store">
            <div class="business-image"><span class="badge">SAMPLE LISTING</span><div><span class="placeholder-icon">👕</span>Replace with shop photo</div></div>
            <div class="business-info"><h3>Sample Fashion Store</h3><p>Shopping · Add products and store details here.</p><div class="business-meta"><span>📍 Kalol · Address to be added</span><a class="text-link" href="#join">Details →</a></div></div>
          </article>
          <article class="business-card" data-category="Electronics" data-name="Sample electronics shop">
            <div class="business-image"><span class="badge">SAMPLE LISTING</span><div><span class="placeholder-icon">📱</span>Replace with store photo</div></div>
            <div class="business-info"><h3>Sample Electronics Shop</h3><p>Electronics · Add services and contact details.</p><div class="business-meta"><span>📍 Kalol · Address to be added</span><a class="text-link" href="#join">Details →</a></div></div>
          </article>
          <article class="business-card" data-category="Education" data-name="Sample learning centre">
            <div class="business-image"><span class="badge">SAMPLE LISTING</span><div><span class="placeholder-icon">📚</span>Replace with classroom photo</div></div>
            <div class="business-info"><h3>Sample Learning Centre</h3><p>Education · Add subjects and class details.</p><div class="business-meta"><span>📍 Kalol · Address to be added</span><a class="text-link" href="#join">Details →</a></div></div>
          </article>
          <article class="business-card" data-category="Services" data-name="Sample repair service">
            <div class="business-image"><span class="badge">SAMPLE LISTING</span><div><span class="placeholder-icon">🔧</span>Replace with service photo</div></div>
            <div class="business-info"><h3>Sample Repair Service</h3><p>Services · Add repair or service information.</p><div class="business-meta"><span>📍 Kalol · Address to be added</span><a class="text-link" href="#join">Details →</a></div></div>
          </article>
          <article class="business-card" data-category="Health" data-name="Sample health centre">
            <div class="business-image"><span class="badge">SAMPLE LISTING</span><div><span class="placeholder-icon">➕</span>Replace with clinic photo</div></div>
            <div class="business-info"><h3>Sample Health Centre</h3><p>Health · Add verified clinic information.</p><div class="business-meta"><span>📍 Kalol · Address to be added</span><a class="text-link" href="#join">Details →</a></div></div>
          </article>
        </div>
      </div>
    </section>
`;
    <section class="offers" id="offers">
      <div class="container">
        <div class="section-head"><div><div class="kicker">કાલોલની ખાસ ઑફર્સ · Local highlights</div><h2>ખાસ ઑફર્સ અને બચત</h2><p>સ્થાનિક વેપારીઓ તરફથી મળતી ચકાસેલી ઑફર્સ અહીં જોવા મળશે.</p></div></div>
        <div class="offer-grid">
          <div class="offer-card"><div><div class="offer-label">Offer placeholder 01</div><h3>Your next favourite local deal.</h3><p>Business name · Offer details · Validity dates</p></div><div class="offer-symbol">🏷️</div></div>
          <div class="offer-card"><div><div class="offer-label">Offer placeholder 02</div><h3>Special offers from Kalol shops.</h3><p>Business name · Offer details · Validity dates</p></div><div class="offer-symbol">✨</div></div>
        </div>
      </div>
    </section>

    <section class="pricing-section" id="pricing">
      <div class="container">
        <div class="section-head"><div><div class="kicker">સરળ અને સ્પષ્ટ ભાવ · Pricing</div><h2>તમારા વ્યવસાયને ઓળખ અપાવો.</h2><p>તમારા વ્યવસાયની લિસ્ટિંગ ઉમેરો અથવા જાહેરાત દ્વારા વધુ લોકો સુધી પહોંચો.</p></div></div>
        <div class="pricing-grid">
          <article class="price-card featured">
            <span class="popular">POPULAR STARTER</span>
            <h3>Premium Business Listing</h3>
            <div class="price">₹200 <small>/ one-time</small></div>
            <div class="duration">Active for 6 months</div>
            <p>A complete business profile to help local customers discover and contact you.</p>
            <ul><li>Business name, category and description</li><li>Address and contact details</li><li>Up to 5 business photographs</li><li>WhatsApp and map links</li><li>Featured placement on the homepage</li><li>One special offer highlight</li></ul>
            <a class="btn btn-primary" href="https://forms.gle/JZ2N3u24Mu3RhqeAA" target="_blank" rel="noopener noreferrer">Choose premium listing ↗</a>
          </article>
          <article class="price-card">
            <h3>Homepage Banner Ad</h3>
            <div class="price">₹499 <small>/ 7 days</small></div>
            <div class="duration">Suggested launch rate</div>
            <p>Give your shop, service or promotion a prominent banner placement on the homepage.</p>
            <ul><li>One banner image and short message</li><li>Business name and contact link</li><li>Placement on the homepage</li><li>Seven-day campaign</li><li>Artwork supplied by advertiser or quoted separately</li></ul>
            <a class="btn btn-light" href="https://forms.gle/JZ2N3u24Mu3RhqeAA" target="_blank" rel="noopener noreferrer">Enquire about banner ↗</a>
          </article>
          <article class="price-card">
            <h3>Featured Offer / Promotion</h3>
            <div class="price">₹199 <small>/ 7 days</small></div>
            <div class="duration">Suggested launch rate</div>
            <p>Highlight a verified discount, new arrival, event or limited-time promotion.</p>
            <ul><li>Featured offer card on the Offers section</li><li>Business name and offer details</li><li>Link to call or WhatsApp</li><li>Seven-day campaign</li><li>Offer validity clearly displayed</li></ul>
            <a class="btn btn-light" href="https://forms.gle/JZ2N3u24Mu3RhqeAA" target="_blank" rel="noopener noreferrer">Promote an offer ↗</a>
          </article>
        </div>
        <p class="pricing-note">Launch prices are proposed rates and can be changed before publishing. Advertising is subject to space availability, content approval and confirmation of dates. No customer reach or sales are guaranteed. Paid placements will be labelled as advertisements.</p>
      </div>
    </section>

    <section id="how">
      <div class="container">
        <div class="section-head"><div><div class="kicker">દરેક માટે સરળ · Simple for everyone</div><h2>કાલોલ કનેક્ટ કેવી રીતે કામ કરે છે?</h2><p>રહેવાસીઓ માટે સ્થાનિક વ્યવસાયો શોધવાની અને વેપારીઓ માટે ઓળખ વધારવાની સરળ રીત.</p></div></div>
        <div class="how-grid">
          <div class="step"><div class="step-num">01</div><h3>શોધો · Discover</h3><p>Visitors browse categories or search for the local shop or service they need.</p></div>
          <div class="step"><div class="step-num">02</div><h3>જોડાઓ · Connect</h3><p>They use the verified contact details, location or WhatsApp link to reach a business.</p></div>
          <div class="step"><div class="step-num">03</div><h3>સ્થાનિક વિકાસ · Grow local</h3><p>Local businesses get more visibility and residents support their town.</p></div>
        </div>
      </div>
    </section>

    <section class="join" id="join">
      <div class="container join-grid"><div><div class="kicker" style="color:#ffd17a">કાલોલના વેપારીઓ માટે · For local business owners</div><h2>તમારા વ્યવસાયને કાલોલમાં ઓળખ અપાવો.</h2><p>કાલોલમાં દુકાન, કૅફે કે કોઈ સેવા ચલાવો છો? લિસ્ટિંગ માટે ફોર્મ भरो. વિગતો ચકાસ્યા પછી જ તેને વેબસાઇટ પર મૂકવામાં આવશે.</p></div><a class="btn" href="https://forms.gle/JZ2N3u24Mu3RhqeAA" target="_blank" rel="noopener noreferrer">લિસ્ટિંગ માટે ફોર્મ भरो ↗</a></div>
    </section>
  </main>

  <nav class="app-bottom-nav" aria-label="Quick navigation">
    <a href="#home"><span>⌂</span><small>હોમ</small></a>
    <a href="#categories"><span>▦</span><small>શોધો</small></a>
    <a href="#offers"><span>％</span><small>ઑફર્સ</small></a>
    <a href="#join"><span>＋</span><small>વ્યવસાય ઉમેરો</small></a>
  </nav>

  <footer>
    <div class="container">
      <div class="footer-grid">
        <div><a class="brand" href="#home"><span class="brand-mark">K</span><span>KALOL CONNECT<small>સ્થાનિક શોધો · સ્થાનિકને સાથ આપો</small></span></a><p>કાલોલ, ગુજરાત માટેનું આપણું સ્થાનિક બિઝનેસ ગાઇડ. નજીકની દુકાનો અને સેવાઓ શોધો, સ્થાનિક વેપારીઓને સહારો આપો.</p></div>
        <div class="footer-links"><a href="#explore">Explore · શોધો</a><a href="#offers">Offers · ઑફર્સ</a><a href="#pricing">Pricing · ભાવ</a><a href="#how">How it
    ];

    const guToEnMap = new Map(guToEn);
    const langToggle = document.getElementById('languageToggle');
    let currentLanguage = localStorage.getItem('kalolConnectLanguage') || 'gu';

    function switchLanguage(language) {
      const toEnglish = language === 'en';
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);

      nodes.forEach(node => {
        if (node.parentElement?.closest('#languageToggle')) return;
        let value = node.nodeValue;
        guToEn.forEach(([gu, en]) => {
          value = toEnglish
            ? value.replaceAll(gu, en)
            : value.replaceAll(en, gu);
        });
        node.nodeValue = value;
      });

      const search = document.getElementById('searchInput');
      search.placeholder = toEnglish
        ? 'Search for a shop, food or service...'
        : 'દુકાન, ખાણીપીણી કે સેવા શોધો...';
      langToggle.textContent = toEnglish ? 'ગુજરાતી' : 'ENGLISH';
      document.documentElement.lang = toEnglish ? 'en' : 'gu';
      currentLanguage = language;
      localStorage.setItem('kalolConnectLanguage', language);
    }

    langToggle.addEventListener('click', () =>
      switchLanguage(currentLanguage === 'gu' ? 'en' : 'gu')
    );

    if (currentLanguage === 'en') switchLanguage('en');

    document.getElementById('year').textContent = new Date().getFullYear();

    // Search and category filtering
    const cards = [...document.querySelectorAll('.business-card')];
    const filters = [...document.querySelectorAll('.filter')];
    let activeFilter = 'All';

    function applyFilters() {
      const query = document.getElementById('searchInput').value.trim().toLowerCase();
      let visible = 0;

      cards.forEach(card => {
        const categoryMatch =
          activeFilter === 'All' || card.dataset.category === activeFilter;
        const textMatch =
          (card.innerText + ' ' + card.dataset.name).toLowerCase().includes(query);
        const show = categoryMatch && textMatch;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      let empty = document.getElementById('emptyMessage');
      if (!visible) {
        if (!empty) {
          empty = document.createElement('div');
          empty.id = 'emptyMessage';
          empty.className = 'empty';
          empty.textContent = 'No matching sample listings yet. Try another search or category.';
          document.getElementById('businessGrid').appendChild(empty);
        }
      } else if (empty) {
        empty.remove();
      }
    }

    filters.forEach(button => button.addEventListener('click', () => {
      filters.forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      activeFilter = button.dataset.filter;
      applyFilters();
    }));

    document.querySelectorAll('.category').forEach(button =>
      button.addEventListener('click', () => {
        activeFilter = button.dataset.category;
        filters.forEach(f =>
          f.classList.toggle('active', f.dataset.filter === activeFilter)
        );
        applyFilters();
        document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
      })
    );

    document.getElementById('searchInput').addEventListener('input', applyFilters);

    window.searchBusinesses = function () {
      applyFilters();
      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
    };

    // Supabase authentication
    // These values will be supplied through GitHub Actions secrets.
    const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
    const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

    let supabase = null;

    if (SUPABASE_URL && SUPABASE_KEY) {
      const { createClient } = await import('@supabase/supabase-js');
      supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    }

    const authArea = document.createElement('div');
    authArea.className = 'auth-area';
    authArea.innerHTML = `
      <button class="btn btn-light" id="authButton">Sign in</button>
      <div id="authStatus" aria-live="polite"></div>
      <div id="authPanel" hidden>
        <h3 id="authTitle">Welcome to Kalol Connect</h3>
        <input id="authEmail" type="email" placeholder="Email address" autocomplete="email">
        <input id="authPassword" type="password" placeholder="Password" autocomplete="current-password">
        <button class="btn btn-primary" id="authSubmit">Sign in</button>
        <button class="btn btn-light" id="authSwitch">Create account</button>
        <button class="btn btn-light" id="authClose">Close</button>
      </div>
    `;

    document.querySelector('header .nav').appendChild(authArea);

    const authButton = document.getElementById('authButton');
    const authPanel = document.getElementById('authPanel');
    const authTitle = document.getElementById('authTitle');
    const authSubmit = document.getElementById('authSubmit');
    const authSwitch = document.getElementById('authSwitch');
    const authStatus = document.getElementById('authStatus');

    let isSignUp = false;

    function showAuthMessage(message) {
      authStatus.textContent = message;
    }

    authButton.addEventListener('click', () => {
      authPanel.hidden = !authPanel.hidden;
    });

    document.getElementById('authClose').addEventListener('click', () => {
      authPanel.hidden = true;
    });

    authSwitch.addEventListener('click', () => {
      isSignUp = !isSignUp;
      authTitle.textContent = isSignUp ? 'Create your account' : 'Welcome back';
      authSubmit.textContent = isSignUp ? 'Sign up' : 'Sign in';
      authSwitch.textContent = isSignUp ? 'Already have an account? Sign in' : 'Create account';
      showAuthMessage('');
    });

    authSubmit.addEventListener('click', async () => {
      if (!supabase) {
        showAuthMessage('Authentication configuration is not set up yet.');
        return;
      }

      const email = document.getElementById('authEmail').value.trim();
      const password = document.getElementById('authPassword').value;

      if (!email || password.length < 6) {
        showAuthMessage('Enter a valid email and a password of at least 6 characters.');
        return;
      }

      authSubmit.disabled = true;
      showAuthMessage('Please wait...');

      try {
        const result = isSignUp
          ? await supabase.auth.signUp({ email, password })
          : await supabase.auth.signInWithPassword({ email, password });

        if (result.error) throw result.error;

        showAuthMessage(
          isSignUp
            ? 'Account created. Check your email if confirmation is required.'
            : 'Signed in successfully.'
        );

        await updateAuthState();
      } catch (error) {
        showAuthMessage(error.message || 'Authentication failed.');
      } finally {
        authSubmit.disabled = false;
      }
    });

    async function updateAuthState() {
      if (!supabase) return;

      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;

      authButton.textContent = user ? 'Sign out' : 'Sign in';

      if (user) {
        authButton.onclick = async () => {
          await supabase.auth.signOut();
          authPanel.hidden = true;
          authButton.onclick = null;
          authButton.textContent = 'Sign in';
          showAuthMessage('You have signed out.');
        };
      } else {
        authButton.onclick = () => {
          authPanel.hidden = !authPanel.hidden;
        };
      }
    }

    if (supabase) {
      supabase.auth.onAuthStateChange(() => updateAuthState());
      await updateAuthState();
    } else {
      showAuthMessage('Authentication will be available after app configuration.');
      }
