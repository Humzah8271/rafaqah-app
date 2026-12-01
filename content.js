/* Rafaqah app: ALL the wording lives in this file.
   Sources: "Your Umrah Guidebook v0.2" (Products\12), "Umrah at a Glance" (Products\16)
   and the live site's checked Arabic (Theme v2\locales\en.default.json).
   Quran verses: Arabic + English meaning + reference only. Never add transliteration to a verse.
   Quran Arabic was copied from quran.com (imlaei script) and matched letter for letter on 18 Nov 2026.
   who: "b" = brothers only, "s" = sisters only, missing = everyone. */
window.RQ = {
  version: "1.0 (18 Nov 2026)",
  disclaimer: "Where scholars differ, follow your own scholar or group leader.",

  reminder: { ar: "وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ", en: "And complete the Hajj and Umrah for Allah.", ref: "Quran · Al-Baqarah 2:196" },

  duas: {
    intention: {
      title: "Entering ihram for Umrah", when: "At or before the miqat",
      ar: "لَبَّيْكَ اللَّهُمَّ عُمْرَةً", tr: "Labbayka Allāhumma ʿumratan",
      en: "Here I am, O Allah, for Umrah.",
      note: "The intention is in your heart. A long spoken “intention prayer” is not required."
    },
    condition: {
      title: "The condition (only if you may not finish)", when: "When entering ihram, only if you reasonably fear illness or another obstacle",
      ar: "فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي", tr: "Fa in ḥabasanī ḥābisun fa maḥillī ḥaythu ḥabastanī",
      en: "If anything stops me, I leave ihram where You stop me.",
      note: "Not a routine requirement for everyone. If something genuinely stops you, you may come out of ihram where you are, without a penalty."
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
      note: "Each later time, raise your right hand towards it and say Allāhu akbar."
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
      note: "You may recite this before praying. Many recite Surah al-Kafirun (109) in the first rak’ah and Surah al-Ikhlas (112) in the second."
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
      title: "On Safa and Marwah", when: "Facing the Kaaba, hands raised in dua (not as for prayer). Three times, with your own dua between each",
      ar: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
      tr: "Allāhu akbar ×3. Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shayʾin qadīr. Lā ilāha illallāhu waḥdah, anjaza waʿdah, wa naṣara ʿabdah, wa hazamal-aḥzāba waḥdah",
      en: "Allah is the Greatest (×3). There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He has power over all things. There is no god but Allah alone. He fulfilled His promise, gave victory to His servant, and alone defeated the confederates."
    },
    ibnMasud: {
      title: "During sa’ee (optional)", when: "Any time while walking",
      ar: "رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ", tr: "Rabbighfir warḥam, innaka antal-aʿazzul-akram",
      en: "My Lord, forgive and have mercy. You are the Most Mighty, the Most Generous.",
      src: "Reported from the Companion Ibn Masʿud · Muṣannaf Ibn Abī Shaybah",
      note: "Not a saying of the Prophet ﷺ and not a required formula. Any dua or dhikr is fine."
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
      note: "Begin with Allāhu akbar three times, then recite the verse."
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
      intro: "A little preparation now makes the day itself calm.",
      sections: [
        { h: "Two to four weeks before", todo: true, items: [
          { t: "Make sincere tawbah (repentance). Settle any debts you can, and ask forgiveness from people you have wronged." },
          { t: "Learn the steps in this app, and practise the duas out loud." },
          { t: "Check your visa and vaccinations with your travel agent and the official Saudi Nusuk app." },
          { t: "Write your list of duas, including the people who asked you to pray for them." },
          { t: "Go through the packing list.", link: "#/packing", linkText: "Open the packing list" }
        ]},
        { h: "Periods", who: "s", items: [
          { t: "If your period starts before your Umrah, you still enter ihram at the miqat. Do not perform tawaf while menstruating; wait until your period ends, do ghusl, then perform tawaf." },
          { t: "If your period begins after a valid tawaf, you may complete sa’ee and cut your hair." },
          { t: "If you cannot stay until you are pure, ask a scholar for an individual ruling before leaving or before trying to come out of ihram." }
        ]},
        { h: "The day you leave", todo: true, items: [
          { t: "Trim your nails, remove unwanted body hair and do ghusl at home." },
          { t: "Applying perfume to the body before entering ihram is recommended. Don’t perfume the ihram cloths, and don’t reapply perfume once in ihram.", who: "b" },
          { t: "You can put on the ihram cloths at home or at the airport. Putting on the cloths is not entering ihram: that happens with the intention, at or before the miqat.", who: "b" },
          { t: "If you will cross the miqat in the air, keep your ihram in your hand luggage, not in the hold." },
          { t: "Say the dua for setting off.", dua: "travel" }
        ]}
      ]
    },
    {
      id: "ihram", n: 2, title: "Ihram", tag: "At the miqat",
      intro: "The miqat is the boundary where you must already be in ihram.",
      sections: [
        { h: "What to wear", items: [
          { t: "A waist wrapper (izar) and an upper wrap (rida); clean white cloth is recommended. Hems, sewn labels and belts are fine. Not allowed: clothing tailored to the body or limbs, such as shirts and trousers.", who: "b" },
          { t: "Sandals that leave the top of the foot and the ankle bone uncovered. Don’t cover your head.", who: "b" },
          { t: "Loose, opaque, modest clothing in any colour. Do not wear a niqab or gloves. You may cover your face with your outer covering in front of non-mahram men; according to the view followed here, it may touch your face.", who: "s" }
        ]},
        { h: "Where is my miqat?", items: [
          { t: "Flying straight from the UK to Jeddah: enter ihram before crossing the miqat. Prepare early and confirm the timing with the crew. Jeddah is beyond the miqat, so don’t wait until you land." },
          { t: "A typical direct UK route passes in line with al-Juhfah, near Rabigh, but the actual route decides this." },
          { t: "Going to Madinah first: your miqat is Dhul Hulayfah (Abyar Ali), on the way out of Madinah to Makkah." }
        ]},
        { h: "Entering ihram", steps: true, items: [
          { t: "At or before the miqat, intend Umrah in your heart and say:", dua: "intention" },
          { t: "Only if you reasonably fear you may not be able to finish (for example, illness), add this condition:", dua: "condition" },
          { t: "Say the talbiyah often from now until you begin tawaf.", dua: "talbiyah" }
        ]},
        { h: "Not allowed in ihram", warn: true, items: [
          { t: "Perfume, or scented soap, shampoo or wipes. Pack unscented ones." },
          { t: "Cutting or removing hair, or cutting nails." },
          { t: "Clothing tailored to the body or limbs (shirts, trousers, underwear), or covering the head.", who: "b" },
          { t: "Wearing a niqab or gloves.", who: "s" },
          { t: "Hunting, or harming animals." },
          { t: "Marital relations, or anything leading to them. Arguing and bad language." },
          { t: "Getting married, or arranging a marriage." }
        ]},
        { h: "If a restriction is broken", more: true, items: [
          { t: "According to the view followed here, genuine forgetfulness, ignorance or being forced excuses you from expiation. Stop as soon as you realise." },
          { t: "Deliberate breaches have different rulings. For clothing, perfume and similar breaches, the expiation (fidyat al-adhā) is a choice of: fasting three days, feeding six poor people, or sacrificing a sheep." },
          { t: "Marital relations and hunting have separate, more serious rulings: ask a scholar." },
          { t: "Hanafi rulings differ on several of these points. Ask your own scholar if you follow the Hanafi school." }
        ]}
      ]
    },
    {
      id: "arrive", n: 3, title: "Arriving in Makkah", tag: "Before tawaf",
      intro: "Take your time. You stay in ihram until your Umrah is complete.",
      sections: [
        { h: "Getting ready", steps: true, items: [
          { t: "Settle at your hotel and rest if you need to. You stay in ihram." },
          { t: "Agree a meeting point and a time with your group. Men and women pray in separate areas, so choose a gate number before you go in." },
          { t: "Take a shoe bag, so your shoes come with you and are never lost at the door." },
          { t: "Make wudu before tawaf.", more: "The majority regard wudu as a condition of tawaf; the Hanafis regard it as wajib rather than a condition; some other scholars do not consider it obligatory." },
          { t: "Enter Masjid al-Haram with your right foot and say:", dua: "enterMosque" },
          { t: "When you first see the Kaaba, make any dua you like, sincerely." },
          { t: "Stop saying the talbiyah when you begin tawaf." }
        ]}
      ]
    },
    {
      id: "tawaf", n: 4, title: "Tawaf", tag: "7 circuits", counter: "tawaf",
      intro: "Seven circuits around the Kaaba, keeping it on your left.",
      sections: [
        { h: "Getting ready", who: "b", items: [
          { t: "Idtiba’: put the middle of the rida under your right armpit, with both ends over your left shoulder, so your right shoulder is bare. Only during this tawaf; cover it again afterwards, including for prayer.", who: "b" }
        ]},
        { h: "Where to start", steps: true, items: [
          { t: "Start at the corner with the Black Stone. There is a brown line on the floor and a green light on the wall opposite it." },
          { t: "Face the Black Stone. If you can kiss or touch it without pushing anyone, do so. Otherwise raise your right hand towards it, without kissing your hand, and say:", dua: "blackStone" },
          { t: "Never push or harm others to reach the Stone." }
        ]},
        { h: "Walking the circuits", steps: true, items: [
          { t: "Walk anticlockwise, keeping the Kaaba on your left." },
          { t: "Raml, first 3 circuits only: walk briskly with short steps, if the crowd allows. Walk normally in circuits 4 to 7.", who: "b" },
          { t: "Go around the outside of the semicircular wall, al-Hijr. A circuit that passes through the Hijr does not count." },
          { t: "Yemeni corner (the corner before the Black Stone): touch it with your right hand if it is easy. Don’t kiss it. If you can’t reach it, walk on with no gesture." },
          { t: "Between the Yemeni corner and the Black Stone:", dua: "yemeni" },
          { t: "Each time you reach the Black Stone, raise your right hand towards it and say Allāhu akbar. That completes one circuit." },
          { t: "There is no special dua for each circuit. Make your own duas, in your own language, or recite the Quran you know." }
        ]},
        { h: "Lost count?", more: true, items: [
          { t: "If neither number seems more likely, go with the lower number you are sure of. Some scholars allow you to act on what you strongly think is right. Ignore doubts that come after you have finished, and don’t act on recurring, obsessive doubts." }
        ]},
        { h: "After the 7 circuits", steps: true, items: [
          { t: "Cover your right shoulder again.", who: "b" },
          { t: "Pray 2 rak’ahs behind Maqam Ibrahim if there is room; otherwise anywhere in the mosque.", dua: "maqam" },
          { t: "Drink Zamzam water and make dua." },
          { t: "If it is easily possible, go back and touch the Black Stone (no gesture from a distance). If you can’t, go straight to sa’ee. This is recommended, not required." }
        ]}
      ]
    },
    {
      id: "sai", n: 5, title: "Sa’ee", tag: "7 lengths", counter: "sai",
      intro: "Seven lengths between Safa and Marwah, starting at Safa and finishing at Marwah.",
      sections: [
        { h: "At Safa", steps: true, items: [
          { t: "Climb Safa and recite:", dua: "safaVerse" },
          { t: "Then say:", dua: "abdau" },
          { t: "Face the Kaaba, raise your hands in dua (not as for prayer), and say this three times, making your own dua between each:", dua: "safaDhikr" }
        ]},
        { h: "Walking", steps: true, items: [
          { t: "Safa to Marwah is 1 length. Marwah back to Safa is 2. You finish at Marwah after length 7." },
          { t: "Jog lightly between the two green lights.", who: "b" },
          { t: "Walk normally between the green lights.", who: "s" },
          { t: "Make any dua or dhikr. One supplication reported from a Companion is:", dua: "ibnMasud" },
          { t: "At Marwah, face the Kaaba and repeat what you said at Safa, apart from the verse." }
        ]},
        { h: "Good to know", more: true, items: [
          { t: "Wudu is recommended for sa’ee but not required." },
          { t: "A sister whose period begins after completing tawaf may perform sa’ee." }
        ]}
      ]
    },
    {
      id: "hair", n: 6, title: "Cutting the hair", tag: "To finish",
      intro: "The last step. Then your Umrah is complete.",
      sections: [
        { h: "How much", items: [
          { t: "Shave the whole head, which is preferable, or shorten the hair throughout the whole head. According to the view followed here, no fixed length is set, but it must cover the whole head.", who: "b", more: "Hanafi minimum: a fingertip’s length from at least a quarter of the head." },
          { t: "Shorten the ends of all the hair by about a fingertip’s length (about 1–2 cm), keeping your hair covered from non-mahram men. With layered hair, take from each layer; gathering it into one bunch can miss the shorter layers.", who: "s" },
          { t: "Barbers are just outside the mosque near Marwah. Use a new blade.", who: "b" }
        ]},
        { h: "Your Umrah is complete. Alhamdulillah.", done: true, items: [
          { t: "You are out of ihram, and everything that was not allowed in ihram is allowed again." },
          { t: "Ask Allah to accept it from you:", dua: "acceptance" }
        ]}
      ]
    }
  ],

  mistakes: [
    { h: "Passing the miqat without ihram", t: "On a UK flight, enter ihram before crossing the miqat, not at Jeddah. If you have passed it intending Umrah, go back to the miqat and enter ihram there. If you can’t go back, enter ihram straight away; according to the majority, a sacrifice in Makkah for its poor is then due. If you have already entered ihram after the miqat, ask a scholar whether going back removes the penalty. Simply wearing the cloths is not entering ihram." },
    { h: "Keeping the shoulder bare outside tawaf", t: "Idtiba’ is only for this tawaf. Cover the shoulder again, including during prayer.", who: "b" },
    { h: "Starting tawaf before the Black Stone line", t: "Start in line with the Black Stone: the brown line on the floor and the green light on the wall." },
    { h: "Walking through al-Hijr", t: "Go around the outside of the semicircular wall. A circuit through it doesn’t count." },
    { h: "Pushing to reach the Black Stone", t: "Never push or hurt people. Raising your right hand from a distance is enough." },
    { h: "Kissing the Yemeni corner", t: "Touch it if easy, but don’t kiss it, and don’t gesture at it from a distance." },
    { h: "Raml in all 7 circuits", t: "Raml is for brothers, in the first 3 circuits only. Sisters don’t do raml." },
    { h: "Reading a “special dua for circuit 3”", t: "There is no set dua for each circuit. Your own sincere words are better." },
    { h: "Starting sa’ee at Marwah", t: "Start at Safa. A round trip is 2 lengths, not 1." },
    { h: "Sisters jogging between the green lights", t: "Only brothers jog lightly between the green lights.", who: "s" },
    { h: "Cutting just a few strands", t: "This is not enough according to the view followed here, nor by the Hanafi quarter-of-the-head rule (some other schools accept less)." },
    { h: "Filming yourself through the rites", t: "Put the phone away; this is worship. (Use this app before and between the rites, and the counter while you walk.)" }
  ],

  packing: [
    { h: "Documents", items: ["Passport", "Visa", "Flight and hotel details", "Nusuk app set up", "Travel insurance", "Emergency contacts card", "Copies of everything, in a separate bag"] },
    { h: "For brothers", who: "b", items: ["2 sets of ihram (one to change into)", "A belt with zipped pockets", "Safety pins", "Sandals that leave the ankle bone showing"] },
    { h: "For sisters", who: "s", items: ["Comfortable, loose clothing", "Plain hijabs", "Comfortable walking shoes", "A small bag"] },
    { h: "Unscented toiletries", items: ["Soap", "Shampoo", "Deodorant", "Wipes", "Sun cream (check it is fragrance-free)", "Toothbrush or miswak", "Nail clippers (for after Umrah)"] },
    { h: "Health", items: ["Your medicines, in their original packs", "Plasters and blister plasters", "Painkillers", "Rehydration sachets", "Unscented hand sanitiser", "A face mask for crowds"] },
    { h: "Worship", items: ["A pocket prayer mat", "A tasbih or counter", "Your list of duas"] },
    { h: "Practical", items: ["Power bank", "Refillable water bottle", "Drawstring bag for your shoes in the mosque", "Light foldable umbrella for the sun"] }
  ]
};
