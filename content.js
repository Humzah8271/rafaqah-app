/* Rafaqah app: ALL the wording lives in this file.
   Sources: "Your Umrah Guidebook v0.2" (Products\12), "Umrah at a Glance" (Products\16)
   and the live site's checked Arabic (Theme v2\locales\en.default.json).
   Quran verses: Arabic + English meaning + reference only. Never add transliteration to a verse.
   Quran Arabic was copied from quran.com (imlaei script) and matched letter for letter on 18 Nov 2026.
   who: "b" = brothers only, "s" = sisters only, missing = everyone.
   more: longer explanation, shown behind a "More" tap. duaMore: an optional dua, shown behind "Show the dua". */
window.RQ = {
  version: "2.1 (6 Dec 2026)",
  disclaimer: "Where scholars differ, follow your own scholar or group leader.",

  reminder: { ar: "وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ", en: "And complete the Hajj and Umrah for Allah.", ref: "Quran · Al-Baqarah 2:196" },

  duas: {
    intention: {
      title: "Entering ihram for Umrah", when: "At or before the miqat",
      ar: "لَبَّيْكَ اللَّهُمَّ عُمْرَةً", tr: "Labbayka Allāhumma ʿumratan",
      en: "Here I am, O Allah, for Umrah.",
      note: "The intention is in your heart. No long “intention prayer” is needed."
    },
    condition: {
      title: "The condition (only if you may not finish)", when: "When entering ihram, only if needed",
      ar: "فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي", tr: "Fa in ḥabasanī ḥābisun fa maḥillī ḥaythu ḥabastanī",
      en: "If anything stops me, I leave ihram where You stop me.",
      note: "Only if you fear you can’t finish. If you are then stopped, you leave ihram where you are, with no penalty."
    },
    talbiyah: {
      title: "The talbiyah", when: "Often, from entering ihram until you begin tawaf",
      ar: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
      tr: "Labbayk Allāhumma labbayk, labbayka lā sharīka laka labbayk, innal-ḥamda wan-niʿmata laka wal-mulk, lā sharīka lak",
      en: "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. All praise, all blessings and all sovereignty belong to You. You have no partner.",
      src: "Sahih al-Bukhari 1549 · Sahih Muslim 1184",
      note: "Men say it aloud; women say it quietly."
    },
    enterMosque: {
      title: "Entering the mosque", when: "Right foot first",
      ar: "بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      tr: "Bismillāh, waṣ-ṣalātu was-salāmu ʿalā rasūlillāh. Allāhumma iftaḥ lī abwāba raḥmatik",
      en: "In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, open for me the gates of Your mercy."
    },
    blackStone: {
      title: "At the Black Stone", when: "At the start, and each time you reach it",
      ar: "بِسْمِ اللَّهِ، وَاللَّهُ أَكْبَرُ", tr: "Bismillāh, wallāhu akbar",
      en: "In the name of Allah. Allah is the Greatest.",
      note: "Each time after: raise your right hand and say Allāhu akbar."
    },
    yemeni: {
      title: "Between the Yemeni corner and the Black Stone", when: "Every circuit of tawaf",
      quran: true, ref: "Quran · Al-Baqarah 2:201",
      ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."
    },
    maqam: {
      title: "Before the two rak’ahs", when: "After tawaf, behind Maqam Ibrahim if there is room",
      quran: true, ref: "Quran · Al-Baqarah 2:125",
      ar: "وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى",
      en: "And take the standing place of Ibrahim as a place of prayer.",
      note: "Many recite al-Kafirun, then al-Ikhlas, in the 2 rak’ahs."
    },
    safaVerse: {
      title: "Climbing Safa", when: "The first time only, at the start of sa’ee",
      quran: true, ref: "Quran · Al-Baqarah 2:158",
      ar: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ",
      en: "Indeed, Safa and Marwah are among the symbols of Allah."
    },
    abdau: {
      title: "At Safa, after the verse", when: "The first time only, at Safa",
      ar: "أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ", tr: "Abdaʾu bimā badaʾa Allāhu bih",
      en: "I begin with what Allah began with."
    },
    safaDhikr: {
      title: "On Safa and Marwah", when: "On Safa and Marwah, 3 times, facing the Kaaba",
      note: "Raise your hands in dua (not as for prayer). Make your own dua between each time.",
      ar: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
      tr: "Allāhu akbar ×3. Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr. Lā ilāha illallāhu waḥdah, anjaza waʿdah, wa naṣara ʿabdah, wa hazamal-aḥzāba waḥdah",
      en: "Allah is the Greatest (×3). There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He has power over all things. There is no god but Allah alone. He fulfilled His promise, gave victory to His servant, and alone defeated the confederates."
    },
    ibnMasud: {
      title: "During sa’ee (optional)", when: "Any time while walking",
      ar: "رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ", tr: "Rabbighfir warḥam, innaka antal-aʿazzul-akram",
      en: "My Lord, forgive and have mercy. You are the Most Mighty, the Most Generous.",
      src: "Reported from the Companion Ibn Masʿud · Muṣannaf Ibn Abī Shaybah",
      note: "From a Companion, not the Prophet ﷺ. Any dua is fine."
    },
    acceptance: {
      title: "A dua for acceptance", when: "When your Umrah is complete",
      quran: true, ref: "Quran · Al-Baqarah 2:127",
      ar: "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
      en: "Our Lord, accept from us. You are the All-Hearing, the All-Knowing."
    },
    travel: {
      title: "Setting off on your journey", when: "When you set off",
      quran: true, ref: "Quran · Az-Zukhruf 43:13–14",
      ar: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
      en: "Glory be to the One who has placed this at our service, when we could not have done it ourselves. And to our Lord we will surely return.",
      note: "Say Allāhu akbar 3 times first."
    },
    leaveMosque: {
      title: "Leaving the mosque", when: "Left foot first",
      ar: "بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
      tr: "Bismillāh, waṣ-ṣalātu was-salāmu ʿalā rasūlillāh. Allāhumma innī asʾaluka min faḍlik",
      en: "In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, I ask You of Your bounty."
    }
  },

  /* The order the duas appear on the Duas screen */
  duaOrder: ["travel", "intention", "condition", "talbiyah", "enterMosque", "blackStone", "yemeni", "maqam", "safaVerse", "abdau", "safaDhikr", "ibnMasud", "acceptance", "leaveMosque"],

  stages: [
    {
      id: "prepare", n: 1, title: "Before you travel", tag: "Weeks before",
      intro: "A little preparation makes the day calm.",
      sections: [
        { h: "Weeks before", todo: true, items: [
          { t: "Make sincere tawbah, and settle any debts you can." },
          { t: "Check your visa and vaccinations (Nusuk app)." },
          { t: "Practise the duas out loud." },
          { t: "Collect dua requests from family and friends.", link: "#/requests", linkText: "My dua list" },
          { t: "Pack your bag.", link: "#/packing", linkText: "Packing list" }
        ]},
        { h: "Periods", who: "s", items: [
          { t: "Period before Umrah? Still enter ihram at the miqat. Do tawaf only once it ends and you have done ghusl." },
          { t: "Period starts after a valid tawaf? You can still do sa’ee and cut your hair." },
          { t: "Can’t stay until it ends? Ask a scholar before you leave." }
        ]},
        { h: "The day you leave", todo: true, items: [
          { t: "Trim your nails, remove unwanted hair and do ghusl." },
          { t: "Perfume your body, not the cloths, before ihram. None once in ihram.", who: "b" },
          { t: "Wear the ihram cloths at home or the airport.", who: "b", more: "Putting them on is not entering ihram. You enter ihram later, with the intention." },
          { t: "Flying over the miqat? Keep your ihram in your hand luggage." },
          { t: "As you set off, say:", dua: "travel" }
        ]}
      ]
    },
    {
      id: "ihram", n: 2, title: "Ihram", tag: "At the miqat",
      intro: "Be in ihram before you cross the miqat.",
      sections: [
        { h: "What to wear", items: [
          { t: "Two plain white sheets. Nothing tailored, like shirts or trousers.", who: "b", more: "One round the waist, one over the shoulders. Hems, sewn labels and belts are fine." },
          { t: "Sandals that show the ankle bone. Keep your head uncovered.", who: "b" },
          { t: "Loose, modest clothes in any colour. No niqab or gloves.", who: "s", more: "You may let your outer covering hang over your face in front of non-mahram men; in the view followed here it may touch your face." }
        ]},
        { h: "Where is my miqat?", items: [
          { t: "Flying to Jeddah: enter ihram on the plane, before the miqat. Don’t wait for Jeddah.", more: "Ask the crew when. A typical direct UK route passes in line with al-Juhfah, near Rabigh, but the actual route decides this." },
          { t: "Going to Madinah first: your miqat is Dhul Hulayfah (Abyar Ali)." }
        ]},
        { h: "Entering ihram", steps: true, items: [
          { t: "At the miqat, intend Umrah in your heart and say:", dua: "intention" },
          { t: "Afraid you may not finish? You can add a condition.", dua: "condition", duaMore: true },
          { t: "Say the talbiyah often until tawaf begins.", dua: "talbiyah" }
        ]},
        { h: "Not allowed in ihram", warn: true, items: [
          { t: "Perfume, or scented soap and wipes." },
          { t: "Cutting hair or nails." },
          { t: "Fitted clothes, or covering your head.", who: "b" },
          { t: "A niqab or gloves.", who: "s" },
          { t: "Hunting or harming animals." },
          { t: "Intimacy, arguing and bad language." },
          { t: "Getting married." }
        ]},
        { h: "If a rule is broken", more: true, items: [
          { t: "Forgot, didn’t know, or were forced? No penalty in the view followed here. Stop as soon as you realise." },
          { t: "On purpose (for example clothes or perfume): fast 3 days, feed 6 poor people, or sacrifice a sheep." },
          { t: "Intimacy and hunting are more serious. Ask a scholar." },
          { t: "Hanafi rulings differ. Ask your own scholar." }
        ]}
      ]
    },
    {
      id: "arrive", n: 3, title: "Arriving in Makkah", tag: "Before tawaf",
      intro: "Take your time. You stay in ihram until the end.",
      sections: [
        { h: "Getting ready", steps: true, items: [
          { t: "Rest at your hotel first if you need to." },
          { t: "Agree a meeting gate and time with your group.", link: "#/card", linkText: "Save it in My card" },
          { t: "Take a bag for your shoes." },
          { t: "Make wudu.", more: "Most scholars make wudu a condition of tawaf. Hanafis call it wajib; a few scholars don’t require it." },
          { t: "Enter with your right foot and say:", dua: "enterMosque" },
          { t: "When you first see the Kaaba, make any dua." },
          { t: "Stop the talbiyah when tawaf begins." }
        ]}
      ]
    },
    {
      id: "tawaf", n: 4, title: "Tawaf", tag: "7 circuits", counter: "tawaf",
      intro: "Seven circuits, the Kaaba on your left.",
      sections: [
        { h: "Getting ready", who: "b", items: [
          { t: "Uncover your right shoulder (idtiba’) for this tawaf only.", who: "b", more: "Put the middle of the top sheet under your right arm, with both ends over your left shoulder. Cover it again afterwards, including for prayer." }
        ]},
        { h: "Where to start", steps: true, items: [
          { t: "Start at the Black Stone corner.", more: "Look for the green light on the wall and the brown line on the floor." },
          { t: "Face the Stone. Touch or kiss it if easy; if not, raise your right hand and say:", dua: "blackStone" },
          { t: "Never push anyone to reach it." }
        ]},
        { h: "Walking the circuits", steps: true, items: [
          { t: "Walk anticlockwise, the Kaaba on your left." },
          { t: "First 3 circuits: walk briskly (raml).", who: "b", more: "Short, quick steps, only if the crowd allows." },
          { t: "Stay outside the curved wall (al-Hijr), or the circuit won’t count." },
          { t: "Yemeni corner: touch it if easy. Don’t kiss it or wave at it." },
          { t: "Between the Yemeni corner and the Black Stone:", dua: "yemeni" },
          { t: "Back at the Black Stone: raise your right hand and say Allāhu akbar. One circuit done." },
          { t: "There is no set dua for each circuit. Use your own words." }
        ]},
        { h: "Lost count?", more: true, items: [
          { t: "Go with the lower number you are sure of. Ignore doubts once you have finished." }
        ]},
        { h: "After the 7 circuits", steps: true, items: [
          { t: "Cover your right shoulder.", who: "b" },
          { t: "Pray 2 rak’ahs behind Maqam Ibrahim, or anywhere in the mosque.", dua: "maqam" },
          { t: "Drink Zamzam and make dua." },
          { t: "Then go to sa’ee.", more: "You may touch the Black Stone again first, if it is easy (optional)." }
        ]}
      ]
    },
    {
      id: "sai", n: 5, title: "Sa’ee", tag: "7 lengths", counter: "sai",
      intro: "Start at Safa, finish at Marwah.",
      sections: [
        { h: "At Safa", steps: true, items: [
          { t: "Climb Safa and recite:", dua: "safaVerse" },
          { t: "Then say:", dua: "abdau" },
          { t: "Face the Kaaba, raise your hands and say this 3 times:", dua: "safaDhikr" }
        ]},
        { h: "Walking", steps: true, items: [
          { t: "Safa to Marwah is 1. Back to Safa is 2. You finish at Marwah on 7." },
          { t: "Jog lightly between the green lights.", who: "b" },
          { t: "Walk normally between the green lights.", who: "s" },
          { t: "Make any dua. There is one that some say.", dua: "ibnMasud", duaMore: true },
          { t: "At Marwah, repeat what you said at Safa, without the verse." }
        ]},
        { h: "Good to know", more: true, items: [
          { t: "Wudu is recommended, not required." },
          { t: "Period started after tawaf? You can still do sa’ee.", who: "s" }
        ]}
      ]
    },
    {
      id: "hair", n: 6, title: "Cutting the hair", tag: "To finish",
      intro: "The last step.",
      sections: [
        { h: "How much", items: [
          { t: "Shave your head (best), or shorten the hair all over it.", who: "b", more: "Hanafi minimum: a fingertip’s length from at least a quarter of the head." },
          { t: "Cut a fingertip’s length (1–2 cm) from the ends of all your hair.", who: "s", more: "Do it out of sight of non-mahram men. Layered hair: take some from each layer." },
          { t: "Barbers are near Marwah. Ask for a new blade.", who: "b" }
        ]},
        { h: "Your Umrah is complete. Alhamdulillah.", done: true, items: [
          { t: "You are out of ihram. Everything is allowed again." },
          { t: "Ask Allah to accept it:", dua: "acceptance" }
        ]}
      ]
    }
  ],

  mistakes: [
    { h: "Passing the miqat without ihram", t: "Enter ihram before the miqat, not at Jeddah. Missed it? Go back if you can; if not, ask a scholar." },
    { h: "Shoulder bare outside tawaf", t: "Only for this tawaf. Cover it for prayer.", who: "b" },
    { h: "Starting before the Black Stone", t: "Start at the brown line, by the green light." },
    { h: "Walking through al-Hijr", t: "Stay outside the curved wall, or the circuit won’t count." },
    { h: "Pushing to reach the Stone", t: "Never push. Raising your hand is enough." },
    { h: "Kissing the Yemeni corner", t: "Touch it if easy. Don’t kiss or wave at it." },
    { h: "Raml in all 7 circuits", t: "Brothers only, first 3 circuits only." },
    { h: "A “special dua” for each circuit", t: "There isn’t one. Use your own words." },
    { h: "Starting sa’ee at Marwah", t: "Start at Safa. There and back is 2 lengths." },
    { h: "Jogging between the green lights", t: "Only brothers jog there.", who: "s" },
    { h: "Cutting a few strands", t: "Not enough. Cut from all over the head." },
    { h: "Filming the rites", t: "Put the phone away during worship." }
  ],

  packing: [
    { h: "Documents", items: ["Passport", "Visa", "Flight and hotel details", "Nusuk app set up", "Travel insurance", "Emergency contacts card", "Copies of everything, in a separate bag"] },
    { h: "For brothers", who: "b", items: ["2 sets of ihram (one to change into)", "A belt with zipped pockets", "Safety pins", "Sandals that leave the ankle bone showing"] },
    { h: "For sisters", who: "s", items: ["Comfortable, loose clothing", "Plain hijabs", "Comfortable walking shoes", "A small bag"] },
    { h: "Unscented toiletries", items: ["Soap", "Shampoo", "Deodorant", "Wipes", "Sun cream (check it is fragrance-free)", "Toothbrush or miswak", "Nail clippers (for after Umrah)"] },
    { h: "Health", items: ["Your medicines, in their original packs", "Plasters and blister plasters", "Painkillers", "Rehydration sachets", "Unscented hand sanitiser", "A face mask for crowds"] },
    { h: "Worship", items: ["A pocket prayer mat", "A tasbih or counter", "Your list of duas"] },
    { h: "Practical", items: ["Power bank", "Refillable water bottle", "Drawstring bag for your shoes in the mosque", "Light foldable umbrella for the sun"] }
  ],

  /* Arabic help phrases: same text and recordings as rafaqah.com (Website\Arabic phrases, 19 Nov 2026).
     Recordings: audio\ph-<id>.mp3 (ElevenLabs, checked back with Arabic speech-to-text; not yet checked by a native speaker). */
  phraseGroups: ["Lost or need help", "In the Haram", "Health", "Lost property", "Everyday"],
  phrases: [
    { id: "help", g: 0, en: "Please help me.", ar: "سَاعِدْنِي مِنْ فَضْلِك", say: "sa-'id-ni min fad-lak" },
    { id: "lost", g: 0, en: "I am lost.", ar: "لَقَدْ ضَلَلْتُ الطَّرِيق", say: "la-qad da-lal-tu at-ta-reeq" },
    { id: "group", g: 0, en: "I have lost my group.", ar: "فَقَدْتُ مَجْمُوعَتِي", say: "fa-qad-tu maj-moo-'a-tee", card: "leader" },
    { id: "hotel", g: 0, en: "Please take me to this hotel.", ar: "خُذْنِي إِلَى هٰذَا الْفُنْدُق مِنْ فَضْلِك", say: "khudh-nee i-la ha-dhal fun-duq min fad-lak", card: "hotel" },
    { id: "number", g: 0, en: "Please call this number.", ar: "اِتَّصِلْ بِهٰذَا الرَّقْم مِنْ فَضْلِك", say: "it-ta-sil bi-ha-dhar raqm min fad-lak", card: "leader" },
    { id: "gate", g: 1, en: "Where is this gate?", ar: "أَيْنَ هٰذَا الْبَاب؟", say: "ay-na ha-dhal baab?", card: "gate" },
    { id: "toilet", g: 1, en: "Where is the toilet?", ar: "أَيْنَ دَوْرَةُ الْمِيَاه؟", say: "ay-na daw-ra-tul mi-yaah?" },
    { id: "wudu", g: 1, en: "Where can I make wudu?", ar: "أَيْنَ أَمَاكِنُ الْوُضُوء؟", say: "ay-na a-ma-ki-nul wu-doo'?" },
    { id: "sisters", g: 1, en: "Where is the women’s prayer area?", ar: "أَيْنَ مُصَلَّى النِّسَاء؟", say: "ay-na mu-sal-lan ni-saa'?" },
    { id: "masa", g: 1, en: "Where is the Mas’a (Safa and Marwah)?", ar: "أَيْنَ الْمَسْعَى؟", say: "ay-nal mas-'a?" },
    { id: "doctor", g: 2, en: "I need a doctor.", ar: "أَحْتَاجُ إِلَى طَبِيب", say: "ah-taa-ju i-la ta-beeb" },
    { id: "ambulance", g: 2, en: "Please call an ambulance.", ar: "اُطْلُبِ الْإِسْعَاف مِنْ فَضْلِك", say: "ut-lu-bil is-'aaf min fad-lak" },
    { id: "diabetes", g: 2, en: "I have diabetes.", ar: "عِنْدِي مَرَضُ السُّكَّرِي", say: "'in-dee ma-ra-dus suk-ka-ree" },
    { id: "pharmacy", g: 2, en: "Where is the nearest pharmacy?", ar: "أَيْنَ أَقْرَبُ صَيْدَلِيَّة؟", say: "ay-na aq-ra-bu say-da-liy-ya?" },
    { id: "bag", g: 3, en: "I have lost my bag.", ar: "فَقَدْتُ حَقِيبَتِي", say: "fa-qad-tu ha-qee-ba-tee" },
    { id: "property", g: 3, en: "Where is lost property?", ar: "أَيْنَ مَكْتَبُ الْمَفْقُودَات؟", say: "ay-na mak-ta-bul maf-qoo-daat?" },
    { id: "noarabic", g: 4, en: "I don’t speak Arabic.", ar: "لَا أَتَكَلَّمُ الْعَرَبِيَّة", say: "laa a-ta-kal-la-mul 'a-ra-biy-ya" },
    { id: "english", g: 4, en: "Do you speak English?", ar: "هَلْ تَتَكَلَّمُ الْإِنْجْلِيزِيَّة؟", say: "hal ta-ta-kal-la-mul in-glee-ziy-ya?" },
    { id: "taxi", g: 4, en: "How much to the Haram?", ar: "بِكَمْ إِلَى الْحَرَم؟", say: "bi-kam i-lal ha-ram?" },
    { id: "thanks", g: 4, en: "Thank you, may Allah reward you.", ar: "شُكْرًا، جَزَاكَ اللّٰهُ خَيْرًا", say: "shuk-ran, ja-zaa-kal-laa-hu khay-ran" }
  ],

  /* How-to videos: the same files as rafaqah.com/pages/videos (Shopify video CDN). They stream, so they need a signal. */
  videos: [
    { id: "umrah-step-by-step", title: "Umrah, step by step", len: "53 sec", art: "journey", src: "https://cdn.shopify.com/videos/c/vp/4210de46cf6645f4a1fb374571d1c8a0/4210de46cf6645f4a1fb374571d1c8a0.HD-720p-1.6Mbps-102884274.mp4" },
    { id: "ihram", title: "How to wear ihram", len: "1 min", art: "ihram", who: "b", src: "https://cdn.shopify.com/videos/c/vp/ffa9d3c00c604b2ebffc6def80528980/ffa9d3c00c604b2ebffc6def80528980.HD-720p-1.6Mbps-102242467.mp4" },
    { id: "tie-ihram", title: "Ways to tie ihram", len: "47 sec", art: "prepare", who: "b", src: "https://cdn.shopify.com/videos/c/vp/980af65837c74b9c80191c5077260400/980af65837c74b9c80191c5077260400.HD-720p-1.6Mbps-102870681.mp4" },
    { id: "sisters-first-umrah", title: "Sisters: your first Umrah", len: "1 min", art: "welcome", who: "s", src: "https://cdn.shopify.com/videos/c/vp/24bdcae9a9024d888223066bcb5553ab/24bdcae9a9024d888223066bcb5553ab.HD-720p-1.6Mbps-102874022.mp4" },
    { id: "what-not-to-do-in-ihram", title: "What not to do in ihram", len: "50 sec", art: "mistakes", src: "https://cdn.shopify.com/videos/c/vp/52f4c41e5b2d4c5097299d3aa9afa577/52f4c41e5b2d4c5097299d3aa9afa577.HD-720p-1.6Mbps-102874024.mp4" },
    { id: "duas-before-umrah", title: "6 duas to learn first", len: "1 min 8", art: "duas", src: "https://cdn.shopify.com/videos/c/vp/b2cceae7f5b344f3a15f7e12107b55b8/b2cceae7f5b344f3a15f7e12107b55b8.HD-720p-1.6Mbps-102874027.mp4" },
    { id: "first-day-in-makkah", title: "Your first day in Makkah", len: "51 sec", art: "arrive", src: "https://cdn.shopify.com/videos/c/vp/00473654a27a4a2ab93a2f6c2b263c9b/00473654a27a4a2ab93a2f6c2b263c9b.HD-720p-1.6Mbps-102874026.mp4" },
    { id: "tawaf-and-saee", title: "Tawaf and sa’ee", len: "1 min 11", art: "tawaf", src: "https://cdn.shopify.com/videos/c/vp/009c58ca289d40cabfd5c36f24f12b54/009c58ca289d40cabfd5c36f24f12b54.HD-720p-1.6Mbps-102884273.mp4" },
    { id: "cutting-the-hair", title: "Cutting the hair", len: "52 sec", art: "hair", src: "https://cdn.shopify.com/videos/c/vp/424392e1b1d04b6191f45d8236a8aef4/424392e1b1d04b6191f45d8236a8aef4.HD-720p-1.6Mbps-102874025.mp4" },
    { id: "packing", title: "Packing and your emergency card", len: "57 sec", art: "packing", src: "https://cdn.shopify.com/videos/c/vp/7260837ababf445ca76e6d8edd3619f7/7260837ababf445ca76e6d8edd3619f7.HD-720p-1.6Mbps-102870680.mp4" },
    { id: "your-kit", title: "What’s in your Rafaqah kit", len: "44 sec", art: "more", src: "https://cdn.shopify.com/videos/c/vp/cab31adb6faf443c9515c954a10318ef/cab31adb6faf443c9515c954a10318ef.HD-720p-1.6Mbps-102407952.mp4" }
  ]
};
