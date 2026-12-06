import { ThemeSwitch } from "@/components/theme-switch";

export const Header = () => {


  return (
    <div className={"fixed z-100 w-full p-4 flex flex-row gap-4 justify-between"}>
      {/*<span className={"text-foreground/50 text-xs decorator not-md:hidden"}>+</span>*/}
      <div className={"flex-1 w-full mx-auto border bg-foreground/10 backdrop-blur-2xl flex flex-row justify-between"}>
        <span></span>
        <nav></nav>
        <ThemeSwitch />
      </div>
      {/*<span className={"text-foreground/50 text-xs decorator not-md:hidden"}>+</span>*/}
    </div>
  )
}