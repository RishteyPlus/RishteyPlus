// Naya video: list mein sabse upar ek line jodein. id = link mein "v=" ke baad wala hissa.
const CHANNEL = "https://youtube.com/@rishtey_plus";
const adsOn = false; // AdSense approval ke baad true karein
const FEATURED = "HdjiCXuLrto";
const VIDEOS = [
  {"title": "Papa Calling... | Marne Ke 3 Din Baad Aaya Papa Ka Phone 📞👻 | 3D Horror Story", "id": "hoCGodk8ywM", "series": "Naye"},
  {"title": "Wrong Number... | EP6 Teaser | Pyaar Ya 200 Zindagiyan? @Rishtey_Plus ", "id": "y9DwsdFJ07c", "series": "Wrong Number"},
  {"title": "Ek Purani Ghanti Aur 30 Chitthiya | Kya Naina Aaj Bhi Ravi Ka Intezaar Kar Rahi Thi? @Rishtey_Plus ", "id": "qER7oZIXhlc", "series": "Naye"},
  {"title": "Wrong Number... | EP5 | Kya Aarav Karega Shaadi Se Inkaar? Ghar Mein Hai Anjaan Mehmaan !", "id": "ctd5lQOA-GU", "series": "Wrong Number"},
  {"title": "Dil Ki Kahani ❤️ | Official Song | Wrong Number Serial | Meera Aarav", "id": "qbKEJFNnTHY", "series": "Wrong Number"},
  {"title": "Wrong Number... | EP4 | Sara Kaun Hai ? Aarav Ke Ghar Aaya Rishta !", "id": "pJg5Z-_djNE", "series": "Wrong Number"},
  {"title": "Wrong Number... | EP3 | Kya Meera Aarav Ke Bulane Per Jayegi Cafe Na ChahKar Bhi Use Jana Pada !", "id": "S7cBR1MRoGg", "series": "Wrong Number"},
  {"title": "Wrong number ...| EP2 | meera kya hogi select ya uska fir se hoga interview fail !", "id": "9FGRlbSGS9Q", "series": "Wrong Number"},
  {"title": "Wrong number ...| EP1 | meera ne galti se laga diya aarav ko call !", "id": "HdjiCXuLrto", "series": "Wrong Number"},
  {"title": "New movie promo", "id": "6ovlBoNasiQ", "series": "Promos"},
  {"title": "❤️ आदित्य और रिया | आखिरी वादे का सच 😭 | The Grand Finale (Episode 3)", "id": "lMCUcqNyKZ4", "series": "Aditya aur Riya"},
  {"title": "❤️ आदित्य और रिया | जब अजनबी ने खोला पुराना सच 😱 | Episode 2", "id": "A0AjyKdl-Ao", "series": "Aditya aur Riya"},
  {"title": "❤️ आदित्य और रिया | जब प्यार बन गया अजनबी 😱 | Episode 1", "id": "MB1bChdauIc", "series": "Aditya aur Riya"},
  {"title": "❤️ सच की कीमत | मंडप में खुला 20 साल पुराना राज़ 😱 | Official Promo", "id": "YZqbo6wL70E", "series": "Promos"},
  {"title": "❤️ Ulajhe Hain Pyar Mein | Ek Tarfa Ishq Aur Anchaaha Rishta 😱 | Ep 1", "id": "vEUUedf0nzw", "series": "Ulajhe Hain Pyar Mein"},
  {"title": "Tu Jo Paas Hai | Hindi Love Song | Romantic Song 2026 | Tu Meri Rooh Hai", "id": "W-NtA0oBsrU", "series": "Songs"}
];
const SHORTS = [ 
  {"title": "yah video yak beti ka uske papa ke liye", "id": "UCHYKWv4FLs"},
  {"title": "क्या सीता को पता चलेगी सूरज की सच्चाई? #RishteyPlus", "id": "Z1wDGu8MO20"},

    {"title": "Dadi Ki Kheer 🥣 | Aarav Ke Saath Kya Hua? 😱", "id": "ncYeXAezWvI"},
  {"title": "Sirf Cafe Nahi, Restaurant Bhi Mera Hai! 😎☕ | Wrong Number... #Shorts", "id": "b7bv6BqW05U"},
  {"title": "Jise Samjha Simple Guest, Wahi Cafe Ki Owner Nikli! 😱☕ | Wrong Number... #Shorts", "id": "xqJRYZI4k1A"},
  {"title": "Sara Ka Kya Raaz Chhupa Rahi Hai Riya? 😱 | Wrong Number... #Shorts", "id": "D2fiVrHzskU"},
  {"title": "गर्लफ्रेंड का कॉल काटकर बॉस से कॉफी?", "id": "VsnEdn6P5GY"},
  {"title": "Aarav ab kya karega kya apane hi papa se ladega!", "id": "R6XUquBGgD8"},

  {"title": "माँ-बाप ने तय किया सीता का रिश्ता!", "id": "8EAf0CtEucw"},
  {"title": "kick movie song 🎶🎤", "id": "L1Yqyaxwniw"},
  {"title": "dahi Puri khate hue mis Priti live !", "id": "IxjaXstNq4k"},
  {"title": "Miss priti returns !", "id": "NrG5HVzDhp0"},
  {"title": "lavni in Hindi", "id": "iKUET1YK3ic"},
  {"title": "शादी के रिश्ते को मिला सीधा इनकार!", "id": "VVn8Mp5ZMTE"},
  {"title": "salam aaya song", "id": "nMpOeMytp-c"},
  {"title": "बेटे ने बाबूजी से की शादी की बात!", "id": "SqkkSTrJWfQ"},
  {"title": "सादगी की तारीफ और सीधा चैलेंज!", "id": "H2TjSY8GMTo"},
  {"title": "लड़की का पीछा करने का अंजाम!", "id": "GawGuaM4CPk"},
  {"title": "बॉस का कॉफी इनवाइट: हाँ या ना? ☕", "id": "fmri8M3Ogw0"},
  {"title": "शायद मोहब्बत कहते हैं इसी को 💓 | New Series", "id": "FUP0a5rJoYA"},
  {"title": "तमीज़ और इज़्ज़त का करारा जवाब!", "id": "-xfO6rzHi_g"},
  {"title": "Mayra Mehta jindagi ki ek Nai Safar !", "id": "6wWQm1JacBY"},
  {"title": "Asli Leader Kaun Hota Hai? Meera Ka Best Jawab 💡", "id": "lCulnmSL54s"},
  {"title": "कल 11 बजे तक की डेडलाइन ! क्या मीरा मानेगी बॉस की बात? ❤️ | Meera & Aaraa", "id": "bQenQW3aG1A"},
  {"title": "Boss Ne Interview Mein Poocha C++ vs Python ! 😱 | Episode 2", "id": "Pawu8ArN5EU"},
  {"title": "Sara is coming soon in our new series !", "id": "57ozQzBEblw"},
  {"title": "इंटरव्यू में बॉस के सवाल पर मीरा ने लैपटॉप को ही दे दी धमकी ! 🤣 | Ep 2", "id": "KqcHJf6ovmI"},
  {"title": "Technova Mein Job Mili, Par Boss Aarav Nikla !😱", "id": "pNejUMfbNbo"},
  {"title": "लड़के मजबूत नहीं, मजबूर होते हैं 💔", "id": "Iy5fkNB2-jA"},
  {"title": "usne mera number sev kar liya !", "id": "ZkenSO3ihM8"},
  {"title": "Raat 11:45 Ki Wrong Number Call 😱❤️ | Romantic Love Story", "id": "8AhvvY-300g"},
  {"title": "novel padhtepadhte main Usi novel ka villain ban gaya", "id": "E1qPG7DLM20"},
  {"title": "🛜 funny video | Wi-Fi chor !", "id": "yqnKvG3VAxw"},
  {"title": "उसने अस्पताल में पहचानने से इनकार क्यों किया? 💔", "id": "SJjORihJefM"},
  {"title": "pahchanta tha lekin fir bhi hospital mein marne ke liye chhod Diya ! 💔", "id": "hdYWiMt7lKs"},
  {"title": "😱 vah sab bhul gai ! | episode 1", "id": "ClnKzdaq3z8"},
  {"title": "He Loved Her, But She Walked Away 💔", "id": "kAHAAGbhTSM"},
  {"title": "माँ की पुरानी डायरी में छिपा था ऐसा सच… 😭💔", "id": "jIbKNg6xIMI"},
  {"title": "❤️ रुद्र और मेघा | आख़िरी फ़ैसला और इंसाफ़ 😱 | Part 4", "id": "L5agaNTu0GY"},
  {"title": "❤️ सच की कीमत | मंडप में खुला 20 साल पुराना राज़ 😱 | Official Promo", "id": "jx50-X1v5F4"},
  {"title": "❤️ रुद्र और मेघा | खुला पिता का सबसे बड़ा राज़ 😱 | Part 3", "id": "ifo2_xrL0aY"},
  {"title": "रुद्र का असली चेहरा सामने आ गया! 💔 | Part 2", "id": "Px6gAdZZxEM"},
  {"title": "एक अनचाही मुलाक़ात और बड़ा राज़ ⚡ | Part 1", "id": "mIaRg-XdE3o"},
  {"title": "❤️ उलझे हैं प्यार में", "id": "uy4KrVZcTPc"},
  {"title": "❤️ उलझे हैं प्यार में | Ek Emotional Hindi Love Story", "id": "64HySeUmZxE"},
  {"title": "उलझे हैं प्यार में | series short 1", "id": "VzNQbXu6nNw"},
  {"title": "Miss priti.. Bullet ride !", "id": "SwDgrnOW03s"},
  {"title": "miss priti... black day", "id": "UoSFuChHGQQ"},
  {"title": "aakhirkar Tum Ho kaha", "id": "3spj5CnPk7o"},
  {"title": "jab galti hu tab nokari se nikal diya", "id": "8okWkb7xrQc"},
  {"title": "he did not find his GF", "id": "pKY3os8lCRk"},
  {"title": "Rishtey Plus Short", "id": "Z_2MQv6gWnc"},
  {"title": "3 Friends 🔥 Party Dance ❤️ | Crazy Dance Vibes | Rishtey Plus", "id": "tGtSFE1RuQg"}
];
const PLAYLISTS = [
  {"title": "Wrong Number, Right Love - Season 1", "id": "PLOnHaJ3xKdR4", "cover": "HdjiCXuLrto"},
  {"title": "आदित्य और रिया की कहानी", "id": "PLLrBsym61_aw", "cover": "MB1bChdauIc"}
];


const STORIES = [
  {title: "Haath Mat Chhodna", image: "story1.jpg", link: "haath-mat-chhodna.html"},
];
