/*
  ✏️  EDIT THIS FILE to personalise your calendar.

  • Put your pictures in the "photos" folder, named day01.jpg, day02.jpg … day25.jpg
    (or point "photo" at any other file name / format, e.g. "photos/beach.png").
  • Write your special note for each day in "note". Use \n for a new line.
  • "title" is the little handwritten caption under the polaroid (optional).
  • "song" (optional) turns that caption into a Spotify link, e.g. song: "https://open.spotify.com/track/…".
*/
window.ADVENT = {
  title: "Amin Oğlu Yılbaşı Takvimimiz",
  herName: "Zehram",         // ← her name
  myName: "Barankok",               // ← your name
  signature: "tüm sevgimle", // shown under every note

  // 💌 The love letter she sees the first time she opens the calendar.
  // (She can read it again with the envelope button at the top.)
  // Her name goes on top and your name at the bottom automatically. Use \n\n for a new paragraph.
  letter: {
    greeting: "Zehrammm,",
    text:
      "Bu takvimi hazırlarken bütün fotoğraflarımıza uzun uzun baktım. Hepsinde aynı şey saklı... Yanında olduğum her an, hayatımın en güzel anı.\n\n" +
      "Gülüşün, dokunuşun, nefesin evim oldu; o yüzden her bir fotoğraf evlerin arkasında gizli. Dünyanın neresinde olursam olayım, senin yanın benim için hep aynı yer... Yuvam.\n\n" +
      "İyi ki yanımdasın, iyi ki hayatımdasın, iyi ki varsın... Seni her gün, bir önceki günden daha çok seviyorum.\n\n" +
      "Elimi tut ve birlikte yeni yıla başlayalım ❤",
    closing: "Sonsuza dek,",
    button: "Takvimimizi aç ❤",
  },

  // While testing you can open  index.html?today=2026-12-20  to pretend it's another day.
  // ⚠️ Set this to false before you give her the link, so she can't peek ahead!
  allowDatePreview: false,

  startDay: 1,                 // first day of the calendar (1 = 1 December); it runs until Christmas
  locale: "tr-TR",             // date language, e.g. "tr-TR" for Turkish
  // year: 2026,   // optional – defaults to the current year

  days: {
    1:  { photo: "photos/day01.jpg", title: "İlk gün ❄", note: "Advent takvimimize hoş geldin Sincabım!\nHer gün seni bizden yeni bir anı bekliyor." },
    2:  { photo: "photos/day02.jpg", title: "🌿", note: "Yeni başlayacak bir hikâyenin ilk fotoğrafı... Tabii sen hiç farkında değilsin :))" },
    3:  { photo: "photos/day03.jpg", title: "Üç :0", note: "Hayatımı değiştiren kadın ve meşhur gözleme" },
    4:  { photo: "photos/day04.jpg", title: "Sürpriz kutu 📦", note: "Hayat bazen bir kutu Zehra'dır. Sana neler getireceğini bilemezsin." },
    5:  { photo: "photos/day05.jpg", title: "Büyük burun ve küçük burun 🤍", note: "Benim düzgün çıktığım ender fotoğraflardan biri" },
    6:  { photo: "photos/day06.jpg", title: "Gün batımı yürüyüşü 🌅", note: "Birlikte attığımız her küçük kahkaha için teşekkür ederim." },
    7:  { photo: "photos/day07.jpg", title: "Achtungg! 🫡", note: "Minik diktatörüm" },
    8:  { photo: "photos/day08.jpg", title: "Yunanik'te akşam 🌊", note: "Manzarana yakışmaktan çok mutluyum." },
    9:  { photo: "photos/day09.jpg", title: "Kumsal, deniz, sen ve ben 🏖️", note: "Bugün birazcık otistik atak geçirelim." },
    10: { photo: "photos/day10.jpg", title: "SOKRATESSS 🌳", note: "Sokrates'i ararken birbirimizi bulduk." },
    11: { photo: "photos/day11.jpg", title: "Gece yarısı yapbozu 🧩", note: "Şu asalete, şu endama bak hele hele!" },
    12: { photo: "photos/day12.jpg", title: "Mum ışığında rakı 🕯️", note: "Heyecan ve telaşla hazırlanmış rakı masamız" },
    13: { photo: "photos/day13.jpg", title: "How I Met Your Mother fotosu ✨", note: "Şanslı sayı 13, çünkü seni bulduğum için çok şanslıyım." },
    14: { photo: "photos/day14.jpg", title: "🚌", note: "Şimdiii iki haftalık anılar ve biriktirecek koca bir ömür." },
    15: { photo: "photos/day15.jpg", title: "💕", note: "İlmek ilmek işlenmiş gibisin..." },
    16: { photo: "photos/day16.jpg", title: "Goril ve güzel 🦍", note: "Güzel ve Çirkin" },
    17: { photo: "photos/day17.jpg", title: "Kurabiye evimiz 🍪", note: "Seninle her zaman gurur duyuyorum." },
    18: { photo: "photos/day18.jpg", title: "Sıcacık çay molası ☕", note: "Seni ısıtan çay, benim içimi ısıtan sen." },
    19: { photo: "photos/day19.jpg", song: "https://open.spotify.com/episode/0gg1AXUa8xbLauiUGtGgc1", title: "Zehra van Gogh 🌸", note: "Sen benim ilhamımsın." },
    20: { photo: "photos/day20.jpg", song: "https://open.spotify.com/track/5TuKVFL6CNz0rnY6Hjmb12", title: "Akşam yemeği randevusu 🍽️", note: "Yine bir gün, yine akustik." },
    21: { photo: "photos/day21.jpg", song: "https://open.spotify.com/track/3aitjHelRZNQI6Xk7df3BG", title: "🌻", note: "Bütün çiçekler senin sayende açar." },
    22: { photo: "photos/day22.jpg", song: "https://open.spotify.com/track/1MHIClpXwimLNQekcAvV9m", title: "🥐", note: "İştahımız sevgimiz kadar." },
    23: { photo: "photos/day23.jpg", song: "https://open.spotify.com/track/4RybMAgGy55SxtNsztO1aQ", title: "Balkon keyfi ☀️", note: "Seninle geçen her günüm bir bayram." },
    24: { photo: "photos/day24.jpg", song: "https://open.spotify.com/track/3aitjHelRZNQI6Xk7df3BG", title: "Noel Arifesi ✨", note: "Sana tapıyorummmm." },
    25: { photo: "photos/day25.jpg", song: "https://open.spotify.com/track/0cp3CBk6VtToeu3G4Bknhz", title: "Mutlu Noeller! 🎄", note: "Mutlu Noeller, sevgilim.\nİsteyebileceğim en güzel hediye sensin." }
  }
};
