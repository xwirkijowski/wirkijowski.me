import Link from "next/link";
import { ThemeSwitch } from "@/components/theme-switch";
import { SoundSwitch } from "@/components/sound-switch";
import { CursorPosition } from "@/components/cursor-position";
import { BatteryLevel } from "@/components/battery-level";
import { ViewportSize } from "@/components/viewport-size";

export const Header = () => {


  return (
    <div className={"fixed z-100 w-full p-4 flex flex-row gap-4 justify-between"}>
      <div className={"flex-1 w-full max-w-6xl mx-auto border bg-foreground/10 backdrop-blur-2xl flex flex-row justify-between"}>
        <div className={"flex"}>
          <Link data-sfx href={"/"} className={"flex items-center px-3 border-r text-xs uppercase hover:bg-foreground hover:text-background transition-colors duration-50"}>Home</Link>
          <CursorPosition />
          <ViewportSize />
        </div>
        <nav></nav>
        <div className={"flex"}>
          <BatteryLevel />
          <SoundSwitch />
          <span className={"w-3 border-l bg-stripes"} />
          <ThemeSwitch />
        </div>
      </div>
    </div>
  )
}