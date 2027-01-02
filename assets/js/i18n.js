/* ============================================================================
   Sri Karanbagh Mallanna Swamy Devasthanam — Complete Telugu Localization
   Switches EVERY visible string, heading, paragraph, link, table cell, label,
   placeholder, select option, banner, ticker, footer & receipt to Telugu only.
   ============================================================================ */

(function () {
  'use strict';

  /* ---------- Exact Page <title> Translations ---------- */
  const TITLE_MAP = {
    'Sri Sri Sri Mallikarjuna Swamy Devalayamu | Sri Karanbagh Mallanna Swamy, Hyderabad':
      'శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము | శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి, హైదరాబాద్',
    'Sri Karanbagh Mallanna Swamy Devasthanam | Hyderabad, Telangana':
      'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం | హైదరాబాద్, తెలంగాణ',
    'About Temple & History | Sri Karanbagh Mallanna Swamy Devasthanam':
      'దేవాలయ చరిత్ర & ప్రాశస్త్యం | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Temple Timings & Festivals | Sri Karanbagh Mallanna Swamy Devasthanam':
      'దర్శన సమయాలు & పండుగలు | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Sevas & Pujas | Sri Karanbagh Mallanna Swamy Devasthanam':
      'సేవలు & పూజలు | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Online Seva Bookings | Sri Karanbagh Mallanna Swamy Devasthanam':
      'ఆన్‌లైన్ సేవా బుకింగ్ | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'E-Hundi & Annadanam Donations | Sri Karanbagh Mallanna Swamy Devasthanam':
      'ఈ-హుండీ & అన్నదాన విరాళాలు | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Photo Gallery | Sri Karanbagh Mallanna Swamy Devasthanam':
      'చిత్రమాలిక | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Trust Board & Committee | Sri Karanbagh Mallanna Swamy Devasthanam':
      'ధర్మకర్తల మండలి & కమిటీ | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Notifications & Announcements | Sri Karanbagh Mallanna Swamy Devasthanam':
      'దేవస్థాన ప్రకటనలు | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Contact Us & How to Reach | Sri Karanbagh Mallanna Swamy Devasthanam':
      'సంప్రదించండి & మార్గదర్శనం | శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
  };

  /* ---------- Exact Text-Node Map (normalized whitespace) ---------- */
  const TEXT_MAP = {
    /* Official 2027 PDF Brochure Strings */
    'Endowments Department · Government of Telangana': 'దేవాదాయ ధర్మాదాయ శాఖ - తెలంగాణ రాష్ట్రము',
    'Sri Sri Sri Mallikarjuna Swamy Devalayamu (Karanbagh Mallanna)': 'శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము (శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి)',
    'Asmangadh Current Office Road, Karanbagh, Saidabad, Hyderabad – 500 059': 'అస్మాన్‌ఘడ్ కరెంట్ ఆఫీస్ రోడ్, కరణ్‌బాగ్, సైదాబాద్, హైదరాబాద్ - 500 059',
    '400+ Year Puttamatti Heritage': '400 సం||ల పుట్టమట్టి వారసత్వం',
    '🔱 Official 2027 Invitation · Endowments Dept': '🔱 అధికారిక 2027 ఆహ్వాన పత్రిక · దేవాదాయ శాఖ',
    'Sri Karanbagh Mallanna Swamy Kalyana Mahotsavam': 'శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి కళ్యాణ మహోత్సవము',
    '11-01-2027 Monday · 10:00 AM · Celestial Wedding': 'తేదీ 11-01-2027 సోమవారము · ఉ. 10-00 గం||లకు · మల్లన్న కళ్యాణము',
    'Sri Balijamedaladevi, Sri Gollaketamma Sametha Sri Mallanna Swamy Kalyanam & Grand Jatara (10-01-2027 to 12-01-2027) at Asmangadh Current Office Road, Saidabad, Hyderabad.':
      'అస్మాన్‌ఘడ్ కరెంట్ ఆఫీస్ రోడ్, కరణ్‌బాగ్, సైదాబాద్, హైదరాబాద్ నందు శ్రీ బలిజమేడలాదేవి, శ్రీ గొల్లకేతమ్మ సమేత శ్రీ మల్లన్నస్వామి కళ్యాణ మహోత్సవము మరియు జాతర (10-01-2027 నుండి 12-01-2027 వరకు).',
    'View 3-Day Schedule': '3 రోజుల కార్యక్రమం చూడండి',
    'Download PDF Invitation': 'PDF ఆహ్వాన పత్రిక డౌన్‌లోడ్',
    '✨ Over 400 Years Ancient Heritage': '✨ 400 సం||ల పైబడిన పురాతన ఆలయం',
    'Sri Sri Sri Mallikarjuna Swamy Devalayamu': 'శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము',
    'Manifested in Sacred Puttamatti (Anthill Clay)': 'పవిత్ర పుట్టమట్టితో వెలసిన శ్రీ మల్లన్నస్వామి',
    'Like the famed shrines of Komuravelli and Ainavolu, Lord Mallanna Swamy manifested in anthill clay at Karanbagh, Saidabad, fulfilling devotees\' heartfelt prayers for generations.':
      'కొమరవెల్లి మరియు ఐనవోలు గ్రామములలో వెలసియున్న స్వామివారి లాగే మన సైదాబాద్ కరణ్‌బాగ్‌లో పుట్టమట్టితో వెలసిన శ్రీ మల్లన్నస్వామి భక్తుల యొక్క కోర్కెలను తీర్చుచున్నారు.',
    'Read Temple History': 'దేవాలయ చరిత్ర చదవండి',
    '🔥 Pushya Shukla Tadiya to Chaviti': '🔥 పుష్యమాస శుద్ధ తదియ నుండి చవితి వరకు',
    '3-Day Grand Jatara Celebrations (10–12 Jan 2027)': '3 రోజుల మహా జాతర ఉత్సవాలు (10–12 జనవరి 2027)',
    'Gangateppa · Agnigundalu · Golusu Tempadam · Bonams': 'గంగతెప్ప · అగ్నిగుండాలు · గొలుసు తెంపడం · బోనాలు',
    'Join Dishti Kumbham, Rudrabhishekam, Kotnam, Grand Annadanam (1:00 PM), Oggu Pujaris & Shiva Shaktis felicitation, and Paralu, Bonams & Padi Biyyam for Ammavarlu.':
      'దిష్టి కుంభము, రుద్రాభిషేకము, కొట్నం, మహా అన్నదానం (మ. 1:00), ఒగ్గు పూజారులకు, శివశక్తులకు సన్మానం మరియు అమ్మవార్లకు పరాలు, బోనాలు, పడిబియ్యం పోయటం కార్యక్రమాలలో పాల్గొనండి.',
    'Full Event Timings': 'పూర్తి ఉత్సవ సమయాలు',
    '🪔 Bhogi to Ugadi · 3 Months Special': '🪔 భోగి నుండి ఉగాది వరకు · 3 నెలల విశేషం',
    'Sri Mallikarjuna Swamy Nityarchana': 'శ్రీ మల్లిఖార్జున స్వామి నిత్యార్చన',
    '10-01-2027 to 07-04-2027 · Daily 6:00 AM · ₹501/- Only': '10-01-2027 నుండి 07-04-2027 వరకు · ఉ. 6:00 గం||లకు · రూ. 501-00 మాత్రమే',
    'Gotra-Nama Nityarchana is performed every morning at 6:00 AM for 3 months, plus special pujas every Sunday from Sankranti to Ugadi. Pay at the temple counter and collect an official receipt.':
      'జాతర 3 నెలలు ప్రతిరోజూ ఉ|| 6.00 గం||లకు ప్రాతఃకాల పూజలో గోత్రనామములతో నిత్యార్చన మరియు సంక్రాంతి నుండి ఉగాది వరకు ప్రతి ఆదివారము ప్రత్యేక పూజా కార్యక్రమములు జరుపబడును.',
    'Register Nityarchana': 'నిత్యార్చన నమోదు చేయండి',
    'Official Bank Details': 'అధికారిక బ్యాంకు వివరాలు',
    '2027 Sri Karanbagh Mallanna Swamy Kalyana Mahotsavam on Monday 11-01-2027 at 10:00 AM · Grand Annadanam at 1:00 PM.':
      '2027 శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి కళ్యాణ మహోత్సవము: తేదీ 11-01-2027 సోమవారము ఉ. 10-00 గం||లకు · మధ్యాహ్నం 1.00 గం||లకు అన్నదాన కార్యక్రమం.',
    '3-Month Jatara Nityarchana (10-01-2027 to 07-04-2027, Bhogi to Ugadi): Daily 6:00 AM Gotra-Nama Puja — ₹501/- only at Temple Counter.':
      'జాతర 3 నెలలు (10-01-2027 నుండి 07-04-2027 వరకు, భోగి నుండి ఉగాది వరకు) శ్రీ మల్లిఖార్జున స్వామి నిత్యార్చన: ఉ. 6.00 గం||లకు — రుసుము రూ. 501-00 మాత్రమే.',
    'Special Pujas every Sunday from Sankranti to Ugadi · Executive Officer V.S.V. Satyanarayana (Cell: 8341155549) · WhatsApp: 9652775341.':
      'సంక్రాంతి నుండి ఉగాది వరకు ప్రతి ఆదివారము ప్రత్యేక పూజలు · కార్యనిర్వహణాధికారి వి.ఎస్.వి. సత్యనారాయణ (సెల్: 8341155549) · వాట్సాప్: 9652775341.',
    'Important: Please offer cash or kind donations only at the temple counter and obtain an official receipt. Canara Bank A/c: 2818101007224.':
      'ముఖ్యగమనిక: భక్తులు విరాళం వస్తురూపేణా, ధన రూపేణా గాని శ్రీ మల్లిఖార్జున స్వామి దేవాలయములో మాత్రమే ఇచ్చి రసీదు పొందగలరు. కెనరా బ్యాంకు ఖాతా: 2818101007224.',
    '2027 Kalyana Mahotsavam & Jatara Schedule': '2027 కళ్యాణ మహోత్సవము & జాతర కార్యక్రమములు',
    'Swasti Sri Chandramana Sri Parabhava Nama Samvatsara · Pushya Shukla Tadiya (10-01-2027) to Pushya Shukla Chaviti (12-01-2027)':
      'స్వస్తిశ్రీ చాంద్రమాన శ్రీపరాభవ నామ సంవత్సర పుష్యమాస శుద్ధ తదియ ఆదివారము 10-01-2027 నుండి పుష్య శుద్ధ చవితి మంగళవారము 12-01-2027 వరకు',
    'Sunday · Day 1': 'ఆదివారము · మొదటి రోజు',
    'Monday · Main Kalyanam Day': 'సోమవారము · కళ్యాణ మహోత్సవ దినం',
    'Tuesday · Day 3': 'మంగళవారము · మూడవ రోజు',
    '🪔 Sri Mallikarjuna Swamy Nityarchana (Bhogi to Ugadi)': '🪔 శ్రీ మల్లిఖార్జున స్వామి నిత్యార్చన (భోగి నుండి ఉగాది వరకు)',
    'Register Nityarchana (₹501)': 'నిత్యార్చన నమోదు (₹501)',
    'View Official Canara Bank Details': 'అధికారిక కెనరా బ్యాంకు వివరాలు',
    '📄 Official 2027 Jatara Invitation Brochure (PDF)': '📄 అధికారిక 2027 జాతర ఆహ్వాన పత్రిక (PDF)',
    'Open / Download Full PDF': 'పూర్తి PDF తెరవండి / డౌన్‌లోడ్ చేయండి',
    'Nityarchana (₹501)': 'నిత్యార్చన (₹501)',
    '10-01-2027 to 07-04-2027 · 6:00 AM': '10-01-2027 నుండి 07-04-2027 · ఉ. 6:00',
    '11-01-2027 Monday · 10:00 AM': '11-01-2027 సోమవారం · ఉ. 10:00',
    '11-01-2027 · 1:00 PM & Festivals': '11-01-2027 · మ. 1:00 & పండుగలు',
    'Canara Bank Official Account': 'కెనరా బ్యాంకు అధికారిక ఖాతా',
    'Jatara Nityarchana (10 Jan – 7 Apr 2027)': 'జాతర నిత్యార్చన (10 జన – 7 ఏప్రిల్ 2027)',
    'Sunday Special Pujas (Sankranti to Ugadi)': 'ఆదివారం ప్రత్యేక పూజలు (సంక్రాంతి నుండి ఉగాది వరకు)',
    'Every Sunday': 'ప్రతి ఆదివారము',
    '* Timings may be extended during Maha Shivaratri, Shravana Masam, and Mallanna Jatara. Please confirm special schedules with the Executive Officer.':
      '* మహా శివరాత్రి, శ్రావణ మాసం మరియు మల్లన్న జాతర సమయాల్లో దర్శన సమయాలు పొడిగించబడతాయి. ప్రత్యేక వివరాలను కార్యనిర్వహణాధికారి వద్ద నిర్ధారించుకోండి.',
    '🏛 400+ Years Ancient': '🏛 400 సం||ల పురాతన ఆలయం',
    '📍 Karanbagh, Saidabad': '📍 కరణ్‌బాగ్, సైదాబాద్',
    '🕉 Puttamatti Shrine': '🕉 పుట్టమట్టి క్షేత్రం',
    '🍲 Grand Annadanam': '🍲 మహా అన్నదానం',
    '400+ Year Puttamatti Shrine Heritage': '400 సం||ల పుట్టమట్టి క్షేత్ర వారసత్వం',
    'Executive Officer': 'కార్యనిర్వహణాధికారి',
    'V.S.V. Satyanarayana': 'వి.ఎస్.వి. సత్యనారాయణ',
    '🏦 Official Temple Bank Details': '🏦 అధికారిక దేవాలయ బ్యాంకు వివరాలు',
    'Verified details from the official 2027 Jatara Invitation Brochure:': 'అధికారిక 2027 జాతర ఆహ్వాన పత్రిక నుండి ధృవీకరించబడిన వివరాలు:',
    'Jan 2027': 'జన 2027',
    'Official Invitation': 'అధికారిక ఆహ్వానం',
    '2027 Sri Karanbagh Mallanna Swamy Kalyana Mahotsavam & Jatara': '2027 శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి కళ్యాణ మహోత్సవము & జాతర',
    'Download PDF': 'PDF డౌన్‌లోడ్',
    'Sri Mallikarjuna Swamy Nityarchana (10 Jan – 7 Apr 2027 · ₹501/-)': 'శ్రీ మల్లిఖార్జున స్వామి నిత్యార్చన (10 జన – 7 ఏప్రిల్ 2027 · ₹501/-)',
    'Participate in Daily Nityarchana (₹501/-), Rudrabhishekam, Mallanna Kalyanam, monthly homams, and sacred Annadanam at Sri Karanbagh Mallanna Swamy Devalayamu.':
      'శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి దేవాలయములో నిత్యార్చన (రూ. 501/-), రుద్రాభిషేకం, మల్లన్న కళ్యాణం, మాస హోమాలు మరియు అన్నదాన సేవలో పాల్గొనండి.',
    /* Header & Branding */
    'Sri Karanbagh Mallanna Swamy Devasthanam': 'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం',
    'Hyderabad District · Telangana State · Lord Mallikarjuna Swamy Shrine': 'హైదరాబాద్ జిల్లా · తెలంగాణ రాష్ట్రం · శ్రీ మల్లికార్జున స్వామి దేవాలయం',
    '🔱 Sri Mallanna Devasthanam': '🔱 శ్రీ మల్లన్న దేవస్థానం',
    '☰ Menu': '☰ మెనూ',

    /* Navigation & Dropdowns */
    'Home': 'హోమ్',
    'History': 'చరిత్ర',
    'About Temple': 'దేవాలయం గురించి',
    'Karanbagh Garden Heritage': 'కారన్‌బాగ్ ఉద్యాన వారసత్వం',
    'Folk-Shaivite Traditions': 'జానపద శైవ సంప్రదాయాలు',
    'Sacred Deities': 'పవిత్ర దేవతలు',
    'Sevas & Pujas': 'సేవలు & పూజలు',
    'Daily Rituals': 'నిత్య పూజలు',
    'Monthly Special Sevas': 'మాస విశేష సేవలు',
    'Annual Festivals & Jatara': 'వార్షిక పండుగలు & జాతర',
    'Bookings': 'బుకింగ్స్',
    'Temple Timings': 'దర్శన సమయాలు',
    'E-Hundi': 'ఈ-హుండీ',
    'Notifications': 'ప్రకటనలు',
    'Trust Board': 'ధర్మకర్తల మండలి',
    'Gallery': 'చిత్రమాలిక',
    'Contact Us': 'సంప్రదించండి',
    'Download Slip ↗': 'రసీదు డౌన్‌లోడ్ ↗',

    /* Hero Carousel */
    '🔱 Om Namah Shivaya · Hyderabad': '🔱 ఓం నమః శివాయ · హైదరాబాద్',
    'A revered centuries-old Shaivite shrine in Madhava Nagar, New Malakpet, welcoming thousands of devotees for peace, health, and divine grace.':
      'మాధవ నగర్, న్యూ మలక్‌పేట్‌లో వేలాది మంది భక్తులకు శాంతి, ఆరోగ్యం మరియు దైవ అనుగ్రహాన్ని అందించే ప్రాచీన శైవ క్షేత్రం.',
    'Book Seva Online': 'ఆన్‌లైన్ సేవా బుకింగ్',
    'E-Hundi / Donate': 'ఈ-హుండీ / విరాళం',
    '✨ Daily Abhishekam & Archana': '✨ నిత్య అభిషేకం & అర్చన',
    'Lord Mallikarjuna Swamy (Mallanna)': 'శ్రీ మల్లికార్జున స్వామి (మల్లన్న)',
    'Experience morning Suprabhatam, Vedic Abhishekams, Bilva Archana, and Mangala Harathi performed daily according to sacred traditions.':
      'పవిత్ర సంప్రదాయాల ప్రకారం ప్రతిరోజూ నిర్వహించే సుప్రభాతం, వేద అభిషేకాలు, బిల్వ అర్చన మరియు మంగళ హారతిలో పాల్గొనండి.',
    'View Darshan Timings': 'దర్శన సమయాలు చూడండి',
    'Explore Sevas': 'సేవలు చూడండి',
    '🔥 Annual Celebrations': '🔥 వార్షిక ఉత్సవాలు',
    'Maha Shivaratri · Shravana Masam · Jatara': 'మహా శివరాత్రి · శ్రావణ మాసం · జాతర',
    'Join sacred Mallanna Kalyanam, Agnigundalu, Golusu Temputa, Oggu Katha devotional gatherings, and grand Annadanam service.':
      'పవిత్ర మల్లన్న కళ్యాణం, అగ్నిగుండాలు, గొలుసు తెంపుట, ఒగ్గు కథ భక్తి కార్యక్రమాలు మరియు మహా అన్నదాన సేవలో పాల్గొనండి.',
    'Festival Notices': 'పండుగ ప్రకటనలు',
    'Photo Gallery': 'చిత్రమాలిక',

    /* Ticker */
    'Seva News:': 'సేవా వార్తలు:',
    'Daily Darshan Timings: Morning 5:30 AM – 12:30 PM & Evening 5:00 PM – 8:30 PM (extended hours on festivals).':
      'నిత్య దర్శన సమయాలు: ఉదయం 5:30 – 12:30 & సాయంత్రం 5:00 – 8:30 (పండుగ రోజులలో అదనపు సమయాలు).',
    'For Seva bookings, Annadanam sponsorships & festival inquiries call/WhatsApp: +91 9652775341.':
      'సేవా బుకింగ్స్, అన్నదానం & ఉత్సవ వివరాలకు కాల్ / వాట్సాప్: +91 9652775341.',
    'Purnima Samuhika Sri Satyanarayana Swamy Vratam at 10:00 AM · Sankashtahara Chaturthi Homam at 6:00 PM.':
      'పౌర్ణమి సామూహిక శ్రీ సత్యనారాయణ స్వామి వ్రతం ఉదయం 10:00 గంటలకు · సంకష్టహర చతుర్థి హోమం సాయంత్రం 6:00 గంటలకు.',

    /* Homepage About */
    'About Temple History': 'దేవాలయ చరిత్ర',
    'Sri Mallanna Swamy (Mallikarjuna)': 'శ్రీ మల్లన్న స్వామి (మల్లికార్జున)',
    'Sacred Vimana Gopuram': 'పవిత్ర విమాన గోపురం',
    '📍 Madhava Nagar, New Malakpet': '📍 మాధవ నగర్, న్యూ మలక్‌పేట్',
    '🕉 Vedic & Folk-Shaivite Shrine': '🕉 వేద & జానపద శైవ క్షేత్రం',
    '🍲 Festival Annadanam': '🍲 పండుగ అన్నదానం',
    '🎶 Sunday Bhajans · 6:00 PM': '🎶 ఆదివారం భజనలు · సా. 6:00',
    'Read More': 'మరింత చదవండి',

    /* Homepage Sevas */
    'Participate in daily Vedic rituals, monthly special homams, sacred festivals, and Annadanam service at Sri Karanbagh Mallanna Swamy Devasthanam.':
      'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానంలో నిత్య వేద పూజలు, మాస విశేష హోమాలు, పవిత్ర పండుగలు మరియు అన్నదాన సేవలో పాల్గొనండి.',
    'Daily Abhishekam': 'నిత్య అభిషేకం',
    'Morning Vedic Ritual': 'ఉదయం వేద పూజ',
    'Rudrabhishekam & Homam': 'రుద్రాభిషేకం & హోమం',
    'Masa Shivaratri · 6:30 AM': 'మాస శివరాత్రి · ఉ. 6:30',
    'Mallanna Kalyanam': 'మల్లన్న కళ్యాణం',
    'Divine Celestial Wedding': 'దివ్య కళ్యాణ మహోత్సవం',
    'Satyanarayana Vratam': 'సత్యనారాయణ వ్రతం',
    'Purnima · 10:00 AM': 'పౌర్ణమి · ఉ. 10:00',
    'Annadanam Seva': 'అన్నదాన సేవ',
    'Sacred Meal Sponsorship': 'పవిత్ర అన్నప్రసాద వితరణ',
    'Special Archana': 'ప్రత్యేక అర్చన',
    'Ashtottaram & Sahasranama': 'అష్టోత్తరం & సహస్రనామ',
    'Vahana Puja': 'వాహన పూజ',
    'New Vehicle Blessing': 'నూతన వాహన ఆశీర్వచనం',
    'E-Hundi & Donations': 'ఈ-హుండీ & విరాళాలు',
    'Temple Trust Offerings': 'దేవస్థాన విరాళ సేవలు',
    'Divine Seva Offerings': 'దివ్య సేవా సమర్పణలు',
    'Glimpses of sacred alankaram, rituals, and divine offerings at Sri Karanbagh Mallanna Swamy Devalayamu.':
      'శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి దేవాలయములో పవిత్ర అలంకరణ, పూజలు మరియు దివ్య సేవా సమర్పణల దృశ్యాలు.',
    'Sri Lakshmi Ganapathi Swamy Vari Sevas': 'శ్రీ లక్ష్మీ గణపతి స్వామి వారి సేవలు',
    'Sri Mallikarjuna Swamy Vari Sevas': 'శ్రీ మల్లికార్జున స్వామి వారి సేవలు',
    'Sri Venkateshwara Swamy Vari Sevas': 'శ్రీ వేంకటేశ్వర స్వామి వారి సేవలు',
    'Sri Rajarajeshwari Devi Sevas': 'శ్రీ రాజరాజేశ్వరి దేవి సేవలు',
    'Sri Panchamukha Gayathri Devi Sevas': 'శ్రీ పంచముఖ గాయత్రి దేవి సేవలు',
    'Sri Anjaneya Swamy Vari Sevas': 'శ్రీ ఆంజనేయ స్వామి వారి సేవలు',
    'Sri Dhatha Saibaba Vari Sevas': 'శ్రీ దత్త సాయిబాబా వారి సేవలు',
    'Sri Renuka Yellamma, Pochamma, Mahankaali Devi Sevas': 'శ్రీ రేణుక ఎల్లమ్మ, పోచమ్మ, మహాంకాళి దేవి సేవలు',
    'View All Sevas': 'అన్ని సేవలు చూడండి',
    'View All Sevas & Schedules': 'అన్ని సేవలు & సమయాలు చూడండి',
    'Contact Temple Office': 'దేవాలయ కార్యాలయాన్ని సంప్రదించండి',
    'Book Arjitha Seva': 'ఆర్జిత సేవ బుక్ చేయండి',

    /* Homepage Timings & Monthly Sevas */
    'Daily Timings & Monthly Sevas': 'దైనిక సమయాలు & మాస సేవలు',
    '🔔 Daily Temple Schedule': '🔔 నిత్య దేవాలయ సమయాలు',
    'All Days': 'అన్ని రోజులు',
    'Ritual / Darshan': 'పూజ / దర్శనం',
    'Timing': 'సమయం',
    'Suprabhatam & Opening': 'సుప్రభాతం & ద్వారోద్ఘాటన',
    'Nitya Abhishekam & Archana': 'నిత్య అభిషేకం & అర్చన',
    'Sarva Darshanam (Morning)': 'సర్వ దర్శనం (ఉదయం)',
    'Midday Maha Naivedyam & Break': 'మధ్యాహ్న మహా నైవేద్యం & విరామం',
    'Evening Darshan & Harathi': 'సాయంత్రం దర్శనం & హారతి',
    'Sunday Bhajans & Discourses': 'ఆదివారం భజనలు & ప్రవచనములు',
    '* Timings may be extended during Maha Shivaratri, Shravana Masam, and Mallanna Jatara. Please confirm special schedules at the temple office.':
      '* మహా శివరాత్రి, శ్రావణ మాసం మరియు మల్లన్న జాతర సమయాల్లో దర్శన సమయాలు పొడిగించబడతాయి. ప్రత్యేక వివరాలను దేవాలయ కార్యాలయంలో నిర్ధారించుకోండి.',
    '📅 Monthly Special Sevas': '📅 మాస విశేష సేవలు',
    'Vedic Calendar': 'వేద పంచాంగం',
    'Auspicious Day': 'పవిత్ర దినం',
    'Special Ritual': 'విశేష పూజ',
    'Time': 'సమయం',
    'Masa Shivaratri': 'మాస శివరాత్రి',
    'Mahanyasa Purvaka Eka Rudrabhishekam & Homam': 'మహాన్యాస పూర్వక ఏకాదశ రుద్రాభిషేకం & హోమం',
    'Purnima': 'పౌర్ణమి',
    'Samuhika Sri Satyanarayana Swamy Vratam': 'సామూహిక శ్రీ సత్యనారాయణ స్వామి వ్రతం',
    'Sankashtahara Chaturthi': 'సంకష్టహర చతుర్థి',
    'Sri Lakshmi Ganapathi Abhishekam & Homam': 'శ్రీ లక్ష్మీ గణపతి అభిషేకం & హోమం',
    'Shravana Nakshatra': 'శ్రావణ నక్షత్రం',
    'Sri Venkateswara Swamy 7 Weeks Vratham': 'శ్రీ వేంకటేశ్వర స్వామి 7 వారాల వ్రతం',
    'Bahula Ashtami': 'బహుళ అష్టమి',
    'Vatuka Bhairava Sahasranama Archana': 'వటుక భైరవ సహస్రనామ అర్చన',
    'Chaturdashi (pre-Amavasya)': 'చతుర్దశి (అమావాస్య ముందు)',
    'Sri Chandi Homam': 'శ్రీ చండీ హోమం',
    'Full Festival Calendar & Rules': 'పూర్తి పండుగ పట్టిక & నియమాలు',
    'How to Reach the Temple': 'దేవాలయానికి చేరుకునే మార్గం',

    /* Inner Page Banners & Breadcrumbs */
    'About Temple & Sacred History': 'దేవాలయ చరిత్ర & ప్రాశస్త్యం',
    'History & Significance': 'చరిత్ర & ప్రాశస్త్యం',
    'Temple Timings, Festivals & Guidelines': 'దర్శన సమయాలు, పండుగలు & నియమాలు',
    'Sevas, Pujas & Homams': 'సేవలు, పూజలు & హోమాలు',
    'Online Seva Request': 'ఆన్‌లైన్ సేవా అభ్యర్థన',
    'Online Seva Request & Slip Download': 'ఆన్‌లైన్ సేవా బుకింగ్ & రసీదు డౌన్‌లోడ్',
    'E-Hundi & Annadanam Offerings': 'ఈ-హుండీ & అన్నదాన విరాళాలు',
    'Temple Photo Gallery': 'దేవాలయ చిత్రమాలిక',
    'Trust Board & Temple Committee': 'ధర్మకర్తల మండలి & ఆలయ కమిటీ',
    'Notifications & Circulars': 'ప్రకటనలు & సమాచార పత్రాలు',
    'Contact Us & How to Reach': 'సంప్రదించండి & మార్గదర్శనం',

    /* About Page */
    'Sri Mallanna Swamy': 'శ్రీ మల్లన్న స్వామి',
    'Vimana Gopuram': 'విమాన గోపురం',
    'The Karanbagh Garden Heritage': 'కారన్‌బాగ్ ఉద్యాన వారసత్వం',
    'Living Community Sanctuary': 'సజీవ ఆధ్యాత్మిక కేంద్రం',
    'Telangana Folk-Shaivite Traditions': 'తెలంగాణ జానపద శైవ సంప్రదాయాలు',
    'The grand celestial wedding ceremony of Lord Mallanna Swamy, celebrated with Vedic chants, silk garlands, auspicious music, and community blessings.':
      'వేద మంత్రోచ్చారణలు, పట్టు వస్త్రాలు, మంగళ వాయిద్యాలు మరియు భక్తుల ఆశీర్వాదాలతో వైభవంగా నిర్వహించబడే శ్రీ మల్లన్న స్వామి వారి దివ్య కళ్యాణ మహోత్సవం.',
    'Agnigundalu & Golusu Temputa': 'అగ్నిగుండాలు & గొలుసు తెంపుట',
    'Sacred Telangana Mallanna folk rituals symbolizing unflinching faith, spiritual purification, and divine protection during annual Jatara observances.':
      'వార్షిక జాతర సమయాల్లో అచంచల భక్తి, ఆధ్యాత్మిక శుద్ధి మరియు దైవ రక్షణకు ప్రతీకగా నిర్వహించే తెలంగాణ మల్లన్న జానపద ఆచారాలు.',
    'Oggu Katha & Devotional Arts': 'ఒగ్గు కథ & భక్తి కళలు',
    'Traditional ballad storytelling performed in praise of Lord Mallanna, keeping alive Telangana\'s centuries-old cultural and spiritual heritage.':
      'శ్రీ మల్లన్న స్వామి కీర్తిని గానం చేస్తూ శతాబ్దాల తెలంగాణ సాంస్కృతిక మరియు ఆధ్యాత్మిక వారసత్వాన్ని సజీవంగా నిలిపే జానపద కళారూపం.',
    'Sacred Worships & Monthly Observances': 'పవిత్ర ఆరాధనలు & మాస విశేషాలు',
    'Sri Mallikarjuna Swamy (Mallanna)': 'శ్రీ మల్లికార్జున స్వామి (మల్లన్న)',
    'Presiding deity worshipped daily with Nitya Abhishekam, Bilva Archana, Vibhuti Alankaram, and Harathi.':
      'నిత్య అభిషేకం, బిల్వ అర్చన, విభూతి అలంకరణ మరియు హారతితో ప్రతిరోజూ పూజించబడే మూలవిరాట్టు.',
    'Sri Lakshmi Ganapathi & Bhairava': 'శ్రీ లక్ష్మీ గణపతి & భైరవ స్వామి',
    'Invoked every Sankashtahara Chaturthi (Ganapathi Homam) and Bahula Ashtami (Vatuka Bhairava Sahasranama Archana).':
      'ప్రతి సంకష్టహర చతుర్థి నాడు గణపతి హోమం మరియు బహుళ అష్టమి నాడు వటుక భైరవ సహస్రనామ అర్చన నిర్వహించబడుతుంది.',
    'Vratams & Homams': 'వ్రతాలు & హోమాలు',
    'Purnima Samuhika Sri Satyanarayana Swamy Vratam, Shravana Nakshatra Sri Venkateswara Vratham, and Chaturdashi Chandi Homam.':
      'పౌర్ణమి సామూహిక శ్రీ సత్యనారాయణ స్వామి వ్రతం, శ్రావణ నక్షత్ర శ్రీ వేంకటేశ్వర వ్రతం మరియు చతుర్దశి చండీ హోమం.',
    'Explore All Sevas': 'అన్ని సేవలు చూడండి',
    'Temple Timings & Festivals': 'దర్శన సమయాలు & పండుగలు',

    /* Timings Page */
    '🌅 Morning Schedule': '🌅 ఉదయపు సమయాలు',
    '🌆 Evening & Weekly Schedule': '🌆 సాయంత్రం & వారపు సమయాలు',
    'Ritual': 'పూజ / కార్యక్రమం',
    'Suprabhatam & Dwaram Opening': 'సుప్రభాతం & ద్వారోద్ఘాటన',
    'Abhishekam & Alankaram': 'అభిషేకం & అలంకరణ',
    'Morning Archana & Harathi': 'ఉదయం అర్చన & హారతి',
    'Sarva Darshanam & Arjitha Sevas': 'సర్వ దర్శనం & ఆర్జిత సేవలు',
    'Maha Naivedyam & Midday Closing': 'మహా నైవేద్యం & మధ్యాహ్నం మూసివేత',
    'Evening Re-opening & Deeparadhana': 'సాయంత్రం పునఃప్రారంభం & దీపారాధన',
    'Pradosha / Special Archana': 'ప్రదోష / ప్రత్యేక అర్చన',
    'Weekly Sunday Bhajans & Discourses': 'ఆదివారం భజనలు & ఆధ్యాత్మిక ప్రవచనములు',
    'Evening Maha Harathi & Prasadam': 'సాయంత్రం మహా హారతి & ప్రసాద వితరణ',
    'Ekanta Seva & Closing': 'ఏకాంత సేవ & మూసివేత',
    'Major Annual Festivals': 'ప్రధాన వార్షిక పండుగలు',
    '🔱 Maha Shivaratri': '🔱 మహా శివరాత్రి',
    'Night-long Jagaram, Mahanyasa Rudrabhishekam, Bilva Archana, Lingodbhava Darshanam, and sacred Annadanam.':
      'రాత్రంతా జాగరణ, మహాన్యాస రుద్రాభిషేకం, బిల్వ అర్చన, లింగోద్భవ దర్శనం మరియు పవిత్ర అన్నదానం.',
    '🌧 Shravana Masam': '🌧 శ్రావణ మాసం',
    'Auspicious Mondays and weekends marked by special turmeric/milk Abhishekams, Vratams, and heavy devotee footfall.':
      'పవిత్ర సోమవారాలు మరియు వారాంతాల్లో ప్రత్యేక పసుపు / పాల అభిషేకాలు, వ్రతాలు మరియు భారీ భక్తుల రాక.',
    '🔥 Mallanna Jatara & Kalyanam': '🔥 మల్లన్న జాతర & కళ్యాణం',
    'Celestial wedding of Lord Mallanna Swamy, Agnigundalu, Golusu Temputa, Oggu Katha devotional performances, and community feast.':
      'శ్రీ మల్లన్న స్వామి దివ్య కళ్యాణం, అగ్నిగుండాలు, గొలుసు తెంపుట, ఒగ్గు కథ ప్రదర్శనలు మరియు సామూహిక అన్నప్రసాదం.',
    '🪔 Karthika Masam & Deepotsavam': '🪔 కార్తీక మాసం & దీపోత్సవం',
    'Lighting of thousands of oil lamps, Masa Shivaratri special homams, and evening Sahasranama chants.':
      'వేలాది నూనె దీపాల అలంకరణ, మాస శివరాత్రి విశేష హోమాలు మరియు సాయంత్రం సహస్రనామ పారాయణం.',
    '✅ Pilgrim Do\'s & Don\'ts': '✅ భక్తులు పాటించవలసిన నియమాలు',
    'Do\'s': 'చేయవలసినవి',
    'Don\'ts': 'చేయకూడనివి',
    'Dress in modest, traditional Indian attire when attending Abhishekams and Homams.':
      'అభిషేకాలు మరియు హోమాలలో పాల్గొనేటప్పుడు సంప్రదాయ భారతీయ వస్త్రాలు ధరించండి.',
    'Leave footwear neatly at the designated stand outside the sanctum.':
      'పాదరక్షలను ఆలయం వెలుపల కేటాయించిన ప్రదేశంలో క్రమంగా ఉంచండి.',
    'Maintain silence and queue discipline inside the Mandapam.':
      'మండపంలో నిశ్శబ్దాన్ని మరియు క్యూ క్రమశిక్షణను పాటించండి.',
    'Arrive 15 minutes early for pre-booked monthly sevas and Vratams.':
      'ముందుగా నమోదు చేసుకున్న మాస సేవలు మరియు వ్రతాలకు 15 నిమిషాల ముందే చేరుకోండి.',
    'Avoid flash photography or video recording inside the Garbha Griha.':
      'గర్భగృహం లోపల ఫ్లాష్ ఫోటోగ్రఫీ లేదా వీడియో రికార్డింగ్ చేయరాదు.',
    'Do not bring plastic bags or litter inside the temple premises.':
      'దేవాలయ ప్రాంగణంలోకి ప్లాస్టిక్ సంచులు తీసుకురావద్దు, పరిసరాలను శుభ్రంగా ఉంచండి.',
    'Do not hand cash to unauthorized individuals; use official counters or E-Hundi.':
      'అనధికార వ్యక్తులకు నగదు ఇవ్వరాదు; అధికారిక కౌంటర్ లేదా ఈ-హుండీ మాత్రమే ఉపయోగించండి.',
    'Keep mobile phones on silent mode during darshan and discourses.':
      'దర్శనం మరియు ప్రవచనాల సమయంలో మొబైల్ ఫోన్‌లను సైలెంట్ మోడ్‌లో ఉంచండి.',

    /* Sevas Page */
    'All Sevas': 'అన్ని సేవలు',
    'Monthly Special': 'మాస విశేషాలు',
    'Festival & Jatara': 'పండుగ & జాతర',
    'Daily · 06:30 AM': 'ప్రతిరోజూ · ఉ. 6:30',
    'Sacred milk, curd, honey, and holy water bath offered to Lord Mallikarjuna Swamy with Rudra chanting and Bilva leaves.':
      'రుద్ర మంత్ర పఠనంతో మరియు బిల్వ దళాలతో శ్రీ మల్లికార్జున స్వామి వారికి పాలు, పెరుగు, తేనె మరియు పవిత్ర జలాలతో అభిషేకం.',
    'Request Seva': 'సేవ నమోదు చేయండి',
    'Special Archana & Ashtottaram': 'ప్రత్యేక అర్చన & అష్టోత్తరం',
    'Morning & Evening': 'ఉదయం & సాయంత్రం',
    'Individual gotram and nakshatra sankalpam with floral archana, kumkum, and mangala harathi prasadam.':
      'వ్యక్తిగత గోత్రం మరియు నక్షత్ర సంకల్పంతో పుష్పార్చన, కుంకుమార్చన మరియు మంగళ హారతి ప్రసాదం.',
    'Daily · Temple Courtyard': 'ప్రతిరోజూ · దేవాలయ ప్రాంగణం',
    'Traditional blessing ritual with marigold garlands, kumkum tilak, coconut, and camphor harathi for newly purchased vehicles.':
      'నూతన వాహనాలకు బంతిపూల మాలలు, కుంకుమ తిలకం, కొబ్బరికాయ మరియు కర్పూర హారతితో సంప్రదాయ ఆశీర్వచన పూజ.',
    'Mahanyasa Rudrabhishekam & Homam': 'మహాన్యాస రుద్రాభిషేకం & హోమం',
    'Masa Shivaratri · 06:30 AM': 'మాస శివరాత్రి · ఉ. 6:30',
    'Auspicious monthly Eka Rudrabhishekam followed by sacred Vedic Homam for health, harmony, and spiritual elevation.':
      'ఆరోగ్యం, సౌఖ్యం మరియు ఆధ్యాత్మిక అభ్యున్నతి కోసం ప్రతి మాస శివరాత్రి నాడు ఏకాదశ రుద్రాభిషేకం మరియు వేద హోమం.',
    'Samuhika Sri Satyanarayana Vratam': 'సామూహిక శ్రీ సత్యనారాయణ వ్రతం',
    'Purnima · 10:00 AM': 'పౌర్ణమి · ఉ. 10:00',
    'Group Purnima vratam conducted with sacred kalasham, katha narration, and sweet prasadam for family prosperity.':
      'కుటుంబ సౌభాగ్యం కోసం పవిత్ర కలశ స్థాపన, వ్రత కథా శ్రవణం మరియు తీపి ప్రసాదంతో సామూహిక పౌర్ణమి వ్రతం.',
    'Ganapathi & Chandi Homams': 'గణపతి & చండీ హోమాలు',
    'Chaturthi 6 PM · Chaturdashi 9:30 AM': 'చతుర్థి సా. 6:00 · చతుర్దశి ఉ. 9:30',
    'Sankashtahara Chaturthi Sri Lakshmi Ganapathi Homam, Bahula Ashtami Bhairava Archana, and pre-Amavasya Chandi Homam.':
      'సంకష్టహర చతుర్థి శ్రీ లక్ష్మీ గణపతి హోమం, బహుళ అష్టమి భైరవ అర్చన మరియు అమావాస్య ముందు చతుర్దశి చండీ హోమం.',
    'Festival & Sponsorship': 'పండుగ & స్పాన్సర్‌షిప్',
    'Participate in or sponsor the grand divine wedding ceremony of Lord Mallanna Swamy during Jatara and special occasions.':
      'జాతర మరియు విశేష పర్వదినాలలో నిర్వహించే శ్రీ మల్లన్న స్వామి దివ్య కళ్యాణ మహోత్సవంలో పాల్గొనండి లేదా విరాళం అందించండి.',
    'Sundays & Festivals': 'ఆదివారాలు & పండుగలు',
    'Contribute towards sattvic free sacred meals served with devotion to pilgrims and visiting families.':
      'భక్తులకు మరియు యాత్రికులకు భక్తితో వడ్డించే సాత్విక అన్నప్రసాద వితరణకు మీ వంతు సహకారం అందించండి.',
    'Sponsor Annadanam': 'అన్నదానం స్పాన్సర్ చేయండి',
    'Sri Venkateswara 7 Weeks Vratham': 'శ్రీ వేంకటేశ్వర 7 వారాల వ్రతం',
    'Shravana Nakshatra · 09:30 AM': 'శ్రావణ నక్షత్రం · ఉ. 9:30',
    'Monthly sacred observance on Shravana Nakshatra inviting devotees to join collective prayer and sankalpam.':
      'శ్రావణ నక్షత్రం నాడు భక్తులందరితో కలిసి సామూహిక ప్రార్థన మరియు సంకల్పంతో నిర్వహించే మాస విశేష వ్రతం.',

    /* Bookings Page */
    '📝 Seva Reservation Form': '📝 సేవా నమోదు ఫారం',
    'Select Seva / Pooja *': 'సేవ / పూజను ఎంచుకోండి *',
    'Preferred Date *': 'కోరుకున్న తేదీ *',
    'Preferred Slot *': 'సమయం స్లాట్ *',
    'Number of Devotees *': 'భక్తుల సంఖ్య *',
    'Primary Devotee Name *': 'ప్రధాన భక్తుని పేరు *',
    'Mobile / WhatsApp Number *': 'మొబైల్ / వాట్సాప్ నంబర్ *',
    'Gotram (Optional)': 'గోత్రం (ఐచ్ఛికం)',
    'Nakshatra / Rashi (Optional)': 'నక్షత్రం / రాశి (ఐచ్ఛికం)',
    'Generate Seva Request Slip': 'సేవా అభ్యర్థన రసీదును పొందండి',
    '🎟 Download Previous Request Slip': '🎟 మునుపటి అభ్యర్థన రసీదును పొందండి',
    'Enter Reference ID (e.g., KBM-123456) or Mobile Number': 'రిఫరెన్స్ ఐడీ (ఉదా: KBM-123456) లేదా మొబైల్ నంబర్ నమోదు చేయండి',
    'Find Slip': 'రసీదు వెతకండి',
    'Mahanyasa Rudrabhishekam & Homam (Masa Shivaratri)': 'మహాన్యాస రుద్రాభిషేకం & హోమం (మాస శివరాత్రి)',
    'Samuhika Sri Satyanarayana Swamy Vratam (Purnima)': 'సామూహిక శ్రీ సత్యనారాయణ స్వామి వ్రతం (పౌర్ణమి)',
    'Sankashtahara Chaturthi Ganapathi Homam': 'సంకష్టహర చతుర్థి గణపతి హోమం',
    'Vatuka Bhairava Sahasranama Archana': 'వటుక భైరవ సహస్రనామ అర్చన',
    'Sri Chandi Homam (Chaturdashi)': 'శ్రీ చండీ హోమం (చతుర్దశి)',
    'Morning (06:30 AM – 09:00 AM)': 'ఉదయం (06:30 – 09:00)',
    'Mid-Morning (09:30 AM – 12:00 PM)': 'మధ్యాహ్న పూర్వం (09:30 – 12:00)',
    'Evening (05:30 PM – 07:30 PM)': 'సాయంత్రం (05:30 – 07:30)',

    /* Donations Page */
    'E-Hundi & Donations': 'ఈ-హుండీ & విరాళాలు',
    '🙏 Submit Offering Pledge': '🙏 విరాళ వాగ్దాన రసీదు',
    'Offering Category *': 'విరాళ విభాగం *',
    'Select Offering Amount (₹)': 'విరాళ మొత్తాన్ని ఎంచుకోండి (₹)',
    'Donor Name *': 'దాత పేరు *',
    'Mobile Number *': 'మొబైల్ నంబర్ *',
    'Generate Offering Pledge Slip': 'విరాళ రసీదును పొందండి',
    'Annadanam Seva Fund (Free Sacred Meals)': 'అన్నదాన సేవా నిధి (ఉచిత అన్నప్రసాదం)',
    'Sri Mallanna General E-Hundi': 'శ్రీ మల్లన్న సాధారణ ఈ-హుండీ',
    'Temple Development & Maintenance': 'దేవాలయ అభివృద్ధి & నిర్వహణ',
    'Nitya Deeparadhana & Pooja': 'నిత్య దీపారాధన & పూజ',
    'Festival & Jatara Sponsorship': 'పండుగ & జాతర స్పాన్సర్‌షిప్',
    '🍲 Why Sponsor Annadanam?': '🍲 అన్నదానం ఎందుకు శ్రేష్ఠం?',
    '🏦 Official Bank / UPI Verification': '🏦 అధికారిక బ్యాంకు / UPI నిర్ధారణ',
    'To update this site for production, insert the Temple Trust\'s verified official details below:':
      'ఈ వెబ్‌సైట్‌ను అధికారికంగా ప్రచురించేటప్పుడు, ధృవీకరించబడిన దేవస్థాన ట్రస్ట్ వివరాలను ఇక్కడ నమోదు చేయండి:',

    /* Gallery Page */
    'Sri Mallanna Swamy, Balijamedaladevi & Gollaketamma': 'శ్రీ బలిజమేడలాదేవి, శ్రీ గొల్లకేతమ్మ సమేత శ్రీ మల్లన్నస్వామి',
    'Temple Entrance Arch & Courtyard': 'దేవాలయ ప్రవేశ ద్వారం & ప్రాంగణం',
    'Sri Mallanna Swamy & Shiva Lingam (Sanctum)': 'శ్రీ మల్లన్న స్వామి & శివలింగం (గర్భాలయం)',
    'Wide View of the Main Sanctum (Garbhagriha)': 'ప్రధాన గర్భాలయ విశాల దృశ్యం',
    'Temple Entrance Archway & Courtyard': 'దేవాలయ ప్రవేశ ద్వారం & ప్రాంగణం',
    'Sri Mallanna Swamy & Consorts Darshan': 'శ్రీ మల్లన్న స్వామి & అమ్మవార్ల దర్శనం',
    'Mallanna Swamy & Shiva Lingam Altar': 'శ్రీ మల్లన్న స్వామి & శివలింగ వేదిక',
    'Sacred Homam / Yagna inside Mandapam': 'మండపంలో పవిత్ర హోమం / యాగం',
    'Decorated Goddess Idol & Special Puja': 'అలంకరించిన అమ్మవారు & ప్రత్యేక పూజ',
    'Festive Idol Alankaram & Offerings': 'ఉత్సవ విగ్రహ అలంకరణ & నైవేద్యాలు',
    'Sacred Deity Idols inside Ornate Arch': 'అందమైన తోరణం లోపల పవిత్ర దేవతా మూర్తులు',
    'Devotees Performing Puja & Abhishekam': 'భక్తుల పూజ & అభిషేకం',
    'Official Instagram Reels': 'అధికారిక ఇన్‌స్టాగ్రామ్ రీల్స్',
    'Devasthanam Poster & Announcement': 'దేవస్థాన పోస్టర్ & ప్రకటన',
    'Sri Mallanna Swamy Darshan Reel': 'శ్రీ మల్లన్న స్వామి దర్శన రీల్',
    'Temple & Deity Alankaram Reel': 'దేవాలయం & విగ్రహ అలంకరణ రీల్',
    'Festival Update & Temple Card': 'పండుగ సమాచారం & దేవాలయ కార్డ్',
    'Deepam & Temple Celebration Reel': 'దీపం & దేవాలయ ఉత్సవ రీల్',
    'Sacred Deepam Devotional Feature': 'పవిత్ర దీప భక్తి రీల్',
    'Follow @karanbagh_mallanna.co.in on Instagram': 'ఇన్‌స్టాగ్రామ్‌లో @karanbagh_mallanna.co.in ను అనుసరించండి',
    'Reference Temple Videos (YouTube)': 'దేవాలయ సూచన వీడియోలు (యూట్యూబ్)',
    'Watch temple history, Agnigundalu, Gangateppa, Golusu Temputa, and Mallanna Kalyanam coverage from YouTube.':
      'దేవాలయ చరిత్ర, అగ్నిగుండాలు, గంగతెప్ప, గొలుసు తెంపుట మరియు మల్లన్న కళ్యాణం వీడియోలను యూట్యూబ్‌లో వీక్షించండి.',
    '📷 Temple Photos (10)': '📷 దేవాలయ ఫోటోలు (10)',
    '📷 Temple Photos (9)': '📷 దేవాలయ ఫోటోలు (9)',
    '📸 Instagram Reels (6)': '📸 ఇన్‌స్టాగ్రామ్ రీల్స్ (6)',
    '🎥 YouTube Videos (8)': '🎥 యూట్యూబ్ వీడియోలు (8)',
    'Play Here ▶': 'ఇక్కడే ప్లే చేయండి ▶',
    'Watch on YouTube ↗': 'యూట్యూబ్‌లో చూడండి ↗',
    'More Videos on YouTube ↗': 'మరిన్ని వీడియోలు యూట్యూబ్‌లో ↗',
    'Open in Google Maps (4.9 ★)': 'గూగుల్ మ్యాప్స్‌లో తెరవండి (4.9 ★)',
    'All': 'అన్నీ',
    'Temple & Architecture': 'దేవాలయం & శిల్పకళ',
    'Sevas & Rituals': 'సేవలు & పూజలు',
    'Festivals & Events': 'పండుగలు & ఉత్సవాలు',
    'Illuminated Raja Gopuram at Twilight': 'సంధ్యా సమయంలో వెలుగులీనుతున్న రాజగోపురం',
    'Sri Mallanna Swamy Sanctum Darshan': 'శ్రీ మల్లన్న స్వామి గర్భాలయ దర్శనం',
    'Annual Mallanna Jatara & Agnigundalu': 'వార్షిక మల్లన్న జాతర & అగ్నిగుండాలు',
    'Nitya Ksheera Abhishekam': 'నిత్య క్షీరాభిషేకం',
    'Masa Shivaratri Rudra Homam': 'మాస శివరాత్రి రుద్ర హోమం',
    'Sri Mallanna Kalyana Mahotsavam': 'శ్రీ మల్లన్న కళ్యాణ మహోత్సవం',
    'Purnima Samuhika Satyanarayana Vratam': 'పౌర్ణమి సామూహిక సత్యనారాయణ వ్రతం',
    'Sacred Annadanam Prasadam Service': 'పవిత్ర అన్నదాన ప్రసాద సేవ',
    'Traditional Vimana Gopuram Elevation': 'సంప్రదాయ విమాన గోపుర దృశ్యం',

    /* Committee Page */
    'Chairperson / President': 'అధ్యక్షులు',
    '[Trustee Name]': '[ధర్మకర్త పేరు నమోదు చేయండి]',
    'Oversees temple governance, heritage preservation, and annual festival stewardship.':
      'దేవాలయ నిర్వహణ, వారసత్వ సంరక్షణ మరియు వార్షిక ఉత్సవాల పర్యవేక్షణ నిర్వహిస్తారు.',
    'General Secretary': 'ప్రధాన కార్యదర్శి',
    '[Committee Name]': '[కమిటీ సభ్యుల పేరు నమోదు చేయండి]',
    'Coordinates devotee communications, official circulars, and cultural events.':
      'భక్తుల సమాచారం, అధికారిక ప్రకటనలు మరియు సాంస్కృతిక కార్యక్రమాల సమన్వయం.',
    'Treasurer': 'కోశాధికారి',
    'Manages Hundi transparency, Annadanam accounts, and maintenance funds.':
      'హుండీ పారదర్శకత, అన్నదాన ఖాతాలు మరియు నిర్వహణ నిధుల పర్యవేక్షణ.',
    'Chief Archaka (Pradhana Pujari)': 'ప్రధాన అర్చకులు',
    '[Archaka Name]': '[అర్చకుల పేరు నమోదు చేయండి]',
    'Leads daily Suprabhatam, Abhishekams, monthly homams, and Vedic rituals.':
      'నిత్య సుప్రభాతం, అభిషేకాలు, మాస హోమాలు మరియు వేద పూజలను నిర్వహిస్తారు.',
    'Annadanam Coordinator': 'అన్నదాన సమన్వయకర్త',
    '[Coordinator Name]': '[సమన్వయకర్త పేరు నమోదు చేయండి]',
    'Organizes festival sacred meal services and Sunday prasadam distribution.':
      'పండుగ అన్నప్రసాద సేవలు మరియు ఆదివారం ప్రసాద వితరణను పర్యవేక్షిస్తారు.',
    'Devotee Volunteer Wing': 'భక్త సేవా విభాగం',
    'Seva Samithi': 'సేవా సమితి',
    'Supports queue management, festival arrangements, and senior citizen assistance.':
      'క్యూ నిర్వహణ, ఉత్సవ ఏర్పాట్లు మరియు వృద్ధ భక్తుల సహాయక సేవలు అందిస్తారు.',
    '🤝 Volunteer with the Temple': '🤝 దేవాలయ సేవలో పాల్గొనండి',
    'Reach Temple Office': 'దేవాలయ కార్యాలయాన్ని సంప్రదించండి',

    /* Notifications Page */
    'All Updates': 'అన్ని ప్రకటనలు',
    'Seva Schedule': 'సేవా సమయాలు',
    'Festivals': 'పండుగలు',
    'General Advisory': 'సాధారణ సూచన',
    'SUN': 'ఆది',
    'Weekly': 'ప్రతి వారం',
    'Weekly Spiritual Discourses, Bhajans & Keertans': 'వారపు ఆధ్యాత్మిక ప్రవచనాలు, భజనలు & కీర్తనలు',
    'View Timings': 'సమయాలు చూడండి',
    'MASA': 'మాస',
    'Monthly': 'ప్రతి నెల',
    'Monthly Ritual': 'మాస పూజ',
    'Masa Shivaratri Rudrabhishekam & Homam': 'మాస శివరాత్రి రుద్రాభిషేకం & హోమం',
    'Register Seva': 'సేవ నమోదు చేయండి',
    'JAT': 'జాతర',
    'Annual': 'వార్షిక',
    'Festival': 'పండుగ',
    'Maha Shivaratri & Mallanna Jatara Preparations': 'మహా శివరాత్రి & మల్లన్న జాతర ఏర్పాట్లు',
    'Devotees interested in sponsoring Annadanam, Mallanna Kalyanam, or Agnigundalu arrangements may reach the Seva Desk at +91 9652775341.':
      'అన్నదానం, మల్లన్న కళ్యాణం లేదా అగ్నిగుండాల ఏర్పాట్లకు సహకరించాలనుకునే భక్తులు +91 9652775341 నంబర్‌లో సంప్రదించగలరు.',
    'Sponsor': 'విరాళం ఇవ్వండి',
    'INFO': 'సమాచారం',
    'Advisory': 'సూచన',
    'Official Contact & Seva Verification Notice': 'అధికారిక సంప్రదింపు & సేవా నిర్ధారణ ప్రకటన',
    'Contact Desk': 'సంప్రదించండి',

    /* Contact Page */
    '📍 Temple Address & Helpline': '📍 దేవాలయ చిరునామా & హెల్ప్‌లైన్',
    'Open in Google Maps': 'గూగుల్ మ్యాప్స్‌లో తెరవండి',
    'Chat on WhatsApp': 'వాట్సాప్‌లో సందేశం పంపండి',
    '🚌 How to Reach': '🚌 చేరుకునే మార్గాలు',
    '✉️ Send an Inquiry to the Temple Office': '✉️ దేవాలయ కార్యాలయానికి సందేశం పంపండి',
    'Your Name *': 'మీ పేరు *',
    'Topic *': 'విషయం *',
    'Message *': 'సందేశం *',
    'Seva / Abhishekam Inquiry': 'సేవ / అభిషేకం విచారణ',
    'Annadanam Sponsorship': 'అన్నదాన స్పాన్సర్‌షిప్',
    'Festival / Jatara Details': 'పండుగ / జాతర వివరాలు',
    'Volunteering': 'స్వచ్ఛంద సేవ',
    'General Inquiry': 'సాధారణ విచారణ',
    'Prepare WhatsApp Inquiry': 'వాట్సాప్ సందేశాన్ని సిద్ధం చేయండి',

    /* Footer */
    'Read Temple History →': 'దేవాలయ చరిత్ర చదవండి →',
    'Quick Links': 'త్వరిత లింకులు',
    'Online Seva Booking': 'ఆన్‌లైన్ సేవా బుకింగ్',
    'E-Hundi & Annadanam': 'ఈ-హుండీ & అన్నదానం',
    'Timings': 'సమయాలు',
    'Timings & Festivals': 'సమయాలు & పండుగలు',
    'Sri Karanbagh Mallanna Swamy Devasthanam, Madhava Nagar, New Malakpet, Asmangadh / Saidabad, Hyderabad, Telangana – 500059':
      'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం, మాధవ నగర్, న్యూ మలక్‌పేట్, ఆస్మాన్‌గఢ్ / సైదాబాద్, హైదరాబాద్, తెలంగాణ – 500059',
    'WhatsApp:': 'వాట్సాప్:',
    'Contact': 'సంప్రదించండి',
    'WhatsApp Seva Desk': 'వాట్సాప్ సేవా డెస్క్',
    'TOP': 'పైకి',
  };

  /* ---------- Placeholder Translations ---------- */
  const PLACEHOLDER_MAP = {
    'Full Name': 'పూర్తి పేరు',
    '10-digit mobile number': '10 అంకెల మొబైల్ నంబర్',
    '10-digit number': '10 అంకెల నంబర్',
    'e.g., Bharadwaja': 'ఉదా: భరద్వాజ',
    'e.g., Rohini / Vrishabha': 'ఉదా: రోహిణి / వృషభ',
    'KBM-XXXXXX or Phone': 'KBM-XXXXXX లేదా మొబైల్ నంబర్',
    'Write your message here...': 'మీ సందేశాన్ని ఇక్కడ రాయండి...',
  };

  /* ---------- Full-Block HTML Translations (for elements with inline tags) ---------- */
  const HTML_BLOCKS = [
    {
      match: 'Among the renowned temples of Hyderabad (Bhagyanagar)',
      te: 'హైదరాబాద్, భాగ్యనగరమునందు ప్రసిద్ధి గాంచిన దేవాలయములలో <strong>సైదాబాద్ కరణ్‌బాగ్</strong> నందు వెలసియున్న శ్రీ మల్లన్నస్వామివారి ఆలయము <strong>400 సం||ల పైబడిన పురాతనమైనది</strong>. <strong>కొమరవెల్లి</strong> మరియు <strong>ఐనవోలు</strong> గ్రామములలో వెలసియున్న స్వామివారి లాగే మన సైదాబాద్ కరణ్‌బాగ్‌లో <strong>పుట్టమట్టితో</strong> వెలసిన శ్రీ మల్లన్నస్వామి భక్తుల యొక్క కోర్కెలను తీర్చుచున్నారు.',
    },
    {
      match: 'Over the centuries, the shrine grew famous as',
      te: 'కాలక్రమమున <strong>శ్రీశ్రీశ్రీ మల్లిఖార్జునస్వామి దేవాలయముగా</strong> (<strong>దేవాదాయ ధర్మాదాయ శాఖ - తెలంగాణ రాష్ట్రము</strong>) ప్రసిద్ధి గాంచినది. <em>కళ్యాణ మహోత్సవము</em>, <em>గంగతెప్ప</em>, <em>కొట్నం</em>, <em>అగ్నిగుండాలు</em>, <em>గొలుసు తెంపడం</em>, <em>ఒగ్గు కథ</em> మరియు మహా <em>అన్నదానం</em> వంటి సంప్రదాయాలతో ఈ ఆలయం ఏటా వేలాది మంది భక్తులను ఆకర్షిస్తోంది.',
    },
    {
      match: 'Known officially as',
      te: '<strong>దేవాదాయ ధర్మాదాయ శాఖ - తెలంగాణ రాష్ట్రము</strong> క్రింద <strong>శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము</strong> గా ప్రసిద్ధి గాంచిన ఈ ఆలయం (అస్మాన్‌ఘడ్ కరెంట్ ఆఫీస్ రోడ్, కరణ్‌బాగ్, సైదాబాద్, హైదరాబాద్ - 500 059) వేద పూజలను మరియు తెలంగాణ జానపద శైవ సంప్రదాయాలను ఏకం చేస్తుంది.',
    },
    {
      match: 'Just like the revered shrines of',
      te: 'కొమరవెల్లి మరియు ఐనవోలు గ్రామములలో వెలసియున్న స్వామివారి లాగే, నాలుగు శతాబ్దాల క్రితం మన సైదాబాద్ కరణ్‌బాగ్‌లో పవిత్ర <strong>పుట్టమట్టితో</strong> శ్రీ మల్లన్నస్వామి వెలిశారు.',
    },
    {
      match: 'During the 3-month Jatara period from',
      te: 'శ్రీ మల్లిఖార్జున స్వామి సన్నిధిలో జాతర 3 నెలలు అనగా తేదీ <strong>10-01-2027 నుండి 07-04-2027 వరకు</strong> (భోగి పండుగ నుండి ఉగాది పండుగ వరకు) ప్రతిరోజూ <strong>ఉ|| 6.00 గం||లకు</strong> ప్రాతఃకాల పూజలో గోత్రనామములతో నిత్యార్చన జరుపుటకు రుసుము <strong>రూ. 501-00 మాత్రమే</strong>. <strong>సంక్రాంతి నుండి ఉగాది వరకు ప్రతి ఆదివారము</strong> ప్రత్యేక పూజా కార్యక్రమములు జరుపబడును.',
    },
    {
      match: 'Swami Vari Melukolupu',
      te: '<span class="time-badge">ఉ. 06:00</span> <strong>స్వామివారి మేలుకొలుపు</strong>',
    },
    {
      match: 'Swami Vari Dishti Kumbham',
      te: '<span class="time-badge">ఉ. 07:00</span> <strong>స్వామివారి దిష్టి కుంభము</strong>',
    },
    {
      match: 'Rudrabhishekam & Archana Pujas',
      te: '<span class="time-badge">ఉ. 08:00</span> <strong>స్వామివారికి రుద్రాభిషేకము, అర్చనాది పూజలు</strong>',
    },
    {
      match: 'Gangateppa & Procession',
      te: '<span class="time-badge">సా. 06:00</span> <strong>గంగతెప్ప మరియు స్వామి వారి ఊరేగింపు</strong>',
    },
    {
      match: 'Melukolupu, Abhishekam, Alankaram & Archanas',
      te: '<span class="time-badge">ఉ. 05:00</span> <strong>మేలుకొలుపు, అభిషేకం, అలంకరణ, అర్చనలు</strong>',
    },
    {
      match: 'Kotnam',
      te: '<span class="time-badge">ఉ. 07:00</span> <strong>కొట్నం</strong>',
    },
    {
      match: 'Sri Balijamedaladevi, Sri Gollaketamma Sametha Sri Mallanna Swamy Kalyanam',
      te: '<span class="time-badge">ఉ. 10:00</span> <strong>శ్రీ బలిజమేడలాదేవి, శ్రీ గొల్లకేతమ్మ సమేత శ్రీ మల్లన్నస్వామి వారి కళ్యాణము</strong>',
    },
    {
      match: 'Patam, Agnigundalu, Golusu Tempadam',
      te: '<span class="time-badge">మ. 01:00</span> <strong>అన్నదాన కార్యక్రమం</strong> · తదుపరి <strong>సదరు పటం మరియు అగ్నిగుండాలు</strong> అనంతరం <strong>గొలుసు తెంపడం</strong>, ఒగ్గు పూజారులకు, శివశక్తులకు సన్మానం చేయబడును.',
    },
    {
      match: 'Paralu, Bonams & Padi Biyyam',
      te: '<span class="time-badge">సా. 06:00</span> <strong>శ్రీ రేణుకా ఎల్లమ్మ, శ్రీ నల్లపోచమ్మ, శ్రీ మహాంకాళి</strong> అమ్మవార్లకు పరాలు, బోనాలు మరియు పడిబియ్యం పోయటం',
    },
    {
      match: 'Turmeric, Kumkum & New Bangles',
      te: '✨ ముత్తైదువులకు <strong>పసుపు, కుంకుమ మరియు కొత్తగాజులు</strong> అందజేయబడును.',
    },
    {
      match: 'Under the Endowments Department, Government of Telangana, Sri Sri Sri',
      te: 'దేవాదాయ ధర్మాదాయ శాఖ - తెలంగాణ రాష్ట్రము క్రింద <strong>శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము (శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి)</strong>, అస్మాన్‌ఘడ్ కరెంట్ ఆఫీస్ రోడ్, కరణ్‌బాగ్, సైదాబాద్, హైదరాబాద్ - 500 059 వద్ద 400 సం||ల పైబడిన పురాతన పుట్టమట్టి క్షేత్రముగా వెలుగొందుచున్నది.',
    },
    {
      match: 'Executive Officer: V.S.V. Satyanarayana',
      te: 'కార్యనిర్వహణాధికారి: <strong>వి.ఎస్.వి. సత్యనారాయణ</strong> (<a href="tel:+918341155549">8341155549</a>)',
    },
    {
      match: 'Canara Bank · A/c:',
      te: 'కెనరా బ్యాంకు · ఖాతా: <strong>2818101007224</strong> · IFSC: <strong>CNRB0002818</strong>',
    },
    {
      match: 'Official Donation Advisory:',
      te: '<strong>ముఖ్యగమనిక:</strong> ఈ యొక్క ఉత్సవాలకు భక్తులు విరాళం వస్తురూపేణా, ధన రూపేణా గాని ఇవ్వదలచిన దాతలు <strong>శ్రీ మల్లిఖార్జున స్వామి దేవాలయములో మాత్రమే</strong> ఇచ్చి తప్పనిసరిగా రసీదు పొందగలరని మనవి. వివరాలకు కార్యనిర్వహణాధికారి <strong>వి.ఎస్.వి. సత్యనారాయణ (8341155549)</strong> లేదా వాట్సాప్ <strong>9652775341</strong>.',
    },
    {
      match: 'Endowments Department, Government of Telangana: Official administration',
      te: '<strong>దేవాదాయ ధర్మాదాయ శాఖ - తెలంగాణ రాష్ట్రము:</strong> శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము (శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి), అస్మాన్‌ఘడ్ కరెంట్ ఆఫీస్ రోడ్, కరణ్‌బాగ్, సైదాబాద్, హైదరాబాద్ - 500 059.',
    },
    {
      match: 'Endowments Department, Government of Telangana',
      te: 'దేవాదాయ ధర్మాదాయ శాఖ - తెలంగాణ రాష్ట్రము<br>అస్మాన్‌ఘడ్ కరెంట్ ఆఫీస్ రోడ్, కరణ్‌బాగ్, సైదాబాద్,<br>హైదరాబాద్, తెలంగాణ – 500 059',
    },
    {
      match: 'Endowments Department · Cell:',
      te: 'దేవాదాయ ధర్మాదాయ శాఖ · సెల్: <a href="tel:+918341155549"><strong>8341155549</strong></a>',
    },
    {
      match: 'WhatsApp / Seva Desk:',
      te: '<strong>వాట్సాప్ / సేవా డెస్క్:</strong> <a href="tel:+919652775341">+91 9652775341</a>',
    },
    {
      match: 'Bank: Canara Bank',
      te: '<strong>బ్యాంకు:</strong> కెనరా బ్యాంకు',
    },
    {
      match: 'S.B. A/c. No.:',
      te: '<strong>ఖాతా నంబర్:</strong> <strong>2818101007224</strong>',
    },
    {
      match: 'IFSC Code:',
      te: '<strong>IFSC కోడ్:</strong> <strong>CNRB0002818</strong>',
    },
    {
      match: 'EO Cell:',
      te: '<strong>EO సెల్:</strong> <a href="tel:+918341155549">8341155549</a> · <strong>వాట్సాప్:</strong> <a href="https://wa.me/919652775341" target="_blank" rel="noopener">9652775341</a>',
    },
    {
      match: 'Endowments Department, Telangana. All Rights Reserved.',
      isFooterBottom: true,
      te: 'కాపీరైట్ © 2027 <strong>శ్రీశ్రీశ్రీ మల్లిఖార్జున స్వామి దేవాలయము (శ్రీ కరణ్‌బాగ్ మల్లన్నస్వామి)</strong>, దేవాదాయ ధర్మాదాయ శాఖ, తెలంగాణ. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
    },
    {
      match: 'Kalyanam on Monday 11-01-2027',
      te: 'కళ్యాణం: <strong>సోమవారము 11-01-2027 ఉ. 10-00 గం||లకు</strong> · అన్నదానం: <strong>మ. 1-00 గం||లకు</strong> · నిత్యార్చన (రూ. 501/-): 10-01-2027 నుండి 07-04-2027 వరకు.',
    },
    {
      match: 'nestled in Madhava Nagar, New Malakpet',
      te: '<strong>శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</strong> తెలంగాణ రాష్ట్రం, హైదరాబాద్‌లోని మాధవ నగర్, న్యూ మలక్‌పేట్ (ఆస్మాన్‌గఢ్ / సైదాబాద్) లో కొలువైన అత్యంత పవిత్రమైన ఆధ్యాత్మిక క్షేత్రం. శివుని స్వరూపమైన మరియు తెలంగాణ అంతటా <em>మల్లన్న</em> గా భక్తితో కొలువబడే <strong>శ్రీ మల్లికార్జున స్వామి</strong> కి ఈ ఆలయం అంకితం చేయబడింది. ఈ ప్రశాంత ప్రాంతాన్ని ఒకప్పుడు ఆవరించి ఉన్న పచ్చని ఉద్యానవనాల (<em>బాగ్</em>) కారణంగా ఈ క్షేత్రానికి "కారన్‌బాగ్" అనే పేరు వచ్చింది.',
    },
    {
      match: 'From a serene neighborhood place of worship',
      te: 'ఒక ప్రశాంతమైన స్థానిక ఆరాధనా స్థలంగా ప్రారంభమైన ఈ దేవాలయం, నేడు హైదరాబాద్ మరియు తెలంగాణ వ్యాప్తంగా భక్తులను ఆకర్షించే గొప్ప ఆధ్యాత్మిక కేంద్రంగా ఎదిగింది. సుప్రభాతం, అభిషేకం, రుద్ర హోమం వంటి వేద పూజలతో పాటు మల్లన్న కళ్యాణం, గొలుసు తెంపుట, అగ్నిగుండాలు, ఒగ్గు కథ మరియు మహా అన్నదానం వంటి తెలంగాణ జానపద శైవ సంప్రదాయాల కలయికతో ఈ ఆలయం భక్తి, సేవ మరియు సాంస్కృతిక ఐక్యతకు నిదర్శనంగా నిలుస్తోంది.',
    },
    {
      match: 'revered shrine dedicated to Lord Mallikarjuna Swamy',
      te: 'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం తెలంగాణ రాష్ట్రం, హైదరాబాద్‌లోని మాధవ నగర్, న్యూ మలక్‌పేట్‌లో శ్రీ మల్లికార్జున స్వామి (మల్లన్న) కు అంకితం చేయబడిన పవిత్ర క్షేత్రం. నిత్య పూజలు, మాస హోమాలు, ఆదివారం భజనలు, గొప్ప ఉత్సవాలు మరియు అన్నదాన సేవ కోసం ఏడాది పొడవునా భక్తులు ఇక్కడికి తరలివస్తారు.',
    },
    {
      match: 'Sri Karanbagh Mallanna Swamy Devasthanam, Madhava Nagar, New Malakpet, Hyderabad – 500059.',
      te: 'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం, మాధవ నగర్, న్యూ మలక్‌పేట్, హైదరాబాద్ – 500059.',
    },
    {
      match: 'Sri Karanbagh Mallanna Swamy Devasthanam, Madhava Nagar, New Malakpet, Hyderabad, Telangana – 500059.',
      te: 'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం, మాధవ నగర్, న్యూ మలక్‌పేట్, హైదరాబాద్, తెలంగాణ – 500059.',
    },
    {
      match: 'Visual layout inspired by Telangana Devasthanam portals.',
      te: 'కాపీరైట్ © 2027 <strong>శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</strong>, హైదరాబాద్, తెలంగాణ. సర్వ హక్కులు ప్రత్యేకించబడినవి. <span style="color:#a999b5;">| తెలంగాణ దేవస్థాన పోర్టల్స్ ప్రేరణతో రూపొందించబడినది.</span>',
    },
    {
      match: 'All Rights Reserved.',
      isFooterBottom: true,
      te: 'కాపీరైట్ © 2027 <strong>శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</strong>. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
    },
    {
      match: 'stands in the heart of Madhava Nagar, New Malakpet',
      te: '<strong>శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</strong> హైదరాబాద్‌లోని మాధవ నగర్, న్యూ మలక్‌పేట్ (ఆస్మాన్‌గఢ్ / సైదాబాద్ ప్రాంతం) – 500059 నందు కొలువై ఉంది. శివుని అవతారంగా, తెలంగాణ అంతటా <em>మల్లన్న</em> గా పూజలందుకునే <strong>శ్రీ మల్లికార్జున స్వామి</strong> కి అంకితమైన ఈ ఆలయం తరతరాలుగా భక్తులకు ఆరోగ్యం, కుటుంబ సౌఖ్యం, ధైర్యం మరియు ఆధ్యాత్మిక శాంతిని ప్రసాదిస్తోంది.',
    },
    {
      match: 'What began as a humble local shrine amidst lush gardens',
      te: 'పచ్చని ఉద్యానవనాల మధ్య ఒక సాధారణ ఆలయంగా మొదలైన ఈ క్షేత్రం, భక్తుల సమిష్టి సహకారంతో ఆగ్నేయ హైదరాబాద్‌లోనే అత్యంత విశిష్టమైన శైవ దేవాలయంగా అభివృద్ధి చెందింది. నిత్య వేద అభిషేకాలు, ప్రతి ఆదివారం భజనలు & ప్రవచనాలు, మాస హోమాలు మరియు వార్షిక జాతర ఉత్సవాలు జంట నగరాల భక్తులను ఏకం చేస్తాయి.',
    },
    {
      match: 'preserves the memory of the serene, verdant garden grove',
      te: '<strong>"కారన్‌బాగ్"</strong> అనే పేరు ఒకప్పుడు ఈ చారిత్రక ప్రాంతాన్ని ఆవరించి ఉన్న ప్రశాంతమైన, పచ్చని ఉద్యానవనాల (<em>బాగ్</em>) జ్ఞాపకాన్ని కాపాడుతుంది. బంతిపూలు, మల్లెలు, బిల్వ దళాల సువాసన మరియు గంటానాదాలతో నిండిన ఉదయపు వాతావరణాన్ని భక్తులు ఎంతో ఇష్టపడతారు.',
    },
    {
      match: 'supports daily Vedic worships, weekly',
      te: 'భక్తులు మరియు ఆలయ కమిటీల దశాబ్దాల అంకితభావ సేవల ద్వారా నిత్య వేద పూజలు, ప్రతి <strong>ఆదివారం భజనలు & కీర్తనలు (సా. 6:00)</strong>, సాంస్కృతిక కార్యక్రమాలు మరియు ముఖ్య పండుగలలో మహా <strong>అన్నదాన సేవ</strong> నిర్విఘ్నంగా నిర్వహించబడుతున్నాయి.',
    },
    {
      match: 'Note for Devotees:',
      te: '<strong>భక్తులకు గమనిక:</strong> సాధారణ దర్శన సమయాలు <strong>ఉదయం 5:30 – 12:30</strong> మరియు <strong>సాయంత్రం 5:00 – 8:30</strong>. మహా శివరాత్రి, శ్రావణ మాసం, కార్తీక మాసం మరియు మల్లన్న జాతర సమయాల్లో ప్రత్యేక పొడిగింపు సమయాలు ప్రకటించబడతాయి. వివరాలకు <strong>+91 9652775341</strong> లో సంప్రదించండి.',
    },
    {
      match: 'Offline Booking Request Notice:',
      te: '<strong>ఆఫ్‌లైన్ బుకింగ్ గమనిక:</strong> ఈ పోర్టల్‌లో లైవ్ పేమెంట్ గేట్‌వే లేదు. ఫారం సమర్పించగానే మీ బ్రౌజర్‌లో ప్రింట్ చేయదగిన రిఫరెన్స్ రసీదు సిద్ధమవుతుంది మరియు దేవాలయ సేవా డెస్క్‌కు (<strong>+91 9652775341</strong>) ఒక్క క్లిక్‌తో <strong>వాట్సాప్ నిర్ధారణ</strong> పంపే లింక్ కనిపిస్తుంది. సేవా రుసుము / దక్షిణను నేరుగా ఆలయ కౌంటర్ వద్ద నిర్ధారించుకోవాలి.',
    },
    {
      match: 'Security Advisory:',
      te: '<strong>భద్రతా సూచన:</strong> ధృవీకరించని నంబర్లకు ఎప్పుడూ నగదు పంపరాదు. ఈ పేజీ ఆఫ్‌లైన్ విరాళ వాగ్దాన రసీదును మాత్రమే రూపొందిస్తుంది. అధికారిక దేవస్థాన ట్రస్ట్ బ్యాంకు / UPI వివరాలను నేరుగా ఆలయ కార్యాలయంలో లేదా <strong>+91 9652775341</strong> కు కాల్ చేసి నిర్ధారించుకోండి.',
    },
    {
      match: 'Offering sacred food to visiting devotees is considered',
      te: '<em>"అన్నం పరబ్రహ్మ స్వరూపం"</em> — ఆలయానికి విచ్చేసే భక్తులకు పవిత్ర భోజనం అందించడం అత్యుత్తమ సేవగా భావించబడుతుంది. మీ విరాళాలు ఏడాది పొడవునా సాత్విక ప్రసాదం మరియు పండుగ అన్నదానాలకు వినియోగించబడతాయి.',
    },
    {
      match: 'Photo Sources:',
      te: '<strong>ఫోటో వనరులు:</strong> <a href="https://www.google.com/maps/place/Karan+Bagh+Mallanna+Temple/@17.3635949,78.5165201,17z/data=!4m15!1m8!3m7!1s0x3bcb9900306c4191:0xa0ae3a7d93333085!2sKaran+Bagh+Mallanna+Temple!8m2!3d17.3635949!4d78.5165201!10e5!16s%2Fg%2F11y371hlxy!3m5!1s0x3bcb9900306c4191:0xa0ae3a7d93333085!8m2!3d17.3635949!4d78.5165201!16s%2Fg%2F11y371hlxy" target="_blank" rel="noopener"><strong>కరణ్‌బాగ్ మల్లన్న ఆలయం గూగుల్ మ్యాప్స్</strong></a> (4.9 ★) మరియు <a href="https://www.instagram.com/karanbagh_mallanna.co.in/" target="_blank" rel="noopener"><strong>@karanbagh_mallanna.co.in</strong></a> ఇన్‌స్టాగ్రామ్ రీల్స్ నుండి సేకరించిన ఫోటోలు. <em>గమనిక:</em> SSL సర్టిఫికెట్ గడువు ముగిసినందున <code>karanbaghmallana.co.in/gallery/</code> తెరవలేకపోయాము.',
    },
    {
      match: 'Latest public updates and devotional reels from',
      te: '<strong>@karanbagh_mallanna.co.in</strong> నుండి తాజా పబ్లిక్ అప్‌డేట్‌లు మరియు భక్తి రీల్స్ (1,800+ ఫాలోవర్స్).',
    },
    {
      match: 'Google Maps Temple Gallery (4.9',
      te: '<strong>గూగుల్ మ్యాప్స్ దేవాలయ చిత్రమాలిక (4.9 ★ · 23 సమీక్షలు):</strong> <a href="https://www.google.com/maps/place/Karan+Bagh+Mallanna+Temple/@17.3635949,78.5165201,17z/data=!4m15!1m8!3m7!1s0x3bcb9900306c4191:0xa0ae3a7d93333085!2sKaran+Bagh+Mallanna+Temple!8m2!3d17.3635949!4d78.5165201!10e5!16s%2Fg%2F11y371hlxy!3m5!1s0x3bcb9900306c4191:0xa0ae3a7d93333085!8m2!3d17.3635949!4d78.5165201!16s%2Fg%2F11y371hlxy" target="_blank" rel="noopener"><strong>కరణ్‌బాగ్ మల్లన్న ఆలయం</strong></a> పబ్లిక్ గూగుల్ మ్యాప్స్ జాబితా నుండి సేకరించిన నిజమైన ఫోటోలు. పూర్తి పరిమాణంలో చూడటానికి ఏ ఫోటోపైనైనా క్లిక్ చేయండి.',
    },
    {
      match: 'Illustrated devotional artwork is displayed as placeholders',
      te: '<strong>గమనిక:</strong> ప్రస్తుతం భక్తిపూరిత దృశ్య చిత్రాలు నమూనాగా ప్రదర్శించబడుతున్నాయి. <code>assets/images/</code> ఫోల్డర్‌లోని ఫైళ్లను ఆలయ అసలు ఫోటోలతో సులభంగా మార్చుకోవచ్చు. పెద్దగా చూడటానికి ఏ చిత్రంపైనైనా క్లిక్ చేయండి.',
    },
    {
      match: 'Template Directory:',
      te: '<strong>నమూనా జాబితా:</strong> వెబ్‌సైట్‌ను అధికారికంగా ప్రచురించే ముందు, క్రింది పదవుల వద్ద ప్రస్తుత ఆలయ కమిటీ ఆమోదించిన అసలు పేర్లను నమోదు చేయండి.',
    },
    {
      match: 'Devotees interested in volunteering for Sunday bhajans',
      te: 'ఆదివారం భజనలు, అన్నదాన ఏర్పాట్లు, మహా శివరాత్రి లేదా వార్షిక జాతర సేవలలో స్వచ్ఛందంగా పాల్గొనాలనుకునే భక్తులు దేవాలయ కార్యాలయాన్ని <a href="tel:+919652775341"><strong>+91 9652775341</strong></a> నంబర్‌లో సంప్రదించగలరు.',
    },
    {
      match: 'Held every Sunday evening at',
      te: 'ప్రతి ఆదివారం సాయంత్రం <strong>6:00 గంటలకు</strong> ప్రధాన మండపంలో నిర్వహించబడుతుంది. భక్తులందరూ కుటుంబ సమేతంగా పాల్గొనవలసిందిగా ఆహ్వానం.',
    },
    {
      match: 'Mahanyasa Purvaka Eka Rudrabhishekam begins at',
      te: 'ప్రతి మాస శివరాత్రి ఉదయం <strong>6:30 గంటలకు</strong> మహాన్యాస పూర్వక ఏకాదశ రుద్రాభిషేకం ప్రారంభమవుతుంది. గోత్ర వివరాలతో ముందుగా నమోదు చేసుకోగలరు.',
    },
    {
      match: 'For all temple inquiries, seva bookings, and donation confirmations, contact only',
      te: 'అన్ని దేవాలయ విచారణలు, సేవా బుకింగ్స్ మరియు విరాళాల నిర్ధారణ కోసం అధికారిక హెల్ప్‌లైన్ నంబర్ <strong>+91 9652775341</strong> ను మాత్రమే సంప్రదించండి.',
    },
    {
      match: 'Madhava Nagar, New Malakpet, Asmangadh / Saidabad,',
      te: 'మాధవ నగర్, న్యూ మలక్‌పేట్, ఆస్మాన్‌గఢ్ / సైదాబాద్,<br>హైదరాబాద్, తెలంగాణ – 500059',
    },
    {
      match: 'By Metro:',
      te: '<strong>మెట్రో ద్వారా:</strong> సమీప స్టేషన్లు <em>మలక్‌పేట్</em> / <em>న్యూ మార్కెట్</em> మెట్రో స్టేషన్ (రెడ్ లైన్), ఆటోలో సుమారు 10 నిమిషాలు.',
    },
    {
      match: 'By Bus:',
      te: '<strong>బస్సు ద్వారా:</strong> మలక్‌పేట్, న్యూ మలక్‌పేట్ మరియు సైదాబాద్ మార్గాలలో TGSRTC సిటీ బస్సులు తరచుగా అందుబాటులో ఉంటాయి.',
    },
    {
      match: 'By Rail:',
      te: '<strong>రైలు ద్వారా:</strong> కాచిగూడ రైల్వే స్టేషన్ (~4 కి.మీ) మరియు సికింద్రాబాద్ జంక్షన్ (~9 కి.మీ) నుండి సులభంగా చేరుకోవచ్చు.',
    },
    {
      match: 'By Road:',
      te: '<strong>రోడ్డు ద్వారా:</strong> మాధవ నగర్‌లోని మలక్‌పేట్–సైదాబాద్ / ఆస్మాన్‌గఢ్ మార్గం సమీపంలో ఉంది.',
    },
    {
      match: 'Account Name:',
      te: '<strong>ఖాతా పేరు:</strong> [అధికారిక ట్రస్ట్ ఖాతా పేరు నమోదు చేయండి]',
    },
    {
      match: 'Bank & Branch:',
      te: '<strong>బ్యాంకు & శాఖ:</strong> [బ్యాంకు పేరు, సైదాబాద్ / మలక్‌పేట్]',
    },
    {
      match: 'Account / IFSC:',
      te: '<strong>ఖాతా / IFSC:</strong> [ఆలయ కార్యాలయంలో నేరుగా నిర్ధారించుకోండి]',
    },
    {
      match: 'Helpline:',
      te: '<strong>హెల్ప్‌లైన్:</strong> <a href="tel:+919652775341">+91 9652775341</a>',
    },
    {
      match: 'Office & Seva Desk:',
      te: 'కార్యాలయం & సేవా డెస్క్: <a href="tel:+919652775341">+91 9652775341</a>',
    },
    {
      match: 'WhatsApp: +91',
      te: 'వాట్సాప్: <a href="https://wa.me/919652775341" target="_blank" rel="noopener">+91 9652775341</a>',
    },
    {
      match: 'Reference Portal:',
      te: 'సమాచార పోర్టల్: <a href="https://karanbaghmallana.co.in" target="_blank" rel="noopener">karanbaghmallana.co.in</a>',
    },
    {
      match: 'Phone / WhatsApp:',
      te: '<strong>ఫోన్ / వాట్సాప్:</strong> <a href="tel:+919652775341">+91 9652775341</a>',
    },
    {
      match: 'Regular Darshan:',
      te: '<strong>సాధారణ దర్శనం:</strong> ఉదయం 5:30 – 12:30 &amp; సాయంత్రం 5:00 – 8:30',
    },
  ];

  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();

  function formatTeluguTime(str) {
    return str
      .replace(/\bSun\s*·/g, 'ఆది ·')
      .replace(/\b(\d{1,2}:\d{2})\s*AM\b/g, 'ఉ. $1')
      .replace(/\b(\d{1,2}:\d{2})\s*PM\b/g, 'సా. $1');
  }

  /* Save original English snapshots once */
  const origDocTitle = document.title;
  const htmlBlockEls = [];
  const textNodes = [];
  const placeholderEls = [];
  const titleAttrEls = [];

  let initialized = false;

  function collectNodes() {
    if (initialized) return;
    initialized = true;

    // 1. Collect block elements matching HTML_BLOCKS
    document.querySelectorAll('p, li, div.notice-banner, div.footer-bottom .container, span').forEach((el) => {
      if (el.closest('.lang-toggle') || el.closest('script') || el.closest('style')) return;
      const t = norm(el.textContent);
      if (!t) return;
      for (const blk of HTML_BLOCKS) {
        if (blk.isFooterBottom) {
          if (el.matches('div.footer-bottom .container') && t.includes(blk.match)) {
            htmlBlockEls.push({ el, origHtml: el.innerHTML, teHtml: blk.te });
            break;
          }
          continue;
        }
        // Avoid matching outer wrapper spans if inner element is better
        if (el.tagName === 'SPAN' && el.querySelector('span')) continue;
        if (t.includes(blk.match)) {
          // Ensure we didn't already capture an ancestor
          if (htmlBlockEls.some((b) => b.el.contains(el))) continue;
          // Ensure we don't grab a huge container
          if (el.children.length > 15) continue;
          htmlBlockEls.push({ el, origHtml: el.innerHTML, teHtml: blk.te });
          break;
        }
      }
    });

    // 2. Collect text nodes outside HTML_BLOCKS and lang toggle
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('script, style, .lang-toggle')) return NodeFilter.FILTER_REJECT;
        if (!norm(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = walker.nextNode())) {
      textNodes.push({ node: n, orig: n.nodeValue });
    }

    // 3. Collect placeholders and title attributes
    document.querySelectorAll('[placeholder]').forEach((el) => {
      placeholderEls.push({ el, orig: el.getAttribute('placeholder') });
    });
    document.querySelectorAll('[title]').forEach((el) => {
      if (el.closest('.lang-toggle')) return;
      titleAttrEls.push({ el, orig: el.getAttribute('title') });
    });
  }

  let currentLang = 'en';

  function apply(lang) {
    collectNodes();
    currentLang = lang === 'te' ? 'te' : 'en';

    document.documentElement.lang = currentLang;
    document.body.classList.toggle('lang-te', currentLang === 'te');

    // Update active button state
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-lang') === currentLang);
    });

    if (currentLang === 'te') {
      document.title = TITLE_MAP[origDocTitle] || 'శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం';

      // Apply exact text nodes first
      for (const item of textNodes) {
        if (!item.node.isConnected) continue;
        const key = norm(item.orig);
        if (TEXT_MAP[key]) {
          item.node.nodeValue = TEXT_MAP[key];
        } else if (/\b(AM|PM)\b/.test(item.orig) && !item.node.parentElement.closest('option')) {
          item.node.nodeValue = formatTeluguTime(item.orig);
        }
      }

      // Apply full HTML block translations (for natural Telugu grammar with inline bold/links)
      for (const blk of htmlBlockEls) {
        blk.el.innerHTML = blk.teHtml;
      }

      // Placeholders
      for (const item of placeholderEls) {
        const key = norm(item.orig);
        if (PLACEHOLDER_MAP[key]) item.el.setAttribute('placeholder', PLACEHOLDER_MAP[key]);
      }

      // Title attributes
      for (const item of titleAttrEls) {
        const map = {
          'Telangana Heritage Crest': 'తెలంగాణ వారసత్వ చిహ్నం',
          'Om Namah Shivaya': 'ఓం నమః శివాయ',
          'Adjust Text Size': 'అక్షరాల పరిమాణం మార్చండి',
          'Decrease font size': 'అక్షరాలను చిన్నవి చేయండి',
          'Reset font size': 'సాధారణ పరిమాణం',
          'Increase font size': 'అక్షరాలను పెద్దవి చేయండి',
          'YouTube': 'యూట్యూబ్',
          'Instagram': 'ఇన్‌స్టాగ్రామ్',
          'WhatsApp': 'వాట్సాప్',
        };
        if (map[item.orig]) item.el.setAttribute('title', map[item.orig]);
      }
    } else {
      // Restore exact original English
      document.title = origDocTitle;

      for (const blk of htmlBlockEls) {
        blk.el.innerHTML = blk.origHtml;
      }

      for (const item of textNodes) {
        if (item.node.isConnected) {
          item.node.nodeValue = item.orig;
        }
      }

      for (const item of placeholderEls) {
        item.el.setAttribute('placeholder', item.orig);
      }

      for (const item of titleAttrEls) {
        item.el.setAttribute('title', item.orig);
      }
    }

    localStorage.setItem('kb_lang', currentLang);
  }

  window.KBI18n = {
    apply,
    getLang: () => currentLang,
    t: (en, te) => (currentLang === 'te' ? te : en),
    formatTeluguTime,
  };
})();
