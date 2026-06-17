/* ============================================================
   ArcStudio — Luxury House Designs & Architecture Portfolio
   Assets / JS / app.js — Core Engine
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // 0. TRANSLATION DICTIONARY (en / ar)
  // ============================================================
  var translations = {
    en: {
      /* Navigation */
      'nav.home': 'Home',
      'nav.portfolio': 'Portfolio',
      'nav.designRequest': 'Design Request',
      'nav.architects': 'Architects',
      'nav.pricing': 'Pricing',
      'nav.dashboard': 'Dashboard',
      'nav.blog': 'Blog',
      'header.signIn': 'Sign In',
      'header.register': 'Register',
      'lang.en': 'EN',
      'lang.ar': 'AR',

      /* Footer */
      'footer.desc': 'Premium architectural design studio specializing in luxury residential projects worldwide since 2012.',
      'footer.explore': 'Explore',
      'footer.explorePortfolio': 'Portfolio',
      'footer.exploreArchitects': 'Architects',
      'footer.explorePricing': 'Pricing',
      'footer.exploreBlog': 'Blog',
      'footer.support': 'Support',
      'footer.contactUs': 'Contact Us',
      'footer.faqs': 'FAQs',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.contact': 'Contact',
      'footer.address': '42 Design District, Barcelona',
      'footer.phone': '+34 93 123 4567',
      'footer.email': 'hello@arcstudio.com',
      'footer.copyright': '\u00a9 2024 ArcStudio. All rights reserved.',

      /* Back buttons */
      'back.btn': 'Back',
      'back.toPortfolio': 'Back to Portfolio',
      'back.toArchitects': 'Back to Architects',

      /* Index - Hero */
      'hero.badge': 'Since 2012 \u2014 Award-Winning Designs',
      'hero.title': 'Where Architectural <span class="gold-text">Excellence</span> Meets Luxury Living',
      'hero.subtitle': 'ArcStudio delivers bespoke villa designs, coastal retreats, and contemporary residences crafted by the world\'s leading architects. Over 1,200 projects realized across 34 countries.',
      'search.style': 'Architectural Style',
      'search.style.modern': 'Modern Contemporary',
      'search.style.mediterranean': 'Mediterranean Revival',
      'search.style.minimalist': 'Minimalist',
      'search.style.tropical': 'Tropical Modern',
      'search.size': 'Property Size',
      'search.size.small': 'Under 2,500 sq ft',
      'search.size.medium': '2,500\u20135,000 sq ft',
      'search.size.large': '5,000\u201310,000 sq ft',
      'search.size.estate': '10,000+ sq ft',
      'search.rooms': 'Bedrooms',
      'search.rooms.2': '2 Bedrooms',
      'search.rooms.3': '3 Bedrooms',
      'search.rooms.4': '4 Bedrooms',
      'search.rooms.5': '5+ Bedrooms',
      'search.explore': 'Explore Designs',

      /* Index - Featured Blueprints */
      'featured.title': 'Featured <span class="gold-text">Blueprints</span>',
      'featured.subtitle': 'Curated collection of our most requested luxury villa layouts and residential floor plans.',
      'featured.viewAll': 'View All',
      'featured.card1.title': 'Villa Azure',
      'featured.card1.specs': '4 BR \u00b7 3,850 sq ft \u00b7 Infinity Pool \u00b7 Smart Home Ready',
      'featured.card1.action': 'View Blueprint',
      'featured.card2.title': 'Casa Mare',
      'featured.card2.specs': '5 BR \u00b7 5,200 sq ft \u00b7 Courtyard \u00b7 Sea-Facing Terrace',
      'featured.card2.action': 'View Blueprint',
      'featured.card3.title': 'Zen Pavilion',
      'featured.card3.specs': '3 BR \u00b7 2,900 sq ft \u00b7 Japanese Garden \u00b7 Passive Cooling',
      'featured.card3.action': 'View Blueprint',

      /* Index - Master Architects */
      'architects.title': 'Master <span class="gold-text">Architects</span>',
      'architects.subtitle': 'Meet the visionary minds behind our most celebrated residential projects worldwide.',
      'architects.meetAll': 'Meet All',
      'architects.card1.name': 'Leandro Costa',
      'architects.card1.role': 'Principal Architect \u2014 22 yrs',
      'architects.card1.stats': '187 projects \u00b7 Milan & Barcelona',
      'architects.card2.name': 'Sofia Chen',
      'architects.card2.role': 'Lead Designer \u2014 18 yrs',
      'architects.card2.stats': '143 projects \u00b7 Singapore & Tokyo',
      'architects.card3.name': 'Marcus Webb',
      'architects.card3.role': 'Senior Architect \u2014 25 yrs',
      'architects.card3.stats': '212 projects \u00b7 London & Dubai',
      'architects.card4.name': 'Aisha Patel',
      'architects.card4.role': 'Sustainable Design Lead \u2014 15 yrs',
      'architects.card4.stats': '98 projects \u00b7 Mumbai & Zurich',

      /* Index - Latest Trends */
      'trends.title': 'Latest <span class="gold-text">Trends</span>',
      'trends.subtitle': 'Explore the forefront of residential architecture \u2014 from passive solar design to biophilic living.',
      'trends.readAll': 'Read All',
      'trends.card1.badge': 'Sustainable Materials',
      'trends.card1.title': 'Thermal Concrete: The Future of Passive Housing',
      'trends.card1.desc': 'How high-mass concrete envelopes reduce HVAC loads by up to 42% in Mediterranean climates.',
      'trends.card2.badge': 'Biophilic Design',
      'trends.card2.title': 'Bringing the Outdoors In: Biophilic Architecture',
      'trends.card2.desc': 'Integrating vertical gardens, natural ventilation shafts, and living walls into luxury residences.',
      'trends.card3.badge': 'Smart Technology',
      'trends.card3.title': 'IoT-Integrated Luxury: The Connected Villa',
      'trends.card3.desc': 'From KNX automation to adaptive lighting \u2014 how smart systems redefine modern living.',

      /* Index - CTA */
      'cta.title': 'Ready to Build Your <span class="gold-text">Dream Home</span>?',
      'cta.subtitle': 'Submit a design request and our architects will craft a custom solution tailored to your land, budget, and lifestyle.',
      'cta.startRequest': 'Start Design Request',
      'cta.browsePortfolio': 'Browse Portfolio',

      /* Portfolio */
      'portfolio.title': 'Design <span class="gold-text">Portfolio</span>',
      'portfolio.subtitle': 'Browse 140+ luxury blueprints and floor plans. Filter by architectural style, size, or room count.',
      'portfolio.requestBtn': 'Request Custom Design',
      'portfolio.filterAll': 'All Styles',
      'portfolio.filterModern': 'Modern Contemporary',
      'portfolio.filterMediterranean': 'Mediterranean Revival',
      'portfolio.filterMinimalist': 'Minimalist',
      'portfolio.filterTropical': 'Tropical Modern',
      'portfolio.card1.title': 'Villa Azure',
      'portfolio.card1.specs': '4 BR \u00b7 3,850 sq ft \u00b7 Infinity Pool \u00b7 Smart Home Ready',
      'portfolio.card1.price': '$4,900',
      'portfolio.card1.action': 'View Details',
      'portfolio.card2.title': 'Casa Mare',
      'portfolio.card2.specs': '5 BR \u00b7 5,200 sq ft \u00b7 Courtyard \u00b7 Sea-Facing Terrace',
      'portfolio.card2.price': '$6,700',
      'portfolio.card2.action': 'View Details',
      'portfolio.card3.title': 'Zen Pavilion',
      'portfolio.card3.specs': '3 BR \u00b7 2,900 sq ft \u00b7 Japanese Garden \u00b7 Passive Cooling',
      'portfolio.card3.price': '$3,200',
      'portfolio.card3.action': 'View Details',
      'portfolio.card4.title': 'Bali Residence',
      'portfolio.card4.specs': '4 BR \u00b7 4,100 sq ft \u00b7 Open-Plan \u00b7 Lagoon Pool',
      'portfolio.card4.price': '$5,400',
      'portfolio.card4.action': 'View Details',
      'portfolio.card5.title': 'The Glass Wing',
      'portfolio.card5.specs': '6 BR \u00b7 8,400 sq ft \u00b7 Glass Curtain Wall \u00b7 Rooftop Pool',
      'portfolio.card5.price': '$12,900',
      'portfolio.card5.action': 'View Details',
      'portfolio.card6.title': 'Villa Solano',
      'portfolio.card6.specs': '4 BR \u00b7 4,600 sq ft \u00b7 Terraced Gardens \u00b7 Wine Cellar',
      'portfolio.card6.price': '$7,100',
      'portfolio.card6.action': 'View Details',

      /* Design Single */
      'design.back': 'Back to Portfolio',
      'design.specsTab': 'Technical Specs',
      'design.floorplanTab': 'Floor Plan',
      'design.materialsTab': 'Material Schedule',
      'design.specsTitle': 'Structural Specifications',
      'design.specs.area': 'Total Area',
      'design.specs.areaVal': '3,850 sq ft (357 m\u00b2)',
      'design.specs.lot': 'Lot Coverage',
      'design.specs.lotVal': '42%',
      'design.specs.bedrooms': 'Bedrooms',
      'design.specs.bedroomsVal': '4 (each with ensuite)',
      'design.specs.bathrooms': 'Bathrooms',
      'design.specs.bathroomsVal': '5 + powder room',
      'design.specs.foundation': 'Foundation',
      'design.specs.foundationVal': 'Reinforced concrete raft slab',
      'design.specs.roofing': 'Roofing',
      'design.specs.roofingVal': 'Green roof system (extensive)',
      'design.specs.glazing': 'Glazing',
      'design.specs.glazingVal': 'Triple-glazed low-E aluminum frames',
      'design.specs.hvac': 'HVAC',
      'design.specs.hvacVal': 'VRV multi-zone heat pump',
      'design.specs.energy': 'Energy Rating',
      'design.specs.energyVal': 'A+ (18 kWh/m\u00b2/yr)',
      'design.specs.engineer': 'Structural Engineer',
      'design.specs.engineerVal': 'AKT II',
      'design.floorplanTitle': 'Floor Plan Overview',
      'design.floorplanDesc': 'Ground Floor: 2,150 sq ft \u2014 Living, Kitchen, Study, Guest BR<br>Upper Floor: 1,700 sq ft \u2014 Master Suite, 2 BR, Family Lounge',
      'design.floorplan.ground': 'Ground Floor',
      'design.floorplan.groundVal': '2,150 sq ft',
      'design.floorplan.upper': 'Upper Floor',
      'design.floorplan.upperVal': '1,700 sq ft',
      'design.floorplan.garage': 'Garage',
      'design.floorplan.garageVal': '3-car (620 sq ft)',
      'design.floorplan.terraces': 'Terraces',
      'design.floorplan.terracesVal': '480 sq ft total',
      'design.materialsTitle': 'Material Schedule',
      'design.materials.element': 'Element',
      'design.materials.spec': 'Specification',
      'design.materials.supplier': 'Supplier',
      'design.materials.flooring': 'Flooring',
      'design.materials.flooringVal': 'Wide-plank European oak (brushed)',
      'design.materials.flooringSup': 'Dinesen',
      'design.materials.counters': 'Countertops',
      'design.materials.countersVal': 'Calacatta Borghini marble',
      'design.materials.countersSup': 'Antolini',
      'design.materials.windows': 'Windows',
      'design.materials.windowsVal': 'Triple-glazed, thermally broken aluminum',
      'design.materials.windowsSup': 'Sch\u00fcco',
      'design.materials.lighting': 'Lighting',
      'design.materials.lightingVal': 'Recessed LED + pendant (Corian diffusers)',
      'design.materials.lightingSup': 'Viabizzuno',
      'design.materials.sanitary': 'Sanitary',
      'design.materials.sanitaryVal': 'Wall-hung geometric basins',
      'design.materials.sanitarySup': 'Antonio Lupi',
      'design.sidebar.badge': 'Modern Contemporary',
      'design.sidebar.title': 'Villa Azure',
      'design.sidebar.desc': 'A sculptural contemporary residence perched on the Costa Brava cliffs, designed to maximize ocean views while minimizing thermal gain through deep overhangs and cross-ventilation.',
      'design.sidebar.license': 'License Type',
      'design.sidebar.licenseVal': 'Single Site',
      'design.sidebar.price': 'Price',
      'design.sidebar.dwg': 'With DWG Source',
      'design.sidebar.dwgVal': '+$2,500',
      'design.sidebar.delivery': 'Delivery',
      'design.sidebar.deliveryVal': 'Instant Download',
      'design.sidebar.purchase': 'Purchase Blueprint',
      'design.sidebar.favorite': 'Save to Favorites',
      'design.sidebar.designedBy': 'Designed by',

      /* Wizard */
      'wizard.title': 'Custom Design <span class="gold-text">Request</span>',
      'wizard.subtitle': 'Complete the 3-step builder below. Our lead architects will review your brief and respond within 48 hours with a preliminary concept and fee proposal.',
      'wizard.step1.title': '<span class="gold-text">Step 1:</span> Dimensions & Site',
      'wizard.step1.area': 'Total Area (sq ft)',
      'wizard.step1.area1': 'Under 2,500',
      'wizard.step1.area2': '2,500 \u2013 5,000',
      'wizard.step1.area3': '5,000 \u2013 10,000',
      'wizard.step1.area4': '10,000+',
      'wizard.step1.bedrooms': 'Bedrooms',
      'wizard.step1.bathrooms': 'Bathrooms',
      'wizard.step1.floors': 'Number of Floors',
      'wizard.step1.floors1': '1 (Single Story)',
      'wizard.step1.floors2': '2',
      'wizard.step1.floors3': '3',
      'wizard.step1.floors4': '4+',
      'wizard.step1.site': 'Site Description',
      'wizard.step1.sitePlaceholder': 'Describe your plot: topography, orientation, views, existing vegetation, access constraints...',
      'wizard.next': 'Next Step',
      'wizard.prev': 'Previous',
      'wizard.step2.title': '<span class="gold-text">Step 2:</span> Framework & Style',
      'wizard.step2.style': 'Architectural Style',
      'wizard.step2.structure': 'Structural System',
      'wizard.step2.structure1': 'Reinforced Concrete',
      'wizard.step2.structure2': 'Steel Frame',
      'wizard.step2.structure3': 'Cross-Laminated Timber',
      'wizard.step2.structure4': 'Masonry',
      'wizard.step2.exterior': 'Exterior Finish',
      'wizard.step2.exterior1': 'Stone & Stucco',
      'wizard.step2.exterior2': 'Glass Curtain Wall',
      'wizard.step2.exterior3': 'Timber Cladding',
      'wizard.step2.exterior4': 'Brick & Terracotta',
      'wizard.step2.roof': 'Roof Type',
      'wizard.step2.roof1': 'Flat (Green Roof)',
      'wizard.step2.roof2': 'Pitched (Clay Tile)',
      'wizard.step2.roof3': 'Shed',
      'wizard.step2.roof4': 'Butterfly',
      'wizard.step2.requirements': 'Special Requirements',
      'wizard.step2.requirementsPlaceholder': 'Home office, guest suite, wine cellar, home theater, elevator, infinity pool, solar array...',
      'wizard.step3.title': '<span class="gold-text">Step 3:</span> Your Information',
      'wizard.step3.name': 'Full Name',
      'wizard.step3.namePlaceholder': 'John Doe',
      'wizard.step3.email': 'Email Address',
      'wizard.step3.emailPlaceholder': 'john@example.com',
      'wizard.step3.phone': 'Phone Number',
      'wizard.step3.phonePlaceholder': '+1 555 123 4567',
      'wizard.step3.country': 'Country / Region',
      'wizard.step3.timeline': 'Project Timeline',
      'wizard.step3.timeline1': 'As soon as possible (urgent)',
      'wizard.step3.timeline2': 'Within 3 \u2013 6 months',
      'wizard.step3.timeline3': '6 \u2013 12 months',
      'wizard.step3.timeline4': 'Exploring ideas (no fixed date)',
      'wizard.submit': 'Submit Request',
      'wizard.success': 'Your design request has been submitted successfully! Our team will contact you within 24 hours.',

      /* Architects */
      'architectsPage.title': 'Master <span class="gold-text">Architects</span>',
      'architectsPage.subtitle': 'Every ArcStudio project is led by a registered architect with a minimum of 15 years of residential design experience. Our global team spans 12 nationalities and 6 time zones.',
      'architectsPage.card1.name': 'Leandro Costa',
      'architectsPage.card1.role': 'Principal Architect',
      'architectsPage.card1.bio': 'Former partner at Foster + Partners. Specializes in coastal contemporary villas and hillside residences. Registered with RIBA & AIA.',
      'architectsPage.card1.view': 'View Profile',
      'architectsPage.card2.name': 'Sofia Chen',
      'architectsPage.card2.role': 'Lead Designer',
      'architectsPage.card2.bio': 'Expert in minimalist tropical architecture and passive cooling strategies. Based in Singapore with projects across Southeast Asia and Australia.',
      'architectsPage.card2.view': 'View Profile',
      'architectsPage.card3.name': 'Marcus Webb',
      'architectsPage.card3.role': 'Senior Architect',
      'architectsPage.card3.bio': 'RIBA Stirling Prize nominee. Known for sculptural concrete forms and luxury urban residences across London, Dubai, and New York.',
      'architectsPage.card3.view': 'View Profile',

      /* Profile */
      'profile.title': 'Leandro Costa',
      'profile.role': 'Principal Architect',
      'profile.book': 'Book a Consultation',
      'profile.message': 'Send Message',
      'profile.bioTitle': 'Biography',
      'profile.bio1': 'Leandro Costa is a Barcelona-based architect with 22 years of experience designing luxury residential projects across Europe, the Middle East, and Latin America. Before co-founding ArcStudio in 2012, he spent eight years as an associate at Foster + Partners in London, where he contributed to several high-profile private residences and cultural buildings.',
      'profile.bio2': 'His work is characterized by a deep sensitivity to site topography, the use of natural stone and timber, and a rigorous approach to passive environmental control. Leandro has been featured in Architectural Digest, Wallpaper*, and Domus. He holds a Master of Architecture from the \u00c9cole Polytechnique F\u00e9d\u00e9rale de Lausanne (EPFL) and is a registered architect with RIBA (UK), AIA (US), and COAC (Spain).',
      'profile.featured': 'Featured Designs',
      'profile.awardsTitle': 'Awards & Recognition',
      'profile.awards1': '2023 ArchDaily Building of the Year',
      'profile.awards2': '2022 RIBA International Award',
      'profile.awards3': '2021 Dezeen Awards \u2014 House Interior',
      'profile.awards4': '2020 AR Emerging Architecture Award',
      'profile.regionsTitle': 'Regions Active',
      'profile.regions1': 'Southern Europe (Spain, Italy, Greece)',
      'profile.regions2': 'Middle East (UAE, Oman)',
      'profile.regions3': 'Latin America (Mexico, Brazil)',
      'profile.regions4': 'Southeast Asia (Thailand, Indonesia)',

      /* Pricing */
      'pricing.title': 'Transparent <span class="gold-text">Pricing</span>',
      'pricing.subtitle': 'Choose between single-site license for one build or unlock unlimited commercial use with our AutoCAD DWG source pack.',
      'pricing.monthly': 'Monthly',
      'pricing.annual': 'Annual',
      'pricing.save': 'Save 20%',
      'pricing.single.title': 'Single Site',
      'pricing.single.desc': 'Perfect for one residential build',
      'pricing.single.price': '$3,200',
      'pricing.single.priceYearly': '$2,560',
      'pricing.single.per': '/project',
      'pricing.single.feature1': 'Full blueprint set (PDF)',
      'pricing.single.feature2': 'Material specifications',
      'pricing.single.feature3': 'Single construction use',
      'pricing.single.feature4': 'Structural calculations',
      'pricing.single.feature5': 'Email support (48 hr response)',
      'pricing.single.no1': 'AutoCAD DWG source files',
      'pricing.single.no2': 'Multi-project license',
      'pricing.single.cta': 'Browse Plans',
      'pricing.unlimited.title': 'Unlimited DWG',
      'pricing.unlimited.desc': 'Full commercial use & source access',
      'pricing.unlimited.price': '$8,900',
      'pricing.unlimited.priceYearly': '$7,120',
      'pricing.unlimited.per': '/project',
      'pricing.unlimited.feature1': 'All PDF blueprints & schedules',
      'pricing.unlimited.feature2': 'Editable AutoCAD DWG files',
      'pricing.unlimited.feature3': 'Unlimited construction use',
      'pricing.unlimited.feature4': 'Structural & MEP calculations',
      'pricing.unlimited.feature5': 'Priority support (24 hr response)',
      'pricing.unlimited.feature6': '3D model (SketchUp / Revit)',
      'pricing.unlimited.feature7': 'Commercial & sublicense rights',
      'pricing.unlimited.cta': 'Get Source Pack',
      'pricing.custom.title': 'Custom Design',
      'pricing.custom.desc': 'Bespoke architecture from scratch',
      'pricing.custom.price': 'From $18k',
      'pricing.custom.priceYearly': 'From $15k',
      'pricing.custom.per': '/project',
      'pricing.custom.feature1': 'Dedicated lead architect',
      'pricing.custom.feature2': 'Site analysis & feasibility study',
      'pricing.custom.feature3': 'Concept to construction docs',
      'pricing.custom.feature4': 'Full DWG + BIM delivery',
      'pricing.custom.feature5': 'Unlimited revisions (design phase)',
      'pricing.custom.feature6': 'On-site consultation (2 visits)',
      'pricing.custom.feature7': 'Permit application assistance',
      'pricing.custom.cta': 'Request Quote',
      'pricing.popular': 'Most Popular',

      /* Dashboard */
      'dashboard.title': 'Client <span class="gold-text">Dashboard</span>',
      'dashboard.subtitle': 'Welcome back, James. Manage your purchased blueprints, invoices, and ongoing custom design projects.',
      'dashboard.browseStore': 'Browse Store',
      'dashboard.stat1': 'Purchased Plans',
      'dashboard.stat2': 'Active Projects',
      'dashboard.stat3': 'Pending Invoices',
      'dashboard.stat4': 'Total Downloads',
      'dashboard.blueprints': 'My Blueprints',
      'dashboard.table.design': 'Design',
      'dashboard.table.license': 'License',
      'dashboard.table.purchased': 'Purchased',
      'dashboard.table.status': 'Status',
      'dashboard.table.action': 'Action',
      'dashboard.table.download': 'Download ZIP',
      'dashboard.table.active': 'Active',
      'dashboard.table.inProgress': 'In Progress',
      'dashboard.invoices': 'Recent Invoices',
      'dashboard.projectStatus': 'Project Status',
      'dashboard.popup.title': 'Your download is ready',
      'dashboard.popup.desc': 'The ZIP archive contains all blueprint PDFs, material schedules, and structural calculations for this project.',
      'dashboard.popup.download': 'Download Now (24 MB)',
      'dashboard.popup.close': 'Close',

      /* Blog */
      'blog.title': 'ArcStudio <span class="gold-text">Journal</span>',
      'blog.subtitle': 'Thought leadership on luxury residential architecture \u2014 sustainable materials, smart technology, biophilic design, and landscape integration.',
      'blog.loadMore': 'Load More Articles',

      /* Login */
      'login.title': 'Welcome Back',
      'login.subtitle': 'Sign in to access your blueprints and design dashboard.',
      'login.google': 'Sign in with Google',
      'login.apple': 'Sign in with Apple',
      'login.or': 'or sign in with email',
      'login.email': 'Email Address',
      'login.emailPlaceholder': 'james@example.com',
      'login.password': 'Password',
      'login.passwordPlaceholder': 'Enter your password',
      'login.remember': 'Remember me',
      'login.forgot': 'Forgot password?',
      'login.submit': 'Sign In',
      'login.noAccount': 'Don\'t have an account?',
      'login.registerLink': 'Register here',

      /* Register */
      'register.title': 'Create Your Account',
      'register.subtitle': 'Join ArcStudio and start exploring premium architectural blueprints.',
      'register.google': 'Sign up with Google',
      'register.apple': 'Sign up with Apple',
      'register.or': 'or register with email',
      'register.name': 'Full Name',
      'register.namePlaceholder': 'James Miller',
      'register.email': 'Email Address',
      'register.emailPlaceholder': 'james@example.com',
      'register.password': 'Password',
      'register.passwordPlaceholder': 'Create a strong password',
      'register.confirm': 'Confirm Password',
      'register.confirmPlaceholder': 'Repeat your password',
      'register.agree': 'I agree to the',
      'register.terms': 'Terms of Service',
      'register.privacy': 'Privacy Policy',
      'register.submit': 'Create Account',
      'register.hasAccount': 'Already have an account?',
      'register.signIn': 'Sign In'
    },

    ar: {
      /* Navigation */
      'nav.home': '\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',
      'nav.portfolio': '\u0627\u0644\u0645\u0639\u0631\u0636',
      'nav.designRequest': '\u0637\u0644\u0628 \u062a\u0635\u0645\u064a\u0645',
      'nav.architects': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633\u0648\u0646',
      'nav.pricing': '\u0627\u0644\u0623\u0633\u0639\u0627\u0631',
      'nav.dashboard': '\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645',
      'nav.blog': '\u0627\u0644\u0645\u062f\u0648\u0646\u0629',
      'header.signIn': '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',
      'header.register': '\u0627\u0634\u062a\u0631\u0627\u0643',
      'lang.en': 'EN',
      'lang.ar': 'AR',

      /* Footer */
      'footer.desc': '\u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0647\u0646\u062f\u0633\u0629 \u0645\u0639\u0645\u0627\u0631\u064a\u0629 \u0645\u062a\u0645\u064a\u0632 \u064a\u062a\u062e\u0635\u0635 \u0641\u064a \u0645\u0634\u0627\u0631\u064a\u0639 \u0627\u0644\u0633\u0643\u0646 \u0627\u0644\u0641\u0627\u062e\u0631\u0629 \u0639\u0627\u0644\u0645\u064a\u0627\u064b \u0645\u0646\u0630 \u0639\u0627\u0645 2012.',
      'footer.explore': '\u0627\u0633\u062a\u0643\u0634\u0641',
      'footer.explorePortfolio': '\u0627\u0644\u0645\u0639\u0631\u0636',
      'footer.exploreArchitects': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633\u0648\u0646',
      'footer.explorePricing': '\u0627\u0644\u0623\u0633\u0639\u0627\u0631',
      'footer.exploreBlog': '\u0627\u0644\u0645\u062f\u0648\u0646\u0629',
      'footer.support': '\u0627\u0644\u062f\u0639\u0645',
      'footer.contactUs': '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627',
      'footer.faqs': '\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629',
      'footer.privacy': '\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',
      'footer.terms': '\u0634\u0631\u0648\u0637 \u0627\u0644\u062e\u062f\u0645\u0629',
      'footer.contact': '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627',
      'footer.address': '42 \u062d\u064a \u0627\u0644\u062a\u0635\u0645\u064a\u0645\u060c \u0628\u0631\u0634\u0644\u0648\u0646\u0629',
      'footer.phone': '+34 93 123 4567',
      'footer.email': 'hello@arcstudio.com',
      'footer.copyright': '\u00a9 2024 \u0623\u0631\u0643 \u0627\u0633\u062a\u0648\u062f\u064a\u0648. \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.',

      /* Back buttons */
      'back.btn': '\u0631\u062c\u0648\u0639',
      'back.toPortfolio': '\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0636',
      'back.toArchitects': '\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0647\u0646\u062f\u0633\u064a\u0646',

      /* Index - Hero */
      'hero.badge': '\u0645\u0646\u0630 2012 \u2014 \u062a\u0635\u0627\u0645\u064a\u0645 \u062d\u0627\u0626\u0632\u0629 \u0639\u0644\u0649 \u062c\u0648\u0627\u0626\u0632',
      'hero.title': '\u062d\u064a\u062b \u062a\u0644\u062a\u0642\u064a <span class="gold-text">\u0627\u0644\u062a\u0645\u064a\u0632</span> \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a \u0645\u0639 \u0627\u0644\u0641\u062e\u0627\u0645\u0629 \u0641\u064a \u0627\u0644\u0633\u0643\u0646',
      'hero.subtitle': '\u064a\u0642\u062f\u0645 \u0623\u0631\u0643 \u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u062a\u0635\u0627\u0645\u064a\u0645 \u0641\u0644\u0644 \u0645\u062e\u0635\u0635\u0629\u060c \u0648\u0627\u0644\u0645\u0646\u062a\u062c\u0639\u0627\u062a \u0627\u0644\u0633\u0627\u062d\u0644\u064a\u0629\u060c \u0648\u0627\u0644\u0645\u0633\u0627\u0643\u0646 \u0627\u0644\u0645\u0639\u0627\u0635\u0631\u0629 \u0627\u0644\u062a\u064a \u0635\u0645\u0645\u0647\u0627 \u0623\u0628\u0631\u0632 \u0627\u0644\u0645\u0647\u0646\u062f\u0633\u064a\u0646 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a\u064a\u0646 \u0641\u064a \u0627\u0644\u0639\u0627\u0644\u0645. \u0623\u0643\u062b\u0631 \u0645\u0646 1,200 \u0645\u0634\u0631\u0648\u0639 \u0641\u064a 34 \u062f\u0648\u0644\u0629.',
      'search.style': '\u0627\u0644\u0646\u0645\u0637 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a',
      'search.style.modern': '\u0627\u0644\u0639\u0635\u0631\u064a \u0627\u0644\u062d\u062f\u064a\u062b',
      'search.style.mediterranean': '\u0627\u0644\u0628\u062d\u0631 \u0627\u0644\u0623\u0628\u064a\u0636 \u0627\u0644\u0645\u062a\u0648\u0633\u0637',
      'search.style.minimalist': '\u0627\u0644\u0628\u0633\u064a\u0637',
      'search.style.tropical': '\u0627\u0644\u0627\u0633\u062a\u0648\u0627\u0626\u064a \u0627\u0644\u062d\u062f\u064a\u062b',
      'search.size': '\u062d\u062c\u0645 \u0627\u0644\u0639\u0642\u0627\u0631',
      'search.size.small': '\u0623\u0642\u0644 \u0645\u0646 2,500 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639',
      'search.size.medium': '2,500\u20135,000 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639',
      'search.size.large': '5,000\u201310,000 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639',
      'search.size.estate': '10,000+ \u0642\u062f\u0645 \u0645\u0631\u0628\u0639',
      'search.rooms': '\u063a\u0631\u0641 \u0627\u0644\u0646\u0648\u0645',
      'search.rooms.2': '\u063a\u0631\u0641\u062a\u064a \u0646\u0648\u0645',
      'search.rooms.3': '3 \u063a\u0631\u0641 \u0646\u0648\u0645',
      'search.rooms.4': '4 \u063a\u0631\u0641 \u0646\u0648\u0645',
      'search.rooms.5': '5+ \u063a\u0631\u0641 \u0646\u0648\u0645',
      'search.explore': '\u0627\u0633\u062a\u0643\u0634\u0641 \u0627\u0644\u062a\u0635\u0627\u0645\u064a\u0645',

      /* Index - Featured Blueprints */
      'featured.title': '<span class="gold-text">\u0627\u0644\u0645\u062e\u0637\u0637\u0627\u062a</span> \u0627\u0644\u0645\u0645\u064a\u0632\u0629',
      'featured.subtitle': '\u0645\u062c\u0645\u0648\u0639\u0629 \u0645\u0646\u062a\u0642\u0627\u0629 \u0645\u0646 \u0623\u0643\u062b\u0631 \u062a\u0635\u0627\u0645\u064a\u0645 \u0627\u0644\u0641\u0644\u0644 \u0627\u0644\u0641\u0627\u062e\u0631\u0629 \u0637\u0644\u0628\u0627\u064b \u0648\u062e\u0637\u0637 \u0627\u0644\u0623\u0637\u0648\u0627\u0631 \u0627\u0644\u0633\u0643\u0646\u064a\u0629.',
      'featured.viewAll': '\u0639\u0631\u0636 \u0627\u0644\u0643\u0644',
      'featured.card1.title': '\u0641\u064a\u0644\u0627 \u0623\u0632\u0648\u0631',
      'featured.card1.specs': '4 \u063a\u0631\u0646 \u00b7 3,850 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u0645\u0633\u0628\u062d \u0644\u0627\u0646\u0647\u0627\u0626\u064a \u00b7 \u0645\u0646\u0632\u0644 \u0630\u0643\u064a',
      'featured.card1.action': '\u0639\u0631\u0636 \u0627\u0644\u0645\u062e\u0637\u0637',
      'featured.card2.title': '\u0643\u0627\u0633\u0627 \u0645\u0627\u0631\u064a',
      'featured.card2.specs': '5 \u063a\u0631\u0646 \u00b7 5,200 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u0641\u0646\u0627\u0621 \u062f\u0627\u062e\u0644\u064a \u00b7 \u0637\u0631\u0627\u0632 \u0628\u062d\u0631\u064a',
      'featured.card2.action': '\u0639\u0631\u0636 \u0627\u0644\u0645\u062e\u0637\u0637',
      'featured.card3.title': '\u062c\u0646\u0627\u062d \u0627\u0644\u0632\u0646',
      'featured.card3.specs': '3 \u063a\u0631\u0646 \u00b7 2,900 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u062d\u062f\u064a\u0642\u0629 \u064a\u0627\u0628\u0627\u0646\u064a\u0629 \u00b7 \u062a\u0628\u0631\u064a\u062f \u0633\u0644\u0628\u064a',
      'featured.card3.action': '\u0639\u0631\u0636 \u0627\u0644\u0645\u062e\u0637\u0637',

      /* Index - Master Architects */
      'architects.title': '<span class="gold-text">\u0627\u0644\u0645\u0647\u0646\u062f\u0633\u0648\u0646</span> \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a\u0648\u0646 \u0627\u0644\u0643\u0628\u0627\u0631',
      'architects.subtitle': '\u062a\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0639\u0642\u0648\u0644 \u0627\u0644\u0645\u0628\u062f\u0639\u0629 \u0648\u0631\u0627\u0621 \u0623\u0634\u0647\u0631 \u0645\u0634\u0627\u0631\u064a\u0639\u0646\u0627 \u0627\u0644\u0633\u0643\u0646\u064a\u0629 \u062d\u0648\u0644 \u0627\u0644\u0639\u0627\u0644\u0645.',
      'architects.meetAll': '\u0627\u0644\u0642\u0647\u0627 \u0627\u0644\u062c\u0645\u064a\u0639',
      'architects.card1.name': '\u0644\u064a\u0627\u0646\u062f\u0631\u0648 \u0643\u0648\u0633\u062a\u0627',
      'architects.card1.role': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u2014 22 \u0639\u0627\u0645\u0627\u064b',
      'architects.card1.stats': '187 \u0645\u0634\u0631\u0648\u0639\u0627\u064b \u00b7 \u0645\u064a\u0644\u0627\u0646\u0648 \u0648\u0628\u0631\u0634\u0644\u0648\u0646\u0629',
      'architects.card2.name': '\u0635\u0648\u0641\u064a\u0627 \u062a\u0634\u064a\u0646',
      'architects.card2.role': '\u0643\u0628\u064a\u0631 \u0627\u0644\u0645\u0635\u0645\u0645\u064a\u0646 \u2014 18 \u0639\u0627\u0645\u0627\u064b',
      'architects.card2.stats': '143 \u0645\u0634\u0631\u0648\u0639\u0627\u064b \u00b7 \u0633\u0646\u063a\u0627\u0641\u0648\u0631\u0629 \u0648\u0637\u0648\u0643\u064a\u0648',
      'architects.card3.name': '\u0645\u0627\u0631\u0643\u0633 \u0648\u064a\u0628',
      'architects.card3.role': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0623\u0648\u0644 \u2014 25 \u0639\u0627\u0645\u0627\u064b',
      'architects.card3.stats': '212 \u0645\u0634\u0631\u0648\u0639\u0627\u064b \u00b7 \u0644\u0646\u062f\u0646 \u0648\u062f\u0628\u064a',
      'architects.card4.name': '\u0639\u0627\u0626\u0634\u0629 \u0628\u0627\u062a\u064a\u0644',
      'architects.card4.role': '\u0631\u0626\u064a\u0633\u0629 \u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0645\u0633\u062a\u062f\u0627\u0645 \u2014 15 \u0639\u0627\u0645\u0627\u064b',
      'architects.card4.stats': '98 \u0645\u0634\u0631\u0648\u0639\u0627\u064b \u00b7 \u0645\u0648\u0645\u0628\u0627\u064a \u0648\u0632\u064a\u0648\u0631\u064a\u062e',

      /* Index - Latest Trends */
      'trends.title': '\u0622\u062e\u0631 <span class="gold-text">\u0627\u0644\u0627\u062a\u062c\u0627\u0647\u0627\u062a</span>',
      'trends.subtitle': '\u0627\u0633\u062a\u0643\u0634\u0641 \u0637\u0644\u064a\u0639\u0629 \u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0627\u0644\u0633\u0643\u0646\u064a\u0629 \u2014 \u0645\u0646 \u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0634\u0645\u0633\u064a \u0627\u0644\u0633\u0644\u0628\u064a \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u064a\u0634\u0629 \u0627\u0644\u062d\u064a\u0648\u064a\u0629.',
      'trends.readAll': '\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0643\u0644',
      'trends.card1.badge': '\u0645\u0648\u0627\u062f \u0645\u0633\u062a\u062f\u0627\u0645\u0629',
      'trends.card1.title': '\u0627\u0644\u062e\u0631\u0633\u0627\u0646\u0629 \u0627\u0644\u062d\u0631\u0627\u0631\u064a\u0629: \u0645\u0633\u062a\u0642\u0628\u0644 \u0627\u0644\u0625\u0633\u0643\u0627\u0646 \u0627\u0644\u0633\u0644\u0628\u064a',
      'trends.card1.desc': '\u0643\u064a\u0641 \u062a\u0642\u0644\u0644 \u0627\u0644\u0647\u064a\u0627\u0643\u0644 \u0627\u0644\u062e\u0631\u0633\u0627\u0646\u064a\u0629 \u0630\u0627\u062a \u0627\u0644\u0643\u062a\u0644\u0629 \u0627\u0644\u0639\u0627\u0644\u064a\u0629 \u0623\u062d\u0645\u0627\u0644 \u0627\u0644\u062a\u062f\u0641\u0626\u0629 \u0648\u0627\u0644\u062a\u0628\u0631\u064a\u062f \u0628\u0646\u0633\u0628\u0629 \u062a\u0635\u0644 \u0625\u0644\u0649 42% \u0641\u064a \u0627\u0644\u0645\u0646\u0627\u062e \u0627\u0644\u0645\u062a\u0648\u0633\u0637\u064a.',
      'trends.card2.badge': '\u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u062d\u064a\u0648\u064a',
      'trends.card2.title': '\u062c\u0644\u0628 \u0627\u0644\u0637\u0628\u064a\u0639\u0629 \u0625\u0644\u0649 \u0627\u0644\u062f\u0627\u062e\u0644: \u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0627\u0644\u062d\u064a\u0648\u064a\u0629',
      'trends.card2.desc': '\u062f\u0645\u062c \u0627\u0644\u062d\u062f\u0627\u0626\u0642 \u0627\u0644\u0639\u0645\u0648\u062f\u064a\u0629\u060c \u0648\u0623\u0639\u0645\u062f\u0629 \u0627\u0644\u062a\u0647\u0648\u064a\u0629 \u0627\u0644\u0637\u0628\u064a\u0639\u064a\u0629\u060c \u0648\u0627\u0644\u062c\u062f\u0631\u0627\u0646 \u0627\u0644\u062d\u064a\u0629 \u0641\u064a \u0627\u0644\u0645\u0633\u0627\u0643\u0646 \u0627\u0644\u0641\u0627\u062e\u0631\u0629.',
      'trends.card3.badge': '\u0627\u0644\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627 \u0627\u0644\u0630\u0643\u064a\u0629',
      'trends.card3.title': '\u0627\u0644\u0641\u062e\u0627\u0645\u0629 \u0627\u0644\u0645\u062a\u0635\u0644\u0629: \u0627\u0644\u0641\u064a\u0644\u0627 \u0627\u0644\u0630\u0643\u064a\u0629',
      'trends.card3.desc': '\u0645\u0646 \u0623\u062a\u0645\u062a\u0629 KNX \u0625\u0644\u0649 \u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0645\u062a\u0643\u064a\u0641\u0629 \u2014 \u0643\u064a\u0641 \u062a\u0639\u064a\u062f \u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0630\u0643\u064a\u0629 \u062a\u0639\u0631\u064a\u0641 \u0627\u0644\u0645\u0639\u064a\u0634\u0629 \u0627\u0644\u0639\u0635\u0631\u064a\u0629.',

      /* Index - CTA */
      'cta.title': '\u0647\u0644 \u0623\u0646\u062a \u0645\u0633\u062a\u0639\u062f \u0644\u0628\u0646\u0627\u0621 <span class="gold-text">\u0645\u0646\u0632\u0644 \u0623\u062d\u0644\u0627\u0645\u0643</span>\u061f',
      'cta.subtitle': '\u0642\u062f\u0645 \u0637\u0644\u0628 \u062a\u0635\u0645\u064a\u0645 \u0648\u0633\u064a\u0642\u0648\u0645 \u0645\u0647\u0646\u062f\u0633\u0648\u0646\u0627 \u0628\u0635\u0646\u0627\u0639\u0629 \u062d\u0644 \u0645\u062e\u0635\u0635 \u064a\u0646\u0627\u0633\u0628 \u0623\u0631\u0636\u0643 \u0648\u0645\u064a\u0632\u0627\u0646\u064a\u062a\u0643 \u0648\u0623\u0633\u0644\u0648\u0628 \u062d\u064a\u0627\u062a\u0643.',
      'cta.startRequest': '\u0627\u0628\u062f\u0623 \u0637\u0644\u0628 \u0627\u0644\u062a\u0635\u0645\u064a\u0645',
      'cta.browsePortfolio': '\u062a\u0635\u0641\u0651\u062d \u0627\u0644\u0645\u0639\u0631\u0636',

      /* Portfolio */
      'portfolio.title': '<span class="gold-text">\u0645\u0639\u0631\u0636</span> \u0627\u0644\u062a\u0635\u0627\u0645\u064a\u0645',
      'portfolio.subtitle': '\u062a\u0635\u0641\u0651\u062d \u0623\u0643\u062b\u0631 \u0645\u0646 140 \u0645\u062e\u0637\u0637 \u0641\u0627\u062e\u0631 \u0648\u062e\u0637\u0629 \u0637\u0648\u0627\u0628\u0642. \u0641\u0644\u062a\u0631 \u062d\u0633\u0628 \u0627\u0644\u0646\u0645\u0637 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a \u0623\u0648 \u0627\u0644\u062d\u062c\u0645 \u0623\u0648 \u0639\u062f\u062f \u0627\u0644\u063a\u0631\u0641.',
      'portfolio.requestBtn': '\u0637\u0644\u0628 \u062a\u0635\u0645\u064a\u0645 \u0645\u062e\u0635\u0635',
      'portfolio.filterAll': '\u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0646\u0645\u0627\u0637',
      'portfolio.filterModern': '\u0627\u0644\u0639\u0635\u0631\u064a \u0627\u0644\u062d\u062f\u064a\u062b',
      'portfolio.filterMediterranean': '\u0627\u0644\u0628\u062d\u0631 \u0627\u0644\u0623\u0628\u064a\u0636 \u0627\u0644\u0645\u062a\u0648\u0633\u0637',
      'portfolio.filterMinimalist': '\u0627\u0644\u0628\u0633\u064a\u0637',
      'portfolio.filterTropical': '\u0627\u0644\u0627\u0633\u062a\u0648\u0627\u0626\u064a \u0627\u0644\u062d\u062f\u064a\u062b',
      'portfolio.card1.title': '\u0641\u064a\u0644\u0627 \u0623\u0632\u0648\u0631',
      'portfolio.card1.specs': '4 \u063a\u0631\u0646 \u00b7 3,850 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u0645\u0633\u0628\u062d \u0644\u0627\u0646\u0647\u0627\u0626\u064a \u00b7 \u0645\u0646\u0632\u0644 \u0630\u0643\u064a',
      'portfolio.card1.price': '\u0664,\u0669\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'portfolio.card1.action': '\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
      'portfolio.card2.title': '\u0643\u0627\u0633\u0627 \u0645\u0627\u0631\u064a',
      'portfolio.card2.specs': '5 \u063a\u0631\u0646 \u00b7 5,200 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u0641\u0646\u0627\u0621 \u062f\u0627\u062e\u0644\u064a \u00b7 \u0637\u0631\u0627\u0632 \u0628\u062d\u0631\u064a',
      'portfolio.card2.price': '\u0666,\u0667\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'portfolio.card2.action': '\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
      'portfolio.card3.title': '\u062c\u0646\u0627\u062d \u0627\u0644\u0632\u0646',
      'portfolio.card3.specs': '3 \u063a\u0631\u0646 \u00b7 2,900 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u062d\u062f\u064a\u0642\u0629 \u064a\u0627\u0628\u0627\u0646\u064a\u0629 \u00b7 \u062a\u0628\u0631\u064a\u062f \u0633\u0644\u0628\u064a',
      'portfolio.card3.price': '\u0663,\u0662\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'portfolio.card3.action': '\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
      'portfolio.card4.title': '\u0645\u0646\u0632\u0644 \u0628\u0627\u0644\u064a',
      'portfolio.card4.specs': '4 \u063a\u0631\u0646 \u00b7 4,100 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u0645\u0641\u062a\u0648\u062d \u00b7 \u0645\u0633\u0628\u062d \u0644\u0627\u062c\u0648\u0646\u064a',
      'portfolio.card4.price': '\u0665,\u0664\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'portfolio.card4.action': '\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
      'portfolio.card5.title': '\u0627\u0644\u062c\u0646\u0627\u062d \u0627\u0644\u0632\u062c\u0627\u062c\u064a',
      'portfolio.card5.specs': '6 \u063a\u0631\u0646 \u00b7 8,400 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u062c\u062f\u0627\u0631 \u0633\u062a\u0627\u0626\u0631\u064a \u00b7 \u0645\u0633\u0628\u062d \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u062d',
      'portfolio.card5.price': '\u0661\u0662,\u0669\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'portfolio.card5.action': '\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
      'portfolio.card6.title': '\u0641\u064a\u0644\u0627 \u0633\u0648\u0644\u0627\u0646\u0648',
      'portfolio.card6.specs': '4 \u063a\u0631\u0646 \u00b7 4,600 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u00b7 \u062d\u062f\u0627\u0626\u0642 \u0645\u062a\u062f\u0631\u062c\u0629 \u00b7 \u0642\u0628\u0648 \u0646\u0628\u064a\u0630',
      'portfolio.card6.price': '\u0667,\u0661\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'portfolio.card6.action': '\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',

      /* Design Single */
      'design.back': '\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0639\u0631\u0636',
      'design.specsTab': '\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062a \u0627\u0644\u0641\u0646\u064a\u0629',
      'design.floorplanTab': '\u0645\u062e\u0637\u0637 \u0627\u0644\u0637\u0648\u0627\u0628\u0642',
      'design.materialsTab': '\u062c\u062f\u0648\u0644 \u0627\u0644\u0645\u0648\u0627\u062f',
      'design.specsTitle': '\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062a \u0627\u0644\u0625\u0646\u0634\u0627\u0626\u064a\u0629',
      'design.specs.area': '\u0627\u0644\u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a\u0629',
      'design.specs.areaVal': '3,850 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 (357 \u0645\u00b2)',
      'design.specs.lot': '\u062a\u063a\u0637\u064a\u0629 \u0627\u0644\u0642\u0637\u0639\u0629',
      'design.specs.lotVal': '42%',
      'design.specs.bedrooms': '\u063a\u0631\u0641 \u0627\u0644\u0646\u0648\u0645',
      'design.specs.bedroomsVal': '4 (\u0643\u0644 \u0645\u0646\u0647\u0627 \u0628\u062d\u0645\u0627\u0645 \u062e\u0627\u0635)',
      'design.specs.bathrooms': '\u0627\u0644\u062d\u0645\u0627\u0645\u0627\u062a',
      'design.specs.bathroomsVal': '5 + \u063a\u0631\u0641\u0629 \u0636\u064a\u0648\u0641',
      'design.specs.foundation': '\u0627\u0644\u0623\u0633\u0627\u0633',
      'design.specs.foundationVal': '\u0628\u0644\u0627\u0637\u0629 \u062e\u0631\u0633\u0627\u0646\u064a\u0629 \u0645\u0633\u0644\u062d\u0629',
      'design.specs.roofing': '\u0627\u0644\u0633\u0642\u0641',
      'design.specs.roofingVal': '\u0646\u0638\u0627\u0645 \u0633\u0637\u062d \u0623\u062e\u0636\u0631 (\u0645\u0645\u062a\u062f)',
      'design.specs.glazing': '\u0627\u0644\u0632\u062c\u0627\u062c',
      'design.specs.glazingVal': '\u0625\u0637\u0627\u0631\u0627\u062a \u0623\u0644\u0648\u0645\u0646\u064a\u0648\u0645 \u0645\u0632\u062f\u0648\u062c\u0629 \u062b\u0644\u0627\u062b\u064a\u0629 \u0627\u0644\u0639\u0632\u0644',
      'design.specs.hvac': 'HVAC',
      'design.specs.hvacVal': '\u0645\u0636\u062e\u0629 \u062d\u0631\u0627\u0631\u064a\u0629 VRV \u0645\u062a\u0639\u062f\u062f\u0629 \u0627\u0644\u0645\u0646\u0627\u0637\u0642',
      'design.specs.energy': '\u062a\u0635\u0646\u064a\u0641 \u0627\u0644\u0637\u0627\u0642\u0629',
      'design.specs.energyVal': 'A+ (18 \u0643\u064a\u0644\u0648\u0648\u0627\u0637/\u0645\u00b2/\u0633\u0646\u0629)',
      'design.specs.engineer': '\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0625\u0646\u0634\u0627\u0621\u0627\u062a',
      'design.specs.engineerVal': 'AKT II',
      'design.floorplanTitle': '\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u062e\u0637\u0637',
      'design.floorplanDesc': '\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u0623\u0631\u0636\u064a: 2,150 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u2014 \u063a\u0631\u0641\u0629 \u0645\u0639\u064a\u0634\u0629\u060c \u0645\u0637\u0628\u062e\u060c \u062f\u0631\u0627\u0633\u0629\u060c \u063a\u0631\u0641\u0629 \u0636\u064a\u0648\u0641<br>\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u0639\u0644\u0648\u064a: 1,700 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u2014 \u0627\u0644\u062c\u0646\u0627\u062d \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u060c \u063a\u0631\u0641\u062a\u064a \u0646\u0648\u0645\u060c \u0635\u0627\u0644\u0629 \u0639\u0627\u0626\u0644\u064a\u0629',
      'design.floorplan.ground': '\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u0623\u0631\u0636\u064a',
      'design.floorplan.groundVal': '2,150 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639',
      'design.floorplan.upper': '\u0627\u0644\u062f\u0648\u0631 \u0627\u0644\u0639\u0644\u0648\u064a',
      'design.floorplan.upperVal': '1,700 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639',
      'design.floorplan.garage': '\u0627\u0644\u0645\u0631\u0622\u0628',
      'design.floorplan.garageVal': '3 \u0633\u064a\u0627\u0631\u0627\u062a (620 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639)',
      'design.floorplan.terraces': '\u0627\u0644\u0637\u0631\u0642\u0627\u062a',
      'design.floorplan.terracesVal': '480 \u0642\u062f\u0645 \u0645\u0631\u0628\u0639 \u0625\u062c\u0645\u0627\u0644\u064a',
      'design.materialsTitle': '\u062c\u062f\u0648\u0644 \u0627\u0644\u0645\u0648\u0627\u062f',
      'design.materials.element': '\u0627\u0644\u0639\u0646\u0635\u0631',
      'design.materials.spec': '\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062a',
      'design.materials.supplier': '\u0627\u0644\u0645\u0648\u0631\u0651\u062f',
      'design.materials.flooring': '\u0627\u0644\u0623\u0631\u0636\u064a\u0627\u062a',
      'design.materials.flooringVal': '\u0628\u0644\u0648\u0637 \u0623\u0648\u0631\u0648\u0628\u064a \u0639\u0631\u064a\u0636 (\u0645\u0641\u0631\u0648\u0634)',
      'design.materials.flooringSup': 'Dinesen',
      'design.materials.counters': '\u0627\u0644\u0623\u0633\u0637\u062d',
      'design.materials.countersVal': '\u0631\u062e\u0627\u0645 \u0643\u0627\u0644\u0627\u0643\u0627\u062a\u0627 \u0628\u0648\u0631\u063a\u064a\u0646\u064a',
      'design.materials.countersSup': 'Antolini',
      'design.materials.windows': '\u0627\u0644\u0646\u0648\u0627\u0641\u0630',
      'design.materials.windowsVal': '\u0623\u0644\u0648\u0645\u0646\u064a\u0648\u0645 \u0645\u0642\u0637\u0648\u0639 \u062b\u0644\u0627\u062b\u064a \u0627\u0644\u0639\u0632\u0644 \u0627\u0644\u062d\u0631\u0627\u0631\u064a',
      'design.materials.windowsSup': 'Sch\u00fcco',
      'design.materials.lighting': '\u0627\u0644\u0625\u0636\u0627\u0621\u0629',
      'design.materials.lightingVal': 'LED \u063a\u0627\u064a\u0631 \u0645\u0631\u0626\u064a + \u0645\u0639\u0644\u0642 (\u0646\u0627\u0634\u0631\u0627\u062a \u0643\u0648\u0631\u064a\u0627\u0646)',
      'design.materials.lightingSup': 'Viabizzuno',
      'design.materials.sanitary': '\u0627\u0644\u0635\u062d\u064a\u0629',
      'design.materials.sanitaryVal': '\u0623\u062d\u0648\u0627\u0636 \u0647\u0646\u062f\u0633\u064a\u0629 \u0645\u0639\u0644\u0642\u0629',
      'design.materials.sanitarySup': 'Antonio Lupi',
      'design.sidebar.badge': '\u0639\u0635\u0631\u064a \u062d\u062f\u064a\u062b',
      'design.sidebar.title': '\u0641\u064a\u0644\u0627 \u0623\u0632\u0648\u0631',
      'design.sidebar.desc': '\u0645\u0646\u0632\u0644 \u0639\u0635\u0631\u064a \u0645\u062a\u0645\u064a\u0632 \u0639\u0644\u0649 \u0645\u0646\u062d\u062f\u0631\u0627\u062a \u0643\u0648\u0633\u062a\u0627 \u0628\u0631\u0627\u0641\u0627\u060c \u0645\u0635\u0645\u0645 \u0644\u062a\u0639\u0638\u064a\u0645 \u0625\u0637\u0644\u0627\u0644\u0627\u062a \u0627\u0644\u0645\u062d\u064a\u0637 \u0645\u0639 \u062a\u0642\u0644\u064a\u0644 \u0627\u0644\u0627\u0643\u062a\u0633\u0627\u0628 \u0627\u0644\u062d\u0631\u0627\u0631\u064a.',
      'design.sidebar.license': '\u0646\u0648\u0639 \u0627\u0644\u062a\u0631\u062e\u064a\u0635',
      'design.sidebar.licenseVal': '\u0645\u0648\u0642\u0639 \u0648\u0627\u062d\u062f',
      'design.sidebar.price': '\u0627\u0644\u0633\u0639\u0631',
      'design.sidebar.dwg': '\u0645\u0639 \u0645\u0644\u0641\u0627\u062a DWG',
      'design.sidebar.dwgVal': '+\u0662,\u0665\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'design.sidebar.delivery': '\u0627\u0644\u062a\u0633\u0644\u064a\u0645',
      'design.sidebar.deliveryVal': '\u062a\u0646\u0632\u064a\u0644 \u0641\u0648\u0631\u064a',
      'design.sidebar.purchase': '\u0634\u0631\u0627\u0621 \u0627\u0644\u0645\u062e\u0637\u0637',
      'design.sidebar.favorite': '\u062d\u0641\u0638 \u0641\u064a \u0627\u0644\u0645\u0641\u0636\u0644\u0629',
      'design.sidebar.designedBy': '\u062a\u0635\u0645\u064a\u0645',

      /* Wizard */
      'wizard.title': '<span class="gold-text">\u0637\u0644\u0628</span> \u062a\u0635\u0645\u064a\u0645 \u0645\u062e\u0635\u0635',
      'wizard.subtitle': '\u0623\u0643\u0645\u0644 \u0627\u0644\u0628\u0646\u0627\u0621 \u0627\u0644\u0645\u0643\u0648\u0651\u0646 \u0645\u0646 3 \u062e\u0637\u0648\u0627\u062a \u0623\u062f\u0646\u0627\u0647. \u0633\u064a\u0642\u0648\u0645 \u0643\u0628\u0627\u0631 \u0645\u0647\u0646\u062f\u0633\u064a\u0646\u0627 \u0628\u0645\u0631\u0627\u062c\u0639\u0629 \u0645\u0648\u062c\u0632\u0643 \u0648\u0627\u0644\u0631\u062f \u062e\u0644\u0627\u0644 48 \u0633\u0627\u0639\u0629.',
      'wizard.step1.title': '<span class="gold-text">\u0627\u0644\u062e\u0637\u0648\u0629 1:</span> \u0627\u0644\u0623\u0628\u0639\u0627\u062f \u0648\u0627\u0644\u0645\u0648\u0642\u0639',
      'wizard.step1.area': '\u0627\u0644\u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a\u0629 (\u0642\u062f\u0645 \u0645\u0631\u0628\u0639)',
      'wizard.step1.area1': '\u0623\u0642\u0644 \u0645\u0646 2,500',
      'wizard.step1.area2': '2,500 \u2013 5,000',
      'wizard.step1.area3': '5,000 \u2013 10,000',
      'wizard.step1.area4': '10,000+',
      'wizard.step1.bedrooms': '\u063a\u0631\u0641 \u0627\u0644\u0646\u0648\u0645',
      'wizard.step1.bathrooms': '\u0627\u0644\u062d\u0645\u0627\u0645\u0627\u062a',
      'wizard.step1.floors': '\u0639\u062f\u062f \u0627\u0644\u0637\u0648\u0627\u0628\u0642',
      'wizard.step1.floors1': '1 (\u062f\u0648\u0631 \u0648\u0627\u062d\u062f)',
      'wizard.step1.floors2': '2',
      'wizard.step1.floors3': '3',
      'wizard.step1.floors4': '4+',
      'wizard.step1.site': '\u0648\u0635\u0641 \u0627\u0644\u0645\u0648\u0642\u0639',
      'wizard.step1.sitePlaceholder': '\u0635\u0641 \u0642\u0637\u0639\u062a\u0643: \u0627\u0644\u062a\u0636\u0627\u0631\u064a\u0633\u060c \u0627\u0644\u0627\u062a\u062c\u0627\u0647\u060c \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0627\u062a\u060c \u0627\u0644\u0646\u0628\u0627\u062a\u0627\u062a \u0627\u0644\u0645\u0648\u062c\u0648\u062f\u0629...',
      'wizard.next': '\u0627\u0644\u062e\u0637\u0648\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629',
      'wizard.prev': '\u0627\u0644\u0633\u0627\u0628\u0642',
      'wizard.step2.title': '<span class="gold-text">\u0627\u0644\u062e\u0637\u0648\u0629 2:</span> \u0627\u0644\u0647\u064a\u0643\u0644 \u0648\u0627\u0644\u0646\u0645\u0637',
      'wizard.step2.style': '\u0627\u0644\u0646\u0645\u0637 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a',
      'wizard.step2.structure': '\u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0625\u0646\u0634\u0627\u0626\u064a',
      'wizard.step2.structure1': '\u062e\u0631\u0633\u0627\u0646\u0629 \u0645\u0633\u0644\u062d\u0629',
      'wizard.step2.structure2': '\u0647\u064a\u0643\u0644 \u0641\u0648\u0644\u0627\u0630\u064a',
      'wizard.step2.structure3': '\u062e\u0634\u0628 \u0645\u0635\u0644\u0651\u0628 \u0639\u0631\u0636\u064a',
      'wizard.step2.structure4': '\u0628\u0646\u0627\u0621',
      'wizard.step2.exterior': '\u0627\u0644\u062a\u0634\u0637\u064a\u0629 \u0627\u0644\u062e\u0627\u0631\u062c\u064a\u0629',
      'wizard.step2.exterior1': '\u062d\u062c\u0631 \u0648\u062c\u0628\u0635',
      'wizard.step2.exterior2': '\u062c\u062f\u0627\u0631 \u0633\u062a\u0627\u0626\u0631\u064a \u0632\u062c\u0627\u062c\u064a',
      'wizard.step2.exterior3': '\u0643\u0633\u0648\u0629 \u062e\u0634\u0628\u064a\u0629',
      'wizard.step2.exterior4': '\u0637\u0648\u0628 \u0648\u062a\u0631\u0627\u0643\u0648\u062a\u0627',
      'wizard.step2.roof': '\u0646\u0648\u0639 \u0627\u0644\u0633\u0642\u0641',
      'wizard.step2.roof1': '\u0645\u0633\u0637\u062d (\u0633\u0637\u062d \u0623\u062e\u0636\u0631)',
      'wizard.step2.roof2': '\u0645\u0627\u0626\u0644 (\u0628\u0644\u0627\u0637 \u0637\u064a\u0646\u064a)',
      'wizard.step2.roof3': '\u0623\u062d\u0627\u062f\u064a \u0627\u0644\u0645\u064a\u0644',
      'wizard.step2.roof4': '\u0641\u0631\u0627\u0634\u0629',
      'wizard.step2.requirements': '\u0645\u062a\u0637\u0644\u0628\u0627\u062a \u062e\u0627\u0635\u0629',
      'wizard.step2.requirementsPlaceholder': '\u0645\u0643\u062a\u0628 \u0645\u0646\u0632\u0644\u064a\u060c \u062c\u0646\u0627\u062d \u0636\u064a\u0648\u0641\u060c \u0642\u0628\u0648 \u0646\u0628\u064a\u0630\u060c \u0645\u0633\u0631\u062d \u0645\u0646\u0632\u0644\u064a...',
      'wizard.step3.title': '<span class="gold-text">\u0627\u0644\u062e\u0637\u0648\u0629 3:</span> \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643',
      'wizard.step3.name': '\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644',
      'wizard.step3.namePlaceholder': '\u062c\u0648\u0646 \u062f\u0648',
      'wizard.step3.email': '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      'wizard.step3.emailPlaceholder': 'john@example.com',
      'wizard.step3.phone': '\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641',
      'wizard.step3.phonePlaceholder': '+1 555 123 4567',
      'wizard.step3.country': '\u0627\u0644\u062f\u0648\u0644\u0629 / \u0627\u0644\u0645\u0646\u0637\u0642\u0629',
      'wizard.step3.timeline': '\u0627\u0644\u062c\u062f\u0648\u0644 \u0627\u0644\u0632\u0645\u0646\u064a',
      'wizard.step3.timeline1': '\u0641\u064a \u0623\u0633\u0631\u0639 \u0648\u0642\u062a (\u0639\u0627\u062c\u0644)',
      'wizard.step3.timeline2': '\u062e\u0644\u0627\u0644 3 \u2013 6 \u0623\u0634\u0647\u0631',
      'wizard.step3.timeline3': '6 \u2013 12 \u0634\u0647\u0631\u0627\u064b',
      'wizard.step3.timeline4': '\u0627\u0633\u062a\u0643\u0634\u0627\u0641 \u0623\u0641\u0643\u0627\u0631 (\u0628\u062f\u0648\u0646 \u062a\u0627\u0631\u064a\u062e \u0645\u062d\u062f\u062f)',
      'wizard.submit': '\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628',
      'wizard.success': '\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0628\u0646\u062c\u0627\u062d! \u0633\u064a\u062a\u0635\u0644 \u0628\u0643 \u0641\u0631\u064a\u0642\u0646\u0627 \u062e\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629.',

      /* Architects */
      'architectsPage.title': '<span class="gold-text">\u0627\u0644\u0645\u0647\u0646\u062f\u0633\u0648\u0646</span> \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a\u0648\u0646 \u0627\u0644\u0643\u0628\u0627\u0631',
      'architectsPage.subtitle': '\u0643\u0644 \u0645\u0634\u0631\u0648\u0639 \u0623\u0631\u0643 \u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u064a\u0642\u0648\u062f\u0647 \u0645\u0647\u0646\u062f\u0633 \u0645\u0639\u0645\u0627\u0631\u064a \u0645\u0639\u062a\u0645\u062f \u0644\u062f\u064a\u0647 15 \u0639\u0627\u0645\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0641\u064a \u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0645\u0633\u0627\u0643\u0646.',
      'architectsPage.card1.name': '\u0644\u064a\u0627\u0646\u062f\u0631\u0648 \u0643\u0648\u0633\u062a\u0627',
      'architectsPage.card1.role': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0631\u0626\u064a\u0633\u064a',
      'architectsPage.card1.bio': '\u0634\u0631\u064a\u0643 \u0633\u0627\u0628\u0642 \u0641\u064a Foster + Partners. \u0645\u062a\u062e\u0635\u0635 \u0641\u064a \u0627\u0644\u0641\u0644\u0644 \u0627\u0644\u0633\u0627\u062d\u0644\u064a\u0629 \u0627\u0644\u0645\u0639\u0627\u0635\u0631\u0629.',
      'architectsPage.card1.view': '\u0639\u0631\u0636 \u0627\u0644\u0645\u0644\u0641',
      'architectsPage.card2.name': '\u0635\u0648\u0641\u064a\u0627 \u062a\u0634\u064a\u0646',
      'architectsPage.card2.role': '\u0643\u0628\u064a\u0631 \u0627\u0644\u0645\u0635\u0645\u0645\u064a\u0646',
      'architectsPage.card2.bio': '\u062e\u0628\u064a\u0631\u0629 \u0641\u064a \u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0627\u0644\u0627\u0633\u062a\u0648\u0627\u0626\u064a\u0629 \u0627\u0644\u0628\u0633\u064a\u0637\u0629 \u0648\u0627\u0633\u062a\u0631\u0627\u062a\u064a\u062c\u064a\u0627\u062a \u0627\u0644\u062a\u0628\u0631\u064a\u062f \u0627\u0644\u0633\u0644\u0628\u064a.',
      'architectsPage.card2.view': '\u0639\u0631\u0636 \u0627\u0644\u0645\u0644\u0641',
      'architectsPage.card3.name': '\u0645\u0627\u0631\u0643\u0633 \u0648\u064a\u0628',
      'architectsPage.card3.role': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0623\u0648\u0644',
      'architectsPage.card3.bio': '\u0645\u0631\u0634\u062d \u0644\u062c\u0627\u0626\u0632\u0629 RIBA Stirling. \u0645\u0639\u0631\u0648\u0641 \u0628\u0623\u0634\u0643\u0627\u0644\u0647 \u0627\u0644\u062e\u0631\u0633\u0627\u0646\u064a\u0629 \u0627\u0644\u0646\u062d\u062a\u064a\u0629.',
      'architectsPage.card3.view': '\u0639\u0631\u0636 \u0627\u0644\u0645\u0644\u0641',

      /* Profile */
      'profile.title': '\u0644\u064a\u0627\u0646\u062f\u0631\u0648 \u0643\u0648\u0633\u062a\u0627',
      'profile.role': '\u0627\u0644\u0645\u0647\u0646\u062f\u0633 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a \u0627\u0644\u0631\u0626\u064a\u0633\u064a',
      'profile.book': '\u062d\u062c\u0632 \u0627\u0633\u062a\u0634\u0627\u0631\u0629',
      'profile.message': '\u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u0629',
      'profile.bioTitle': '\u0627\u0644\u0633\u064a\u0631\u0629 \u0627\u0644\u0630\u0627\u062a\u064a\u0629',
      'profile.bio1': '\u0644\u064a\u0627\u0646\u062f\u0631\u0648 \u0643\u0648\u0633\u062a\u0627 \u0645\u0647\u0646\u062f\u0633 \u0645\u0639\u0645\u0627\u0631\u064a \u0645\u0642\u064a\u0645 \u0641\u064a \u0628\u0631\u0634\u0644\u0648\u0646\u0629 \u0644\u062f\u064a\u0647 22 \u0639\u0627\u0645\u0627\u064b \u0645\u0646 \u0627\u0644\u062e\u0628\u0631\u0629.',
      'profile.bio2': '\u062a\u062a\u0645\u064a\u0632 \u0623\u0639\u0645\u0627\u0644\u0647 \u0628\u062d\u0633\u0627\u0633\u064a\u0629 \u0639\u0645\u064a\u0642\u0629 \u0644\u062a\u0636\u0627\u0631\u064a\u0633 \u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0627\u0644\u062d\u062c\u0631 \u0648\u0627\u0644\u062e\u0634\u0628.',
      'profile.featured': '\u0627\u0644\u062a\u0635\u0627\u0645\u064a\u0645 \u0627\u0644\u0645\u0645\u064a\u0632\u0629',
      'profile.awardsTitle': '\u0627\u0644\u062c\u0648\u0627\u0626\u0632 \u0648\u0627\u0644\u062a\u0643\u0631\u064a\u0645\u0627\u062a',
      'profile.awards1': '2023 \u062c\u0627\u0626\u0632\u0629 \u0623\u0631\u0643 \u062f\u064a\u0644\u064a \u0644\u0623\u0641\u0636\u0644 \u0645\u0628\u0646\u0649',
      'profile.awards2': '2022 \u062c\u0627\u0626\u0632\u0629 RIBA \u0627\u0644\u062f\u0648\u0644\u064a\u0629',
      'profile.awards3': '2021 \u062c\u0648\u0627\u0626\u0632 \u062f\u064a\u0632\u064a\u0646 \u2014 \u0627\u0644\u062f\u0627\u062e\u0644',
      'profile.awards4': '2020 \u062c\u0627\u0626\u0632\u0629 AR \u0627\u0644\u0646\u0627\u0634\u0626\u0629',
      'profile.regionsTitle': '\u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0646\u0634\u0637\u0629',
      'profile.regions1': '\u062c\u0646\u0648\u0628 \u0623\u0648\u0631\u0648\u0628\u0627',
      'profile.regions2': '\u0627\u0644\u0634\u0631\u0642 \u0627\u0644\u0623\u0648\u0633\u0637',
      'profile.regions3': '\u0623\u0645\u0631\u064a\u0643\u0627 \u0627\u0644\u0644\u0627\u062a\u064a\u0646\u064a\u0629',
      'profile.regions4': '\u062c\u0646\u0648\u0628 \u0634\u0631\u0642 \u0622\u0633\u064a\u0627',

      /* Pricing */
      'pricing.title': '<span class="gold-text">\u0623\u0633\u0639\u0627\u0631</span> \u0634\u0641\u0627\u0641\u0629',
      'pricing.subtitle': '\u0627\u062e\u062a\u0631 \u0628\u064a\u0646 \u062a\u0631\u062e\u064a\u0635 \u0645\u0648\u0642\u0639 \u0648\u0627\u062d\u062f \u0623\u0648 \u062d\u0632\u0645\u0629 \u0645\u0644\u0641\u0627\u062a AutoCAD DWG \u063a\u064a\u0631 \u0645\u062d\u062f\u0648\u062f\u0629.',
      'pricing.monthly': '\u0634\u0647\u0631\u064a',
      'pricing.annual': '\u0633\u0646\u0648\u064a',
      'pricing.save': '\u062a\u0648\u0641\u0631 20%',
      'pricing.single.title': '\u0645\u0648\u0642\u0639 \u0648\u0627\u062d\u062f',
      'pricing.single.desc': '\u0645\u062b\u0627\u0644\u064a \u0644\u0628\u0646\u0627\u0621 \u0633\u0643\u0646\u064a \u0648\u0627\u062d\u062f',
      'pricing.single.price': '\u0663,\u0662\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'pricing.single.priceYearly': '\u0662,\u0665\u0666\u0660 \u062f\u0648\u0644\u0627\u0631',
      'pricing.single.per': '/\u0645\u0634\u0631\u0648\u0639',
      'pricing.single.feature1': '\u0645\u062c\u0645\u0648\u0639\u0629 \u0643\u0627\u0645\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u062e\u0637\u0637\u0627\u062a (PDF)',
      'pricing.single.feature2': '\u0645\u0648\u0627\u0635\u0641\u0627\u062a \u0627\u0644\u0645\u0648\u0627\u062f',
      'pricing.single.feature3': '\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0625\u0646\u0634\u0627\u0626\u064a \u0648\u0627\u062d\u062f',
      'pricing.single.feature4': '\u062d\u0633\u0627\u0628\u0627\u062a \u0625\u0646\u0634\u0627\u0626\u064a\u0629',
      'pricing.single.feature5': '\u062f\u0639\u0645 \u0628\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      'pricing.single.no1': '\u0645\u0644\u0641\u0627\u062a AutoCAD DWG',
      'pricing.single.no2': '\u062a\u0631\u062e\u064a\u0635 \u0645\u062a\u0639\u062f\u062f \u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639',
      'pricing.single.cta': '\u062a\u0635\u0641\u062d \u0627\u0644\u062e\u0637\u0637',
      'pricing.unlimited.title': 'DWG \u063a\u064a\u0631 \u0645\u062d\u062f\u0648\u062f',
      'pricing.unlimited.desc': '\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u062a\u062c\u0627\u0631\u064a \u0643\u0627\u0645\u0644',
      'pricing.unlimited.price': '\u0668,\u0669\u0660\u0660 \u062f\u0648\u0644\u0627\u0631',
      'pricing.unlimited.priceYearly': '\u0667,\u0661\u0662\u0660 \u062f\u0648\u0644\u0627\u0631',
      'pricing.unlimited.per': '/\u0645\u0634\u0631\u0648\u0639',
      'pricing.unlimited.feature1': '\u062c\u0645\u064a\u0639 \u0645\u062e\u0637\u0637\u0627\u062a PDF',
      'pricing.unlimited.feature2': '\u0645\u0644\u0641\u0627\u062a AutoCAD DWG \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062a\u062d\u0631\u064a\u0631',
      'pricing.unlimited.feature3': '\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0625\u0646\u0634\u0627\u0626\u064a \u063a\u064a\u0631 \u0645\u062d\u062f\u0648\u062f',
      'pricing.unlimited.feature4': '\u062d\u0633\u0627\u0628\u0627\u062a \u0625\u0646\u0634\u0627\u0626\u064a\u0629',
      'pricing.unlimited.feature5': '\u062f\u0639\u0645 \u0623\u0648\u0644\u0648\u064a',
      'pricing.unlimited.feature6': '\u0646\u0645\u0648\u0630\u062c \u062b\u0644\u0627\u062b\u064a \u0627\u0644\u0623\u0628\u0639\u0627\u062f',
      'pricing.unlimited.feature7': '\u062d\u0642\u0648\u0642 \u062a\u062c\u0627\u0631\u064a\u0629',
      'pricing.unlimited.cta': '\u0627\u062d\u0635\u0644 \u0639\u0644\u0649 \u062d\u0632\u0645\u0629',
      'pricing.custom.title': '\u062a\u0635\u0645\u064a\u0645 \u0645\u062e\u0635\u0635',
      'pricing.custom.desc': '\u0639\u0645\u0627\u0631\u0629 \u0645\u0641\u0635\u0644\u0629 \u0645\u0646 \u0627\u0644\u0635\u0641\u0631',
      'pricing.custom.price': '\u0645\u0646 18\u066b \u062f\u0648\u0644\u0627\u0631',
      'pricing.custom.priceYearly': '\u0645\u0646 15\u066b \u062f\u0648\u0644\u0627\u0631',
      'pricing.custom.per': '/\u0645\u0634\u0631\u0648\u0639',
      'pricing.custom.feature1': '\u0645\u0647\u0646\u062f\u0633 \u0645\u0639\u0645\u0627\u0631\u064a \u0645\u062e\u0635\u0635',
      'pricing.custom.feature2': '\u062f\u0631\u0627\u0633\u0629 \u062c\u062f\u0648\u0649',
      'pricing.custom.feature3': '\u0645\u0646 \u0627\u0644\u0645\u0641\u0647\u0648\u0645 \u0625\u0644\u0649 \u0627\u0644\u062a\u0646\u0641\u064a\u0630',
      'pricing.custom.feature4': '\u062a\u0633\u0644\u064a\u0645 DWG + BIM',
      'pricing.custom.feature5': '\u062a\u0639\u062f\u064a\u0644\u0627\u062a \u063a\u064a\u0631 \u0645\u062d\u062f\u0648\u062f\u0629',
      'pricing.custom.feature6': '\u0632\u064a\u0627\u0631\u0629 \u0645\u0648\u0642\u0639',
      'pricing.custom.feature7': '\u0645\u0633\u0627\u0639\u062f\u0629 \u0641\u064a \u0627\u0644\u062a\u0631\u0627\u062e\u064a\u0635',
      'pricing.custom.cta': '\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631',
      'pricing.popular': '\u0627\u0644\u0623\u0643\u062b\u0631 \u0634\u0639\u0628\u064a\u0629',

      /* Dashboard */
      'dashboard.title': '<span class="gold-text">\u0644\u0648\u062d\u0629</span> \u0627\u0644\u062a\u062d\u0643\u0645',
      'dashboard.subtitle': '\u0645\u0631\u062d\u0628\u0627\u064b \u064a\u0627 \u062c\u064a\u0645\u0632. \u0623\u062f\u0631 \u0645\u062e\u0637\u0637\u0627\u062a\u0643 \u0627\u0644\u0645\u0634\u062a\u0631\u0627\u0629 \u0648\u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u0648\u0645\u0634\u0627\u0631\u064a\u0639\u0643.',
      'dashboard.browseStore': '\u062a\u0635\u0641\u062d \u0627\u0644\u0645\u062a\u062c\u0631',
      'dashboard.stat1': '\u0627\u0644\u062e\u0637\u0637 \u0627\u0644\u0645\u0634\u062a\u0631\u0627\u0629',
      'dashboard.stat2': '\u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639 \u0627\u0644\u0646\u0634\u0637\u0629',
      'dashboard.stat3': '\u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u0627\u0644\u0645\u0639\u0644\u0642\u0629',
      'dashboard.stat4': '\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u062a\u0646\u0632\u064a\u0644\u0627\u062a',
      'dashboard.blueprints': '\u0645\u062e\u0637\u0637\u0627\u062a\u064a',
      'dashboard.table.design': '\u0627\u0644\u062a\u0635\u0645\u064a\u0645',
      'dashboard.table.license': '\u0627\u0644\u062a\u0631\u062e\u064a\u0635',
      'dashboard.table.purchased': '\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0634\u0631\u0627\u0621',
      'dashboard.table.status': '\u0627\u0644\u062d\u0627\u0644\u0629',
      'dashboard.table.action': '\u0625\u062c\u0631\u0627\u0621',
      'dashboard.table.download': '\u062a\u0646\u0632\u064a\u0644 ZIP',
      'dashboard.table.active': '\u0646\u0634\u0637',
      'dashboard.table.inProgress': '\u0642\u064a\u062f \u0627\u0644\u062a\u0646\u0641\u064a\u0630',
      'dashboard.invoices': '\u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u0627\u0644\u0623\u062e\u064a\u0631\u0629',
      'dashboard.projectStatus': '\u062d\u0627\u0644\u0629 \u0627\u0644\u0645\u0634\u0631\u0648\u0639',
      'dashboard.popup.title': '\u0627\u0644\u062a\u0646\u0632\u064a\u0644 \u062c\u0627\u0647\u0632',
      'dashboard.popup.desc': '\u064a\u062d\u062a\u0648\u064a \u0645\u0644\u0641 ZIP \u0639\u0644\u0649 \u062c\u0645\u064a\u0639 \u0645\u062e\u0637\u0637\u0627\u062a PDF \u0648\u062c\u062f\u0627\u0648\u0644 \u0627\u0644\u0645\u0648\u0627\u062f.',
      'dashboard.popup.download': '\u062a\u0646\u0632\u064a\u0644 (24 MB)',
      'dashboard.popup.close': '\u0625\u063a\u0644\u0627\u0642',

      /* Blog */
      'blog.title': '<span class="gold-text">\u0645\u062f\u0648\u0646\u0629</span> \u0623\u0631\u0643 \u0627\u0633\u062a\u0648\u062f\u064a\u0648',
      'blog.subtitle': '\u0642\u064a\u0627\u062f\u0629 \u0641\u0643\u0631\u064a\u0629 \u0641\u064a \u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0627\u0644\u0633\u0643\u0646\u064a\u0629 \u0627\u0644\u0641\u0627\u062e\u0631\u0629.',
      'blog.loadMore': '\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f',

      /* Login */
      'login.title': '\u0645\u0631\u062d\u0628\u0627\u064b \u0645\u0631\u0629 \u0623\u062e\u0631\u0649',
      'login.subtitle': '\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644\u0643 \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0645\u062e\u0637\u0637\u0627\u062a\u0643.',
      'login.google': '\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0648\u0627\u0633\u0637\u0629 Google',
      'login.apple': '\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0648\u0627\u0633\u0637\u0629 Apple',
      'login.or': '\u0623\u0648 \u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      'login.email': '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      'login.emailPlaceholder': 'james@example.com',
      'login.password': '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
      'login.passwordPlaceholder': '\u0623\u062f\u062e\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
      'login.remember': '\u062a\u0630\u0643\u0631\u0646\u064a',
      'login.forgot': '\u0646\u0633\u064a\u062a \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061f',
      'login.submit': '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',
      'login.noAccount': '\u0644\u064a\u0633 \u0644\u062f\u064a\u0643 \u062d\u0633\u0627\u0628\u061f',
      'login.registerLink': '\u0627\u0634\u062a\u0631\u0643 \u0647\u0646\u0627',

      /* Register */
      'register.title': '\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628',
      'register.subtitle': '\u0627\u0646\u0636\u0645 \u0625\u0644\u0649 \u0623\u0631\u0643 \u0627\u0633\u062a\u0648\u062f\u064a\u0648 \u0644\u0627\u0633\u062a\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u062e\u0637\u0637\u0627\u062a.',
      'register.google': '\u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643 \u0628\u0648\u0627\u0633\u0637\u0629 Google',
      'register.apple': '\u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643 \u0628\u0648\u0627\u0633\u0637\u0629 Apple',
      'register.or': '\u0623\u0648 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643 \u0628\u0627\u0644\u0628\u0631\u064a\u062f',
      'register.name': '\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644',
      'register.namePlaceholder': '\u062c\u064a\u0645\u0632 \u0645\u064a\u0644\u0631',
      'register.email': '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      'register.emailPlaceholder': 'james@example.com',
      'register.password': '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
      'register.passwordPlaceholder': '\u0623\u0646\u0634\u0626 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0642\u0648\u064a\u0629',
      'register.confirm': '\u062a\u0623\u0643\u064a\u062f \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
      'register.confirmPlaceholder': '\u0623\u0639\u062f \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
      'register.agree': '\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649',
      'register.terms': '\u0634\u0631\u0648\u0637 \u0627\u0644\u062e\u062f\u0645\u0629',
      'register.privacy': '\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',
      'register.submit': '\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628',
      'register.hasAccount': '\u0644\u062f\u064a\u0643 \u062d\u0633\u0627\u0628 \u0628\u0627\u0644\u0641\u0639\u0644\u061f',
      'register.signIn': '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644'
    }
  };

  // ============================================================
  // 0b. LANGUAGE / I18N ENGINE
  // ============================================================
  var currentLang = localStorage.getItem('arcstudio-lang') || 'en';

  function applyLanguage(lang) {
    var dict = translations[lang];
    if (!dict) return;
    currentLang = lang;
    localStorage.setItem('arcstudio-lang', lang);

    // Update all data-i18n elements
    var els = document.querySelectorAll('[data-i18n]');
    els.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var text = dict[key];
      if (text !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
          if (el.placeholder !== undefined) {
            el.placeholder = text;
          }
        } else if (el.tagName === 'OPTION') {
          el.textContent = text;
        } else {
          el.innerHTML = text;
        }
      }
    });

    // Update placeholders specifically
    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var text = dict[key];
      if (text !== undefined) {
        el.placeholder = text;
      }
    });

    // Update ALL lang toggle buttons
    var langBtns = document.querySelectorAll('.lang-toggle');
    langBtns.forEach(function (btn) {
      btn.textContent = lang === 'ar' ? dict['lang.en'] : dict['lang.ar'];
    });

    // Update HTML dir and lang
    var html = document.documentElement;
    if (lang === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', 'en');
    }

    // Re-run active nav detection (needed after text swap)
    if (window.initActiveNav) {
      window.initActiveNav();
    } else {
      // inline version
      var page = window.location.pathname.split('/').pop() || 'index.html';
      var links = document.querySelectorAll('.arc-nav a');
      links.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === page) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  function initLanguageToggle() {
    var toggles = document.querySelectorAll('.lang-toggle');
    if (!toggles.length) return;

    applyLanguage(currentLang);

    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var newLang = currentLang === 'en' ? 'ar' : 'en';
        applyLanguage(newLang);
      });
    });
  }

  // ============================================================
  // 1. DARK MODE TOGGLE
  // ============================================================
  function initThemeToggle() {
    var toggles = document.querySelectorAll('.theme-toggle');
    var html = document.documentElement;
    var stored = localStorage.getItem('arcstudio-theme');

    var isDark = stored === 'dark';
    if (isDark) html.classList.add('dark');
    else html.classList.remove('dark');

    // Sync all toggle icons with current state
    function syncIcons(dark) {
      toggles.forEach(function (t) {
        var icon = t.querySelector('i');
        if (icon) icon.className = dark ? 'fas fa-sun text-amber-400' : 'fas fa-moon';
      });
    }
    syncIcons(isDark);

    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var nowDark = html.classList.toggle('dark');
        localStorage.setItem('arcstudio-theme', nowDark ? 'dark' : 'light');
        syncIcons(nowDark);
      });
    });
  }

  // ============================================================
  // 2. ACTIVE NAV LINK DETECTION
  // ============================================================
  function initActiveNav() {
    var page = window.location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.arc-nav a');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === page) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // ============================================================
  // 3. MOBILE HAMBURGER MENU
  // ============================================================
  function initMobileMenu() {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('arcNav');
    if (hamburger && nav) {
      hamburger.addEventListener('click', function () {
        nav.classList.toggle('open');
      });
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
          nav.classList.remove('open');
        }
      });
    }
  }

  // ============================================================
  // 4. BACK BUTTON
  // ============================================================
  function initBackButton() {
    var backBtns = document.querySelectorAll('.back-btn');
    backBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        window.history.back();
      });
    });
  }

  // ============================================================
  // 5. CROSS-PAGE QUERY FILTER
  // ============================================================
  function initCrossPageFilter() {
    var params = new URLSearchParams(window.location.search);
    var style = params.get('style');
    var size = params.get('size');
    var rooms = params.get('rooms');
    if (!style && !size && !rooms) return;
    var cards = document.querySelectorAll('.portfolio-card');
    if (!cards.length) return;
    cards.forEach(function (card) {
      var cardStyle = card.getAttribute('data-style') || '';
      var cardSize = card.getAttribute('data-size') || '';
      var cardRooms = card.getAttribute('data-rooms') || '';
      var match = true;
      if (style && cardStyle !== style) match = false;
      if (size && cardSize !== size) match = false;
      if (rooms && cardRooms !== rooms) match = false;
      card.style.display = match ? 'block' : 'none';
    });
    if (style) {
      var styleBtn = document.querySelector('.portfolio-filter-btn[data-filter="' + style + '"]');
      if (styleBtn) styleBtn.classList.add('active');
    }
  }

  // ============================================================
  // 6. PORTFOLIO FILTER BUTTONS
  // ============================================================
  function initPortfolioFilters() {
    var filterBtns = document.querySelectorAll('.portfolio-filter-btn');
    var cards = document.querySelectorAll('.portfolio-card');
    if (!filterBtns.length || !cards.length) return;
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        cards.forEach(function (card) {
          if (filter === 'all') {
            card.style.display = 'block';
          } else {
            var cardStyle = card.getAttribute('data-style') || '';
            card.style.display = cardStyle === filter ? 'block' : 'none';
          }
        });
      });
    });
  }

  // ============================================================
  // 7. DESIGN TABS
  // ============================================================
  function initDesignTabs() {
    var tabs = document.querySelectorAll('.design-tab');
    var panels = document.querySelectorAll('.design-panel');
    if (!tabs.length || !panels.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var target = tab.getAttribute('data-tab');
        panels.forEach(function (p) {
          p.classList.toggle('hidden', p.id !== target);
        });
      });
    });
  }

  // ============================================================
  // 8. WIZARD
  // ============================================================
  function initWizard() {
    var steps = document.querySelectorAll('.wizard-step');
    var dots = document.querySelectorAll('.wizard-dot');
    var lines = document.querySelectorAll('.wizard-line');
    var nextBtns = document.querySelectorAll('.wizard-next');
    var prevBtns = document.querySelectorAll('.wizard-prev');
    var form = document.getElementById('wizardForm');
    if (!steps.length) return;
    var currentStep = 0;
    function updateWizard() {
      steps.forEach(function (s, i) { s.classList.toggle('active', i === currentStep); });
      dots.forEach(function (d, i) {
        d.classList.remove('active', 'completed');
        if (i === currentStep) d.classList.add('active');
        else if (i < currentStep) d.classList.add('completed');
      });
      lines.forEach(function (l, i) { l.classList.toggle('completed', i < currentStep); });
    }
    nextBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (currentStep < steps.length - 1) { currentStep++; updateWizard(); }
      });
    });
    prevBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (currentStep > 0) { currentStep--; updateWizard(); }
      });
    });
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var dict = translations[currentLang];
        alert(dict && dict['wizard.success'] ? dict['wizard.success'] : 'Your design request has been submitted successfully!');
      });
    }
  }

  // ============================================================
  // 9. DOWNLOAD POPUP
  // ============================================================
  function initDownloadPopups() {
    var downloadBtns = document.querySelectorAll('.download-trigger');
    var popup = document.getElementById('downloadPopup');
    var closeBtns = document.querySelectorAll('.popup-close');
    if (!downloadBtns.length || !popup) return;
    downloadBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); popup.classList.add('open'); });
    });
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () { popup.classList.remove('open'); });
    });
    popup.addEventListener('click', function (e) { if (e.target === popup) { popup.classList.remove('open'); } });
  }

  // ============================================================
  // 10. PRICING TOGGLE
  // ============================================================
  function initPricingToggle() {
    var toggle = document.getElementById('pricingToggle');
    var monthly = document.querySelectorAll('.pricing-monthly');
    var yearly = document.querySelectorAll('.pricing-yearly');
    if (!toggle) return;
    toggle.addEventListener('change', function () {
      var isYearly = toggle.checked;
      monthly.forEach(function (el) { el.style.display = isYearly ? 'none' : 'block'; });
      yearly.forEach(function (el) { el.style.display = isYearly ? 'block' : 'none'; });
    });
  }

  // ============================================================
  // 11. HOME SEARCH FORM
  // ============================================================
  function initHomeSearch() {
    var searchForm = document.getElementById('homeSearchForm');
    if (!searchForm) return;
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var style = document.getElementById('searchStyle') ? document.getElementById('searchStyle').value : '';
      var size = document.getElementById('searchSize') ? document.getElementById('searchSize').value : '';
      var rooms = document.getElementById('searchRooms') ? document.getElementById('searchRooms').value : '';
      var params = new URLSearchParams();
      if (style) params.set('style', style);
      if (size) params.set('size', size);
      if (rooms) params.set('rooms', rooms);
      var qs = params.toString();
      window.location.href = 'portfolio.html' + (qs ? '?' + qs : '');
    });
  }

  // ============================================================
  // INIT
  // ============================================================
  function init() {
    initLanguageToggle();
    initThemeToggle();
    initActiveNav();
    initMobileMenu();
    initBackButton();
    initCrossPageFilter();
    initPortfolioFilters();
    initDesignTabs();
    initWizard();
    initDownloadPopups();
    initPricingToggle();
    initHomeSearch();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
