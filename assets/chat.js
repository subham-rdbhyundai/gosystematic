/* Go Systematic "Talk to us" assistant.
   Answers from a built-in knowledge base. To upgrade to a real AI model later,
   set window.GS_CHAT_ENDPOINT to a server URL (for example a Cloudflare Worker)
   that accepts POST {message, history} and returns {reply}. Never put an API key in this file. */
(function () {
  var d = document;
  var WA = 'https://wa.me/919091591597?text=' + encodeURIComponent('Hi Go Systematic, I have a question');
  var HOME = /(^|\/)(index\.html)?$/.test(location.pathname) ? '' : 'index.html';
  var T = {
    crm: 'https://crmv2.automatebusiness.com/signup?ref=0ea29685',
    chats: 'https://automatechats.com/signup?ref=0ea29685',
    teams: 'https://teams.automatebusiness.com/signup?ref=0ea29685',
    forms: 'https://automateforms.ai/signup?ref=0ea29685',
    demo: 'https://bookings.automatebusiness.com/router/automate-business-apps-demo?utm_source=0ea29685&utm_medium=partner-referral&utm_campaign=demo_registration_link'
  };
  function a(href, text, ext) { return '<a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + text + '</a>'; }
  var GST = ' Prices exclude 18% GST and the price at signup is final.';

  /* k: keywords (longer phrases score higher), r: reply, c: follow-up chips */
  var KB = [
    { id: 'hello', k: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening', 'hii'], r: 'Hello! I can tell you about our apps, pricing, free trials, events and how we work. What would you like to know?', c: ['What do you do?', 'Pricing', 'Free trial', 'Talk to a person'] },
    { id: 'what', k: ['what do you do', 'what is go systematic', 'about go systematic', 'your services', 'services', 'what you do', 'kya karte', 'help my business', 'how can you help', 'offer'], r: 'We help businesses run on systems instead of reminders. We set up your sales, WhatsApp, team and forms on one connected suite, add the AI tools that fit, and train your team until they use it on their own. ' + a(HOME + '#services', 'See all services') + '.', c: ['Which apps?', 'AI tools', 'How does it work?', 'Pricing'] },
    { id: 'apps', k: ['apps', 'which apps', 'software', 'tools', 'suite', 'platform', 'products', 'modules'], r: 'Four apps under one login:<br><b>Automate CRM</b> for leads and follow-ups<br><b>Automate Chats</b> for WhatsApp<br><b>Automate Teams</b> for tasks, attendance and payroll<br><b>Automate Forms</b> for data collection<br>They pass work to each other, so a form enquiry becomes a lead, gets a WhatsApp reply and ends as a task.', c: ['CRM', 'WhatsApp', 'Teams', 'Forms'] },
    { id: 'crm', k: ['crm', 'lead', 'leads', 'sales', 'pipeline', 'follow up', 'follow-up', 'followup', 'quotation', 'indiamart', 'tradeindia', 'facebook lead'], r: 'Automate CRM puts every enquiry in one pipeline, assigns it to the right person and keeps follow-ups going on WhatsApp and email. It connects with Facebook Lead Forms, IndiaMART, TradeIndia, Gmail and Razorpay. Plans start at &#8377;1,500 a month on annual billing. ' + a('crm.html', 'See Automate CRM') + '.', c: ['CRM pricing', 'Start CRM trial', 'Book a call'] },
    { id: 'chats', k: ['chats', 'whatsapp', 'whats app', 'chatbot', 'broadcast', 'campaign', 'bulk message', 'inbox', 'automate chat'], r: 'Automate Chats gives your whole team one WhatsApp number with a shared inbox, campaigns, drip follow-ups and chatbots, on the official WhatsApp Cloud API by Meta. Plans start at &#8377;1,000 a month on annual billing. WhatsApp message charges are set by Meta and billed separately. ' + a('chats.html', 'See Automate Chats') + '.', c: ['WhatsApp API setup', 'Chats pricing', 'Start Chats trial'] },
    { id: 'api', k: ['whatsapp api', 'business api', 'api setup', 'meta verification', 'verification', 'green tick', 'template', 'templates', 'cloud api'], r: 'Yes, WhatsApp Business API setup is one of our specialities. We handle Meta business verification, message templates, opt-in collection and your automation flows, so you can message customers properly and within WhatsApp policy.', c: ['Chats pricing', 'Book a call', 'Talk to a person'] },
    { id: 'teams', k: ['teams', 'team', 'task', 'tasks', 'delegation', 'delegate', 'attendance', 'leave', 'payroll', 'hrms', 'hr', 'salary', 'employee', 'staff', 'check in', 'check-in'], r: 'Automate Teams handles tasks, projects, attendance, leave and payroll in one place. You assign once, WhatsApp reminders go out for you, and you see what is done without asking. It has selfie check-in with location and works on Android, iOS and web. Plans start at &#8377;2,000 a month on annual billing. ' + a('teams.html', 'See Automate Teams') + '.', c: ['Teams pricing', 'Start Teams trial', 'Book a call'] },
    { id: 'forms', k: ['forms', 'form', 'data collection', 'survey', 'feedback', 'google sheet', 'google sheets', 'qr'], r: 'Automate Forms collects enquiries, orders and feedback, then acts on them: a submission can create a CRM lead, assign a task, update a Google Sheet and send a WhatsApp alert. Plans start at &#8377;500 a month on annual billing. ' + a('forms.html', 'See Automate Forms') + '.', c: ['Forms pricing', 'Start Forms trial', 'Book a call'] },
    { id: 'price', k: ['price', 'pricing', 'cost', 'charges', 'fees', 'fee', 'how much', 'rate', 'rates', 'plans', 'plan', 'kitna', 'daam', 'paisa', 'budget', 'expensive', 'cheap', 'subscription'], r: 'App plans start per month on annual billing at:<br><b>Forms</b> &#8377;500<br><b>Chats</b> &#8377;1,000<br><b>CRM</b> &#8377;1,500<br><b>Teams</b> &#8377;2,000<br>Each app has four plans.' + GST + ' Our setup and training is quoted separately after a free call. ' + a(HOME + '#pricing', 'See all plans') + '.', c: ['CRM pricing', 'Chats pricing', 'Teams pricing', 'Forms pricing'] },
    { id: 'p-crm', need: ['price', 'crm'], r: 'Automate CRM, per month on annual billing:<br>Starter &#8377;1,500<br>Growth AI &#8377;3,000 (most popular)<br>Scale Max &#8377;5,000<br>Enterprise &#8377;8,000' + '<br>' + GST + ' ' + a('crm.html#pricing', 'Full CRM plans') + '.', c: ['Start CRM trial', 'Which plan fits me?'] },
    { id: 'p-chats', need: ['price', 'chats'], r: 'Automate Chats, per month on annual billing:<br>Starter &#8377;1,000<br>Growth &#8377;2,000 (most popular)<br>Scale &#8377;3,000<br>Enterprise &#8377;5,000<br>WhatsApp message charges are set by Meta and billed separately.' + GST + ' ' + a('chats.html#pricing', 'Full Chats plans') + '.', c: ['Start Chats trial', 'Which plan fits me?'] },
    { id: 'p-teams', need: ['price', 'teams'], r: 'Automate Teams, per month on annual billing:<br>Starter &#8377;2,000<br>Growth &#8377;4,000<br>Scale &#8377;7,000 (most popular)<br>Enterprise &#8377;10,000<br>' + GST + ' ' + a('teams.html#pricing', 'Full Teams plans') + '.', c: ['Start Teams trial', 'Which plan fits me?'] },
    { id: 'p-forms', need: ['price', 'forms'], r: 'Automate Forms, per month on annual billing:<br>Starter &#8377;500<br>Growth &#8377;1,000 (most popular)<br>Scale &#8377;2,000<br>Enterprise &#8377;4,000<br>' + GST + ' ' + a('forms.html#pricing', 'Full Forms plans') + '.', c: ['Start Forms trial', 'Which plan fits me?'] },
    { id: 'fit', k: ['which plan', 'plan fits', 'right plan', 'recommend', 'suggest', 'best plan', 'which one'], r: 'That depends on your team size and how you sell and work today. A 15 minute call is the quickest way to get it right, and it is free. You can also start a trial and we will help you pick before you pay.', c: ['Book a call', 'Free trial', 'WhatsApp us'] },
    { id: 'trial', k: ['trial', 'free trial', 'try', 'free', 'test', 'sign up', 'signup', 'start'], r: 'Every app has a free trial. Pick one to start:<br>' + a(T.crm, 'Automate CRM', 1) + '<br>' + a(T.chats, 'Automate Chats', 1) + '<br>' + a(T.teams, 'Automate Teams', 1) + '<br>' + a(T.forms, 'Automate Forms', 1) + '<br>Tell us once you are in and we will help you build your first workflow.', c: ['Book a demo', 'Pricing', 'Talk to a person'] },
    { id: 't-crm', need: ['trial', 'crm'], r: 'Start your Automate CRM free trial here: ' + a(T.crm, 'open CRM signup', 1) + '. Message us once you are in and we will help you set up your first pipeline.', c: ['CRM pricing', 'Book a call'] },
    { id: 't-chats', need: ['trial', 'chats'], r: 'Start your Automate Chats free trial here: ' + a(T.chats, 'open Chats signup', 1) + '. We can take you through WhatsApp API setup after that.', c: ['WhatsApp API setup', 'Book a call'] },
    { id: 't-teams', need: ['trial', 'teams'], r: 'Start your Automate Teams free trial here: ' + a(T.teams, 'open Teams signup', 1) + '. Message us and we will help you delegate your first tasks.', c: ['Teams pricing', 'Book a call'] },
    { id: 't-forms', need: ['trial', 'forms'], r: 'Start your Automate Forms free trial here: ' + a(T.forms, 'open Forms signup', 1) + '.', c: ['Forms pricing', 'Book a call'] },
    { id: 'demo', k: ['demo', 'live demo', 'show me', 'walkthrough', 'presentation'], r: 'You can book a live demo of the apps here: ' + a(T.demo, 'book a demo', 1) + '. If you would like it around your own business, ask for a call with us instead.', c: ['Book a call', 'Free trial'] },
    { id: 'call', k: ['book a call', 'call', 'meeting', 'appointment', 'consultation', 'discovery', 'callback', 'call back', 'schedule'], r: 'The first call is free, with no sales script. Leave your details in the ' + a(HOME + '#contact', 'contact form') + ' and we will call you, or message us on ' + a(WA, 'WhatsApp', 1) + ' at +91 90915 91597.', c: ['WhatsApp us', 'How does it work?'] },
    { id: 'events', k: ['event', 'events', 'workshop', 'workshops', 'training', 'seminar', 'mumbai', 'pune', 'bangalore', 'bengaluru', 'hyderabad', 'ahmedabad', 'kolkata workshop', 'in person', 'in-person'], r: 'There are full-day, in-person Business AI workshops in Mumbai, Pune, Bangalore, Hyderabad and Ahmedabad, plus an online hackathon and two masterclasses. Dates, venues and registration details are on each event page. ' + a(HOME + '#events', 'See all events') + '.', c: ['Hackathon', 'Masterclasses', 'Talk to a person'] },
    { id: 'hack', k: ['hackathon', 'two days', 'zoom'], r: 'The Two Days Business AI Hackathon is a guided live build on Zoom where you set up team, sales and AI systems on your own laptop. Current dates and registration details are on the event page: ' + a('https://aipreneurship.ai/business-ai-hackathon-live-1?utm_source=0ea29685&utm_medium=partner_panel&utm_campaign=business_ai_hackathon', 'view hackathon details', 1) + '.', c: ['Masterclasses', 'Workshops'] },
    { id: 'master', k: ['masterclass', 'masterclasses', 'webinar', 'online class', 'course'], r: 'Two online masterclasses are running:<br>' + a('https://team-masterclass.automatebusiness.com/task-delegation?utm_source=0ea29685&utm_medium=partner_panel&utm_campaign=task_automation_masterclass', 'Task Automation Masterclass', 1) + '<br>' + a('https://team-masterclass.automatebusiness.com/sales-automation?utm_source=0ea29685&utm_medium=partner_panel&utm_campaign=sales_whatsapp_masterclass', 'Sales and WhatsApp Automation Masterclass', 1) + '<br>Dates and registration details are on each page.', c: ['Hackathon', 'Workshops'] },
    { id: 'ai', k: ['ai', 'ai tools', 'artificial intelligence', 'calling agent', 'ai calling', 'voice agent', 'avatar', 'avatars', 'ai video', 'video', 'song', 'jingle', 'brochure', 'presentation deck', 'pitch deck', 'reels'], r: 'Beyond the four apps, we set up AI calling agents that take and make calls, AI avatars and AI videos for marketing and training, AI brochures and presentations, and AI songs and jingles for your brand. We recommend only what fits your business. ' + a(HOME + '#services', 'See AI services') + '.', c: ['Book a call', 'What do you do?'] },
    { id: 'how', k: ['how does it work', 'how it works', 'process', 'steps', 'how do we start', 'get started', 'onboarding', 'how long', 'timeline', 'how many days', 'time to set up'], r: 'Four steps: a free discovery call, an automation roadmap, setup and hands-on training, then ongoing support as you grow. Many businesses have their first automation live within a day. A full rollout with team training usually takes a couple of weeks.', c: ['Book a call', 'Pricing'] },
    { id: 'tech', k: ['technical', 'not technical', 'tech', 'coding', 'difficult', 'easy', 'complicated', 'my team will not', 'resist', 'adoption'], r: 'You do not need to be technical. We do the setup and coach you and your team in plain language until it feels natural. Team adoption is the part we care about most, so we train people directly and stay available for questions.', c: ['How does it work?', 'Book a call'] },
    { id: 'size', k: ['team size', 'small business', 'msme', 'startup', 'freelancer', 'how many people', 'how many users', 'solo', 'size', 'industry', 'my industry', 'manufacturing', 'retail', 'real estate', 'clinic', 'dealership'], r: 'We work with any business that has a team of 5 or more, and with freelancers and solo founders who want to scale. The apps are used across retail, manufacturing, real estate, healthcare, services and more. Tell us your industry on a call and we will show you how it would look for you.', c: ['Book a call', 'Which apps?'] },
    { id: 'why', k: ['why you', 'why go systematic', 'directly', 'direct', 'on my own', 'myself', 'difference', 'why should', 'automate business', 'kewal'], r: 'Anyone can sign up for an app. Most businesses that do it alone end up with a login nobody uses. With us the apps are configured around your workflows, your team is trained in person, you have one person to call when something needs changing, and we add AI tools beyond the suite where they help.', c: ['How does it work?', 'Book a call'] },
    { id: 'who', k: ['subham', 'founder', 'owner', 'who are you', 'who runs', 'about you', 'company', 'llp', 'legal', 'gstin', 'gst number', 'registered'], r: 'Go Systematic is run by Subham Agarwal and operated by Automation Pursuits LLP (GSTIN 19ACMFA7942H1ZY). Subham runs businesses in automotive, hospitality and farming on these same systems. ' + a(HOME + '#about', 'Read more') + '.', c: ['Book a call', 'Where are you based?'] },
    { id: 'where', k: ['where', 'location', 'address', 'office', 'based', 'kolkata', 'city', 'visit'], r: 'We are based in Kolkata and work with businesses across India, mostly online. Office: C/o Boltota Farms, 1st Floor, Room #2, Annexe Building, Village Dulalpur, P.O. Khagramuri, Raipur Road, South 24 Parganas, Kolkata 700140.', c: ['Contact details', 'Book a call'] },
    { id: 'contact', k: ['contact', 'contact details', 'phone', 'number', 'email', 'mail', 'reach', 'mobile'], r: 'Phone and WhatsApp: ' + a('tel:+919091591597', '+91 90915 91597') + '<br>Email: ' + a('mailto:support@gosystematic.in', 'support@gosystematic.in') + '<br>Or use the ' + a(HOME + '#contact', 'contact form') + '.', c: ['WhatsApp us', 'Book a call'] },
    { id: 'refund', k: ['refund', 'cancel', 'cancellation', 'gst', 'invoice', 'payment', 'pay', 'emi', 'discount', 'offer price'], r: 'App subscriptions are billed by Automate Business under their own payment and refund terms, and prices exclude 18% GST. For anything specific to your order, or to ask about current offers, message us on ' + a(WA, 'WhatsApp', 1) + ' and a person will help.', c: ['WhatsApp us', 'Pricing'] },
    { id: 'privacy', k: ['privacy', 'data', 'secure', 'security', 'safe', 'spam', 'stop', 'unsubscribe', 'opt out'], r: 'We only contact you if you reach out or opt in, and you can reply STOP on WhatsApp at any time. We never sell your details. The full ' + a('privacy.html', 'Privacy Policy') + ' has the details.', c: ['Contact details'] },
    { id: 'human', k: ['human', 'person', 'talk to a person', 'real person', 'agent', 'someone', 'representative', 'speak', 'talk to subham', 'whatsapp us'], r: 'Of course. The fastest way to reach a person is WhatsApp: ' + a(WA, 'chat with us on WhatsApp', 1) + '. You can also call +91 90915 91597 or leave your details in the ' + a(HOME + '#contact', 'contact form') + '.', c: [] },
    { id: 'thanks', k: ['thanks', 'thank you', 'thankyou', 'great', 'ok', 'okay', 'nice', 'cool', 'got it'], r: 'Happy to help. Anything else you would like to know?', c: ['Pricing', 'Free trial', 'Book a call'] },
    { id: 'bye', k: ['bye', 'goodbye', 'see you'], r: 'Thanks for stopping by. We are on WhatsApp at +91 90915 91597 whenever you need us.', c: [] }
  ];
  /* words that mark a topic, used for combined intents such as "crm pricing" */
  var TOPIC = {
    price: ['price', 'pricing', 'cost', 'charges', 'fees', 'fee', 'how much', 'rate', 'plans', 'plan', 'kitna', 'daam'],
    trial: ['trial', 'try', 'free', 'sign up', 'signup', 'start'],
    crm: ['crm', 'lead', 'leads', 'sales'],
    chats: ['chats', 'whatsapp', 'chatbot'],
    teams: ['teams', 'task', 'tasks', 'attendance', 'payroll', 'hrms'],
    forms: ['forms', 'form']
  };
  function has(text, kw) { return new RegExp('(^|[^a-z0-9])' + kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '([^a-z0-9]|$)').test(text); }
  function answer(q) {
    var t = ' ' + q.toLowerCase().replace(/[^a-z0-9ऀ-ॿ#+\- ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
    var topics = {};
    Object.keys(TOPIC).forEach(function (k) { topics[k] = TOPIC[k].some(function (w) { return has(t, w); }); });
    var best = null, score = 0;
    KB.forEach(function (it) {
      var s = 0;
      if (it.need) { if (it.need.every(function (n) { return topics[n]; })) s = 50; }
      else it.k.forEach(function (kw) { if (has(t, kw)) s += 1 + kw.split(' ').length * 2 + kw.length / 10; });
      if (s > score) { score = s; best = it; }
    });
    if (best) return best;
    return { id: 'fallback', r: 'I do not have a ready answer for that one. A person on our team can help on ' + a(WA, 'WhatsApp', 1) + ', usually the same day. Or pick a topic below.', c: ['What do you do?', 'Pricing', 'Free trial', 'Events', 'Talk to a person'] };
  }

  /* ---------- UI ---------- */
  var root = d.createElement('div'); root.className = 'gsc';
  root.innerHTML =
    '<button class="gsc-launch" aria-expanded="false" aria-controls="gsc-panel"><span class="gsc-ic"><img src="assets/icon.png" alt="" width="40" height="40"></span><span class="gsc-lbl">Talk to us</span></button>' +
    '<section class="gsc-panel" id="gsc-panel" role="dialog" aria-label="Chat with Go Systematic" hidden>' +
    '<header class="gsc-head"><span class="gsc-ic"><img src="assets/icon.png" alt="" width="40" height="40"></span><div><b>Go Systematic</b><small>Automated assistant, replies instantly</small></div><button class="gsc-x" aria-label="Close chat">&times;</button></header>' +
    '<div class="gsc-log" aria-live="polite"></div>' +
    '<form class="gsc-form"><input type="text" placeholder="Type your question" aria-label="Type your question" maxlength="300" autocomplete="off"><button aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></button></form>' +
    '<p class="gsc-foot">Prefer a person? <a href="' + WA + '" target="_blank" rel="noopener">Chat on WhatsApp</a></p></section>';
  d.body.appendChild(root); d.body.classList.add('has-gsc');
  var launch = root.querySelector('.gsc-launch'), panel = root.querySelector('.gsc-panel'), log = root.querySelector('.gsc-log'),
      form = root.querySelector('.gsc-form'), input = form.querySelector('input'), started = false, history = [];
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function add(cls, htmlStr) { var m = d.createElement('div'); m.className = 'gsc-msg ' + cls; m.innerHTML = htmlStr; log.appendChild(m); scroll(); return m; }
  function chips(list) {
    var old = log.querySelector('.gsc-chips'); if (old) old.remove();
    if (!list || !list.length) return;
    var w = d.createElement('div'); w.className = 'gsc-chips';
    list.forEach(function (c) { var b = d.createElement('button'); b.type = 'button'; b.textContent = c; b.addEventListener('click', function () { ask(c); }); w.appendChild(b); });
    log.appendChild(w); scroll();
  }
  function bot(reply, c) {
    var typing = add('bot typing', '<i></i><i></i><i></i>');
    setTimeout(function () { typing.className = 'gsc-msg bot'; typing.innerHTML = reply; chips(c); scroll(); }, 550 + Math.min(700, reply.length * 2));
  }
  function ask(q) {
    q = q.trim(); if (!q) return;
    var old = log.querySelector('.gsc-chips'); if (old) old.remove();
    add('me', esc(q)); history.push({ role: 'user', content: q });
    if (window.gtag) try { gtag('event', 'chat_question', { question: q.slice(0, 80) }); } catch (e) {}
    var local = answer(q);
    if (window.GS_CHAT_ENDPOINT) {
      var typing = add('bot typing', '<i></i><i></i><i></i>');
      fetch(window.GS_CHAT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q, history: history.slice(-8) }) })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { if (!j.reply) throw 0; typing.className = 'gsc-msg bot'; typing.innerHTML = esc(String(j.reply)).replace(/\n/g, '<br>'); history.push({ role: 'assistant', content: j.reply }); chips(local.c); scroll(); })
        .catch(function () { typing.className = 'gsc-msg bot'; typing.innerHTML = local.r; chips(local.c); scroll(); });
    } else bot(local.r, local.c);
  }
  function open(v) {
    panel.hidden = !v; root.classList.toggle('open', v); launch.setAttribute('aria-expanded', v);
    if (v) {
      if (!started) { started = true; bot('Hi, welcome to Go Systematic. Ask me about our apps, pricing, free trials or events, or tap a topic below.', ['What do you do?', 'Pricing', 'Free trial', 'Events', 'Talk to a person']); if (window.gtag) try { gtag('event', 'chat_open'); } catch (e) {} }
      if (window.innerWidth > 640) input.focus();
    } else launch.focus();
  }
  launch.addEventListener('click', function () { open(panel.hidden); });
  root.querySelector('.gsc-x').addEventListener('click', function () { open(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) open(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
  log.addEventListener('click', function (e) { var l = e.target.closest('a'); if (l && l.getAttribute('href').indexOf('#') > -1 && !l.target && window.innerWidth <= 640) open(false); });
  window.GSChat = { answer: answer, open: function () { open(true); } };
})();
