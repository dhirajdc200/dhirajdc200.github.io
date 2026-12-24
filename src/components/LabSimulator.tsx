import { Monitor, Server } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Test = "ping" | "lookup";

/** What each test shows, with DNS running and stopped. */
const outcomes: Record<Test, { up: string; down: string }> = {
  ping: {
    up: "DC01 replies from 192.168.10.10. The addresses, the adapters and the virtual network all work.",
    down: "DC01 still replies from 192.168.10.10. The network is fine, so the fault is somewhere else.",
  },
  lookup: {
    up: "DNS answers: dhirajlab.local is at 192.168.10.10. The client can find the domain.",
    down: "No answer. The server is on and reachable, but nothing can find the domain by name. To a user, it looks like everything is down.",
  },
};

/** A small model of the Active Directory lab that visitors can break and test. */
export function LabSimulator() {
  const [dns, setDns] = useState(true);
  const [test, setTest] = useState<{ kind: Test; id: number } | null>(null);
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const run = (kind: Test) => {
    setTest({ kind, id: Date.now() });
    setDone(false);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(true), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1500);
  };
  const toggle = () => {
    clearTimeout(timer.current);
    setDns(!dns);
    setTest(null);
    setDone(false);
  };

  const failed = test?.kind === "lookup" && !dns;
  const message = !test
    ? dns ? "Run a test, or stop DNS and see what breaks." : "DNS is stopped. Now run both tests again."
    : done ? outcomes[test.kind][dns ? "up" : "down"] : "Testing…";
  const node = "relative z-10 rounded-3xl border bg-card px-3 py-6 text-center transition-colors duration-500 sm:px-6 sm:py-10";
  const action = "min-h-13 rounded-full border border-line px-6 font-medium transition-colors hover:border-accent hover:bg-accent hover:text-on-accent";

  return (
    <div className="lab-sim" data-needs-js>
      <div className="grid grid-cols-[1fr_minmax(3.5rem,0.8fr)_1fr] items-center">
        <div className={`${node} border-line`}>
          <Monitor className="mx-auto size-9 text-accent sm:size-14" strokeWidth={1.25} aria-hidden="true" />
          <p className="mt-4 font-heading text-[1.6rem] leading-none sm:text-[2.3rem]">Windows 10 Pro</p>
          <p className="mt-2 text-[0.9375rem] text-muted">Client</p>
        </div>
        <div className="relative h-px bg-accent" aria-hidden="true">
          {test && <span key={test.id} className="packet" data-lost={failed || undefined} />}
        </div>
        <div className={`${node} ${dns ? "border-accent" : "border-line"}`}>
          <Server className="mx-auto size-9 text-accent sm:size-14" strokeWidth={1.25} aria-hidden="true" />
          <p className="mt-4 font-heading text-[1.6rem] leading-none sm:text-[2.3rem]">DC01</p>
          <p className="mt-2 text-[0.9375rem] text-muted">Windows Server 2025</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" className={action} onClick={() => run("ping")}>Ping the server</button>
        <button type="button" className={action} onClick={() => run("lookup")}>Look up the domain</button>
        <button type="button" role="switch" aria-checked={dns} onClick={toggle} className="flex min-h-13 items-center gap-3 rounded-full px-4 font-medium sm:ml-auto">
          DNS service
          <span aria-hidden="true" className={`flex h-8 w-14 items-center rounded-full p-1 transition-colors ${dns ? "bg-accent" : "bg-line"}`}>
            <span className={`size-6 rounded-full bg-text transition-transform ${dns ? "translate-x-6" : ""}`} />
          </span>
        </button>
      </div>
      <p role="status" className="mt-8 min-h-[7.5rem] max-w-3xl font-heading text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.15] sm:min-h-[6.5rem]">{message}</p>
      <p className="mt-4 text-[0.9375rem] text-muted">A simplified model of my lab that runs in your browser. It isn't a live connection.</p>
    </div>
  );
}
