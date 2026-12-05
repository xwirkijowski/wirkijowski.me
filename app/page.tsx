import { HawkmothScene } from "@/components/gl/hawkmoth/hawkmoth-scene";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sebastian Wirkijowski - Software Engineering Consultant"
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <div>
        <h1 className={"text-2xl"}>Sebastian Wirkijowski</h1>
        <p>Software Engineering Consultant</p>
      </div>
      <HawkmothScene>
        <p>Under construction...</p>
      </HawkmothScene>
    </div>
  );
}
