import { getDefaultPhrase, getPhrases, type TPhraseKey } from "@/components/localized-phrase/phrases";
import { RotatingPhrase } from "@/components/localized-phrase/rotating-phrase";
import { headers } from "next/headers";
import { Suspense } from "react";

type Props = {
  phrase?: TPhraseKey
  className?: string
}

async function RequestPhrase ({ phrase, ...props }: Props & { phrase: TPhraseKey }) {
  const options = getPhrases((await headers()).get("accept-language"), phrase);
  return <RotatingPhrase options={options} {...props} />;
}

export const LocalizedPhrase = ({ phrase = "hello", ...props }: Props) => (
  <Suspense fallback={<span className={props.className}>{getDefaultPhrase(phrase).text}</span>}>
    <RequestPhrase phrase={phrase} {...props} />
  </Suspense>
)
