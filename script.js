/* =========================================================
   AURAMIND — SITE LOGIC
   One file, no build step, no dependencies. Works on every page
   (index.html, pricing.html, 404.html) and from file:// too.

   - EN / TR / AR translations (+ Arabic RTL)
   - Language detection, ?lang= override, localStorage persistence
   - Mobile navigation, scroll-aware navbar, active-section link
   - Scroll-reveal that never hides content if something fails
   - Offscreen animation / video pausing (battery + CPU)
   - Lead form → WhatsApp handoff
   - Pricing page: plan buttons open WhatsApp in the right language
========================================================= */

(() => {
    "use strict";

    /* =====================================================
       CONFIG
    ===================================================== */

    const STORAGE_KEY = "auramind_lang";
    const DEFAULT_LANG = "en";
    const SUPPORTED_LANGS = ["en", "tr", "ar"];
    const RTL_LANGS = ["ar"];
    const WHATSAPP_NUMBER = "15734095760";      // Main WhatsApp number (demo, pricing and contact)
    const LEAD_WHATSAPP_NUMBER = "15734095760"; // Same main number (kept separate so it can be split again)
    const DESKTOP_NAV_QUERY = "(min-width: 1121px)"; // must match the CSS breakpoint
    const OG_LOCALES = { en: "en_US", tr: "tr_TR", ar: "ar_AR" };

    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    root.classList.add("js");


    /* =====================================================
       TRANSLATIONS
       Every data-i18n / data-i18n-placeholder key used in the
       HTML lives here. {year} is replaced automatically.
    ===================================================== */

    const translations = {
        "en": {
            "meta": {
                "description": "AuraMind builds custom AI assistants for WhatsApp, Instagram and your website that answer customers, capture leads, take orders and book appointments, 24/7.",
                "title": "AuraMind | AI Automation Agency",
                "ogDescription": "Custom AI assistants that answer customers, capture leads and take orders, 24/7."
            },
            "nav": {
                "services": "Services",
                "industries": "Industries",
                "howItWorks": "How It Works",
                "about": "Why AuraMind",
                "contact": "Contact",
                "bookDemo": "Try a Demo",
                "demoMessage": "Hi! I'd like to try the AuraMind AI demo.",
                "openMenu": "Open menu",
                "closeMenu": "Close menu",
                "pricing": "Pricing"
            },
            "hero": {
                "h1_line1": "Never miss a customer message.",
                "h1_line2": "Turn more enquiries into customers.",
                "trustAvailability": "AI availability",
                "trustResponse": "Customer responses",
                "trustCustom": "Built for your business",
                "online": "Online",
                "previewCustomerLabel": "Customer",
                "previewCustomer": "Hi, I’d like to know if you deliver.",
                "previewAiLabel": "AuraMind AI",
                "previewAi": "Absolutely. I can help with delivery, orders, and any questions about the business.",
                "previewAction1": "Conversation understood",
                "previewAction2": "Customer information captured",
                "previewAction3": "Next action triggered",
                "floatTopTitle": "Customer captured",
                "floatTopText": "Ready for your workflow",
                "floatBottomTitle": "AI working",
                "floatBottomText": "No manual reply required",
                "trustAvailabilityValue": "24/7",
                "trustResponseValue": "Instant",
                "trustCustomValue": "Custom",
                "eyebrow": "Smarter business. Better results.",
                "h1a": "Turn",
                "h1b": "Every Customer Conversation",
                "h1c": "Into an Opportunity.",
                "description": "We help businesses respond instantly, capture more leads and automate repetitive work, so you can focus on growing your business, not managing messages.",
                "b1": "24/7 Customer Responses",
                "b2": "More Captured Opportunities",
                "b3": "Less Manual Work",
                "btnPrimary": "Book a Free Consultation",
                "btnSecondary": "See How It Works",
                "c1": "Hi! Do you have any appointments available tomorrow?",
                "c2l": "AI assistant",
                "c2": "Absolutely! I can help you find an available appointment.",
                "c3": "New lead successfully captured.",
                "c4": "Appointment workflow initiated.",
                "c5": "Your team has been notified.",
                "visualLabel": "A customer message on WhatsApp is answered by the AI assistant, captured as a lead, starts an appointment workflow and notifies your team.",
                "stripLabel": "Built to make your business work smarter",
                "s1": "24/7 Availability",
                "s2": "Multilingual Support",
                "s3": "Smart Lead Capture",
                "s4": "Custom Automation",
                "consultMessage": "Hi! I'd like to book a free consultation with AuraMind.",
                "dLabel": "Example preview of the AuraMind dashboard (sample data)",
                "dSearch": "Search",
                "dDashboard": "Dashboard",
                "dConversations": "Conversations",
                "dLeads": "Leads",
                "dAppointments": "Appointments",
                "dManage": "Manage",
                "dChannels": "Channels",
                "dTeam": "Team",
                "dSettings": "Settings",
                "dPromoTitle": "AuraMind Pro",
                "dPromoText": "Unlock multilingual assistants and advanced workflows.",
                "dUpgrade": "Upgrade",
                "dStatLeads": "Leads captured (example)",
                "dStatConv": "Conversations handled",
                "dChart": "Daily conversations handled",
                "dMonth": "Dashboard preview",
                "dSince": "Example data (monthly)",
                "dBookings": "Total bookings",
                "dResponse": "Avg. response",
                "dRate": "Booking rate",
                "dChannelsLabel": "Connected channels"
            },
            "platforms": {
                "label": "Built for the channels your customers already use"
            },
            "problem": {
                "kicker": "The problem",
                "title": "Your customers don’t wait.",
                "description": "Every message that waits too long is a customer who may go somewhere else.",
                "card1Title": "Missed messages",
                "card1Text": "Customers reach out when your team is busy, offline, or unavailable.",
                "card2Title": "Slow replies",
                "card2Text": "Delayed responses can turn interested customers into lost opportunities.",
                "card3Title": "Manual work",
                "card3Text": "Your team spends valuable time answering the same questions and processing repetitive requests.",
                "card4Title": "Scattered information",
                "card4Text": "Customer conversations, leads, orders, and follow-ups can become difficult to manage manually."
            },
            "solution": {
                "coreText": "Business System",
                "item1Title": "Understand",
                "item2Title": "Remember",
                "item3Title": "Act",
                "kicker": "The AuraMind system",
                "title": "More than a chatbot.",
                "description": "A chatbot only replies. AuraMind connects the conversation to the work your business actually needs done.",
                "item1Text": "Understand customer intent and context.",
                "item2Text": "Keep relevant customer information across conversations.",
                "item3Text": "Trigger the right business workflow at the right time.",
                "item4Title": "Hand Off",
                "item4Text": "Bring your team in when human involvement is needed."
            },
            "services": {
                "kicker": "AI solutions",
                "title": "What can we automate?",
                "description": "Every business is different, so we build each assistant around how yours actually runs.",
                "card1Title": "AI Customer Support",
                "card1Text": "Answer customer questions instantly and keep conversations moving without putting more pressure on your team.",
                "learnMore": "Explore solution →",
                "card2Title": "AI Lead Capture",
                "card2Text": "Turn customer conversations into structured leads your business can actually follow up with.",
                "card3Title": "AI Ordering",
                "card3Text": "Let customers place orders through natural conversation while your business receives the information it needs.",
                "card4Title": "AI Follow-Up",
                "card4Text": "Automatically continue conversations and follow up with customers who need another touchpoint.",
                "card5Title": "AI Appointment Booking",
                "card5Text": "Handle appointment requests and help customers find the next available step without manual back-and-forth.",
                "card6Title": "Custom AI Agents",
                "card6Text": "Build an AI workflow around the specific tasks, systems, and customer interactions your business needs."
            },
            "industries": {
                "kicker": "Built for real businesses",
                "title": "AI that fits your industry.",
                "description": "The right automation depends on how your customers interact with your business.",
                "restaurantTitle": "Restaurants",
                "restaurantText": "Customer support, ordering, delivery information, and automated order workflows.",
                "realEstateTitle": "Real Estate",
                "realEstateText": "Capture property inquiries, qualify leads, and keep prospects moving.",
                "clinicTitle": "Clinics",
                "clinicText": "Answer common questions, manage requests, and support appointment workflows.",
                "retailTitle": "Retail & Local Business",
                "retailText": "Automate everyday customer conversations, inquiries, and repetitive tasks."
            },
            "steps": {
                "kicker": "How it works",
                "title": "From conversation to action.",
                "description": "Here is what happens, from the first message to the result your business sees.",
                "step1Title": "Customer reaches out",
                "step1Text": "A customer starts a conversation through a channel your business already uses.",
                "step2Title": "AI understands",
                "step2Text": "AuraMind understands the request and responds naturally using the information available to it.",
                "step3Title": "Information is remembered",
                "step3Text": "Relevant customer information can be stored and used in future conversations.",
                "step4Title": "Your business gets the result",
                "step4Text": "Leads are captured, orders are processed, workflows are triggered, or your team is notified."
            },
            "why": {
                "kicker": "Why AuraMind",
                "title": "Built around your business, not the other way around.",
                "description": "Plenty of tools promise to save you time. We start by learning how you work, then shape the assistant to fit.",
                "quote": "Automation should give your team more time for people, never less.",
                "card1Title": "Built around you",
                "card1Text": "We start with how your business already runs: your menu, your listings, your booking rules, the way you talk to customers. The assistant is then shaped to sound like you and follow your rules.",
                "card2Title": "Always on",
                "card2Text": "Customers write in the evening, at weekends, in the middle of a busy shift. The assistant answers straight away and collects the details, so no enquiry is lost while you are away.",
                "card3Title": "Connected",
                "card3Text": "Depending on your package, lead details can flow into your CRM or Google Sheets, appointments can be booked, and you get an instant alert when a new lead arrives.",
                "card4Title": "Your languages",
                "card4Text": "Your customers speak more than one language, so the assistant does too. Business covers English, Turkish and Arabic. On Pro, it speaks every language you choose, whatever it is.",
                "card5Title": "Human when needed",
                "card5Text": "The assistant handles the routine questions. When someone needs a real person, your team steps in. Automation should support your people, not replace the moments that matter.",
                "factsTitle": "What you can count on",
                "fact1Value": "$200",
                "fact1Text": "One-time setup fee, then a simple monthly price",
                "fact2Value": "Included",
                "fact2Text": "Hosting, maintenance and small updates in every plan",
                "fact3Value": "Instant",
                "fact3Text": "Your AI assistant replies to customers, 24/7"
            },
            "demo": {
                "kicker": "See it in action",
                "title": "See a typical conversation.",
                "description": "A customer asks a question and the assistant replies instantly, using your business information and bringing in your team when needed.",
                "button": "Talk to AuraMind",
                "online": "Online",
                "message1": "What can you automate for my business?",
                "message2": "I can help automate customer support, lead capture, orders, appointments, follow-ups, and other repetitive workflows.",
                "suggestion1": "Customer support",
                "suggestion2": "Lead capture",
                "suggestion3": "Orders"
            },
            "contact": {
                "kicker": "Let’s talk",
                "title": "What could your business automate?",
                "description": "Tell us a little about your business. A real person will reply on WhatsApp and help you see where AI can make the biggest difference.",
                "formTitle": "Start your AI automation plan.",
                "formSubtitle": "A few details are all we need to understand what you want to automate.",
                "formName": "Your name",
                "formBusiness": "Business name",
                "formType": "Business type",
                "formTypePlaceholder": "Select one",
                "typeRestaurant": "Restaurant",
                "typeRealEstate": "Real Estate",
                "typeClinic": "Clinic",
                "typeRetail": "Retail & Local Business",
                "typeOther": "Other",
                "formGoal": "What would you like to automate?",
                "formGoalPlaceholder": "Select one",
                "goalSupport": "Customer support",
                "goalLeads": "Lead capture",
                "goalOrders": "Orders",
                "goalAppointments": "Appointments",
                "goalOther": "Other",
                "formWhatsapp": "WhatsApp number",
                "formSubmit": "Request a Free Consultation",
                "formNote": "Your request will open in WhatsApp so we can respond directly.",
                "emailLabel": "Email",
                "phoneLabel": "Phone / WhatsApp",
                "availabilityLabel": "Availability",
                "availabilityValue": "Instant AI replies, 24/7",
                "followLabel": "Follow us",
                "formNamePlaceholder": "Your name",
                "formBusinessPlaceholder": "Your business",
                "formWhatsappPlaceholder": "+90 ...",
                "formStatus": "Opening WhatsApp with your details…",
                "waHeading": "New consultation request (website)"
            },
            "footer": {
                "privacy": "Privacy Policy",
                "terms": "Terms of Use",
                "tagline": "AI automation systems for modern businesses.",
                "solutions": "Solutions",
                "company": "Company",
                "connect": "Connect",
                "copyright": "© {year} AuraMind AI. All rights reserved."
            },
            "pricing": {
                "metaTitle": "Pricing | AuraMind AI",
                "metaDescription": "Simple pricing for AuraMind's WhatsApp AI assistant. Starter, Business and Pro packages with a one-time $200 setup fee.",
                "title": "Clear pricing for every stage of your business.",
                "description": "Choose the plan that fits your business. Every package includes hosting, maintenance and small updates.",
                "setupLabel": "One-time setup fee",
                "setupNote": "Applies to every package",
                "setupPrice": "200",
                "popular": "Most popular",
                "perMonth": "/ month",
                "firstPayment": "First payment (setup + month 1)",
                "cta": "Get started",
                "starterTag": "For businesses starting with an AI assistant on WhatsApp.",
                "starterPrice": "99.90",
                "starterFirst": "299.90",
                "starterF1": "AI WhatsApp assistant that replies instantly",
                "starterF2": "Answers customer questions (FAQs)",
                "starterF3": "Captures and saves lead details",
                "starterF4": "Up to 2 languages",
                "starterF5": "Hosting, maintenance & small updates",
                "businessTag": "For businesses serving customers in several languages.",
                "businessPrice": "199.90",
                "businessFirst": "399.90",
                "businessF1": "Everything in Starter",
                "businessF2": "Multilingual: English, Turkish & Arabic",
                "businessF3": "Appointment / booking integration",
                "businessF4": "Instant lead notifications to the business owner",
                "proTag": "For growing teams that want follow-ups, lead tracking and any language they need.",
                "proPrice": "300.00",
                "proFirst": "500.00",
                "proF1": "Everything in Business",
                "proFLang": "Every language you choose, whatever it is",
                "proF2": "CRM / Google Sheets lead integration",
                "proF3": "Automated follow-up messages",
                "proF4": "Priority support",
                "notesTitle": "Notes",
                "note1": "All prices are in US dollars (USD).",
                "note2": "The one-time setup fee of $200 applies to every package.",
                "note3": "The monthly fee covers hosting, maintenance and small updates.",
                "ctaTitle": "Not sure which plan fits?",
                "ctaText": "Tell us about your business and we’ll recommend the right package.",
                "ctaButton": "Talk to us",
                "waMessage": "Hi AuraMind, I'm interested in the plan:"
            },
            "preview": {
                "title": "Simple, transparent pricing",
                "description": "Three packages, one setup fee. Hosting, maintenance and small updates are always included.",
                "d1": "WhatsApp AI assistant, FAQs and lead capture.",
                "d2": "Everything in Starter, plus three languages, booking and instant lead alerts.",
                "d3": "Everything in Business, plus every language you choose, CRM / Google Sheets, follow-ups and priority support.",
                "setup": "+ $200 one-time setup fee on every package",
                "all": "See full pricing"
            },
            "faq": {
                "title": "Common questions",
                "description": "Straight answers before you get in touch.",
                "q1": "What does the setup fee cover?",
                "a1": "It is a one-time $200 fee that applies to every package. After that, the monthly fee covers hosting, maintenance and small updates.",
                "q2": "Which languages can the assistant use?",
                "a2": "Starter supports up to 2 languages. Business covers English, Turkish and Arabic. Pro covers every language you choose, whatever it is.",
                "q3": "Can my team take over a conversation?",
                "a3": "Yes. The assistant handles routine questions, and your team steps in whenever a person is needed. On Business and Pro you also get instant lead notifications.",
                "q4": "How do I get started?",
                "a4": "Fill in the short form below. It opens WhatsApp so you can message us directly."
            },
            "a11y": {
                "skip": "Skip to content",
                "home": "AuraMind home",
                "mainNav": "Main navigation",
                "mobileNav": "Mobile navigation",
                "language": "Language selector",
                "instagram": "AuraMind on Instagram",
                "linkedin": "AuraMind on LinkedIn"
            },
            "alt": {
                "solution": "A human hand and a robotic hand reaching toward each other, representing AuraMind’s AI working alongside your team",
                "restaurants": "An assortment of appetizers and entrees plated for a restaurant, including chicken tenders, wings, fried bites and fries",
                "realEstate": "A miniature house model beside stacked coins and a rising growth chart, representing real estate investment",
                "clinics": "A modern, softly lit clinic reception desk with curved detailing and ambient lighting",
                "retail": "A smiling small business owner in an apron standing behind a counter with a laptop, in a shop lined with plants"
            },
            "legal": {
                "privacyTitle": "Privacy Policy | AuraMind AI",
                "privacyDesc": "How AuraMind AI collects, uses and protects the information you share with us.",
                "termsTitle": "Terms of Use | AuraMind AI",
                "termsDesc": "The terms that apply when you use the AuraMind AI website.",
                "pv1": "Privacy Policy",
                "pv2": "Last updated: 1 November 2026",
                "pv3": "This policy explains what information AuraMind AI collects through this website, how we use it, and the choices you have. We keep it short because we collect very little.",
                "pv4": "Who we are",
                "pv5": "AuraMind AI is an AI automation agency. You can reach us at <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> or on WhatsApp at +1 (573) 409-5760.",
                "pv6": "What we collect",
                "pv7": "<strong>Contact form details.</strong> If you use the consultation form, you give us your name, business name, business type, what you would like to automate, and your WhatsApp number.",
                "pv8": "<strong>Messages you send us.</strong> If you contact us on WhatsApp, by email, or try the demo assistant, we receive whatever you write.",
                "pv9": "<strong>Language preference.</strong> Your browser stores your chosen language (English, Turkish or Arabic) so the site remembers it. This stays on your device.",
                "pv10": "This website does not use advertising cookies, analytics or tracking pixels.",
                "pv11": "How the contact form works",
                "pv12": "The form has no database behind it. When you send it, your details are placed in a WhatsApp message and WhatsApp opens so you can send it to us. The message is then handled by WhatsApp under its own terms and privacy policy.",
                "pv13": "How we use your information",
                "pv14": "To reply to your enquiry and discuss whether we are a good fit.",
                "pv15": "To prepare proposals and set up services you ask us for.",
                "pv16": "To keep in touch about work we are doing for you.",
                "pv17": "We do not sell your information, and we do not use it for advertising.",
                "pv18": "Who else handles it",
                "pv19": "<strong>WhatsApp (Meta).</strong> Carries the messages you send to us.",
                "pv20": "<strong>Google Fonts.</strong> The site loads its typefaces from Google, so your browser contacts Google servers and your IP address is visible to them.",
                "pv21": "<strong>Our hosting provider.</strong> Serves the website and may keep standard server logs.",
                "pv22": "Where we build an assistant for a client, the conversations that assistant handles are covered by the agreement we make with that client.",
                "pv23": "Your choices",
                "pv24": "You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Email <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> and we will respond. You can clear your language preference at any time by clearing this site’s data in your browser.",
                "pv25": "Children",
                "pv26": "Our services are for businesses. We do not knowingly collect information from children.",
                "pv27": "Changes",
                "pv28": "If we change this policy, we will update the date at the top of this page.",
                "tm1": "Terms of Use",
                "tm2": "Last updated: 1 November 2026",
                "tm3": "These terms apply when you use the AuraMind AI website. By using it, you agree to them. If you do not agree, please do not use the site.",
                "tm4": "About the website",
                "tm5": "The website describes the AI assistants and automation services offered by AuraMind AI. It is provided for general information.",
                "tm6": "Our services",
                "tm7": "Services are provided under a separate agreement or written proposal agreed with each client. Anything on this website, including descriptions, features and package contents, is a summary and does not by itself create a contract.",
                "tm8": "Pricing",
                "tm9": "Prices on the <a href=\"/pricing\">pricing page</a> are in US dollars. They show a one-time setup fee and a monthly fee per package. We may update prices and package contents, and we will confirm the details with you before you commit to anything.",
                "tm10": "Using the website",
                "tm11": "Use the site lawfully, and only for genuine enquiries about our services.",
                "tm12": "Do not try to disrupt the site, access it in unauthorised ways, or copy it in bulk.",
                "tm13": "Give accurate information when you contact us.",
                "tm14": "AI assistants",
                "tm15": "AI assistants can make mistakes. Examples and demo conversations on this site are illustrations, and results depend on how an assistant is set up for each business. We recommend that businesses review important replies and keep a person available for anything sensitive.",
                "tm16": "Intellectual property",
                "tm17": "The AuraMind name, logo, text, design and images on this site belong to AuraMind AI or its licensors. You may not reuse them without our written permission.",
                "tm18": "Third-party services",
                "tm19": "Links to WhatsApp, Instagram, LinkedIn and other services lead to sites we do not control. Their terms and privacy practices apply there.",
                "tm20": "Liability",
                "tm21": "We work to keep the website accurate and available, but we provide it as it is, without guarantees. To the extent the law allows, we are not responsible for losses that come from using the website or relying on its content.",
                "tm22": "Changes to these terms",
                "tm23": "We may update these terms from time to time. The date at the top shows when they last changed.",
                "tm24": "Contact",
                "tm25": "Questions about these terms? Email <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a>."
            },
            "notFound": {
                "metaTitle": "Page not found | AuraMind AI",
                "title": "Page not found",
                "text": "The page you’re looking for doesn’t exist or has moved.",
                "button": "Back to home"
            }
        },
        "tr": {
            "meta": {
                "description": "AuraMind; WhatsApp, Instagram ve web siteniz için müşterilere yanıt veren, potansiyel müşteri toplayan, sipariş ve randevu alan özel yapay zeka asistanları kurar. 7/24.",
                "title": "AuraMind | Yapay Zeka Otomasyon Ajansı",
                "ogDescription": "Müşterilere yanıt veren, potansiyel müşteri toplayan ve sipariş alan özel yapay zeka asistanları. 7/24."
            },
            "nav": {
                "services": "Hizmetler",
                "industries": "Sektörler",
                "howItWorks": "Nasıl Çalışır",
                "about": "Neden AuraMind",
                "contact": "İletişim",
                "bookDemo": "Demoyu Deneyin",
                "demoMessage": "Merhaba! AuraMind yapay zeka demosunu denemek istiyorum.",
                "openMenu": "Menüyü aç",
                "closeMenu": "Menüyü kapat",
                "pricing": "Fiyatlandırma"
            },
            "hero": {
                "h1_line1": "Hiçbir müşteri mesajını kaçırmayın.",
                "h1_line2": "Daha çok soruyu müşteriye dönüştürün.",
                "trustAvailability": "Kesintisiz yapay zeka",
                "trustResponse": "Müşteri yanıtları",
                "trustCustom": "İşletmenize özel kurulur",
                "online": "Çevrimiçi",
                "previewCustomerLabel": "Müşteri",
                "previewCustomer": "Merhaba, teslimat yapıyor musunuz?",
                "previewAiLabel": "AuraMind AI",
                "previewAi": "Elbette. Teslimat, siparişler ve işletmemizle ilgili tüm sorularınızda yardımcı olabilirim.",
                "previewAction1": "Görüşme anlaşıldı",
                "previewAction2": "Müşteri bilgisi kaydedildi",
                "previewAction3": "Sonraki adım tetiklendi",
                "floatTopTitle": "Müşteri kaydedildi",
                "floatTopText": "İş akışınız için hazır",
                "floatBottomTitle": "Yapay zeka çalışıyor",
                "floatBottomText": "Manuel yanıt gerekmiyor",
                "trustAvailabilityValue": "7/24",
                "trustResponseValue": "Anında",
                "trustCustomValue": "Özel",
                "eyebrow": "Daha akıllı iş. Daha iyi sonuçlar.",
                "h1a": "Her",
                "h1b": "Müşteri Konuşmasını",
                "h1c": "Bir Fırsata Dönüştürün.",
                "description": "İşletmelerin anında yanıt vermesine, daha fazla potansiyel müşteri kazanmasına ve tekrarlayan işleri otomatikleştirmesine yardımcı oluyoruz. Siz mesajlarla değil, işinizi büyütmeyle ilgilenin.",
                "b1": "7/24 Müşteri Yanıtları",
                "b2": "Daha Fazla Yakalanan Fırsat",
                "b3": "Daha Az Manuel İş",
                "btnPrimary": "Ücretsiz Danışmanlık Alın",
                "btnSecondary": "Nasıl Çalışır?",
                "c1": "Merhaba! Yarın için uygun randevunuz var mı?",
                "c2l": "Yapay zeka asistanı",
                "c2": "Elbette! Uygun bir randevu bulmanıza yardımcı olabilirim.",
                "c3": "Yeni potansiyel müşteri başarıyla kaydedildi.",
                "c4": "Randevu iş akışı başlatıldı.",
                "c5": "Ekibinize bildirim gönderildi.",
                "visualLabel": "WhatsApp'taki müşteri mesajı yapay zeka asistanı tarafından yanıtlanır, potansiyel müşteri olarak kaydedilir, randevu iş akışı başlar ve ekibiniz bilgilendirilir.",
                "stripLabel": "İşletmenizin daha akıllı çalışması için tasarlandı",
                "s1": "7/24 Erişilebilirlik",
                "s2": "Çok Dilli Destek",
                "s3": "Akıllı Müşteri Yakalama",
                "s4": "Özel Otomasyon",
                "consultMessage": "Merhaba! AuraMind ile ücretsiz bir danışmanlık görüşmesi ayarlamak istiyorum.",
                "dLabel": "AuraMind panelinin örnek önizlemesi (örnek veri)",
                "dSearch": "Ara",
                "dDashboard": "Panel",
                "dConversations": "Görüşmeler",
                "dLeads": "Potansiyel müşteriler",
                "dAppointments": "Randevular",
                "dManage": "Yönet",
                "dChannels": "Kanallar",
                "dTeam": "Ekip",
                "dSettings": "Ayarlar",
                "dPromoTitle": "AuraMind Pro",
                "dPromoText": "Çok dilli asistanların ve gelişmiş iş akışlarının kilidini açın.",
                "dUpgrade": "Yükselt",
                "dStatLeads": "Yakalanan potansiyel müşteri (örnek)",
                "dStatConv": "Yönetilen görüşme",
                "dChart": "Günlük yönetilen görüşmeler",
                "dMonth": "Panel önizlemesi",
                "dSince": "Örnek veri (aylık)",
                "dBookings": "Toplam rezervasyon",
                "dResponse": "Ort. yanıt süresi",
                "dRate": "Rezervasyon oranı",
                "dChannelsLabel": "Bağlı kanallar"
            },
            "platforms": {
                "label": "Müşterilerinizin zaten kullandığı kanallar için tasarlandı"
            },
            "problem": {
                "kicker": "Sorun",
                "title": "Müşterileriniz beklemiyor.",
                "description": "Çok bekleyen her mesaj, başka bir yere giden bir müşteri olabilir.",
                "card1Title": "Kaçırılan mesajlar",
                "card1Text": "Ekibiniz meşgulken, çevrimdışıyken veya müsait değilken müşteriler size ulaşmaya çalışır.",
                "card2Title": "Yavaş yanıtlar",
                "card2Text": "Gecikmiş yanıtlar ilgilenen müşterileri kaybedilen fırsatlara dönüştürebilir.",
                "card3Title": "Manuel iş yükü",
                "card3Text": "Ekibiniz aynı soruları yanıtlamak ve tekrarlayan talepleri işlemek için değerli zamanını harcıyor.",
                "card4Title": "Dağınık bilgiler",
                "card4Text": "Müşteri görüşmelerini, potansiyel müşterileri, siparişleri ve takipleri elle yönetmek zamanla zorlaşabilir."
            },
            "solution": {
                "coreText": "İş Sistemi",
                "item1Title": "Anlar",
                "item2Title": "Hatırlar",
                "item3Title": "Harekete Geçer",
                "kicker": "AuraMind sistemi",
                "title": "Bir sohbet robotundan fazlası.",
                "description": "Sohbet robotu yalnızca yanıt verir. AuraMind ise görüşmeyi işletmenizin gerçekten yapılmasını istediği işlere bağlar.",
                "item1Text": "Müşteri niyetini ve bağlamını anlar.",
                "item2Text": "Görüşmeler arasında önemli müşteri bilgilerini saklar.",
                "item3Text": "Doğru iş akışını doğru zamanda tetikler.",
                "item4Title": "Devreder",
                "item4Text": "İnsan müdahalesi gerektiğinde ekibinizi devreye sokar."
            },
            "services": {
                "kicker": "Yapay zeka çözümleri",
                "title": "Neyi otomatikleştirebiliriz?",
                "description": "Her işletme farklıdır; bu yüzden her asistanı sizin işletmenizin gerçek işleyişine göre kuruyoruz.",
                "card1Title": "Yapay Zeka Müşteri Desteği",
                "card1Text": "Müşteri sorularını anında yanıtlayın ve ekibinize daha fazla yük bindirmeden görüşmeleri sürdürün.",
                "learnMore": "Çözümü keşfedin →",
                "card2Title": "Yapay Zeka ile Potansiyel Müşteri Toplama",
                "card2Text": "Müşteri görüşmelerini, işletmenizin gerçekten takip edebileceği düzenli potansiyel müşteri kayıtlarına dönüştürün.",
                "card3Title": "Yapay Zeka ile Sipariş Alma",
                "card3Text": "Müşterilerin doğal bir sohbetle sipariş vermesine izin verirken işletmeniz ihtiyaç duyduğu bilgileri alsın.",
                "card4Title": "Yapay Zeka ile Takip",
                "card4Text": "Görüşmeleri otomatik olarak sürdürün ve başka bir temasa ihtiyaç duyan müşterileri takip edin.",
                "card5Title": "Yapay Zeka ile Randevu Alma",
                "card5Text": "Randevu taleplerini yönetin ve müşterilerin manuel yazışma olmadan bir sonraki adımı bulmasına yardımcı olun.",
                "card6Title": "Özel Yapay Zeka Ajanları",
                "card6Text": "İşletmenizin ihtiyaç duyduğu özel görevler, sistemler ve müşteri etkileşimleri etrafında bir yapay zeka iş akışı kurun."
            },
            "industries": {
                "kicker": "Gerçek işletmeler için",
                "title": "Sektörünüze uygun yapay zeka.",
                "description": "Doğru otomasyon, müşterilerinizin işletmenizle nasıl etkileşime girdiğine bağlıdır.",
                "restaurantTitle": "Restoranlar",
                "restaurantText": "Müşteri desteği, sipariş alma, teslimat bilgisi ve otomatik sipariş iş akışları.",
                "realEstateTitle": "Emlak",
                "realEstateText": "Emlak taleplerini toplayın, potansiyel müşterileri değerlendirin ve süreci ilerletin.",
                "clinicTitle": "Klinikler",
                "clinicText": "Sık sorulan soruları yanıtlayın, talepleri yönetin ve randevu süreçlerini destekleyin.",
                "retailTitle": "Perakende ve Yerel İşletmeler",
                "retailText": "Günlük müşteri görüşmelerini, soruları ve tekrarlayan görevleri otomatikleştirin."
            },
            "steps": {
                "kicker": "Nasıl çalışır",
                "title": "Görüşmeden harekete.",
                "description": "İlk mesajdan işletmenizin gördüğü sonuca kadar süreç şöyle işler.",
                "step1Title": "Müşteri size ulaşır",
                "step1Text": "Bir müşteri, işletmenizin zaten kullandığı bir kanal üzerinden görüşme başlatır.",
                "step2Title": "Yapay zeka anlar",
                "step2Text": "AuraMind talebi anlar ve elindeki bilgileri kullanarak doğal bir şekilde yanıt verir.",
                "step3Title": "Bilgi hatırlanır",
                "step3Text": "Önemli müşteri bilgileri saklanabilir ve gelecekteki görüşmelerde kullanılabilir.",
                "step4Title": "İşletmeniz sonucu alır",
                "step4Text": "Potansiyel müşteriler toplanır, siparişler işlenir, iş akışları tetiklenir veya ekibiniz bilgilendirilir."
            },
            "why": {
                "kicker": "Neden AuraMind",
                "title": "İşletmenizin etrafında kurulur, tersi değil.",
                "description": "Zaman kazandırdığını söyleyen pek çok araç var. Biz önce sizin nasıl çalıştığınızı öğreniyoruz, sonra asistanı buna göre hazırlıyoruz.",
                "quote": "Otomasyon, ekibinize insanlar için daha fazla zaman bırakmalı, asla daha az değil.",
                "card1Title": "Size göre kurulur",
                "card1Text": "İşletmenizin bugün nasıl işlediğiyle başlıyoruz: menünüz, ilanlarınız, randevu kurallarınız, müşterilerinizle konuşma tarzınız. Asistan da sizin gibi konuşacak ve kurallarınıza uyacak şekilde hazırlanır.",
                "card2Title": "Her zaman açık",
                "card2Text": "Müşteriler akşam, hafta sonu, yoğun bir mesainin ortasında yazar. Asistan hemen yanıt verir ve bilgileri toplar; böylece siz yokken hiçbir talep kaybolmaz.",
                "card3Title": "Bağlantılı",
                "card3Text": "Paketinize göre müşteri bilgileri CRM'inize veya Google Sheets'e aktarılabilir, randevular alınabilir ve yeni bir potansiyel müşteri geldiğinde anında bildirim alırsınız.",
                "card4Title": "Sizin dilleriniz",
                "card4Text": "Müşterileriniz birden fazla dil konuşuyor, asistan da öyle. Business paketi İngilizce, Türkçe ve Arapça'yı kapsar. Pro paketinde ise seçtiğiniz her dili, hangisi olursa olsun konuşur.",
                "card5Title": "Gerektiğinde insan",
                "card5Text": "Asistan rutin soruları yanıtlar. Biri gerçek bir insana ihtiyaç duyduğunda ekibiniz devreye girer. Otomasyon insanlarınızı desteklemeli, önemli anların yerini almamalı.",
                "factsTitle": "Güvenebileceğiniz şeyler",
                "fact1Value": "$200",
                "fact1Text": "Tek seferlik kurulum ücreti, sonrasında sade bir aylık fiyat",
                "fact2Value": "Dahil",
                "fact2Text": "Her pakette barındırma, bakım ve küçük güncellemeler",
                "fact3Value": "Anında",
                "fact3Text": "Yapay zeka asistanınız müşterilere 7/24 yanıt verir"
            },
            "demo": {
                "kicker": "Örnek görüşme",
                "title": "Tipik bir görüşme böyle görünür.",
                "description": "Müşteri bir soru sorar; asistan işletmenizin bilgilerini kullanarak anında yanıt verir ve gerektiğinde ekibinizi devreye sokar.",
                "button": "AuraMind ile Konuşun",
                "online": "Çevrimiçi",
                "message1": "İşletmem için neleri otomatikleştirebilirsiniz?",
                "message2": "Müşteri desteği, potansiyel müşteri toplama, siparişler, randevular, takipler ve diğer tekrarlayan iş akışlarını otomatikleştirmenize yardımcı olabilirim.",
                "suggestion1": "Müşteri desteği",
                "suggestion2": "Potansiyel müşteri toplama",
                "suggestion3": "Siparişler"
            },
            "contact": {
                "kicker": "Konuşalım",
                "title": "İşletmeniz neyi otomatikleştirebilir?",
                "description": "İşletmenizi kısaca anlatın. Gerçek bir insan WhatsApp üzerinden size yanıt verecek ve yapay zekanın işletmenizde en büyük farkı nerede yaratabileceğini görmenize yardımcı olacak.",
                "formTitle": "Yapay zeka otomasyon planınızı başlatın.",
                "formSubtitle": "Neyi otomatikleştirmek istediğinizi anlamamız için birkaç detay yeterli.",
                "formName": "Adınız",
                "formBusiness": "İşletme adı",
                "formType": "İşletme türü",
                "formTypePlaceholder": "Birini seçin",
                "typeRestaurant": "Restoran",
                "typeRealEstate": "Emlak",
                "typeClinic": "Klinik",
                "typeRetail": "Perakende ve Yerel İşletme",
                "typeOther": "Diğer",
                "formGoal": "Neyi otomatikleştirmek istersiniz?",
                "formGoalPlaceholder": "Birini seçin",
                "goalSupport": "Müşteri desteği",
                "goalLeads": "Potansiyel müşteri toplama",
                "goalOrders": "Siparişler",
                "goalAppointments": "Randevular",
                "goalOther": "Diğer",
                "formWhatsapp": "WhatsApp numarası",
                "formSubmit": "Ücretsiz Danışmanlık İsteyin",
                "formNote": "Talebiniz WhatsApp’ta açılır; böylece size doğrudan yanıt verebiliriz.",
                "emailLabel": "E-posta",
                "phoneLabel": "Telefon / WhatsApp",
                "availabilityLabel": "Müsaitlik",
                "availabilityValue": "Yapay zeka anında yanıtlar, 7/24",
                "followLabel": "Bizi takip edin",
                "formNamePlaceholder": "Adınız",
                "formBusinessPlaceholder": "İşletmeniz",
                "formWhatsappPlaceholder": "+90 ...",
                "formStatus": "Bilgilerinizle WhatsApp açılıyor…",
                "waHeading": "Yeni danışmanlık talebi (web sitesi)"
            },
            "footer": {
                "privacy": "Gizlilik Politikası",
                "terms": "Kullanım Koşulları",
                "tagline": "Modern işletmeler için yapay zeka otomasyon sistemleri.",
                "solutions": "Çözümler",
                "company": "Şirket",
                "connect": "Bize Ulaşın",
                "copyright": "© {year} AuraMind AI. Tüm hakları saklıdır."
            },
            "pricing": {
                "metaTitle": "Fiyatlandırma | AuraMind AI",
                "metaDescription": "AuraMind WhatsApp yapay zeka asistanı için sade fiyatlandırma. Tek seferlik 200 $ kurulum ücretiyle Starter, Business ve Pro paketleri.",
                "title": "İşletmenizin her aşaması için net fiyatlandırma.",
                "description": "İşletmenize uygun planı seçin. Her paket barındırma, bakım ve küçük güncellemeleri içerir.",
                "setupLabel": "Tek seferlik kurulum ücreti",
                "setupNote": "Tüm paketler için geçerlidir",
                "setupPrice": "200",
                "popular": "En popüler",
                "perMonth": "/ ay",
                "firstPayment": "İlk ödeme (kurulum + 1. ay)",
                "cta": "Hemen başlayın",
                "starterTag": "WhatsApp'ta yapay zeka asistanıyla başlamak isteyen işletmeler için.",
                "starterPrice": "99,90",
                "starterFirst": "299,90",
                "starterF1": "Anında yanıt veren yapay zeka WhatsApp asistanı",
                "starterF2": "Müşteri sorularını yanıtlar (SSS)",
                "starterF3": "Potansiyel müşterileri toplar ve kaydeder",
                "starterF4": "En fazla 2 dil",
                "starterF5": "Barındırma, bakım ve küçük güncellemeler",
                "businessTag": "Müşterilerine birden fazla dilde hizmet veren işletmeler için.",
                "businessPrice": "199,90",
                "businessFirst": "399,90",
                "businessF1": "Starter paketindeki her şey",
                "businessF2": "Çok dilli: İngilizce, Türkçe ve Arapça",
                "businessF3": "Randevu / rezervasyon entegrasyonu",
                "businessF4": "Potansiyel müşteri bildirimleri işletme sahibine anında iletilir",
                "proTag": "Takip mesajları, müşteri takibi ve ihtiyaç duydukları her dili isteyen büyüyen ekipler için.",
                "proPrice": "300,00",
                "proFirst": "500,00",
                "proF1": "Business paketindeki her şey",
                "proFLang": "Seçtiğiniz her dil, hangisi olursa olsun",
                "proF2": "CRM / Google Sheets müşteri kaydı entegrasyonu",
                "proF3": "Otomatik takip mesajları",
                "proF4": "Öncelikli destek",
                "notesTitle": "Notlar",
                "note1": "Tüm fiyatlar ABD doları (USD) cinsindendir.",
                "note2": "200 $ tutarındaki tek seferlik kurulum ücreti tüm paketler için geçerlidir.",
                "note3": "Aylık ücret barındırma, bakım ve küçük güncellemeleri kapsar.",
                "ctaTitle": "Hangi plan size uygun, emin değil misiniz?",
                "ctaText": "İşletmenizi bize anlatın, size doğru paketi önerelim.",
                "ctaButton": "Bizimle konuşun",
                "waMessage": "Merhaba AuraMind, şu planla ilgileniyorum:"
            },
            "preview": {
                "title": "Sade ve şeffaf fiyatlandırma",
                "description": "Üç paket, tek kurulum ücreti. Barındırma, bakım ve küçük güncellemeler her zaman dahildir.",
                "d1": "WhatsApp yapay zeka asistanı, SSS ve potansiyel müşteri toplama.",
                "d2": "Starter'daki her şey, ayrıca üç dil, randevu ve anında müşteri bildirimleri.",
                "d3": "Business paketindeki her şey, ayrıca seçtiğiniz her dil, CRM / Google Sheets, takip mesajları ve öncelikli destek.",
                "setup": "+ Her pakette 200 $ tek seferlik kurulum ücreti",
                "all": "Tüm fiyatları görün"
            },
            "faq": {
                "title": "Sık sorulan sorular",
                "description": "İletişime geçmeden önce net cevaplar.",
                "q1": "Kurulum ücreti neleri kapsar?",
                "a1": "Tek seferlik 200 $'dır ve tüm paketler için geçerlidir. Sonrasında aylık ücret barındırma, bakım ve küçük güncellemeleri kapsar.",
                "q2": "Asistan hangi dilleri kullanabilir?",
                "a2": "Starter en fazla 2 dili destekler. Business İngilizce, Türkçe ve Arapça'yı kapsar. Pro ise seçtiğiniz her dili, hangisi olursa olsun kapsar.",
                "q3": "Ekibim görüşmeyi devralabilir mi?",
                "a3": "Evet. Asistan rutin soruları yanıtlar, bir insana ihtiyaç duyulduğunda ekibiniz devreye girer. Business ve Pro'da ayrıca anında müşteri bildirimi alırsınız.",
                "q4": "Nasıl başlarım?",
                "a4": "Aşağıdaki kısa formu doldurun. Bize doğrudan yazabilmeniz için WhatsApp açılır."
            },
            "a11y": {
                "skip": "İçeriğe geç",
                "home": "AuraMind ana sayfa",
                "mainNav": "Ana gezinme",
                "mobileNav": "Mobil gezinme",
                "language": "Dil seçimi",
                "instagram": "AuraMind Instagram’da",
                "linkedin": "AuraMind LinkedIn’de"
            },
            "alt": {
                "solution": "Birbirine uzanan bir insan eli ve bir robot eli; AuraMind yapay zekasının ekibinizle birlikte çalışmasını temsil eder",
                "restaurants": "Bir restoran için tabaklanmış çıtır tavuk, kanat, atıştırmalıklar ve patates kızartması gibi çeşitli başlangıçlar ve ana yemekler",
                "realEstate": "Üst üste dizilmiş madeni paraların ve yükselen bir büyüme grafiğinin yanında minyatür bir ev maketi; emlak yatırımını temsil eder",
                "clinics": "Kavisli detaylara ve yumuşak aydınlatmaya sahip modern bir klinik resepsiyon masası",
                "retail": "Bitkilerle dolu bir dükkânda, önlüklü ve gülümseyen bir küçük işletme sahibi dizüstü bilgisayarla tezgâhın arkasında duruyor"
            },
            "legal": {
                "privacyTitle": "Gizlilik Politikası | AuraMind AI",
                "privacyDesc": "AuraMind AI'ın bizimle paylaştığınız bilgileri nasıl topladığı, kullandığı ve koruduğu.",
                "termsTitle": "Kullanım Koşulları | AuraMind AI",
                "termsDesc": "AuraMind AI web sitesini kullanırken geçerli olan koşullar.",
                "pv1": "Gizlilik Politikası",
                "pv2": "Son güncelleme: 1 Kasım 2026",
                "pv3": "Bu politika, AuraMind AI'ın bu web sitesi üzerinden hangi bilgileri topladığını, bunları nasıl kullandığını ve sahip olduğunuz seçenekleri açıklar. Çok az bilgi topladığımız için kısa tutuyoruz.",
                "pv4": "Biz kimiz",
                "pv5": "AuraMind AI bir yapay zeka otomasyon ajansıdır. Bize <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> adresinden veya WhatsApp'tan <bdi dir=\"ltr\">+1 (573) 409-5760</bdi> numarasıyla ulaşabilirsiniz.",
                "pv6": "Neler topluyoruz",
                "pv7": "<strong>İletişim formu bilgileri.</strong> Danışmanlık formunu kullanırsanız bize adınızı, işletme adınızı, işletme türünüzü, neyi otomatikleştirmek istediğinizi ve WhatsApp numaranızı vermiş olursunuz.",
                "pv8": "<strong>Bize gönderdiğiniz mesajlar.</strong> Bizimle WhatsApp veya e-posta ile iletişime geçerseniz ya da demo asistanını denerseniz, yazdığınız her şeyi alırız.",
                "pv9": "<strong>Dil tercihi.</strong> Tarayıcınız, sitenin seçtiğiniz dili hatırlaması için dilinizi (İngilizce, Türkçe veya Arapça) saklar. Bu bilgi cihazınızda kalır.",
                "pv10": "Bu web sitesi reklam çerezleri, analiz araçları veya izleme pikselleri kullanmaz.",
                "pv11": "İletişim formu nasıl çalışır",
                "pv12": "Formun arkasında bir veritabanı yoktur. Formu gönderdiğinizde bilgileriniz bir WhatsApp mesajına yerleştirilir ve mesajı bize göndermeniz için WhatsApp açılır. Mesaj daha sonra WhatsApp tarafından kendi şartları ve gizlilik politikası kapsamında işlenir.",
                "pv13": "Bilgilerinizi nasıl kullanıyoruz",
                "pv14": "Talebinize yanıt vermek ve birlikte çalışmak için uygun olup olmadığımızı görüşmek.",
                "pv15": "Talep ettiğiniz hizmetler için teklif hazırlamak ve kurulumu yapmak.",
                "pv16": "Sizin için yürüttüğümüz işler hakkında iletişimde kalmak.",
                "pv17": "Bilgilerinizi satmıyoruz ve reklam amacıyla kullanmıyoruz.",
                "pv18": "Bilgileri başka kimler işliyor",
                "pv19": "<strong>WhatsApp (Meta).</strong> Bize gönderdiğiniz mesajları iletir.",
                "pv20": "<strong>Google Fonts.</strong> Site yazı tiplerini Google'dan yükler; bu nedenle tarayıcınız Google sunucularıyla iletişim kurar ve IP adresiniz onlar tarafından görülebilir.",
                "pv21": "<strong>Barındırma sağlayıcımız.</strong> Web sitesini sunar ve standart sunucu günlükleri tutabilir.",
                "pv22": "Bir müşteri için asistan geliştirdiğimizde, bu asistanın yürüttüğü görüşmeler o müşteriyle yaptığımız sözleşme kapsamındadır.",
                "pv23": "Seçimleriniz",
                "pv24": "Hakkınızda neler tuttuğumuzu sorabilir, düzeltmemizi veya silmemizi isteyebilirsiniz. <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> adresine e-posta gönderin, yanıt vereceğiz. Dil tercihinizi, tarayıcınızdaki bu siteye ait verileri temizleyerek istediğiniz zaman silebilirsiniz.",
                "pv25": "Çocuklar",
                "pv26": "Hizmetlerimiz işletmelere yöneliktir. Çocuklardan bilerek bilgi toplamıyoruz.",
                "pv27": "Değişiklikler",
                "pv28": "Bu politikayı değiştirirsek, bu sayfanın üstündeki tarihi güncelleriz.",
                "tm1": "Kullanım Koşulları",
                "tm2": "Son güncelleme: 1 Kasım 2026",
                "tm3": "Bu koşullar, AuraMind AI web sitesini kullandığınızda geçerlidir. Siteyi kullanarak bu koşulları kabul etmiş olursunuz. Kabul etmiyorsanız lütfen siteyi kullanmayın.",
                "tm4": "Web sitesi hakkında",
                "tm5": "Web sitesi, AuraMind AI'ın sunduğu yapay zeka asistanlarını ve otomasyon hizmetlerini tanıtır. Genel bilgilendirme amacıyla sunulmuştur.",
                "tm6": "Hizmetlerimiz",
                "tm7": "Hizmetler, her müşteriyle ayrıca yapılan bir sözleşme veya yazılı teklif kapsamında sunulur. Bu web sitesindeki açıklamalar, özellikler ve paket içerikleri dahil her şey bir özettir ve tek başına sözleşme oluşturmaz.",
                "tm8": "Fiyatlandırma",
                "tm9": "<a href=\"/pricing\">Fiyatlandırma sayfasındaki</a> fiyatlar ABD doları cinsindendir. Paket başına tek seferlik bir kurulum ücreti ve aylık bir ücret gösterirler. Fiyatları ve paket içeriklerini güncelleyebiliriz; herhangi bir taahhüde girmeden önce ayrıntıları sizinle teyit ederiz.",
                "tm10": "Web sitesini kullanırken",
                "tm11": "Siteyi yasalara uygun biçimde ve yalnızca hizmetlerimizle ilgili gerçek taleplerle kullanın.",
                "tm12": "Siteyi aksatmaya, yetkisiz yollarla erişmeye veya toplu olarak kopyalamaya çalışmayın.",
                "tm13": "Bizimle iletişime geçerken doğru bilgi verin.",
                "tm14": "Yapay zeka asistanları",
                "tm15": "Yapay zeka asistanları hata yapabilir. Bu sitedeki örnekler ve demo görüşmeleri birer örnektir; sonuçlar, bir asistanın her işletme için nasıl kurulduğuna bağlıdır. İşletmelerin önemli yanıtları gözden geçirmesini ve hassas konular için bir kişiyi hazır tutmasını öneririz.",
                "tm16": "Fikri mülkiyet",
                "tm17": "AuraMind adı, logosu, metinleri, tasarımı ve bu sitedeki görseller AuraMind AI'a veya lisans verenlerine aittir. Yazılı iznimiz olmadan yeniden kullanamazsınız.",
                "tm18": "Üçüncü taraf hizmetler",
                "tm19": "WhatsApp, Instagram, LinkedIn ve diğer hizmetlere giden bağlantılar, kontrolümüzde olmayan sitelere yönlendirir. Orada onların şartları ve gizlilik uygulamaları geçerlidir.",
                "tm20": "Sorumluluk",
                "tm21": "Web sitesinin doğru ve erişilebilir kalması için çalışırız ancak siteyi olduğu gibi, garanti vermeden sunarız. Yasaların izin verdiği ölçüde, web sitesinin kullanımından veya içeriğine güvenilmesinden doğan kayıplardan sorumlu değiliz.",
                "tm22": "Bu koşullardaki değişiklikler",
                "tm23": "Bu koşulları zaman zaman güncelleyebiliriz. Sayfanın üstündeki tarih, en son ne zaman değiştiğini gösterir.",
                "tm24": "İletişim",
                "tm25": "Bu koşullar hakkında sorularınız mı var? <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> adresine e-posta gönderin."
            },
            "notFound": {
                "metaTitle": "Sayfa bulunamadı | AuraMind AI",
                "title": "Sayfa bulunamadı",
                "text": "Aradığınız sayfa mevcut değil veya taşınmış.",
                "button": "Ana sayfaya dön"
            }
        },
        "ar": {
            "meta": {
                "description": "تبني AuraMind مساعدين بالذكاء الاصطناعي لواتساب وإنستغرام وموقعك، يردون على العملاء ويرصدون العملاء المحتملين ويستقبلون الطلبات والمواعيد على مدار الساعة.",
                "title": "AuraMind | وكالة أتمتة بالذكاء الاصطناعي",
                "ogDescription": "مساعدون بالذكاء الاصطناعي يردون على العملاء ويرصدون العملاء المحتملين ويستقبلون الطلبات على مدار الساعة."
            },
            "nav": {
                "services": "الخدمات",
                "industries": "القطاعات",
                "howItWorks": "كيف يعمل",
                "about": "لماذا AuraMind",
                "contact": "تواصل معنا",
                "bookDemo": "جرّب العرض التجريبي",
                "demoMessage": "مرحبًا! أود تجربة العرض التجريبي لمساعد AuraMind الذكي.",
                "openMenu": "فتح القائمة",
                "closeMenu": "إغلاق القائمة",
                "pricing": "الأسعار"
            },
            "hero": {
                "h1_line1": "لا تفوّت أي رسالة من عملائك.",
                "h1_line2": "حوّل المزيد من الاستفسارات إلى عملاء.",
                "trustAvailability": "خدمة متواصلة",
                "trustResponse": "الرد على العملاء",
                "trustCustom": "مصمم خصيصًا لعملك",
                "online": "متصل",
                "previewCustomerLabel": "العميل",
                "previewCustomer": "مرحبًا، هل تقدمون خدمة التوصيل؟",
                "previewAiLabel": "AuraMind AI",
                "previewAi": "بالتأكيد. يمكنني مساعدتك في التوصيل والطلبات وأي أسئلة حول العمل.",
                "previewAction1": "تم فهم المحادثة",
                "previewAction2": "تم رصد بيانات العميل",
                "previewAction3": "تم تفعيل الإجراء التالي",
                "floatTopTitle": "تم رصد العميل",
                "floatTopText": "جاهز لسير عملك",
                "floatBottomTitle": "الذكاء الاصطناعي يعمل",
                "floatBottomText": "لا حاجة لرد يدوي",
                "trustAvailabilityValue": "24/7",
                "trustResponseValue": "فوري",
                "trustCustomValue": "مخصص",
                "eyebrow": "عمل أذكى. نتائج أفضل.",
                "h1a": "حوّل",
                "h1b": "كل محادثة مع العملاء",
                "h1c": "إلى فرصة جديدة.",
                "description": "نساعد الشركات على الرد فورًا وجذب عملاء محتملين أكثر وأتمتة المهام المتكررة، لتركّز على تنمية عملك بدلًا من إدارة الرسائل.",
                "b1": "ردود على العملاء 24/7",
                "b2": "فرص أكثر يتم اقتناصها",
                "b3": "جهد يدوي أقل",
                "btnPrimary": "احجز استشارة مجانية",
                "btnSecondary": "اكتشف كيف نعمل",
                "c1": "مرحبًا! هل لديكم مواعيد متاحة غدًا؟",
                "c2l": "مساعد الذكاء الاصطناعي",
                "c2": "بالتأكيد! يمكنني مساعدتك في إيجاد موعد متاح.",
                "c3": "تم تسجيل عميل محتمل جديد بنجاح.",
                "c4": "تم بدء سير عمل الموعد.",
                "c5": "تم إشعار فريقك.",
                "visualLabel": "يتم الرد على رسالة العميل في واتساب بواسطة مساعد الذكاء الاصطناعي، وتسجيلها كعميل محتمل، وبدء سير عمل الموعد وإشعار فريقك.",
                "stripLabel": "صُمم ليجعل عملك أكثر ذكاءً",
                "s1": "متاح على مدار الساعة",
                "s2": "دعم متعدد اللغات",
                "s3": "جذب ذكي للعملاء المحتملين",
                "s4": "أتمتة مخصصة",
                "consultMessage": "مرحبًا! أود حجز استشارة مجانية مع AuraMind.",
                "dLabel": "معاينة توضيحية للوحة تحكم AuraMind (بيانات توضيحية)",
                "dSearch": "بحث",
                "dDashboard": "لوحة التحكم",
                "dConversations": "المحادثات",
                "dLeads": "العملاء المحتملون",
                "dAppointments": "المواعيد",
                "dManage": "إدارة",
                "dChannels": "القنوات",
                "dTeam": "الفريق",
                "dSettings": "الإعدادات",
                "dPromoTitle": "AuraMind Pro",
                "dPromoText": "افتح المساعدين متعددي اللغات وسير العمل المتقدم.",
                "dUpgrade": "ترقية",
                "dStatLeads": "العملاء المحتملون (مثال)",
                "dStatConv": "المحادثات المُدارة",
                "dChart": "المحادثات اليومية المُدارة",
                "dMonth": "معاينة اللوحة",
                "dSince": "بيانات توضيحية (شهريًا)",
                "dBookings": "إجمالي الحجوزات",
                "dResponse": "متوسط زمن الرد",
                "dRate": "معدل الحجز",
                "dChannelsLabel": "القنوات المتصلة"
            },
            "platforms": {
                "label": "مصمم للقنوات التي يستخدمها عملاؤك بالفعل"
            },
            "problem": {
                "kicker": "المشكلة",
                "title": "عملاؤك لا ينتظرون.",
                "description": "كل رسالة تنتظر طويلًا قد تعني عميلًا يتجه إلى مكان آخر.",
                "card1Title": "رسائل فائتة",
                "card1Text": "يتواصل العملاء معك بينما فريقك مشغول أو غير متصل أو غير متاح.",
                "card2Title": "ردود بطيئة",
                "card2Text": "الردود المتأخرة قد تحول العملاء المهتمين إلى فرص ضائعة.",
                "card3Title": "عمل يدوي",
                "card3Text": "يقضي فريقك وقتًا ثمينًا في الإجابة عن نفس الأسئلة ومعالجة الطلبات المتكررة.",
                "card4Title": "معلومات متناثرة",
                "card4Text": "قد يصبح من الصعب إدارة محادثات العملاء والعملاء المحتملين والطلبات والمتابعات يدويًا."
            },
            "solution": {
                "coreText": "نظام أعمال",
                "item1Title": "يفهم",
                "item2Title": "يتذكر",
                "item3Title": "يتصرف",
                "kicker": "نظام AuraMind",
                "title": "أكثر من مجرد روبوت محادثة.",
                "description": "روبوت المحادثة يكتفي بالرد. أما AuraMind فيربط المحادثة بالعمل الذي يحتاجه نشاطك فعلًا.",
                "item1Text": "يفهم نية العميل وسياق حديثه.",
                "item2Text": "يحتفظ بمعلومات العميل المهمة عبر المحادثات.",
                "item3Text": "يفعّل سير العمل المناسب في الوقت المناسب.",
                "item4Title": "التسليم للفريق",
                "item4Text": "يُشرك فريقك عندما يكون التدخل البشري ضروريًا."
            },
            "services": {
                "kicker": "حلول الذكاء الاصطناعي",
                "title": "ماذا يمكننا أن نؤتمت؟",
                "description": "كل نشاط تجاري مختلف، لذلك نبني كل مساعد بحسب طريقة عمل نشاطك فعلًا.",
                "card1Title": "دعم العملاء بالذكاء الاصطناعي",
                "card1Text": "أجب عن أسئلة العملاء فورًا وحافظ على استمرار المحادثات دون إضافة عبء على فريقك.",
                "learnMore": "اكتشف الحل ←",
                "card2Title": "رصد العملاء المحتملين بالذكاء الاصطناعي",
                "card2Text": "حوّل محادثات العملاء إلى عملاء محتملين منظمين يمكن لعملك متابعتهم فعليًا.",
                "card3Title": "استقبال الطلبات بالذكاء الاصطناعي",
                "card3Text": "دع العملاء يقدمون طلباتهم عبر محادثة طبيعية بينما يحصل عملك على المعلومات التي يحتاجها.",
                "card4Title": "المتابعة بالذكاء الاصطناعي",
                "card4Text": "استمر في المحادثات تلقائيًا وتابع مع العملاء الذين يحتاجون إلى نقطة تواصل أخرى.",
                "card5Title": "حجز المواعيد بالذكاء الاصطناعي",
                "card5Text": "أدر طلبات المواعيد وساعد العملاء في إيجاد الخطوة التالية دون تواصل يدوي متكرر.",
                "card6Title": "وكلاء ذكاء اصطناعي مخصصون",
                "card6Text": "ابنِ سير عمل ذكاء اصطناعي حول المهام والأنظمة وتفاعلات العملاء التي يحتاجها عملك تحديدًا."
            },
            "industries": {
                "kicker": "مصمم لشركات حقيقية",
                "title": "ذكاء اصطناعي يناسب قطاعك.",
                "description": "الأتمتة المناسبة تعتمد على طريقة تفاعل عملائك مع عملك.",
                "restaurantTitle": "المطاعم",
                "restaurantText": "دعم العملاء، استقبال الطلبات، معلومات التوصيل، وسير عمل الطلبات الآلي.",
                "realEstateTitle": "العقارات",
                "realEstateText": "رصد استفسارات العقارات، وتأهيل العملاء المحتملين، والحفاظ على تفاعلهم.",
                "clinicTitle": "العيادات",
                "clinicText": "الإجابة عن الأسئلة الشائعة، وإدارة الطلبات، ودعم سير عمل المواعيد.",
                "retailTitle": "التجزئة والأعمال المحلية",
                "retailText": "أتمتة محادثات العملاء اليومية والاستفسارات والمهام المتكررة."
            },
            "steps": {
                "kicker": "كيف يعمل",
                "title": "من المحادثة إلى الإجراء.",
                "description": "هكذا تسير الأمور، من الرسالة الأولى حتى النتيجة التي يراها نشاطك.",
                "step1Title": "يتواصل معك العميل",
                "step1Text": "يبدأ العميل محادثة عبر قناة يستخدمها عملك بالفعل.",
                "step2Title": "يفهم الذكاء الاصطناعي",
                "step2Text": "يفهم AuraMind الطلب ويرد بشكل طبيعي باستخدام المعلومات المتاحة له.",
                "step3Title": "يتم تذكر المعلومات",
                "step3Text": "يمكن حفظ معلومات العميل المهمة واستخدامها في المحادثات المستقبلية.",
                "step4Title": "يحصل عملك على النتيجة",
                "step4Text": "يتم رصد العملاء المحتملين، ومعالجة الطلبات، وتفعيل سير العمل، أو إشعار فريقك."
            },
            "why": {
                "kicker": "لماذا AuraMind",
                "title": "مبني حول عملك، وليس العكس.",
                "description": "كثير من الأدوات تَعِد بتوفير وقتك. نحن نبدأ بفهم طريقة عملك، ثم نصمّم المساعد ليناسبها.",
                "quote": "يجب أن تمنح الأتمتة فريقك وقتًا أكبر للناس، لا أقل.",
                "card1Title": "مبني حولك",
                "card1Text": "نبدأ من طريقة عمل نشاطك اليوم: قائمة منتجاتك، وعقاراتك، وقواعد الحجز، وأسلوبك في التحدث مع العملاء. ثم يُصمَّم المساعد ليتحدث مثلك ويلتزم بقواعدك.",
                "card2Title": "متاح دائمًا",
                "card2Text": "يراسلك العملاء مساءً، وفي عطلات نهاية الأسبوع، وفي ذروة ازدحام العمل. يرد المساعد فورًا ويجمع التفاصيل، فلا يضيع أي استفسار أثناء غيابك.",
                "card3Title": "متصل",
                "card3Text": "بحسب باقتك، يمكن أن تنتقل بيانات العملاء المحتملين إلى نظام CRM أو Google Sheets، ويمكن حجز المواعيد، وتصلك تنبيهات فورية عند وصول عميل محتمل جديد.",
                "card4Title": "بلغات عملائك",
                "card4Text": "عملاؤك يتحدثون أكثر من لغة، والمساعد كذلك. تغطي باقة Business الإنجليزية والتركية والعربية. وفي باقة Pro يتحدث بكل لغة تختارها، أيًّا كانت.",
                "card5Title": "تدخل بشري عند الحاجة",
                "card5Text": "يتولى المساعد الأسئلة المعتادة. وحين يحتاج أحدهم إلى شخص حقيقي، يتدخل فريقك. يجب أن تدعم الأتمتة فريقك، لا أن تحل محل اللحظات المهمة.",
                "factsTitle": "ما يمكنك الاعتماد عليه",
                "fact1Value": "$200",
                "fact1Text": "رسوم إعداد لمرة واحدة، ثم سعر شهري بسيط",
                "fact2Value": "مشمولة",
                "fact2Text": "الاستضافة والصيانة والتحديثات الصغيرة في كل باقة",
                "fact3Value": "فوري",
                "fact3Text": "يردّ مساعدك الذكي على العملاء على مدار الساعة"
            },
            "demo": {
                "kicker": "شاهد الأمر عمليًا",
                "title": "شاهد محادثة نموذجية.",
                "description": "يسأل العميل فيرد المساعد فورًا باستخدام معلومات عملك، ويُشرك فريقك عند الحاجة.",
                "button": "تحدث مع AuraMind",
                "online": "متصل",
                "message1": "ماذا يمكنكم أن تؤتمتوا لعملي؟",
                "message2": "يمكنني المساعدة في أتمتة دعم العملاء، ورصد العملاء المحتملين، والطلبات، والمواعيد، والمتابعات، وسير العمل المتكرر الآخر.",
                "suggestion1": "دعم العملاء",
                "suggestion2": "رصد العملاء المحتملين",
                "suggestion3": "الطلبات"
            },
            "contact": {
                "kicker": "لنتحدث",
                "title": "ماذا يمكن لعملك أن يؤتمت؟",
                "description": "أخبرنا قليلًا عن عملك. سيرد عليك شخص حقيقي عبر واتساب ويساعدك على معرفة أين يحدث الذكاء الاصطناعي أكبر فرق.",
                "formTitle": "ابدأ خطة أتمتة الذكاء الاصطناعي الخاصة بك.",
                "formSubtitle": "بعض التفاصيل تكفي لنفهم ما تريد أن تؤتمته.",
                "formName": "اسمك",
                "formBusiness": "اسم العمل",
                "formType": "نوع العمل",
                "formTypePlaceholder": "اختر واحدًا",
                "typeRestaurant": "مطعم",
                "typeRealEstate": "عقارات",
                "typeClinic": "عيادة",
                "typeRetail": "التجزئة والأعمال المحلية",
                "typeOther": "أخرى",
                "formGoal": "ماذا تود أن تؤتمت؟",
                "formGoalPlaceholder": "اختر واحدًا",
                "goalSupport": "دعم العملاء",
                "goalLeads": "رصد العملاء المحتملين",
                "goalOrders": "الطلبات",
                "goalAppointments": "المواعيد",
                "goalOther": "أخرى",
                "formWhatsapp": "رقم واتساب",
                "formSubmit": "اطلب استشارة مجانية",
                "formNote": "سيُفتح طلبك في واتساب حتى نتمكن من الرد عليك مباشرة.",
                "emailLabel": "البريد الإلكتروني",
                "phoneLabel": "الهاتف / واتساب",
                "availabilityLabel": "التوفر",
                "availabilityValue": "ردود فورية بالذكاء الاصطناعي، 24/7",
                "followLabel": "تابعنا",
                "formNamePlaceholder": "اسمك",
                "formBusinessPlaceholder": "اسم عملك",
                "formWhatsappPlaceholder": "+90 ...",
                "formStatus": "جارٍ فتح واتساب ببياناتك…",
                "waHeading": "طلب استشارة جديد (من الموقع)"
            },
            "footer": {
                "privacy": "سياسة الخصوصية",
                "terms": "شروط الاستخدام",
                "tagline": "أنظمة أتمتة بالذكاء الاصطناعي للشركات الحديثة.",
                "solutions": "الحلول",
                "company": "الشركة",
                "connect": "تواصل",
                "copyright": "© {year} AuraMind AI. جميع الحقوق محفوظة."
            },
            "pricing": {
                "metaTitle": "الأسعار | AuraMind AI",
                "metaDescription": "أسعار بسيطة لمساعد واتساب بالذكاء الاصطناعي من AuraMind. باقات Starter وBusiness وPro مع رسوم تأسيس لمرة واحدة قدرها 200 دولار.",
                "title": "أسعار واضحة تناسب كل مرحلة من مراحل عملك.",
                "description": "اختر الباقة التي تناسب عملك. تشمل كل باقة الاستضافة والصيانة والتحديثات الصغيرة.",
                "setupLabel": "رسوم التأسيس لمرة واحدة",
                "setupNote": "تنطبق على جميع الباقات",
                "setupPrice": "200",
                "popular": "الأكثر طلبًا",
                "perMonth": "/ شهريًا",
                "firstPayment": "الدفعة الأولى (التأسيس + الشهر الأول)",
                "cta": "ابدأ الآن",
                "starterTag": "للأعمال التي تبدأ مع مساعد ذكاء اصطناعي على واتساب.",
                "starterPrice": "99.90",
                "starterFirst": "299.90",
                "starterF1": "مساعد واتساب بالذكاء الاصطناعي يرد فورًا",
                "starterF2": "يجيب عن أسئلة العملاء (الأسئلة الشائعة)",
                "starterF3": "يرصد بيانات العملاء المحتملين ويجمعها",
                "starterF4": "حتى لغتين",
                "starterF5": "الاستضافة والصيانة والتحديثات الصغيرة",
                "businessTag": "للأعمال التي تخدم عملاءها بعدة لغات.",
                "businessPrice": "199.90",
                "businessFirst": "399.90",
                "businessF1": "كل ما في باقة Starter",
                "businessF2": "متعدد اللغات: الإنجليزية والتركية والعربية",
                "businessF3": "ربط المواعيد / الحجوزات",
                "businessF4": "إشعارات فورية بالعملاء المحتملين لصاحب العمل",
                "proTag": "للفرق النامية التي تريد المتابعة وتتبع العملاء المحتملين وأي لغة تحتاجها.",
                "proPrice": "300.00",
                "proFirst": "500.00",
                "proF1": "كل ما في باقة Business",
                "proFLang": "كل لغة تختارها، أيًّا كانت",
                "proF2": "ربط العملاء المحتملين بنظام CRM / Google Sheets",
                "proF3": "رسائل متابعة تلقائية",
                "proF4": "دعم ذو أولوية",
                "notesTitle": "ملاحظات",
                "note1": "جميع الأسعار بالدولار الأمريكي (USD).",
                "note2": "رسوم التأسيس لمرة واحدة وقدرها 200 دولار تنطبق على جميع الباقات.",
                "note3": "تغطي الرسوم الشهرية الاستضافة والصيانة والتحديثات الصغيرة.",
                "ctaTitle": "لست متأكدًا أي باقة تناسبك؟",
                "ctaText": "أخبرنا عن عملك وسنوصي لك بالباقة المناسبة.",
                "ctaButton": "تحدث معنا",
                "waMessage": "مرحبًا AuraMind، أنا مهتم بباقة:"
            },
            "preview": {
                "title": "أسعار بسيطة وشفافة",
                "description": "ثلاث باقات ورسوم تأسيس واحدة. الاستضافة والصيانة والتحديثات الصغيرة مشمولة دائمًا.",
                "d1": "مساعد واتساب بالذكاء الاصطناعي، والأسئلة الشائعة، ورصد العملاء المحتملين.",
                "d2": "كل ما في Starter، إضافة إلى ثلاث لغات والحجوزات وإشعارات فورية بالعملاء.",
                "d3": "كل ما في باقة Business، إضافة إلى كل لغة تختارها وربط CRM / Google Sheets والمتابعة التلقائية والدعم ذو الأولوية.",
                "setup": "+ رسوم تأسيس لمرة واحدة قدرها 200 دولار على كل باقة",
                "all": "شاهد الأسعار كاملة"
            },
            "faq": {
                "title": "أسئلة شائعة",
                "description": "إجابات واضحة قبل أن تتواصل معنا.",
                "q1": "ماذا تشمل رسوم التأسيس؟",
                "a1": "هي رسوم لمرة واحدة قدرها 200 دولار وتنطبق على جميع الباقات. بعدها تغطي الرسوم الشهرية الاستضافة والصيانة والتحديثات الصغيرة.",
                "q2": "ما اللغات التي يستخدمها المساعد؟",
                "a2": "تدعم Starter حتى لغتين. وتغطي Business الإنجليزية والتركية والعربية. أما Pro فتغطي كل لغة تختارها، أيًّا كانت.",
                "q3": "هل يستطيع فريقي تولي المحادثة؟",
                "a3": "نعم. يتولى المساعد الأسئلة المعتادة، ويتدخل فريقك عند الحاجة إلى شخص. وفي Business وPro تصلك أيضًا إشعارات فورية بالعملاء.",
                "q4": "كيف أبدأ؟",
                "a4": "املأ النموذج القصير أدناه. سيُفتح واتساب لتتمكن من مراسلتنا مباشرة."
            },
            "a11y": {
                "skip": "انتقل إلى المحتوى",
                "home": "الصفحة الرئيسية لـ AuraMind",
                "mainNav": "التنقل الرئيسي",
                "mobileNav": "التنقل في الجوال",
                "language": "اختيار اللغة",
                "instagram": "AuraMind على إنستغرام",
                "linkedin": "AuraMind على لينكدإن"
            },
            "alt": {
                "solution": "يد بشرية ويد روبوتية تمتدان نحو بعضهما، تعبيرًا عن عمل ذكاء AuraMind الاصطناعي إلى جانب فريقك",
                "restaurants": "تشكيلة من المقبلات والأطباق الرئيسية في مطعم، تشمل أصابع الدجاج والأجنحة والقطع المقلية والبطاطس",
                "realEstate": "نموذج منزل مصغّر بجانب عملات معدنية مكدسة ومخطط نمو صاعد، يرمز إلى الاستثمار العقاري",
                "clinics": "مكتب استقبال عيادة حديث بإضاءة هادئة وتفاصيل منحنية",
                "retail": "صاحب عمل صغير مبتسم يرتدي مريلة ويقف خلف طاولة مع حاسوب محمول داخل متجر مزين بالنباتات"
            },
            "legal": {
                "privacyTitle": "سياسة الخصوصية | AuraMind AI",
                "privacyDesc": "كيف تجمع AuraMind AI المعلومات التي تشاركها معنا وكيف تستخدمها وتحميها.",
                "termsTitle": "شروط الاستخدام | AuraMind AI",
                "termsDesc": "الشروط المطبقة عند استخدام موقع AuraMind AI.",
                "pv1": "سياسة الخصوصية",
                "pv2": "آخر تحديث: 1 نوفمبر 2026",
                "pv3": "توضح هذه السياسة المعلومات التي تجمعها AuraMind AI عبر هذا الموقع، وكيف نستخدمها، والخيارات المتاحة لك. نبقيها قصيرة لأننا نجمع القليل جدًا من المعلومات.",
                "pv4": "من نحن",
                "pv5": "AuraMind AI وكالة لأتمتة الأعمال بالذكاء الاصطناعي. يمكنك التواصل معنا عبر <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> أو على واتساب على الرقم <bdi dir=\"ltr\">+1 (573) 409-5760</bdi>.",
                "pv6": "ما الذي نجمعه",
                "pv7": "<strong>بيانات نموذج التواصل.</strong> إذا استخدمت نموذج الاستشارة، فإنك تزودنا باسمك، واسم نشاطك التجاري، ونوعه، وما ترغب في أتمتته، ورقم واتساب الخاص بك.",
                "pv8": "<strong>الرسائل التي ترسلها إلينا.</strong> إذا تواصلت معنا عبر واتساب أو البريد الإلكتروني، أو جرّبت المساعد التجريبي، فإننا نستلم كل ما تكتبه.",
                "pv9": "<strong>تفضيل اللغة.</strong> يحفظ متصفحك اللغة التي اخترتها (الإنجليزية أو التركية أو العربية) كي يتذكرها الموقع. وتبقى هذه المعلومة على جهازك.",
                "pv10": "لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية ولا أدوات تحليلات ولا بكسلات تتبّع.",
                "pv11": "كيف يعمل نموذج التواصل",
                "pv12": "لا توجد قاعدة بيانات خلف النموذج. عند إرساله توضع بياناتك في رسالة واتساب ويُفتح واتساب لتتمكن من إرسالها إلينا. ثم تتم معالجة الرسالة بواسطة واتساب وفق شروطه وسياسة الخصوصية الخاصة به.",
                "pv13": "كيف نستخدم معلوماتك",
                "pv14": "للرد على استفسارك ومناقشة ما إذا كنا مناسبين لك.",
                "pv15": "لإعداد العروض وتجهيز الخدمات التي تطلبها منا.",
                "pv16": "للبقاء على تواصل معك بشأن العمل الذي ننجزه لصالحك.",
                "pv17": "نحن لا نبيع معلوماتك ولا نستخدمها للإعلانات.",
                "pv18": "من يتعامل مع المعلومات أيضًا",
                "pv19": "<strong>واتساب (Meta).</strong> ينقل الرسائل التي ترسلها إلينا.",
                "pv20": "<strong>Google Fonts.</strong> يحمّل الموقع خطوطه من Google، لذا يتصل متصفحك بخوادم Google ويكون عنوان IP الخاص بك ظاهرًا لها.",
                "pv21": "<strong>مزوّد الاستضافة لدينا.</strong> يقدّم الموقع وقد يحتفظ بسجلات الخادم المعتادة.",
                "pv22": "عندما نبني مساعدًا لأحد العملاء، تخضع المحادثات التي يتولاها هذا المساعد للاتفاقية التي نبرمها مع ذلك العميل.",
                "pv23": "خياراتك",
                "pv24": "يمكنك أن تسألنا عمّا نحتفظ به عنك، أو أن تطلب تصحيحه أو حذفه. راسلنا على <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a> وسنرد عليك. ويمكنك مسح تفضيل اللغة في أي وقت بمسح بيانات هذا الموقع في متصفحك.",
                "pv25": "الأطفال",
                "pv26": "خدماتنا موجهة للشركات. ولا نجمع معلومات من الأطفال عن علم.",
                "pv27": "التغييرات",
                "pv28": "إذا غيّرنا هذه السياسة، فسنحدّث التاريخ في أعلى هذه الصفحة.",
                "tm1": "شروط الاستخدام",
                "tm2": "آخر تحديث: 1 نوفمبر 2026",
                "tm3": "تسري هذه الشروط عند استخدامك لموقع AuraMind AI. باستخدامك للموقع فإنك توافق عليها. وإذا لم تكن موافقًا فنرجو ألا تستخدم الموقع.",
                "tm4": "عن الموقع",
                "tm5": "يعرض الموقع مساعدي الذكاء الاصطناعي وخدمات الأتمتة التي تقدمها AuraMind AI. وهو مقدَّم لأغراض المعلومات العامة.",
                "tm6": "خدماتنا",
                "tm7": "تُقدَّم الخدمات بموجب اتفاقية منفصلة أو عرض مكتوب يُتفق عليه مع كل عميل. وكل ما يرد في هذا الموقع، بما في ذلك الأوصاف والميزات ومحتويات الباقات، هو ملخص ولا ينشئ بحد ذاته عقدًا.",
                "tm8": "الأسعار",
                "tm9": "الأسعار الواردة في <a href=\"/pricing\">صفحة الأسعار</a> بالدولار الأمريكي. وهي توضح رسوم إعداد لمرة واحدة ورسومًا شهرية لكل باقة. قد نحدّث الأسعار ومحتويات الباقات، وسنؤكد لك التفاصيل قبل أن تلتزم بأي شيء.",
                "tm10": "استخدام الموقع",
                "tm11": "استخدم الموقع بشكل قانوني، ولاستفسارات حقيقية فقط عن خدماتنا.",
                "tm12": "لا تحاول تعطيل الموقع أو الوصول إليه بطرق غير مصرح بها أو نسخه بكميات كبيرة.",
                "tm13": "قدّم معلومات دقيقة عند التواصل معنا.",
                "tm14": "مساعدو الذكاء الاصطناعي",
                "tm15": "قد يرتكب مساعدو الذكاء الاصطناعي أخطاء. الأمثلة والمحادثات التجريبية في هذا الموقع هي لأغراض التوضيح، وتعتمد النتائج على كيفية إعداد المساعد لكل نشاط تجاري. ونوصي الشركات بمراجعة الردود المهمة وإبقاء شخص متاحًا للأمور الحساسة.",
                "tm16": "الملكية الفكرية",
                "tm17": "اسم AuraMind وشعارها ونصوصها وتصميمها وصور هذا الموقع مملوكة لشركة AuraMind AI أو للجهات المرخِّصة لها. ولا يجوز لك إعادة استخدامها دون إذن كتابي منا.",
                "tm18": "خدمات الأطراف الثالثة",
                "tm19": "الروابط إلى واتساب وإنستغرام ولينكدإن وغيرها تقود إلى مواقع لا نتحكم بها. وتسري هناك شروطها وممارسات الخصوصية الخاصة بها.",
                "tm20": "المسؤولية",
                "tm21": "نعمل على إبقاء الموقع دقيقًا ومتاحًا، لكننا نقدمه كما هو دون ضمانات. وبالقدر الذي يسمح به القانون، لا نتحمل المسؤولية عن الخسائر الناتجة عن استخدام الموقع أو الاعتماد على محتواه.",
                "tm22": "التغييرات على هذه الشروط",
                "tm23": "قد نحدّث هذه الشروط من حين لآخر. ويوضح التاريخ في أعلى الصفحة آخر موعد لتغييرها.",
                "tm24": "التواصل",
                "tm25": "هل لديك أسئلة حول هذه الشروط؟ راسلنا على <a href=\"mailto:hello@aiauramind.com\">hello@aiauramind.com</a>."
            },
            "notFound": {
                "metaTitle": "الصفحة غير موجودة | AuraMind AI",
                "title": "الصفحة غير موجودة",
                "text": "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
                "button": "العودة إلى الرئيسية"
            }
        }
    };


    /* =====================================================
       I18N ENGINE
    ===================================================== */

    const I18N = (() => {
        let currentLang = DEFAULT_LANG;

        function getNested(object, path) {
            return path.split(".").reduce(
                (value, key) => (value && value[key] !== undefined ? value[key] : undefined),
                object
            );
        }

        /* Returns a string, or undefined when the key does not exist at all. */
        function lookup(key, lang) {
            let value = getNested(translations[lang] || translations[DEFAULT_LANG], key);
            if (value === undefined) value = getNested(translations[DEFAULT_LANG], key);
            if (typeof value === "string") {
                value = value.replace("{year}", String(new Date().getFullYear()));
            }
            return value;
        }

        function translate(key, lang = currentLang) {
            const value = lookup(key, lang);
            if (value === undefined) {
                console.warn(`[AuraMind i18n] Unknown key "${key}"`);
                return "";
            }
            return value;
        }

        function detectBrowserLanguage() {
            const languages =
                Array.isArray(navigator.languages) && navigator.languages.length
                    ? navigator.languages
                    : [navigator.language || DEFAULT_LANG];

            for (const language of languages) {
                const code = String(language).slice(0, 2).toLowerCase();
                if (SUPPORTED_LANGS.includes(code)) return code;
            }
            return DEFAULT_LANG;
        }

        function readUrlLanguage() {
            try {
                const code = new URLSearchParams(window.location.search).get("lang");
                return code && SUPPORTED_LANGS.includes(code.toLowerCase()) ? code.toLowerCase() : null;
            } catch (error) {
                return null;
            }
        }

        function loadSavedLanguage() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                return saved && SUPPORTED_LANGS.includes(saved) ? saved : null;
            } catch (error) {
                return null;
            }
        }

        function saveLanguage(lang) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch (error) {
                /* private mode / storage disabled: the choice simply isn't remembered */
            }
        }

        function setMeta(selector, attribute, value) {
            const element = document.querySelector(selector);
            if (element && value) element.setAttribute(attribute, value);
        }

        function updateMeta(lang) {
            const page = document.body.getAttribute("data-page") || "home";
            const keys = {
                home: ["meta.title", "meta.description", "meta.ogDescription"],
                pricing: ["pricing.metaTitle", "pricing.metaDescription", "pricing.metaDescription"],
                notfound: ["notFound.metaTitle", null, null],
                privacy: ["legal.privacyTitle", "legal.privacyDesc", "legal.privacyDesc"],
                terms: ["legal.termsTitle", "legal.termsDesc", "legal.termsDesc"]
            }[page] || ["meta.title", "meta.description", "meta.ogDescription"];

            const title = translate(keys[0], lang);
            const description = keys[1] ? translate(keys[1], lang) : "";
            const ogDescription = keys[2] ? translate(keys[2], lang) : "";

            document.title = title;
            setMeta('meta[name="description"]', "content", description);
            setMeta('meta[property="og:title"]', "content", title);
            setMeta('meta[property="og:description"]', "content", ogDescription || description);
            setMeta('meta[property="og:locale"]', "content", OG_LOCALES[lang]);
            setMeta('meta[name="twitter:title"]', "content", title);
            setMeta('meta[name="twitter:description"]', "content", ogDescription || description);
        }

        function updateDOM(lang) {
            document.querySelectorAll("[data-i18n]").forEach((element) => {
                const key = element.getAttribute("data-i18n");
                const value = lookup(key, lang);
                if (value === undefined) return; // never blank out existing text

                const attribute = element.getAttribute("data-i18n-attr");
                if (attribute) {
                    element.setAttribute(attribute, value);
                } else {
                    element.textContent = value;
                }
            });

            document.querySelectorAll("[data-i18n-html]").forEach((element) => {
                const value = lookup(element.getAttribute("data-i18n-html"), lang);
                if (value !== undefined) element.innerHTML = value; // trusted, bundled strings only
            });

            document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
                const value = lookup(element.getAttribute("data-i18n-placeholder"), lang);
                if (value !== undefined) element.setAttribute("placeholder", value);
            });

            root.lang = lang;
            root.dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";

            updateMeta(lang);
            updateLanguageButtons(lang);
            updatePlanLinks(lang);
            updateDemoLinks(lang);
            updateConsultLinks(lang);
        }

        function updateLanguageButtons(lang) {
            document.querySelectorAll(".lang-option").forEach((button) => {
                const active = button.getAttribute("data-lang") === lang;
                button.classList.toggle("is-active", active);
                button.setAttribute("aria-pressed", active ? "true" : "false");
            });
        }

        /* Pricing page: each "Get started" button opens WhatsApp with a
           pre-written message in the visitor's language. */
        function updateConsultLinks(lang) {
            const message = translate("hero.consultMessage", lang);
            document.querySelectorAll("[data-consult-cta]").forEach((link) => {
                link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            });
        }

        function updatePlanLinks(lang) {
            document.querySelectorAll("[data-plan-cta]").forEach((link) => {
                const message = `${translate("pricing.waMessage", lang)} ${link.getAttribute("data-plan-cta")}`;
                link.href = `https://wa.me/${LEAD_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            });
        }

        /* "Try a Demo" buttons open a chat with the AuraMind AI assistant. */
        function updateDemoLinks(lang) {
            const message = translate("nav.demoMessage", lang);
            document.querySelectorAll("[data-demo-cta]").forEach((link) => {
                link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            });
        }

        function setLanguage(lang, { persist = true } = {}) {
            if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;

            currentLang = lang;
            updateDOM(lang);
            if (persist) saveLanguage(lang);

            document.dispatchEvent(new CustomEvent("auramind:languagechange", { detail: { lang } }));
        }

        function init() {
            /* Priority: ?lang=xx (shareable links) > saved choice > browser language.
               Only an explicit click on a language button is saved. */
            setLanguage(readUrlLanguage() || loadSavedLanguage() || detectBrowserLanguage(), { persist: false });
        }

        return { init, setLanguage, translate, getCurrentLanguage: () => currentLang };
    })();


    /* =====================================================
       LANGUAGE BUTTONS (desktop + mobile groups)
    ===================================================== */

    function initLanguageButtons() {
        document.querySelectorAll(".lang-option").forEach((button) => {
            button.addEventListener("click", () => {
                const language = button.getAttribute("data-lang");
                if (!SUPPORTED_LANGS.includes(language)) return;

                I18N.setLanguage(language);
                MobileNav.close();
            });
        });
    }


    /* =====================================================
       SCROLL REVEAL
       Content is only hidden while this script is able to reveal
       it. Reduced-motion users and browsers without
       IntersectionObserver get everything immediately.
    ===================================================== */

    const ScrollReveal = (() => {
        function init() {
            const items = document.querySelectorAll("[data-animate]");
            if (!items.length) return;

            if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
                items.forEach((element) => element.classList.add("is-revealed"));
                return;
            }

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add("is-revealed");
                        observer.unobserve(entry.target);
                    });
                },
                { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
            );

            items.forEach((element) => observer.observe(element));

            /* Safety net: if anything is still hidden after a few seconds
               (e.g. printed page, odd embedded browser), show it. */
            window.setTimeout(() => {
                items.forEach((element) => element.classList.add("is-revealed"));
            }, 6000);
        }

        return { init };
    })();


    /* =====================================================
       OFFSCREEN GATE
       Infinite CSS animations and the hero video only run while
       they are on screen — saves CPU/battery, especially on phones.
    ===================================================== */

    const OffscreenGate = (() => {
        function init() {
            const targets = document.querySelectorAll(
                ".hero-system-visual, .solution-visual, .lead-form-wrap, .demo-window"
            );
            const video = document.querySelector(".hero-artifact video");

            if (video) setupVideo(video);
            if (!targets.length || !("IntersectionObserver" in window)) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);

                        if (video && entry.target.contains(video)) {
                            if (entry.isIntersecting) playVideo(video);
                            else video.pause();
                        }
                    });
                },
                { rootMargin: "80px 0px" }
            );

            targets.forEach((element) => observer.observe(element));
        }

        function playVideo(video) {
            if (prefersReducedMotion.matches || saveData()) return;
            const attempt = video.play();
            if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
        }

        function saveData() {
            const connection = navigator.connection;
            return Boolean(connection && connection.saveData);
        }

        function setupVideo(video) {
            const holder = video.closest(".hero-artifact");

            /* Missing or failed file: hide the decorative circle instead of showing a black disc. */
            video.addEventListener("error", () => holder && holder.classList.add("asset-missing"), { once: true });

            if (prefersReducedMotion.matches || saveData()) {
                video.removeAttribute("autoplay");
                video.pause();
            }

            document.addEventListener("visibilitychange", () => {
                if (document.hidden) video.pause();
                else if (!video.closest(".is-offscreen")) playVideo(video);
            });
        }

        return { init };
    })();


    /* =====================================================
       SCROLL-AWARE NAVBAR + ACTIVE SECTION LINK
    ===================================================== */

    const ScrollNav = (() => {
        function init() {
            const navbar = document.querySelector(".navbar");
            if (!navbar) return;

            const update = () => navbar.classList.toggle("is-scrolled", window.scrollY > 12);
            window.addEventListener("scroll", update, { passive: true });
            update();

            setupActiveLinks();
        }

        /* Highlights the link of the section crossing the middle of the viewport. */
        function setupActiveLinks() {
            const sections = document.querySelectorAll("main section[id]");
            if ((document.body.getAttribute("data-page") || "home") !== "home") return;
            const idOf = (link) => {
                const href = link.getAttribute("href") || "";
                const match = href.match(/^\/?#(.+)$/);
                return match ? match[1] : href === "/pricing" ? "pricing" : null;
            };
            const links = Array.from(document.querySelectorAll(".nav-links a")).filter((link) => idOf(link));
            if (!sections.length || !links.length || !("IntersectionObserver" in window)) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const id = entry.target.getAttribute("id");

                        links.forEach((link) => {
                            const active = idOf(link) === id;
                            link.classList.toggle("is-active", active);
                            if (active) link.setAttribute("aria-current", "location");
                            else link.removeAttribute("aria-current");
                        });
                    });
                },
                { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
            );

            sections.forEach((section) => observer.observe(section));
        }

        return { init };
    })();


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const MobileNav = (() => {
        let initialized = false;
        let isOpen = false;
        let button = null;
        let panel = null;

        function updateLabel() {
            if (!button) return;
            const key = isOpen ? "nav.closeMenu" : "nav.openMenu";
            button.setAttribute("aria-label", I18N.translate(key, I18N.getCurrentLanguage()));
        }

        function setState(open) {
            if (!button || !panel) return;

            isOpen = open;
            panel.classList.toggle("open", open);
            button.classList.toggle("is-active", open);
            button.setAttribute("aria-expanded", String(open));
            panel.setAttribute("aria-hidden", String(!open));
            document.body.classList.toggle("menu-open", open);
            updateLabel();
        }

        const open = () => setState(true);
        const close = () => setState(false);
        const toggle = () => setState(!isOpen);

        function init() {
            if (initialized) return;

            button = document.getElementById("mobileMenuButton");
            panel = document.getElementById("mobileNavLinks");
            if (!button || !panel) return;

            initialized = true;

            button.addEventListener("click", toggle);
            panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));

            document.addEventListener("click", (event) => {
                if (isOpen && !panel.contains(event.target) && !button.contains(event.target)) close();
            });

            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape" && isOpen) {
                    close();
                    button.focus();
                }
            });

            /* Leaving the mobile layout (rotate / resize) closes the panel. */
            const desktop = window.matchMedia(DESKTOP_NAV_QUERY);
            const onChange = (event) => { if (event.matches) close(); };
            if (desktop.addEventListener) desktop.addEventListener("change", onChange);
            else if (desktop.addListener) desktop.addListener(onChange);

            document.addEventListener("auramind:languagechange", updateLabel);
        }

        return { init, open, close, toggle };
    })();


    /* =====================================================
       LEAD FORM → WHATSAPP HANDOFF
       There is no backend: the form builds a message and opens
       WhatsApp, exactly as contact.formNote promises.
    ===================================================== */

    const LeadForm = (() => {
        const optionLabel = (select) => {
            const option = select && select.selectedOptions && select.selectedOptions[0];
            return option ? option.textContent.trim() : "";
        };

        function buildMessage(form, lang) {
            const t = (key) => I18N.translate(key, lang);
            const value = (name) => (form.elements[name] ? form.elements[name].value.trim() : "");

            return [
                `*${t("contact.waHeading")}*`,
                "",
                `${t("contact.formName")}: ${value("name")}`,
                `${t("contact.formBusiness")}: ${value("business")}`,
                `${t("contact.formType")}: ${optionLabel(form.elements.type)}`,
                `${t("contact.formGoal")}: ${optionLabel(form.elements.goal)}`,
                `${t("contact.formWhatsapp")}: ${value("phone")}`
            ].join("\n");
        }

        function init() {
            const form = document.getElementById("leadForm");
            if (!form) return;

            const status = document.getElementById("formStatus");
            let busy = false;

            form.addEventListener("submit", (event) => {
                event.preventDefault();
                if (busy) return;
                if (!form.checkValidity()) {
                    form.reportValidity();
                    return;
                }

                busy = true;
                const lang = I18N.getCurrentLanguage();
                const url = `https://wa.me/${LEAD_WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(form, lang))}`;

                if (status) status.textContent = I18N.translate("contact.formStatus", lang);

                /* Popup blockers: fall back to navigating this tab. */
                const opened = window.open(url, "_blank");
                if (opened) opened.opener = null;
                else window.location.href = url;

                window.setTimeout(() => {
                    form.reset();
                    busy = false;
                }, 800);
                window.setTimeout(() => { if (status) status.textContent = ""; }, 6000);
            });
        }

        return { init };
    })();


    /* =====================================================
       IMAGE FALLBACK
       Capture-phase listener: <img> error events do not bubble.
    ===================================================== */

    function applyImageFallback(image) {
        if (!image || image.tagName !== "IMG" || image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = "true";
        image.classList.add("asset-fallback");
        image.removeAttribute("srcset");
    }

    function initImageFallback() {
        document.addEventListener("error", (event) => applyImageFallback(event.target), true);

        /* Images that already failed before this script ran. */
        document.querySelectorAll("img").forEach((image) => {
            if (image.complete && image.currentSrc && image.naturalWidth === 0) applyImageFallback(image);
        });
    }



    /* =====================================================
       VIOLET HERO: starfield, planet rim, scaling, glow video
    ===================================================== */

    const HeroSky = (() => {
        const DW = 1672, DH = 1310; /* DH covers the whole dashboard so nothing is cut off */
        let section, stars, rim, nebula, raf = 0, nebulaStarted = false;

        const isMobile = () => window.innerWidth < 1100 || window.innerHeight >= window.innerWidth; /* must match the CSS stacked-layout query */

        function drawStars(w, h, dpr) {
            const ctx = stars.getContext("2d");
            ctx.clearRect(0, 0, w, h);
            let seed = 7;
            const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            const n = Math.round((w * h) / 9000);
            for (let i = 0; i < n; i++) {
                ctx.globalAlpha = 0.15 + rnd() * 0.75;
                ctx.fillStyle = rnd() > 0.85 ? "#d9ccff" : "#fff";
                ctx.beginPath();
                ctx.arc(rnd() * w, rnd() * h * 0.9, (0.3 + rnd() * 0.9) * dpr, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        }

        /* Static fallback rim (violet polar colour table). The video, when ready, adds the motion. */
        function drawRim(w, h, scale, dpr) {
            const ctx = rim.getContext("2d");
            const mobile = isMobile();
            const R = mobile ? w * 1.1 : w * 0.75;
            const crest = (mobile ? 70 : 70 * scale) * dpr;
            const cx = w / 2, cy = crest + R, outer = R * 1.12;
            ctx.clearRect(0, 0, w, h);
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, outer);
            [[0, "rgba(8,3,20,.55)"], [0.8, "rgba(5,2,12,.5)"], [0.85, "rgba(60,20,160,.35)"], [0.88, "rgba(155,107,255,.8)"],
             [0.893, "rgba(220,205,255,.95)"], [0.92, "rgba(155,107,255,.4)"], [0.96, "rgba(109,61,240,.1)"], [1, "rgba(0,0,0,0)"]]
                .forEach(([stop, color]) => g.addColorStop(stop, color));
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
        }

        function fit() {
            raf = 0;
            const dpr = isMobile() ? 1 : Math.min(window.devicePixelRatio || 1, 2);
            let scale = 1;
            if (!isMobile()) {
                scale = Math.min(section.clientWidth / DW, 2.2);
                section.style.setProperty("--zs", scale.toFixed(4));
                section.style.setProperty("--zh", Math.round(DH * scale) + "px");
            } else {
                section.style.removeProperty("--zs");
                section.style.removeProperty("--zh");
            }
            /* On phones the sky only needs the top of the (tall, stacked) hero, so keep the canvases small. */
            const cssH = isMobile() ? Math.min(section.clientHeight, 900) : section.clientHeight;
            const w = Math.round(section.clientWidth * dpr), h = Math.round(cssH * dpr);
            [stars, rim].forEach((c) => { c.width = w; c.height = h; c.style.height = isMobile() ? cssH + "px" : ""; });
            drawStars(w, h, dpr);
            drawRim(w, h, scale, dpr);
            startNebula();
        }

        /* Animated nebula (replaces the old hero-nebula.mp4): drifting violet clouds plus a soft
           highlight that glides along the rim. Drawn at low resolution and scaled up, so it is cheap. */
        function startNebula() {
            if (!nebula || nebulaStarted || isMobile()) return;
            nebulaStarted = true;
            const ctx = nebula.getContext("2d");
            const W = nebula.width, H = nebula.height, U = W / DW; /* stage px -> canvas px */
            const blobs = [
                { x: .16, y: .30, r: .34, c: "109,61,240", a: .42, s: .09, p: 0.0 },
                { x: .84, y: .26, r: .32, c: "155,107,255", a: .34, s: .07, p: 1.7 },
                { x: .50, y: .10, r: .40, c: "192,107,255", a: .20, s: .05, p: 3.1 },
                { x: .30, y: .62, r: .30, c: "84,44,210", a: .26, s: .06, p: 4.4 },
                { x: .72, y: .60, r: .28, c: "120,70,235", a: .24, s: .08, p: 5.6 }
            ];
            const glow = (x, y, r, c, a) => {
                const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                g.addColorStop(0, `rgba(${c},${a})`);
                g.addColorStop(1, `rgba(${c},0)`);
                ctx.fillStyle = g;
                ctx.fillRect(x - r, y - r, r * 2, r * 2);
            };
            const render = (t) => {
                ctx.clearRect(0, 0, W, H);
                ctx.globalCompositeOperation = "lighter";
                blobs.forEach((b) => {
                    const x = (b.x + Math.sin(t * b.s + b.p) * 0.09) * W;
                    const y = (b.y + Math.cos(t * b.s * 1.3 + b.p) * 0.12) * H;
                    const r = b.r * W * (1 + 0.1 * Math.sin(t * 0.45 + b.p));
                    glow(x, y, r, b.c, b.a * (0.8 + 0.2 * Math.sin(t * 0.6 + b.p)));
                });
                /* highlight travelling along the rim arc (radius .75*DW, crest 70px) */
                const R = DW * 0.75, cx = DW / 2, cy = 70 + R, th = 0.5 * Math.sin(t * 0.22);
                glow((cx + R * Math.sin(th)) * U, (cy - R * Math.cos(th)) * U, 220 * U, "214,198,255", 0.3);
                ctx.globalCompositeOperation = "source-over";
            };

            if (prefersReducedMotion.matches) { render(2.5); nebula.classList.add("is-on"); return; }

            let visible = true, last = 0;
            if ("IntersectionObserver" in window) {
                new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(section);
            }
            const tick = (ms) => {
                requestAnimationFrame(tick);
                if (!visible || document.hidden || isMobile() || ms - last < 33) return; /* ~30 fps */
                last = ms;
                render(ms / 1000);
            };
            render(0);
            nebula.classList.add("is-on");
            requestAnimationFrame(tick);
        }

        function schedule() { if (!raf) raf = requestAnimationFrame(fit); }

        function init() {
            section = document.getElementById("home");
            stars = document.getElementById("zlStars");
            rim = document.getElementById("zlRim");
            nebula = document.getElementById("zlNebula");
            if (!section || !stars || !rim || !section.classList.contains("zl")) return;
            fit();
            window.addEventListener("resize", schedule);
        }

        return { init };
    })();


    /* =====================================================
       HALFTONE DOT FIELD (all pages; the home hero covers it)
       Fixed full-viewport canvas of round violet dots: ragged and
       sparse at the top, dense and pale lower down. Every dot swells
       on its own rhythm and near the cursor. Faint behind content,
       full strength when the FAQ, contact form or footer is in view.
    ===================================================== */

    const DotField = (() => {
        const C0 = [109, 61, 240], C1 = [155, 107, 255], C2 = [220, 207, 255];
        const AMBIENT = 0.16, STRONG = 0.9;
        const calm = prefersReducedMotion.matches;
        const small = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches; /* phones/tablets: keep it light */
        let last = 0;
        let cv, ctx, W = 0, H = 0, step = 0, cols = 0, rows = 0, seed = [];
        let mx = -9999, my = -9999, tmx = -9999, tmy = -9999, strength = 0, targets = [], hero = null, queued = false;

        const hash = (i, j) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
        const mix = (a, b, t) => a.map((v, k) => Math.round(v + (b[k] - v) * t));

        function size() {
            const dpr = small ? 1 : Math.min(window.devicePixelRatio || 1, 2);
            W = cv.clientWidth; H = cv.clientHeight;
            cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            step = Math.max(14, Math.min(W / 1600, H / 940) * 20.5);
            cols = Math.ceil(W / step) + 1; rows = Math.ceil(H / step) + 1;
            seed = [];
            for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) seed.push([hash(i, j), hash(i + 71, j + 13), hash(i + 9, j + 97)]);
            request();
        }

        /* How much of the strongest "closing" block (FAQ, contact, footer) is on screen, 0..1. */
        function targetStrength() {
            let best = 0;
            for (const el of targets) {
                const r = el.getBoundingClientRect();
                const overlap = Math.min(r.bottom, H) - Math.max(r.top, 0);
                if (overlap > 0) best = Math.max(best, Math.min(1, overlap / Math.min(r.height, H * 0.7)));
            }
            return best;
        }

        function draw(t) {
            ctx.clearRect(0, 0, W, H);
            if (hero && hero.getBoundingClientRect().bottom >= H) return; /* hero fills the screen */
            mx += (tmx - mx) * 0.12; my += (tmy - my) * 0.12;
            const goal = targetStrength();
            strength += (goal - strength) * 0.08;
            if (small && goal === 0 && strength < 0.02) return; /* phones: only draw where it is wanted (FAQ, contact, footer) */
            ctx.globalAlpha = AMBIENT + (STRONG - AMBIENT) * strength;
            const top = H * 0.1, full = H * 0.36, R = step * 0.37;
            for (let j = 0; j < rows; j++) {
                const y = j * step + step * 0.5;
                if (y < top - step * 2) continue;
                const v = Math.min(1, Math.max(0, (y - top) / (full - top)));
                const col = v < 0.55 ? mix(C0, C1, v / 0.55) : mix(C1, C2, (v - 0.55) / 0.45 * 0.85 + Math.max(0, (y - H * 0.9) / (H * 0.1)) * 0.15);
                ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
                for (let i = 0; i < cols; i++) {
                    const x = i * step + step * 0.5, s3 = seed[j * cols + i], a = s3[0], b = s3[1], c = s3[2];
                    const wave = calm ? 0.7 : 0.5 + 0.5 * Math.sin(t * (1.6 + b * 2.6) + a * 6.283 + Math.sin(t * 0.7 + i * 0.21 + j * 0.13) * 1.4);
                    const keep = Math.min(1, v * 1.6 + 0.12) - a * 0.6;
                    if (keep <= 0 && c > 0.08) continue;
                    let s = (0.42 + 0.58 * Math.pow(wave, 1.3)) * Math.min(1, 0.5 + v * 0.6) * (keep > 0 ? 1 : 0.8);
                    const dx = x - mx, dy = y - my;
                    s = Math.min(1.05, s + Math.exp(-(dx * dx + dy * dy) / (step * step * 22)) * 0.7);
                    const r = R * s;
                    if (r < 0.6) continue;
                    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
                }
            }
            ctx.globalAlpha = 1;
        }

        function loop(ms) {
            if (!document.hidden && (!small || ms - last >= 50)) { last = ms; draw(ms / 1000); } /* ~20 fps on phones */
            requestAnimationFrame(loop);
        }

        /* Reduced motion: no loop, redraw one still frame when something changes. */
        function request() {
            if (!calm || queued) return;
            queued = true;
            requestAnimationFrame((ms) => { queued = false; strength = targetStrength(); draw(ms / 1000); });
        }

        function init() {
            if (document.getElementById("dotField")) return;
            cv = document.createElement("canvas");
            cv.id = "dotField";
            cv.setAttribute("aria-hidden", "true");
            document.body.insertBefore(cv, document.body.firstChild);
            ctx = cv.getContext("2d");
            if (!ctx) { cv.remove(); return; }
            hero = document.querySelector("#home.zl");
            targets = Array.from(document.querySelectorAll("#faq, #contact, .footer"));
            size();
            window.addEventListener("resize", size);
            window.addEventListener("scroll", request, { passive: true });
            window.addEventListener("pointermove", (e) => {
                if (e.pointerType === "touch") return;
                tmx = e.clientX; tmy = e.clientY;
            }, { passive: true });
            document.documentElement.addEventListener("mouseleave", () => { tmx = tmy = -9999; });
            if (!calm) requestAnimationFrame(loop);
        }

        return { init };
    })();

    /* FAQ: one answer open at a time. */
    function initFaq() {
        const items = Array.from(document.querySelectorAll(".x-faq details"));
        items.forEach((item) => item.addEventListener("toggle", () => {
            if (!item.open) return;
            items.forEach((other) => { if (other !== item) other.open = false; });
        }));
    }

    /* =====================================================
       INITIALIZATION
    ===================================================== */

    function init() {
        I18N.init();
        initLanguageButtons();
        MobileNav.init();
        ScrollReveal.init();
        OffscreenGate.init();
        ScrollNav.init();
        LeadForm.init();
        HeroSky.init();
        DotField.init();
        initFaq();
    }

    function start() {
        initImageFallback();
        init();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }


    /* =====================================================
       PUBLIC API
    ===================================================== */

    window.AuraMind = window.AuraMind || {};
    window.AuraMind.I18N = I18N;
    window.AuraMind.MobileNav = MobileNav;
})();
