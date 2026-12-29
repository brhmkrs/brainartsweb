import type { Lobe } from "./stage";

export type Lang = "tr" | "en";
export const LOBES: Lobe[] = ["temporal", "parietal", "occipital", "frontal", "cerebellum"];

const tr = {
  nav: { features: "Özellikler", about: "Hakkında", demo: "Demo talep et", menu: "Menü", close: "Kapat", home: "Ana sayfa", lang: "Dil", loading: "Yükleniyor" },
  hero: {
    title: "ERP’nize akıl katın.",
    lead: "Yapay zekâ ajanları için ürün ağacı altyapısı.",
    body: "Ajanlar ürün ağacınızı BrainArts üzerinden anlar, maliyeti ve karbonu hesaplar, değişikliği hazırlar. ERP’niz yerinde kalır.",
    next: "Nasıl çalıştığını görün",
  },
  layer: {
    title: "ERP’nizin üstünde, ajanlarınızın altında.",
    body: "Dil modelleri konuşmayı bilir, ürün ağacını bilmez. BrainArts ikisinin arasına giren akıl katmanıdır.",
    levels: [
      ["Üstte ajanlar ve ekibiniz", "Sorar, hesaplatır, öneri hazırlatır."],
      ["Ortada BrainArts", "Ürün ağacını, hesap motorunu ve kuralları bir arada tutar."],
      ["Altta ERP’niz ve kaynaklar", "Veri oradan okunur, aslı orada kalır."],
    ],
    top: [["agent", "Kendi ajanınız", "MCP ile bağlanır"], ["emblem", "BrainArts ajanı", "aynı araçlarla çalışır"], ["person", "Ekibiniz", "inceler, onaylar"]],
    bottom: [["erp", "ERP’niz", "ürün ağacı, kayıtlar"], ["rate", "Kur ve endeks", "TCMB, ECB, Eurostat"], ["power", "Enerji", "EPİAŞ"], ["metal", "Metal, emtia", "LME, Dünya Bankası"]],
    ask: "soru", answer: "cevap", read: "okunur",
  },
  lobes: {
    temporal: { verb: "Anlar", part: "Temporal lob", role: "dil ve anlam", title: "Ajan ürün ağacını anlar",
      body: "Her parça, işlem ve fiyat; anlamı, birimi ve geçerli olduğu tarihle birlikte durur. Ajan tabloları yorumlamaya çalışmaz, tanımlı bir yapıyı okur." },
    parietal: { verb: "Hesaplar", part: "Parietal lob", role: "sayı ve oran", title: "Hesabı motor yapar",
      body: "Ajan ister, hesap motoru çalışır. Bir girdi değiştiğinde maliyet ve karbon, ürün ağacının her seviyesinde yeniden hesaplanır. Sayıyı dil modeli üretmez." },
    occipital: { verb: "Açıklar", part: "Oksipital lob", role: "görme", title: "Her sonucun kaynağı görünür",
      body: "Ajan bir sayı söylediğinde arkasındaki girdiyi, tarihi, formülü ve kaynağı da gösterir. Eksik bilgi varsa uydurmaz, size sorar." },
    frontal: { verb: "Hazırlar", part: "Frontal lob", role: "karar", title: "Ajan hazırlar, siz onaylarsınız",
      body: "Ajan değişikliği ayrı bir dalda dener ve etkisini gösterir. Ana kayda ancak bir insan onayladığında geçer." },
    cerebellum: { verb: "Güncel tutar", part: "Serebellum", role: "denge ve uyum", title: "Kaynakları izler, güncel kalır",
      body: "Kur, enerji ve endeks verileri resmî kaynaklardan gelir. Yeni veri yayımlandığında ya da ERP’nizde bir kayıt değiştiğinde neyin etkilendiği görünür." },
  },
  vis: {
    table: "ERP tablosu", nodes: ["Ürün", "Yarı mamul", "Malzeme", "Malzeme", "İşlem"], props: ["ne olduğu", "birimi", "tarihi", "kaynağı"],
    readSteps: ["Tabloları okur", "Yapıyı kurar", "Anlamını bilir"], calcSteps: ["Girdi değişir", "Etkilenen bulunur", "Yeniden hesaplanır"], branchSteps: ["Dalda dener", "Etkisini gösterir", "Siz onaylarsınız"],
    input: "değişen girdi", outs: ["Maliyet", "Karbon"],
    result: "Sonuç", from: ["Girdi", "Tarih", "Formül", "Kaynak"], ask: "Eksikse sorar",
    main: "Ana kayıt", branch: "Ajanın dalı", effect: "maliyet ve karbon etkisi", approve: "Onayınız",
    sources: [["TCMB", "kur ve endeksler"], ["EPİAŞ", "elektrik"], ["Avrupa Merkez Bankası", "kur"], ["Eurostat", "üretici fiyatları"], ["LME", "metal fiyatları"], ["Dünya Bankası", "emtia"], ["ERP’niz", "kayıt değişiklikleri"]],
  },
  ways: {
    title: "Üç şekilde başlarsınız",
    items: [
      ["Kendi ajanınız varsa", "MCP ile bağlanır. Hangi araçların olduğunu, hangi bilgiyle hangi işi yapabileceğini kendisi görür."],
      ["Ajanınız yoksa", "Bizim ajanımızla çalışırsınız. Aynı araçları kullanır, aynı kurallara uyar."],
      ["ERP’niz yoksa", "Ürün ağacınızı doğrudan BrainArts’ta kurarsınız."],
    ],
  },
  closing: { title: "Kendi ürün ağacınızda görün.", body: "Bir ürününüzü seçin, birlikte bakalım." },
  features: {
    title: "Özellikler",
    intro: "Beynin her bölgesi bir iş yapar. BrainArts da öyle: beş yetenek, tek bir graf üzerinde birlikte çalışır.",
    points: {
      temporal: ["Çok seviyeli ürün ağacı", "Her olgunun tanımı, birimi ve sahibi", "Geçmişe dönük okuma: o gün ne geçerliydi"],
      parietal: ["Maliyet: malzeme, işlem, taşıma, kur", "Ürün bazında karbon ve parasal karşılığı", "Firmanızın kendi formülleri"],
      occipital: ["Sonuçtan girdiye adım adım iz", "3B parçadan ölçü okuma, iki sürüm arasındaki fark", "Eksik ve doğrulanmamış girdinin açıkça söylenmesi"],
      frontal: ["Öneri ayrı dalda, ana kayda dokunmadan", "Onaydan önce etkisini görme", "ERP’ye yazma kapalı gelir, isterseniz açılır"],
      cerebellum: ["Resmî kaynaklardan kur, enerji, endeks ve emtia verisi", "ERP’den gelen değişikliklerin izi", "Teklif sapması ve kendi eşiğiniz", "ERP’niz ne olursa olsun aynı aktarım yolu"],
    },
    more: "Sırada",
    moreBody: "Kapasite hesabı, ERP’ye onaylı yazım ve BrainArts’ın kendi arayüzü üzerinde çalışıyoruz.",
  },
  about: {
    title: "Ajanlar üretimi anlamalı.",
    lead: "Yapay zekâ ajanları yazı yazmayı, kod yazmayı öğrendi. Bir ürünün neden o fiyata mal olduğunu ise bilmiyorlar, çünkü o bilgi ERP tablolarında dağınık duruyor.",
    body: "BrainArts bu bilgiyi, ajanların doğru okuyup üzerinde işlem yapabileceği tek bir yapıya dönüştürür. Biz buna yürütülebilir anlamsal graf diyoruz: ürün ağacını tanımlar; maliyet ve karbon gibi hesaplar onun üstünde çalışır.",
    principlesTitle: "Nasıl çalışırız",
    principles: [
      ["ERP değiliz", "Verinizin aslı ERP’nizde kalır. Biz onu anlaşılır ve hesaplanabilir kılarız."],
      ["Bilmediğimizi söyleriz", "Eksik bilgi yerine varsayılan bir sayı koymayız. Hesaplanamıyorsa nedenini söyler, soruyu size sorarız."],
      ["Sizin yönteminizle hesaplarız", "Maliyet her firmada başka hesaplanır. Kuralları siz belirlersiniz, sistem ona uyar."],
      ["Karar sizde", "Ajan hazırlar, insan onaylar."],
    ],
    contact: "Bize yazın",
  },
  demo: {
    title: "Demo talep et",
    body: "Ne ürettiğinizi kısaca yazın. Görüşmeye sizin ürününüze benzeyen bir örnekle gelelim.",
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
  nav: { features: "Features", about: "About", demo: "Request a demo", menu: "Menu", close: "Close", home: "Home", lang: "Language", loading: "Loading" },
  hero: {
    title: "Give your ERP a mind.",
    lead: "Bill-of-materials infrastructure for AI agents.",
    body: "Agents understand your bill of materials through BrainArts, calculate cost and carbon, and prepare changes. Your ERP stays where it is.",
    next: "See how it works",
  },
  layer: {
    title: "On top of your ERP, underneath your agents.",
    body: "Language models can talk; they do not know a bill of materials. BrainArts is the intelligence layer between the two.",
    levels: [
      ["Agents and your team on top", "They ask, request calculations and prepare proposals."],
      ["BrainArts in the middle", "It holds the bill of materials, the calculation engine and the rules together."],
      ["Your ERP and sources below", "Data is read from there and its original stays there."],
    ],
    top: [["agent", "Your own agent", "connects over MCP"], ["emblem", "BrainArts agent", "works with the same tools"], ["person", "Your team", "reviews, approves"]],
    bottom: [["erp", "Your ERP", "product structure, records"], ["rate", "Rates, indices", "TCMB, ECB, Eurostat"], ["power", "Energy", "EPİAŞ"], ["metal", "Metals", "LME, World Bank"]],
    ask: "question", answer: "answer", read: "read",
  },
  lobes: {
    temporal: { verb: "Understands", part: "Temporal lobe", role: "language and meaning", title: "The agent understands the product",
      body: "Every part, operation and price is kept with its meaning, its unit and the date it is valid. The agent does not try to interpret tables, it reads a defined structure." },
    parietal: { verb: "Calculates", part: "Parietal lobe", role: "number and proportion", title: "The engine does the maths",
      body: "The agent asks, the calculation engine runs. When an input changes, cost and carbon are recalculated at every level of the tree. The language model never produces the number." },
    occipital: { verb: "Explains", part: "Occipital lobe", role: "sight", title: "Every result shows its source",
      body: "When the agent gives a number it also shows the input, date, formula and source behind it. If something is missing it does not invent it, it asks you." },
    frontal: { verb: "Prepares", part: "Frontal lobe", role: "decision", title: "The agent prepares, you approve",
      body: "The agent tries a change on a separate branch and shows its effect. It reaches the main record only when a person approves." },
    cerebellum: { verb: "Keeps current", part: "Cerebellum", role: "balance and coordination", title: "Watches the sources, stays current",
      body: "Exchange rates, energy and index data come from official sources. When new data is published or a record changes in your ERP, you see what it affects." },
  },
  vis: {
    table: "ERP table", nodes: ["Product", "Subassembly", "Material", "Material", "Operation"], props: ["what it is", "unit", "date", "source"],
    readSteps: ["Reads the tables", "Builds the structure", "Knows the meaning"], calcSteps: ["An input changes", "Affected parts found", "Recalculated"], branchSteps: ["Tries on a branch", "Shows the effect", "You approve"],
    input: "changed input", outs: ["Cost", "Carbon"],
    result: "Result", from: ["Input", "Date", "Formula", "Source"], ask: "Asks if missing",
    main: "Main record", branch: "Agent’s branch", effect: "effect on cost and carbon", approve: "Your approval",
    sources: [["TCMB", "currency and indices"], ["EPİAŞ", "electricity"], ["European Central Bank", "currency"], ["Eurostat", "producer prices"], ["LME", "metal prices"], ["World Bank", "commodities"], ["Your ERP", "record changes"]],
  },
  ways: {
    title: "Three ways to start",
    items: [
      ["You have your own agent", "It connects over MCP and sees for itself which tools exist and what it can do with which information."],
      ["You have no agent", "You work with ours. It uses the same tools and follows the same rules."],
      ["You have no ERP", "You build your bill of materials directly in BrainArts."],
    ],
  },
  closing: { title: "See it on your own product.", body: "Pick one of your products and we will look at it together." },
  features: {
    title: "Features",
    intro: "Every region of the brain does one job. So does BrainArts: five abilities working together on a single graph.",
    points: {
      temporal: ["Multi-level bill of materials", "A definition, unit and owner for every fact", "Reading the past: what was valid that day"],
      parietal: ["Cost: material, operations, freight, currency", "Carbon per product and its monetary value", "Your company’s own formulas"],
      occipital: ["Step-by-step trace from result to input", "Dimensions from 3D parts, differences between versions", "Missing and unverified inputs stated openly"],
      frontal: ["Proposals on a branch, main record untouched", "See the effect before you approve", "Writing to the ERP is off until you turn it on"],
      cerebellum: ["Currency, energy, index and commodity data from official sources", "A trail of changes coming from the ERP", "Quote drift against your own threshold", "The same import path whatever your ERP"],
    },
    more: "Next",
    moreBody: "We are working on capacity calculation, approved write-back to the ERP and BrainArts’ own interface.",
  },
  about: {
    title: "Agents should understand manufacturing.",
    lead: "AI agents have learned to write text and code. They still do not know why a product costs what it does, because that knowledge is scattered across ERP tables.",
    body: "BrainArts turns it into one structure that agents can read correctly and work on. We call it an executable semantic graph: it defines the bill of materials, and calculations such as cost and carbon run on top of it.",
    principlesTitle: "How we work",
    principles: [
      ["We are not an ERP", "The original of your data stays in your ERP. We make it understandable and computable."],
      ["We say what we do not know", "We never fill a gap with a default number. If something cannot be calculated we say why, and ask you."],
      ["We calculate your way", "Every company costs differently. You set the rules, the system follows them."],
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
