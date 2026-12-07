"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle, WarningCircle, CircleNotch } from "@phosphor-icons/react";
import { requestCategories } from "@/content/site";
import { useLang } from "./lang";

type Field = "name" | "phone" | "area" | "category" | "message";
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; reference: string } | { kind: "failed" };

const t = {
  name: { en: "Your name", ta: "உங்கள் பெயர்" },
  phone: { en: "Mobile number", ta: "கைபேசி எண்" },
  phoneHelp: { en: "The office will call you back on this number.", ta: "இந்த எண்ணில் அலுவலகம் உங்களைத் தொடர்புகொள்ளும்." },
  area: { en: "Village, ward or panchayat", ta: "ஊர், வார்டு அல்லது ஊராட்சி" },
  category: { en: "What is it about?", ta: "எது தொடர்பானது?" },
  choose: { en: "Choose one", ta: "ஒன்றைத் தேர்ந்தெடுக்கவும்" },
  message: { en: "Describe the problem", ta: "பிரச்னையை விவரிக்கவும்" },
  messageHelp: {
    en: "Where it is, how long it has been going on, and anyone you have already contacted.",
    ta: "எங்கே, எவ்வளவு காலமாக, ஏற்கனவே யாரிடம் தெரிவித்தீர்கள் என்பதைக் குறிப்பிடுங்கள்.",
  },
  submit: { en: "Send request", ta: "கோரிக்கையை அனுப்பு" },
  sending: { en: "Sending", ta: "அனுப்புகிறது" },
  sentTitle: { en: "Request received", ta: "கோரிக்கை பெறப்பட்டது" },
  sentBody: {
    en: "Keep this reference number. Quote it when you call or visit the office.",
    ta: "இந்த குறிப்பு எண்ணை வைத்துக்கொள்ளுங்கள். அலுவலகத்தைத் தொடர்புகொள்ளும்போது இதைக் குறிப்பிடுங்கள்.",
  },
  another: { en: "Send another request", ta: "மற்றொரு கோரிக்கை அனுப்ப" },
  failed: {
    en: "It did not go through. Check your connection and try again; your text is still here.",
    ta: "அனுப்ப இயலவில்லை. இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்; நீங்கள் எழுதியவை அப்படியே உள்ளன.",
  },
  err: {
    name: { en: "Enter your name.", ta: "உங்கள் பெயரை உள்ளிடவும்." },
    phone: { en: "Enter a 10-digit mobile number.", ta: "10 இலக்க கைபேசி எண்ணை உள்ளிடவும்." },
    area: { en: "Enter your village, ward or panchayat.", ta: "உங்கள் ஊர், வார்டு அல்லது ஊராட்சியை உள்ளிடவும்." },
    category: { en: "Choose what the request is about.", ta: "கோரிக்கை எது தொடர்பானது எனத் தேர்ந்தெடுக்கவும்." },
    message: { en: "Add a few more words so the office can act on it.", ta: "அலுவலகம் நடவடிக்கை எடுக்க இன்னும் சற்று விவரம் சேர்க்கவும்." },
  },
} as const;

function validate(v: Record<Field, string>): Partial<Record<Field, true>> {
  const e: Partial<Record<Field, true>> = {};
  if (v.name.trim().length < 2) e.name = true;
  if (!/^(\+?91)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = true;
  if (v.area.trim().length < 2) e.area = true;
  if (!v.category) e.category = true;
  if (v.message.trim().length < 10) e.message = true;
  return e;
}

const inputCls =
  "w-full rounded-[var(--radius-ui)] border border-line bg-bg px-3.5 py-3 text-ink placeholder:text-ink-3 transition-[border-color,box-shadow] focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 aria-[invalid=true]:border-danger";

export function RequestForm() {
  const lang = useLang();
  const id = useId();
  const empty: Record<Field, string> = { name: "", phone: "", area: "", category: "", message: "" };
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, true>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (f: Field) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [f]: e.target.value }));
    if (errors[f]) setErrors((x) => ({ ...x, [f]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { reference: string };
      setStatus({ kind: "sent", reference: data.reference });
      setValues(empty);
    } catch {
      setStatus({ kind: "failed" });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-ui)] border border-accent/40 bg-accent-wash p-6 sm:p-8">
        <CheckCircle size={36} weight="fill" className="text-accent" aria-hidden />
        <h3 className="display mt-4 text-2xl font-semibold">{t.sentTitle[lang]}</h3>
        <p className="display tnum mt-3 text-4xl font-bold tracking-wide text-accent-strong">{status.reference}</p>
        <p className="mt-3 text-ink-2">{t.sentBody[lang]}</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 min-h-11 rounded-full border border-ink/20 px-5 font-medium transition-colors hover:bg-surface"
        >
          {t.another[lang]}
        </button>
      </div>
    );
  }

  const fieldErr = (f: Field) =>
    errors[f] ? (
      <p id={`${id}-${f}-err`} className="flex items-center gap-1.5 text-sm font-medium text-danger">
        <WarningCircle size={16} weight="bold" aria-hidden />
        {t.err[f][lang]}
      </p>
    ) : null;

  const sending = status.kind === "sending";

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5" aria-busy={sending}>
      {/* Spam trap: hidden from people and screen readers; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor={`${id}-name`} className="font-medium">
            {t.name[lang]}
          </label>
          <input
            id={`${id}-name`}
            name="name"
            maxLength={120}
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={inputCls}
          />
          {fieldErr("name")}
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-phone`} className="font-medium">
            {t.phone[lang]}
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={`${id}-phone-help${errors.phone ? ` ${id}-phone-err` : ""}`}
            className={`${inputCls} tnum`}
          />
          <p id={`${id}-phone-help`} className="text-sm text-ink-3">
            {t.phoneHelp[lang]}
          </p>
          {fieldErr("phone")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor={`${id}-area`} className="font-medium">
            {t.area[lang]}
          </label>
          <input
            id={`${id}-area`}
            name="area"
            maxLength={120}
            autoComplete="address-level3"
            value={values.area}
            onChange={set("area")}
            aria-invalid={!!errors.area}
            aria-describedby={errors.area ? `${id}-area-err` : undefined}
            className={inputCls}
          />
          {fieldErr("area")}
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-category`} className="font-medium">
            {t.category[lang]}
          </label>
          <select
            id={`${id}-category`}
            name="category"
            value={values.category}
            onChange={set("category")}
            aria-invalid={!!errors.category}
            aria-describedby={errors.category ? `${id}-category-err` : undefined}
            className={`${inputCls} appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%235b6960' stroke-width='1.6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">{t.choose[lang]}</option>
            {requestCategories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label[lang]}
              </option>
            ))}
          </select>
          {fieldErr("category")}
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${id}-message`} className="font-medium">
          {t.message[lang]}
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
            maxLength={3000}
          rows={5}
          value={values.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={`${id}-message-help${errors.message ? ` ${id}-message-err` : ""}`}
          className={`${inputCls} resize-y`}
        />
        <p id={`${id}-message-help`} className="text-sm text-ink-3">
          {t.messageHelp[lang]}
        </p>
        {fieldErr("message")}
      </div>

      {status.kind === "failed" && (
        <p role="alert" className="flex items-start gap-2 rounded-[var(--radius-ui)] bg-danger/10 p-3 text-sm font-medium text-danger">
          <WarningCircle size={18} weight="bold" className="mt-0.5 shrink-0" aria-hidden />
          {t.failed[lang]}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-accent-ink transition-[background-color,transform,opacity] hover:bg-accent-strong active:scale-[0.98] disabled:cursor-progress disabled:opacity-70"
        >
          {sending && <CircleNotch size={18} weight="bold" className="animate-spin" aria-hidden />}
          {sending ? t.sending[lang] : t.submit[lang]}
        </button>
      </div>
    </form>
  );
}
