"use client";

import { useRef, useState } from "react";
import { FlowCanvas } from "./canvas";
import type { Diagram } from "./types";

export function FlowDiagram ({ diagram, label }: { diagram: Diagram, label: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const enlarge = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className={"relative border p-2 hover:border-foreground transition-colors duration-50"}>
        <div aria-hidden inert>
          <FlowCanvas diagram={diagram} />
        </div>
        <span aria-hidden className={"absolute top-2 right-2 border bg-background px-2 py-0.5 text-xs uppercase text-foreground/50"}>Click for details</span>
        <button type={"button"} data-sfx aria-label={`Enlarge diagram. ${label}`} onClick={enlarge} className={"absolute inset-0 cursor-zoom-in"} />
      </div>
      <dialog
        ref={dialogRef}
        aria-label={"Diagram viewer"}
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className={"m-auto max-w-[95vw] max-h-[95vh] border bg-background text-foreground backdrop:bg-black/80"}
      >
        {open && (
          <div className={"flex flex-col gap-2 p-2"}>
            <FlowCanvas diagram={diagram} interactive title={"Diagram"} onClose={() => dialogRef.current?.close()} />
          </div>
        )}
      </dialog>
    </>
  );
}
