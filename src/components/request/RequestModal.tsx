"use client";

import { ArrowLeft, ArrowRight, Check, Copy, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import { PillButton } from "@/components/ui/Pill";
import { site } from "@/lib/site";

const needs = [
  "A website or web app",
  "An AI-powered product or feature",
  "Backend, APIs or integrations",
  "An internship or job opportunity",
  "Collaborating on a product idea",
  "Just saying hello",
];
const timelines = ["No rush", "Within a month", "As soon as possible", "Not sure yet"];

type Ctx = { openRequest: () => void };
const RequestContext = createContext<Ctx>({ openRequest: () => {} });
export const useRequest = () => useContext(RequestContext);

export function RequestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openRequest = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  return (
    <RequestContext.Provider value={{ openRequest }}>
      {children}
      <Modal
        open={open}
        onClose={close}
        labelledBy="req-title"
        className="relative max-h-[calc(100svh-1.5rem)] w-full max-w-[32rem] overflow-y-auto rounded-[2rem] bg-surface p-6 text-ink shadow-2xl sm:p-8"
      >
        <RequestForm onClose={close} />
      </Modal>
    </RequestContext.Provider>
  );
}

/** Button that opens the request dialog (usable from server components). */
export function RequestButton(props: Omit<React.ComponentProps<typeof PillButton>, "onClick">) {
  const { openRequest } = useRequest();
  return <PillButton {...props} onClick={openRequest} aria-haspopup="dialog" />;
}

function RequestForm({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("");
  const [timeline, setTimeline] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const firstRender = useRef(true);
  // Move focus to the first field of each new step (keyboard + screen-reader friendly).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    formRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, [step]);

  const total = 3;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canNext = step === 0 ? !!need : step === 1 ? true : name.trim().length > 1 && emailValid;

  const subject = `[Portfolio] ${need || "Hello"} from ${name.trim() || "a visitor"}`;
  const body = [
    "Hi Kunal,",
    "",
    `What it's about: ${need}`,
    ...(timeline ? [`Timeline: ${timeline}`] : []),
    ...(details.trim() ? ["", details.trim()] : []),
    "",
    name.trim(),
    email,
  ].join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const submit = () => {
    window.location.href = mailto;
    setSent(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      /* clipboard blocked — the address is visible anyway */
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-ink/[0.06] text-ink/70 transition-colors hover:bg-ink/10"
      >
        <X className="size-4" />
      </button>

      <p className="kicker">Let&rsquo;s talk</p>
      <h2 id="req-title" className="mt-2 pr-10 text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">
        {sent ? "Your email is ready." : "Tell me what you’re building."}
      </h2>

      {sent ? (
        <div className="mt-4 space-y-5">
          <p className="text-muted">
            Your email app should open with the message filled in. If it didn&rsquo;t, write to me
            directly:
          </p>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg/60 p-4">
            <a href={`mailto:${site.email}`} className="truncate font-medium underline-offset-4 hover:underline">
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm"
            >
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <PillButton onClick={onClose} tone="solid">
            Done
          </PillButton>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted">Three questions. Sending opens your email app.</p>

          <div className="mt-6 flex items-center gap-3 text-sm text-muted" aria-live="polite">
            <span className="tabular-nums">
              {step + 1} of {total}
            </span>
            <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
              <span
                className="block h-full rounded-full bg-ink transition-[width] duration-500 ease-out-expo"
                style={{ width: `${((step + 1) / total) * 100}%` }}
              />
            </span>
          </div>

          <form
            ref={formRef}
            className="mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (!canNext) return;
              if (step < total - 1) setStep(step + 1);
              else submit();
            }}
          >
            {step === 0 && (
              <fieldset>
                <legend className="mb-3 text-lg font-semibold">What&rsquo;s on your mind?</legend>
                <div className="space-y-2">
                  {needs.map((n, i) => (
                    <Choice key={n} name="need" value={n} checked={need === n} onChange={setNeed} autoFocus={i === 0} />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <fieldset>
                  <legend className="mb-3 text-lg font-semibold">Any timeline?</legend>
                  <div className="flex flex-wrap gap-2">
                    {timelines.map((t) => (
                      <label
                        key={t}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                          timeline === t ? "border-ink bg-ink text-bg" : "border-line hover:border-ink/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="timeline"
                          value={t}
                          checked={timeline === t}
                          onChange={() => setTimeline(t)}
                          className="sr-only"
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="block">
                  <span className="mb-2 block text-lg font-semibold">
                    A few lines about it <span className="text-sm font-normal text-muted">(optional)</span>
                  </span>
                  <textarea
                    data-autofocus
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={4}
                    placeholder="What are you trying to build or solve?"
                    className="w-full resize-none rounded-2xl border border-line bg-bg/60 p-4 outline-none placeholder:text-muted/70 focus:border-ink/40"
                  />
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="text-lg font-semibold">How can I reach you?</p>
                <Field label="Your name" value={name} onChange={setName} autoComplete="name" autoFocus />
                <Field
                  label="Your email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  autoComplete="email"
                  error={email && !emailValid ? "Please enter a valid email address." : ""}
                />
              </div>
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted hover:text-ink"
                >
                  <ArrowLeft className="size-4" /> Back
                </button>
              ) : (
                <span className="text-xs text-muted">I usually reply by email.</span>
              )}
              <button
                type="submit"
                disabled={!canNext}
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-invert py-1.5 pr-1.5 pl-6 font-medium text-on-invert transition-opacity disabled:opacity-35"
              >
                {step < total - 1 ? "Next" : "Open in email"}
                <span className="grid size-9 place-items-center rounded-full bg-on-invert text-invert">
                  <ArrowRight className="size-4" />
                </span>
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

function Choice({
  name,
  value,
  checked,
  onChange,
  autoFocus,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  autoFocus?: boolean;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
        checked ? "border-ink bg-ink/[0.04]" : "border-line bg-bg/50 hover:border-ink/30"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
        {...(autoFocus ? { "data-autofocus": true } : {})}
      />
      <span
        aria-hidden="true"
        className={`grid size-5 place-items-center rounded-full border ${checked ? "border-ink bg-ink" : "border-ink/30"}`}
      >
        {checked && <span className="size-1.5 rounded-full bg-bg" />}
      </span>
      <span className="font-medium">{value}</span>
    </label>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  autoFocus,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        required
        aria-invalid={!!error}
        {...(autoFocus ? { "data-autofocus": true } : {})}
        className="min-h-12 w-full rounded-2xl border border-line bg-bg/60 px-4 outline-none focus:border-ink/40 aria-[invalid=true]:border-accent"
      />
      {error && <span className="mt-1.5 block text-sm text-accent">{error}</span>}
    </label>
  );
}

