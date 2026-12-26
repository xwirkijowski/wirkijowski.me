import { cacheLife } from "next/cache";

const BIRTH = { year: 2001, month: 6, day: 6 };

const birthdayIn = (year: number) => Date.UTC(year, BIRTH.month, BIRTH.day);

export async function Age () {
  "use cache";
  cacheLife("days");

  const now = Date.now();
  let year = new Date(now).getUTCFullYear();
  if (now < birthdayIn(year)) year -= 1;

  const age = year - BIRTH.year + (now - birthdayIn(year)) / (birthdayIn(year + 1) - birthdayIn(year));

  return (Math.floor(age * 100) / 100).toFixed(2);
}
