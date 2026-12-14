/* ==========================================================================
   FRE HAYMANOT SUNDAY SCHOOL (ፍሬ ሀይማኖት ሰንበት ት/ቤት)
   Ethiopian Orthodox Tewahedo Inspired Design System
   ========================================================================== */

@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

:root {
  --navy-dark: #071324;
  --navy-primary: #0D223F;
  --navy-light: #173763;
  --royal-gold: #D4AF37;
  --gold-bright: #E5C158;
  --gold-tint: rgba(212, 175, 55, 0.14);
  --dark-green: #14532D;
  --green-bright: #1E7A43;
  --pure-white: #FFFFFF;
  --off-white: #F8F9FB;
  --slate-text: #334155;
  --muted-text: #64748B;
  --border-color: #E2E8F0;
  --danger: #B91C1C;

  --font-ethiopic: 'Noto Sans Ethiopic', 'Plus Jakarta Sans', sans-serif;
  --font-latin: 'Plus Jakarta Sans', 'Noto Sans Ethiopic', sans-serif;

  --shadow-sm: 0 2px 8px rgba(13, 34, 63, 0.06);
  --shadow-md: 0 8px 24px rgba(13, 34, 63, 0.10);
  --shadow-lg: 0 16px 40px rgba(7, 19, 36, 0.18);

  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --transition: all 0.25s ease;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-ethiopic);
  background-color: var(--off-white);
  color: var(--navy-dark);
  line-height: 1.7;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

:lang(en) body, body:lang(en) {
  font-family: var(--font-latin);
}

img {
  max-width: 100%;
  display: block;
}

a {
  text-decoration: none;
  color: inherit;
  transition: var(--transition);
}

button, input, select, textarea {
  font-family: inherit;
}

.container {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.ethiopian-ribbon {
  height: 4px;
  width: 100%;
  background: linear-gradient(90deg, var(--dark-green) 0% 33.3%, #D9A700 33.3% 66.6%, #B91C1C 66.6% 100%);
}

/* ==========================================================================
   Navigation Bar
   ========================================================================== */
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: rgba(7, 19, 36, 0.97);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(212, 175, 55, 0.3);
  box-shadow: var(--shadow-md);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 76px;
  gap: 0.75rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  flex-shrink: 0;
}

.brand-cross {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--royal-gold), var(--gold-bright));
  color: var(--navy-dark);
  display: grid;
  place-items: center;
  font-size: 1.35rem;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.35);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-am {
  color: var(--pure-white);
  font-weight: 800;
  font-size: 1.05rem;
}

.brand-en {
  color: var(--royal-gold);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.7px;
  text-transform: uppercase;
}

.nav-links {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 0.2rem;
  flex-wrap: wrap;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.85rem;
  font-weight: 500;
  padding: 0.45rem 0.62rem;
  border-radius: var(--radius-sm);
  white-space: nowrap;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--royal-gold);
  background: rgba(212, 175, 55, 0.12);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.lang-btn {
  background: transparent;
  color: var(--royal-gold);
  border: 1.5px solid var(--royal-gold);
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.84rem;
  cursor: pointer;
  transition: var(--transition);
}

.lang-btn:hover {
  background: var(--royal-gold);
  color: var(--navy-dark);
}

.mobile-toggle {
  display: none;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: var(--pure-white);
  font-size: 1.35rem;
  padding: 0.3rem 0.6rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

/* ==========================================================================
   Buttons & Hero & Page Header
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.55rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  border: none;
  transition: var(--transition);
}

.btn-gold {
  background: linear-gradient(135deg, var(--royal-gold), var(--gold-bright));
  color: var(--navy-dark);
  box-shadow: 0 6px 18px rgba(212, 175, 55, 0.32);
}

.btn-gold:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(212, 175, 55, 0.45);
}

.btn-gold:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.btn-navy {
  background: var(--navy-primary);
  color: var(--pure-white);
}

.btn-navy:hover {
  background: var(--navy-light);
  transform: translateY(-2px);
}

.btn-green {
  background: var(--dark-green);
  color: var(--pure-white);
}

.btn-green:hover {
  background: var(--green-bright);
  transform: translateY(-2px);
}

.btn-outline-light {
  background: rgba(255, 255, 255, 0.08);
  color: var(--pure-white);
  border: 1.5px solid rgba(255, 255, 255, 0.6);
}

.btn-outline-light:hover {
  background: var(--pure-white);
  color: var(--navy-dark);
}

.hero {
  position: relative;
  min-height: 76vh;
  display: flex;
  align-items: center;
  color: var(--pure-white);
  background:
    linear-gradient(120deg, rgba(7, 19, 36, 0.92) 0%, rgba(13, 34, 63, 0.84) 55%, rgba(20, 83, 45, 0.72) 100%),
    url('https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat;
  padding: 4.5rem 0;
}

.hero-badge {
  display: inline-block;
  background: rgba(212, 175, 55, 0.16);
  border: 1px solid var(--royal-gold);
  color: var(--gold-bright);
  padding: 0.35rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 1.1rem;
}

.hero h1 {
  font-size: clamp(2rem, 4.4vw, 3.35rem);
  color: var(--pure-white);
  line-height: 1.25;
  margin-bottom: 1.1rem;
  max-width: 820px;
}

.hero p {
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  color: rgba(255, 255, 255, 0.9);
  max-width: 700px;
  margin-bottom: 2rem;
}

.hero-cta-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-header {
  background: linear-gradient(135deg, var(--navy-dark), var(--navy-primary));
  color: var(--pure-white);
  padding: 3.5rem 0;
  text-align: center;
  border-bottom: 3px solid var(--royal-gold);
}

.page-header h1 {
  color: var(--pure-white);
  font-size: clamp(1.7rem, 3.4vw, 2.5rem);
  margin-bottom: 0.5rem;
}

.page-header p {
  color: var(--gold-bright);
  max-width: 680px;
  margin: 0 auto;
}

/* ==========================================================================
   Sections & Cards
   ========================================================================== */
.section {
  padding: 4.25rem 0;
}

.section-alt {
  background-color: var(--pure-white);
}

.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 2.75rem;
}

.section-tag {
  color: var(--dark-green);
  font-weight: 800;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: block;
  margin-bottom: 0.35rem;
}

.section-header h2 {
  font-size: clamp(1.5rem, 2.7vw, 2.15rem);
  color: var(--navy-primary);
}

.gold-divider {
  width: 68px;
  height: 3.5px;
  background: var(--royal-gold);
  margin: 0.75rem auto 0;
  border-radius: 2px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.65rem;
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.85rem;
}

.card {
  background: var(--pure-white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--royal-gold);
}

.card-badge {
  display: inline-block;
  align-self: flex-start;
  background: var(--gold-tint);
  color: var(--navy-primary);
  border: 1px solid rgba(212, 175, 55, 0.45);
  padding: 0.22rem 0.7rem;
  border-radius: 4px;
  font-size: 0.78rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}

.card-badge.green {
  background: rgba(20, 83, 45, 0.1);
  color: var(--dark-green);
  border-color: rgba(20, 83, 45, 0.25);
}

.card h3 {
  font-size: 1.2rem;
  color: var(--navy-primary);
  margin-bottom: 0.6rem;
}

.card p {
  color: var(--slate-text);
  font-size: 0.95rem;
  margin-bottom: 1.2rem;
  flex: 1;
}

.card-meta {
  font-size: 0.84rem;
  color: var(--muted-text);
  border-top: 1px solid var(--border-color);
  padding-top: 0.8rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* ==========================================================================
   Forms & Alerts
   ========================================================================== */
.form-wrapper {
  max-width: 780px;
  margin: 0 auto;
  background: var(--pure-white);
  padding: 2.25rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  border-top: 5px solid var(--royal-gold);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.15rem;
}

.form-group.full {
  grid-column: 1 / -1;
}

label {
  font-weight: 700;
  color: var(--navy-primary);
  margin-bottom: 0.4rem;
  font-size: 0.92rem;
}

.required-star {
  color: var(--danger);
}

input, select, textarea {
  width: 100%;
  padding: 0.75rem 0.95rem;
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  color: var(--navy-dark);
  background: var(--off-white);
  transition: var(--transition);
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: var(--royal-gold);
  background: var(--pure-white);
  box-shadow: 0 0 0 3px var(--gold-tint);
}

.checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin: 0.85rem 0 1.4rem;
}

.checkbox-row input[type="checkbox"] {
  width: 20px;
  height: 20px;
  margin-top: 0.2rem;
  accent-color: var(--dark-green);
}

.alert {
  padding: 0.95rem 1.2rem;
  border-radius: var(--radius-sm);
  margin-bottom: 1.35rem;
  font-weight: 600;
  display: none;
}

.alert.show {
  display: block;
}

.alert-success {
  background: #DCFCE7;
  color: var(--dark-green);
  border: 1px solid #86EFAC;
}

.alert-error {
  background: #FEE2E2;
  color: var(--danger);
  border: 1px solid #FCA5A5;
}

/* ==========================================================================
   CTA Banner & Footer
   ========================================================================== */
.cta-banner {
  background: linear-gradient(135deg, var(--dark-green), var(--navy-primary));
  color: var(--pure-white);
  padding: 3.75rem 1.25rem;
  text-align: center;
}

.cta-banner h2 {
  color: var(--royal-gold);
  font-size: clamp(1.55rem, 2.9vw, 2.2rem);
  margin-bottom: 0.8rem;
}

.cta-banner p {
  max-width: 650px;
  margin: 0 auto 1.75rem;
  color: rgba(255, 255, 255, 0.92);
}

.footer {
  background-color: var(--navy-dark);
  color: rgba(255, 255, 255, 0.84);
  padding: 3.5rem 0 1.5rem;
  border-top: 4px solid var(--royal-gold);
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2.25rem;
  margin-bottom: 2.25rem;
}

.footer h4 {
  color: var(--royal-gold);
  margin-bottom: 1rem;
  font-size: 1.02rem;
}

.footer ul {
  list-style: none;
}

.footer ul li {
  margin-bottom: 0.5rem;
}

.footer ul a:hover {
  color: var(--royal-gold);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding-top: 1.35rem;
  text-align: center;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.68);
}

@media (max-width: 1024px) {
  .mobile-toggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 80px;
    left: 0;
    width: 100%;
    background: var(--navy-dark);
    flex-direction: column;
    align-items: flex-start;
    padding: 1.1rem 1.25rem;
    gap: 0.6rem;
    border-bottom: 2px solid var(--royal-gold);
  }

  .nav-links.open {
    display: flex;
  }
}

@media (max-width: 680px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .form-wrapper {
    padding: 1.4rem;
  }
}/* ==========================================================================
   FRE HAYMANOT SUNDAY SCHOOL - Bilingual Dictionary (Amharic Default / English)
   ========================================================================== */

const TRANSLATIONS = {
  am: {
    brand_am: "ፍሬ ሀይማኖት",
    brand_en: "FRE HAYMANOT SUNDAY SCHOOL",
    lang_switch: "English",

    nav_home: "መነሻ",
    nav_about: "ስለ እኛ",
    nav_departments: "ክፍላት",
    nav_lessons: "ትምህርተ ሃይማኖት",
    nav_events: "መርሐ ግብራት",
    nav_news: "ዜና እና ማስታወቂያ",
    nav_gallery: "ማዕከለ ስዕላት",
    nav_register: "የአባልነት ምዝገባ",
    nav_contact: "ያግኙን",

    hero_badge: "በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን",
    hero_title: "እንኳን ወደ ፍሬ ሀይማኖት ሰንበት ት/ቤት በደህና መጡ።",
    hero_subtitle: "በሃይማኖት የጸና፣ በምግባር የቀና እና ለቤተ ክርስቲያንና ለሀገር የሚተጋ ትውልድ በማፍራት ላይ እንገኛለን።",
    btn_join: "አባል ይሁኑ (ይመዝገቡ)",
    btn_learn_more: "ስለ እኛ የበለጠ ይወቁ",

    about_tag: "ማንነታችን",
    about_title: "ስለ ፍሬ ሀይማኖት ሰንበት ት/ቤት",
    about_desc: "ፍሬ ሀይማኖት ሰንበት ት/ቤት ወጣቶችንና ሕፃናትን በቅድስት ቤተ ክርስቲያን ዶግማ፣ ቀኖና እና ትውፊት መሠረት በማስተማር መንፈሳዊ ሕይወታቸውን የሚያሳድጉበት የአገልግሎት ማዕከል ነው። [የቤተ ክርስቲያኑ ዝርዝር ታሪክ እዚህ ይገባል]",

    events_tag: "መርሐ ግብራት",
    events_title: "መጪ መንፈሳዊ መርሐ ግብራት",
    news_tag: "ማስታወቂያዎች",
    news_title: "የቅርብ ጊዜ ዜናዎች እና ማስታወቂያዎች",
    lessons_tag: "መንፈሳዊ ማዕድ",
    lessons_title: "ተለይተው የቀረቡ የመጽሐፍ ቅዱስ ትምህርቶች",

    cta_title: "የሰንበት ትምህርት ቤታችን አባል በመሆን ያገልግሉ",
    cta_desc: "በመዝሙር፣ በትምህርት፣ በልማት እና በተለያዩ መንፈሳዊ ክፍላት ውስጥ በመሳተፍ በረከትን ይሳተፉ።",

    reg_page_title: "የአባልነት መመዝገቢያ ቅጽ",
    reg_page_sub: "የፍሬ ሀይማኖት ሰንበት ት/ቤት አባል ለመሆን ከታች ያለውን ቅጽ በትክክል ይሙሉ።",
    lbl_fullname: "ሙሉ ስም (ከነአያት)",
    lbl_phone: "ስልክ ቁጥር",
    lbl_email: "ኢሜይል (አማራጭ)",
    lbl_gender: "ጾታ (አማራጭ)",
    opt_select: "ይምረጡ...",
    opt_male: "ወንድ",
    opt_female: "ሴት",
    lbl_age: "የዕድሜ ክልል",
    age_children: "ሕፃናት (ከ12 ዓመት በታች)",
    age_youth: "ወጣቶች (13 - 25 ዓመት)",
    age_adult: "ጎልማሶች (ከ25 ዓመት በላይ)",
    lbl_parish: "አጥቢያ ቤተ ክርስቲያን / ደብር",
    lbl_dept: "መሳተፍ የሚፈልጉት ክፍል",
    dept_choir: "መዝሙር ክፍል",
    dept_education: "ትምህርት ክፍል",
    dept_charity: "በጎ አድራጎት እና ልማት ክፍል",
    dept_media: "ሚዲያ እና ኪነ-ጥበብ ክፍል",
    dept_children: "ሕፃናት ክፍል",
    lbl_address: "መኖሪያ አድራሻ (አማራጭ)",
    lbl_reason: "አባል ለመሆን የፈለጉበት ምክንያት",
    lbl_consent: "የሰንበት ትምህርት ቤቱን ደንብና ሥርዓት አክብሬ ለማገልገል ፈቃደኛ ነኝ፤ መረጃዬም ለአስተዳደራዊ አገልግሎት ብቻ እንዲውል እስማማለሁ።",
    btn_submit_reg: "ምዝገባውን አጠናቅቅ",
    msg_submitting: "ምዝገባዎ በመላክ ላይ ነው... እባክዎ ይጠብቁ።",
    msg_reg_success: "ምዝገባዎ በተሳካ ሁኔታ ተጠናቋል! መረጃዎ ተቀምጧል። የሰንበት ት/ቤቱ አስተዳደር በቅርቡ ያገኝዎታል።",
    msg_reg_error: "ስህተት ተፈጥሯል፦ እባክዎ መረጃዎን አረጋግጠው እንደገና ይሞክሩ።",

    footer_about: "በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሥር የሚገኝ መንፈሳዊ የወጣቶችና የሕፃናት ማዕከል።",
    footer_links: "ፈጣን ሊንኮች",
    footer_contact: "አድራሻ እና መገናኛ",
    footer_address: "አድራሻ፦ [የአጥቢያ ቤተ ክርስቲያን አድራሻ እዚህ ይገባል]",
    footer_phone: "ስልክ፦ [የሰንበት ት/ቤት ስልክ ቁጥር]",
    footer_rights: "© 2026 ፍሬ ሀይማኖት ሰንበት ት/ቤት (FRE HAYMANOT Sunday School). መብቱ በሕግ የተጠበቀ ነው።"
  },

  en: {
    brand_am: "ፍሬ ሀይማኖት",
    brand_en: "FRE HAYMANOT SUNDAY SCHOOL",
    lang_switch: "አማርኛ",

    nav_home: "Home",
    nav_about: "About Us",
    nav_departments: "Departments",
    nav_lessons: "Bible Lessons",
    nav_events: "Events",
    nav_news: "News & Announcements",
    nav_gallery: "Gallery",
    nav_register: "Register",
    nav_contact: "Contact Us",

    hero_badge: "Ethiopian Orthodox Tewahedo Church",
    hero_title: "Welcome to FRE HAYMANOT Sunday School.",
    hero_subtitle: "Nurturing a generation grounded in Orthodox faith, Christian virtue, and dedicated service to the Church and community.",
    btn_join: "Become a Member",
    btn_learn_more: "Discover More",

    about_tag: "WHO WE ARE",
    about_title: "About FRE HAYMANOT Sunday School",
    about_desc: "FRE HAYMANOT Sunday School is a spiritual educational center dedicated to teaching children and youth the dogma, canon, and sacred traditions of the Ethiopian Orthodox Tewahedo Church. [Insert specific parish history here]",

    events_tag: "PROGRAMS",
    events_title: "Upcoming Spiritual Events",
    news_tag: "UPDATES",
    news_title: "Latest News & Announcements",
    lessons_tag: "SPIRITUAL NOURISHMENT",
    lessons_title: "Featured Bible Lessons",

    cta_title: "Serve With Us as a Sunday School Member",
    cta_desc: "Participate in Choir, Sacred Education, Charity, and Media departments to grow in faith and fellowship.",

    reg_page_title: "Member Registration Form",
    reg_page_sub: "Complete the form below accurately to register as a member of FRE HAYMANOT Sunday School.",
    lbl_fullname: "Full Name",
    lbl_phone: "Phone Number",
    lbl_email: "Email Address (Optional)",
    lbl_gender: "Gender (Optional)",
    opt_select: "Select...",
    opt_male: "Male",
    opt_female: "Female",
    lbl_age: "Age Group",
    age_children: "Children (Under 12)",
    age_youth: "Youth (13 - 25)",
    age_adult: "Adults (Over 25)",
    lbl_parish: "Church or Parish",
    lbl_dept: "Preferred Department",
    dept_choir: "Hymns & Choir Department",
    dept_education: "Sacred Education Department",
    dept_charity: "Charity & Development Department",
    dept_media: "Media & Arts Department",
    dept_children: "Children's Ministry Department",
    lbl_address: "Residential Address (Optional)",
    lbl_reason: "Reason for Registration",
    lbl_consent: "I agree to abide by the rules and spiritual discipline of the Sunday School and consent to my data being used strictly for administrative purposes.",
    btn_submit_reg: "Complete Registration",
    msg_submitting: "Submitting your registration... Please wait.",
    msg_reg_success: "Registration completed successfully! Your submission is saved, and the Sunday School administration will contact you soon.",
    msg_reg_error: "An error occurred: Please verify your inputs and try again.",

    footer_about: "A spiritual youth and children's ministry under the Ethiopian Orthodox Tewahedo Church.",
    footer_links: "Quick Links",
    footer_contact: "Contact Information",
    footer_address: "Address: [Insert Parish Location Here]",
    footer_phone: "Phone: [Insert Official Phone Number]",
    footer_rights: "© 2026 FRE HAYMANOT Sunday School (ፍሬ ሀይማኖት ሰንበት ት/ቤት). All Rights Reserved."
  }
};/* ==========================================================================
   FRE HAYMANOT SUNDAY SCHOOL - Core Frontend Logic
   ========================================================================== */

let currentLang = localStorage.getItem("fh_lang") || "am";

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  setupNavigation();
  setupRegistrationForm();
});

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("fh_lang", lang);
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.am;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function toggleLanguage() {
  const nextLang = currentLang === "am" ? "en" : "am";
  applyLanguage(nextLang);
}

function setupNavigation() {
  const toggleBtn = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

function setupRegistrationForm() {
  const form = document.getElementById("registration-form");
  if (!form) return;

  let isSubmitting = false;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const alertBox = document.getElementById("form-alert");
    const submitBtn = document.getElementById("submit-btn");
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.am;

    const payload = {
      id: Date.now(),
      full_name: document.getElementById("full_name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim() || null,
      gender: document.getElementById("gender").value || null,
      age_group: document.getElementById("age_group").value,
      parish: document.getElementById("parish").value.trim(),
      department: document.getElementById("department").value,
      address: document.getElementById("address").value.trim() || null,
      reason: document.getElementById("reason").value.trim(),
      consent: document.getElementById("consent").checked,
      created_at: new Date().toISOString()
    };

    if (!payload.full_name || payload.full_name.length < 3 || !payload.parish || !payload.age_group || !payload.department || !payload.reason) {
      showAlert(alertBox, dict.msg_reg_error, "error");
      return;
    }

    const phoneRegex = /^(\+251|0)[79]\d{8}$/;
    if (!phoneRegex.test(payload.phone.replace(/\s+/g, ""))) {
      showAlert(
        alertBox,
        currentLang === "am"
          ? "እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (ለምሳሌ፦ 0911223344 ወይም +251911223344)።"
          : "Please enter a valid Ethiopian phone number (e.g., 0911223344 or +251911223344).",
        "error"
      );
      return;
    }

    if (!payload.consent) {
      showAlert(
        alertBox,
        currentLang === "am"
          ? "እባክዎ የስምምነት ሳጥኑን ምልክት ያድርጉ።"
          : "Please check the consent box to proceed.",
        "error"
      );
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = dict.msg_submitting;
    alertBox.className = "alert";

    setTimeout(() => {
      try {
        const existing = JSON.parse(localStorage.getItem("fh_registrations") || "[]");
        existing.unshift(payload);
        localStorage.setItem("fh_registrations", JSON.stringify(existing));

        showAlert(alertBox, dict.msg_reg_success, "success");
        form.reset();
      } catch (_) {
        showAlert(alertBox, dict.msg_reg_error, "error");
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = dict.btn_submit_reg;
      }
    }, 350);
  });
}

function showAlert(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = `alert show ${type === "success" ? "alert-success" : "alert-error"}`;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}<!DOCTYPE html>
<html lang="am">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>የአባልነት ምዝገባ | FRE HAYMANOT Sunday School</title>
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body>
  <div class="ethiopian-ribbon"></div>

  <header class="navbar">
    <div class="container nav-container">
      <a href="index.html" class="brand">
        <div class="brand-cross">✝</div>
        <div class="brand-text">
          <span class="brand-am" data-i18n="brand_am">ፍሬ ሀይማኖት</span>
          <span class="brand-en" data-i18n="brand_en">FRE HAYMANOT SUNDAY SCHOOL</span>
        </div>
      </a>

      <ul class="nav-links" id="nav-links">
        <li><a href="index.html" data-i18n="nav_home">መነሻ</a></li>
        <li><a href="index.html#about" data-i18n="nav_about">ስለ እኛ</a></li>
        <li><a href="index.html#departments" data-i18n="nav_departments">ክፍላት</a></li>
        <li><a href="index.html#lessons" data-i18n="nav_lessons">ትምህርተ ሃይማኖት</a></li>
        <li><a href="index.html#events" data-i18n="nav_events">መርሐ ግብራት</a></li>
        <li><a href="index.html#news" data-i18n="nav_news">ዜና እና ማስታወቂያ</a></li>
        <li><a href="index.html#gallery" data-i18n="nav_gallery">ማዕከለ ስዕላት</a></li>
        <li><a href="register.html" data-i18n="nav_register">የአባልነት ምዝገባ</a></li>
        <li><a href="index.html#contact" data-i18n="nav_contact">ያግኙን</a></li>
      </ul>

      <div class="nav-actions">
        <button class="lang-btn" onclick="toggleLanguage()" data-i18n="lang_switch">English</button>
        <button class="mobile-toggle" id="mobile-toggle" aria-label="Menu">☰</button>
      </div>
    </div>
  </header>

  <main>
    <section class="page-header">
      <div class="container">
        <h1 data-i18n="reg_page_title">የአባልነት መመዝገቢያ ቅጽ</h1>
        <p data-i18n="reg_page_sub">የፍሬ ሀይማኖት ሰንበት ት/ቤት አባል ለመሆን ከታች ያለውን ቅጽ በትክክል ይሙሉ።</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="form-wrapper">
          <div id="form-alert" class="alert" role="alert"></div>

          <form id="registration-form" novalidate>
            <div class="form-grid">
              <div class="form-group">
                <label for="full_name"><span data-i18n="lbl_fullname">ሙሉ ስም (ከነአያት)</span> <span class="required-star">*</span></label>
                <input type="text" id="full_name" name="full_name" required minlength="3" maxlength="100" />
              </div>

              <div class="form-group">
                <label for="phone"><span data-i18n="lbl_phone">ስልክ ቁጥር</span> <span class="required-star">*</span></label>
                <input type="tel" id="phone" name="phone" placeholder="0911223344" required />
              </div>

              <div class="form-group">
                <label for="email" data-i18n="lbl_email">ኢሜይል (አማራጭ)</label>
                <input type="email" id="email" name="email" placeholder="example@domain.com" />
              </div>

              <div class="form-group">
                <label for="gender" data-i18n="lbl_gender">ጾታ (አማራጭ)</label>
                <select id="gender" name="gender">
                  <option value="" data-i18n="opt_select">ይምረጡ...</option>
                  <option value="Male" data-i18n="opt_male">ወንድ</option>
                  <option value="Female" data-i18n="opt_female">ሴት</option>
                </select>
              </div>

              <div class="form-group">
                <label for="age_group"><span data-i18n="lbl_age">የዕድሜ ክልል</span> <span class="required-star">*</span></label>
                <select id="age_group" name="age_group" required>
                  <option value="" data-i18n="opt_select">ይምረጡ...</option>
                  <option value="Children" data-i18n="age_children">ሕፃናት (ከ12 ዓመት በታች)</option>
                  <option value="Youth" data-i18n="age_youth">ወጣቶች (13 - 25 ዓመት)</option>
                  <option value="Adult" data-i18n="age_adult">ጎልማሶች (ከ25 ዓመት በላይ)</option>
                </select>
              </div>

              <div class="form-group">
                <label for="department"><span data-i18n="lbl_dept">መሳተፍ የሚፈልጉት ክፍል</span> <span class="required-star">*</span></label>
                <select id="department" name="department" required>
                  <option value="" data-i18n="opt_select">ይምረጡ...</option>
                  <option value="Choir" data-i18n="dept_choir">መዝሙር ክፍል</option>
                  <option value="Education" data-i18n="dept_education">ትምህርት ክፍል</option>
                  <option value="Charity" data-i18n="dept_charity">በጎ አድራጎት እና ልማት ክፍል</option>
                  <option value="Media" data-i18n="dept_media">ሚዲያ እና ኪነ-ጥበብ ክፍል</option>
                  <option value="Children" data-i18n="dept_children">ሕፃናት ክፍል</option>
                </select>
              </div>

              <div class="form-group">
                <label for="parish"><span data-i18n="lbl_parish">አጥቢያ ቤተ ክርስቲያን / ደብር</span> <span class="required-star">*</span></label>
                <input type="text" id="parish" name="parish" required maxlength="120" />
              </div>

              <div class="form-group">
                <label for="address" data-i18n="lbl_address">መኖሪያ አድራሻ (አማራጭ)</label>
                <input type="text" id="address" name="address" maxlength="150" />
              </div>

              <div class="form-group full">
                <label for="reason"><span data-i18n="lbl_reason">አባል ለመሆን የፈለጉበት ምክንያት</span> <span class="required-star">*</span></label>
                <textarea id="reason" name="reason" rows="4" required maxlength="500"></textarea>
              </div>
            </div>

            <div class="checkbox-row">
              <input type="checkbox" id="consent" name="consent" required />
              <label for="consent" style="font-weight: 400; margin: 0;" data-i18n="lbl_consent">
                የሰንበት ትምህርት ቤቱን ደንብና ሥርዓት አክብሬ ለማገልገል ፈቃደኛ ነኝ፤ መረጃዬም ለአስተዳደራዊ አገልግሎት ብቻ እንዲውል እስማማለሁ።
              </label>
            </div>

            <button type="submit" id="submit-btn" class="btn btn-gold" style="width: 100%;" data-i18n="btn_submit_reg">
              ምዝገባውን አጠናቅቅ
            </button>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-bottom" data-i18n="footer_rights">
        © 2026 ፍሬ ሀይማኖት ሰንበት ት/ቤት (FRE HAYMANOT Sunday School). መብቱ በሕግ የተጠበቀ ነው።
      </div>
    </div>
  </footer>

  <script src="js/i18n.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
