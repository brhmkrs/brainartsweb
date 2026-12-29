import type { Lobe } from "./stage";

export type Lang = "tr" | "en";
export const LOBES: Lobe[] = ["temporal", "parietal", "occipital", "frontal", "cerebellum"];

const tr = {
  nav: { sections: "Bölümler", about: "Hakkında", demo: "Demo talep et", menu: "Menü", close: "Kapat", home: "Ana sayfa", lang: "Dil", loading: "Yükleniyor" },
  hero: {
    title: "ERP’niz ajanlarla konuşsun.",
    lead: "Yapay zekâ ajanları için ürün ağacı altyapısı.",
    body: "Ajanlarınız ürünlerinizi tanır, maliyetini ve karbonunu hesaplar, değişiklikleri size hazırlar. ERP’niz olduğu gibi kalır.",
    next: "Nasıl çalışır?",
  },
  layer: {
    title: "ERP’nizin üstünde, ajanlarınızın altında.",
    body: "Yapay zekâ konuşmayı bilir ama ürününüzü bilmez. BrainArts aradaki boşluğu doldurur.",
    levels: [
      ["Ajanlar ve ekibiniz", "Soru sorar, hesap ister."],
      ["BrainArts", "Ürünü bilir, hesabı yapar, kuralları uygular."],
      ["ERP’niz ve kaynaklar", "Veri buradan okunur, burada kalır."],
    ],
    top: [["agent", "Kendi ajanınız", "MCP ile bağlanır"], ["emblem", "BrainArts ajanı", "aynı araçlarla çalışır"], ["person", "Ekibiniz", "inceler, onaylar"]],
    bottom: [["erp", "ERP’niz", "ürün ağacı, kayıtlar"], ["rate", "Kur ve endeks", "TCMB, ECB, Eurostat"], ["power", "Enerji", "EPİAŞ"], ["metal", "Metal, emtia", "LME, Dünya Bankası"]],
    ask: "soru", answer: "cevap", read: "okunur",
  },
  lobes: {
    temporal: { verb: "Tanır", part: "Temporal lob", role: "dil ve anlam", title: "Ajan ürününüzü tanır",
      body: "Hangi parça, kaç adet, hangi fiyat, ne zamandan beri? Ajan tahmin etmez, kaydından okur." },
    parietal: { verb: "Hesaplar", part: "Parietal lob", role: "sayı ve oran", title: "Hesabı motor yapar",
      body: "Sayıları yapay zekâ üretmez, hesap motoru hesaplar. Bir girdi değişince maliyet ve karbon yeniden çıkar. Formüller sizindir." },
    occipital: { verb: "Gösterir", part: "Oksipital lob", role: "görme", title: "Her sayının kaynağı belli",
      body: "Sonucun nereden geldiğini görürsünüz: hangi veri, hangi tarih, hangi formül. Bilgi eksikse ajan uydurmaz, sorar." },
    frontal: { verb: "Hazırlar", part: "Frontal lob", role: "karar", title: "Ajan hazırlar, siz onaylarsınız",
      body: "Değişiklik önce taslakta denenir, etkisini görürsünüz. Siz onaylamadan hiçbir şey değişmez." },
    cerebellum: { verb: "İzler", part: "Serebellum", role: "denge ve uyum", title: "Verileriniz güncel kalır",
      body: "Kur, enerji, endeks ve metal fiyatlarını kaynağından izler. Bir veri değişince hangi ürünün etkilendiğini görürsünüz." },
  },
  vis: {
    table: "ERP tablosu", nodes: ["Ürün", "Yarı mamul", "Malzeme", "Malzeme", "İşlem"], props: ["ne olduğu", "birimi", "tarihi", "kaynağı"],
    readSteps: ["Tabloyu okur", "Ağacı kurar", "Anlamını bilir"], calcSteps: ["Girdi değişir", "Etkisi bulunur", "Yeniden hesaplanır"], branchSteps: ["Taslakta dener", "Etkisini gösterir", "Siz onaylarsınız"],
    input: "değişen girdi", outs: ["Maliyet", "Karbon"],
    result: "Sonuç", from: ["Girdi", "Tarih", "Formül", "Kaynak"], ask: "Eksikse sorar",
    main: "Ana kayıt", branch: "Ajanın taslağı", effect: "maliyet ve karbon etkisi", approve: "Onayınız",
    sources: [["TCMB", "kur ve endeksler"], ["EPİAŞ", "elektrik"], ["Avrupa Merkez Bankası", "kur"], ["Eurostat", "üretici fiyatları"], ["LME", "metal fiyatları"], ["Dünya Bankası", "emtia"], ["ERP’niz", "kayıt değişiklikleri"]],
  },
  ways: {
    title: "Nasıl başlarsınız?",
    items: [
      ["Ajanınız varsa", "MCP ile bağlanır, kullanabileceği araçları kendisi görür."],
      ["Ajanınız yoksa", "Bizim ajanımızla başlarsınız."],
      ["ERP’niz yoksa", "Ürünlerinizi doğrudan BrainArts’a girersiniz."],
    ],
  },
  closing: { title: "Kendi ürününüzde görün.", body: "Bir ürününüzü seçin, birlikte bakalım." },
  about: {
    title: "Ajanlar üretimi anlamalı.",
    lead: "Yapay zekâ yazı yazıyor, kod yazıyor. Ama bir ürünün neden o fiyata mal olduğunu bilmiyor, çünkü bu bilgi ERP tablolarında dağınık duruyor.",
    body: "BrainArts bu bilgiyi, ajanların okuyup hesap yapabileceği tek bir yapıda toplar. Teknik adı: yürütülebilir anlamsal graf.",
    principlesTitle: "Nasıl çalışırız?",
    principles: [
      ["ERP değiliz", "Verinizin aslı ERP’nizde kalır. Biz onu ajanlar için anlaşılır kılarız."],
      ["Bilmediğimizi söyleriz", "Eksik bilginin yerine sayı uydurmayız. Neyin eksik olduğunu söyler, size sorarız."],
      ["Sizin yönteminizle hesaplarız", "Her firma maliyeti farklı hesaplar. Kuralları siz koyarsınız."],
      ["Karar sizde", "Ajan hazırlar, insan onaylar."],
    ],
    contact: "Bize yazın",
  },
  demo: {
    title: "Demo talep et",
    body: "Ne ürettiğinizi kısaca yazın. Görüşmeye ürününüze benzer bir örnekle gelelim.",
    name: "Ad soyad", email: "İş e-postası", company: "Şirket", message: "Ne üretiyorsunuz, neyi çözmek istiyorsunuz?", optional: "isteğe bağlı",
    send: "Talebi gönder", sending: "Gönderiliyor",
    okTitle: "Talebiniz bize ulaştı.", okBody: "Yazdığınız e-posta adresinden size döneceğiz.",
    failTitle: "Talebiniz gönderilemedi.", failBody: "Yazdıklarınız duruyor. Aynı metni e-postayla gönderebilirsiniz:", mail: "E-postayla gönder",
    note: "Bilgilerinizi yalnız size dönmek için kullanırız.", direct: "Doğrudan yazmak isterseniz:",
    errName: "Adınızı yazın.", errEmail: "Geçerli bir e-posta adresi yazın.",
  },
  footer: { rights: "© 2026 BrainArts" },
};
export type Copy = typeof tr;

const en: Copy = {
  nav: { sections: "Sections", about: "About", demo: "Request a demo", menu: "Menu", close: "Close", home: "Home", lang: "Language", loading: "Loading" },
  hero: {
    title: "Let your ERP talk to agents.",
    lead: "Bill-of-materials infrastructure for AI agents.",
    body: "Your agents get to know your products, calculate their cost and carbon, and prepare changes for you. Your ERP stays as it is.",
    next: "How does it work?",
  },
  layer: {
    title: "On top of your ERP, underneath your agents.",
    body: "AI knows how to talk, but it does not know your product. BrainArts fills the gap.",
    levels: [
      ["Agents and your team", "They ask questions and request calculations."],
      ["BrainArts", "Knows the product, does the maths, applies the rules."],
      ["Your ERP and sources", "Data is read from here and stays here."],
    ],
    top: [["agent", "Your own agent", "connects over MCP"], ["emblem", "BrainArts agent", "works with the same tools"], ["person", "Your team", "reviews, approves"]],
    bottom: [["erp", "Your ERP", "product structure, records"], ["rate", "Rates, indices", "TCMB, ECB, Eurostat"], ["power", "Energy", "EPİAŞ"], ["metal", "Metals", "LME, World Bank"]],
    ask: "question", answer: "answer", read: "read",
  },
  lobes: {
    temporal: { verb: "Knows", part: "Temporal lobe", role: "language and meaning", title: "The agent knows your product",
      body: "Which part, how many, at what price, since when? The agent does not guess, it reads the record." },
    parietal: { verb: "Calculates", part: "Parietal lobe", role: "number and proportion", title: "The engine does the maths",
      body: "AI does not produce the numbers, a calculation engine does. When an input changes, cost and carbon are worked out again. The formulas are yours." },
    occipital: { verb: "Shows", part: "Occipital lobe", role: "sight", title: "Every number has a source",
      body: "You see where a result came from: which data, which date, which formula. If something is missing the agent does not make it up, it asks." },
    frontal: { verb: "Prepares", part: "Frontal lobe", role: "decision", title: "The agent prepares, you approve",
      body: "A change is tried in a draft first, and you see its effect. Nothing changes until you approve." },
    cerebellum: { verb: "Watches", part: "Cerebellum", role: "balance and coordination", title: "Your data stays current",
      body: "It follows currency, energy, index and metal prices at their source. When something changes, you see which product is affected." },
  },
  vis: {
    table: "ERP table", nodes: ["Product", "Subassembly", "Material", "Material", "Operation"], props: ["what it is", "unit", "date", "source"],
    readSteps: ["Reads the table", "Builds the tree", "Knows the meaning"], calcSteps: ["An input changes", "Effect is found", "Recalculated"], branchSteps: ["Tries in a draft", "Shows the effect", "You approve"],
    input: "changed input", outs: ["Cost", "Carbon"],
    result: "Result", from: ["Input", "Date", "Formula", "Source"], ask: "Asks if missing",
    main: "Main record", branch: "Agent’s draft", effect: "effect on cost and carbon", approve: "Your approval",
    sources: [["TCMB", "currency and indices"], ["EPİAŞ", "electricity"], ["European Central Bank", "currency"], ["Eurostat", "producer prices"], ["LME", "metal prices"], ["World Bank", "commodities"], ["Your ERP", "record changes"]],
  },
  ways: {
    title: "How do you start?",
    items: [
      ["If you have an agent", "It connects over MCP and sees for itself which tools it can use."],
      ["If you have no agent", "You start with ours."],
      ["If you have no ERP", "You enter your products directly in BrainArts."],
    ],
  },
  closing: { title: "See it on your own product.", body: "Pick one of your products and we will look at it together." },
  about: {
    title: "Agents should understand manufacturing.",
    lead: "AI writes text and code. But it does not know why a product costs what it does, because that knowledge is scattered across ERP tables.",
    body: "BrainArts brings it together in one structure that agents can read and calculate on. The technical name is an executable semantic graph.",
    principlesTitle: "How do we work?",
    principles: [
      ["We are not an ERP", "The original of your data stays in your ERP. We make it understandable for agents."],
      ["We say what we do not know", "We do not make up a number for missing information. We say what is missing and ask you."],
      ["We calculate your way", "Every company works out cost differently. You set the rules."],
      ["The decision is yours", "The agent prepares, a person approves."],
    ],
    contact: "Write to us",
  },
  demo: {
    title: "Request a demo",
    body: "Tell us briefly what you make. We will come with an example close to your product.",
    name: "Full name", email: "Work email", company: "Company", message: "What do you make, and what do you want to solve?", optional: "optional",
    send: "Send request", sending: "Sending",
    okTitle: "We have your request.", okBody: "We will reply to the email address you gave.",
    failTitle: "Your request was not sent.", failBody: "Your text is still here. You can send it by email instead:", mail: "Send by email",
    note: "We use your details only to reply to you.", direct: "Prefer to write directly?",
    errName: "Enter your name.", errEmail: "Enter a valid email address.",
  },
  footer: { rights: "© 2026 BrainArts" },
};
export const copy: Record<Lang, Copy> = { tr, en };
export const MAIL = "brainfo@brainarts.com.tr";
