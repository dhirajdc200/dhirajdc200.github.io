import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 4000);
  };
  return (
    <>
      <button type="button" onClick={copy} className="btn" data-needs-js>
        {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        {state === "copied" ? "Email copied" : "Copy email"}
      </button>
      <span role="status" className={state === "failed" ? "text-base" : "sr-only"}>
        {state === "copied" && "Email address copied"}
        {state === "failed" && `Copying isn't available here. The address is ${email}`}
      </span>
    </>
  );
}
