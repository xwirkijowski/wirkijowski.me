import { HawkmothScene } from "@/components/gl/hawkmoth/hawkmoth-scene";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sebastian Wirkijowski - Software Engineering Consultant"
}

export default function Home() {
  return (
    <div className="flex flex-col">
     <div className={"p-4 pb-16 h-screen flex flex-col items-start justify-end"}>
        <div className={"max-w-7xl flex flex-col gap-8 w-full mx-auto"}>
          <h1 className={"text-display text-primary font-bold uppercase"}>Sebastian <br/>Wirkijowski</h1>
          <p className={"text-lead"}>Software Engineering Consultant</p>
        </div>
      </div>
      <HawkmothScene>
        <p>Under construction...</p>
      </HawkmothScene>
    </div>
  );
}
