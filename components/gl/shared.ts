const SET_A = " * .wrkj<>#";
const SET_B = " * _<>,  ./WRKJ +";
const SET_C = " .-:</rjkwWX#";

let monoFont: Promise<string> | undefined;

export const loadMonoFont = () =>
  (monoFont ??= (async () => {
    const family = getComputedStyle(document.body).fontFamily;
    const primary = family.split(",")[0].trim();
    await document.fonts.load(`16px ${primary}`).catch(() => {});
    return family;
  })());

export const ASCII_CHARACTERS_GLYPH = SET_A;
export const ASCII_CHARACTERS_MOTH = SET_B;
export const ASCII_CHARACTERS_MINTS = SET_C;