export type TLocalizedText = {
  lang: string
  text: string
}

const HELLOS: Record<string, string> = {
  ar: "مرحبا،",
  bg: "Здравей,",
  cs: "Ahoj,",
  da: "Hej,",
  de: "Hallo,",
  el: "Γεια σου,",
  en: "Hello,",
  es: "Hola,",
  et: "Tere,",
  fi: "Hei,",
  fr: "Salut,",
  he: "שלום,",
  hi: "नमस्ते,",
  hr: "Bok,",
  hu: "Szia,",
  id: "Halo,",
  it: "Ciao,",
  ja: "こんにちは、",
  ko: "안녕하세요,",
  lt: "Labas,",
  lv: "Sveiki,",
  nb: "Hei,",
  nl: "Hoi,",
  no: "Hei,",
  pl: "Cześć,",
  pt: "Olá,",
  ro: "Salut,",
  ru: "Привет,",
  sk: "Ahoj,",
  sl: "Živjo,",
  sv: "Hej,",
  th: "สวัสดี",
  tr: "Merhaba,",
  uk: "Привіт,",
  vi: "Xin chào,",
  zh: "你好，",
  "zh-Hant": "你好，",
};

const THANKS: Record<string, string> = {
  ar: "شكرًا على الزيارة",
  bg: "Благодаря за посещението",
  cs: "Díky za návštěvu",
  da: "Tak for besøget",
  de: "Danke für deinen Besuch",
  el: "Ευχαριστώ για την επίσκεψη",
  en: "Thanks for visiting",
  es: "Gracias por tu visita",
  et: "Aitäh külastamast",
  fi: "Kiitos käynnistä",
  fr: "Merci de ta visite",
  he: "תודה על הביקור",
  hi: "आने के लिए धन्यवाद",
  hr: "Hvala na posjetu",
  hu: "Köszönöm a látogatást",
  id: "Terima kasih sudah berkunjung",
  it: "Grazie della visita",
  ja: "ご訪問ありがとうございます",
  ko: "방문해 주셔서 감사합니다",
  lt: "Ačiū, kad apsilankėte",
  lv: "Paldies par apmeklējumu",
  nb: "Takk for besøket",
  nl: "Bedankt voor je bezoek",
  no: "Takk for besøket",
  pl: "Dzięki za odwiedziny",
  pt: "Obrigado pela visita",
  ro: "Mulțumesc pentru vizită",
  ru: "Спасибо за визит",
  sk: "Vďaka za návštevu",
  sl: "Hvala za obisk",
  sv: "Tack för besöket",
  th: "ขอบคุณที่แวะมา",
  tr: "Ziyaretin için teşekkürler",
  uk: "Дякую за візит",
  vi: "Cảm ơn bạn đã ghé thăm",
  zh: "感谢访问",
  "zh-Hant": "感謝造訪",
};

const PHRASES = { hello: HELLOS, thanks: THANKS };

export type TPhraseKey = keyof typeof PHRASES;

export const getDefaultPhrase = (phrase: TPhraseKey): TLocalizedText => ({ lang: "en", text: PHRASES[phrase].en });

function toLanguageKey (tag: string) {
  const [language, ...subtags] = tag.toLowerCase().split("-");
  const traditional = language === "zh" && !subtags.includes("hans") && subtags.some((subtag) => ["hant", "tw", "hk", "mo"].includes(subtag));
  return traditional ? "zh-Hant" : language;
}

export function getPhrases (acceptLanguage: string | null, phrase: TPhraseKey): TLocalizedText[] {
  const texts = PHRASES[phrase];
  const languages = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
      return { lang: toLanguageKey(tag), q: q ? Number(q.slice(2)) : 1 };
    })
    .filter(({ lang, q }) => q > 0 && Object.hasOwn(texts, lang))
    .sort((a, b) => b.q - a.q);

  const options = [...new Set(languages.map(({ lang }) => lang))].map((lang) => ({ lang, text: texts[lang] }));

  return options.length ? options : [getDefaultPhrase(phrase)];
}
