import { useId, useState } from "react";
import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const BASE_INPUT =
  "w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink shadow-soft transition-colors placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary/25 dark:bg-surface-dark dark:text-slate-100 dark:placeholder:text-ink-soft";

function borderClass(error?: string) {
  return error
    ? "border-danger focus:border-danger focus:ring-danger/20"
    : "border-line focus:border-primary dark:border-line-dark dark:focus:border-primary";
}

function Label({ htmlFor, children }: { htmlFor?: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink-soft dark:text-slate-300">
      {children}
    </label>
  );
}

function ErrorText({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="mt-1 text-xs font-medium text-danger" role="alert">
      <i className="fa-solid fa-circle-exclamation mr-1" aria-hidden="true" />
      {error}
    </p>
  );
}

export function TextInput({ label, error, id, className = "", ...rest }: TextInputProps) {
  return (
    <div className="w-full">
      {label && <Label htmlFor={id}>{label}</Label>}
      <input
        id={id}
        className={`${BASE_INPUT} ${borderClass(error)} ${className}`}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      <ErrorText error={error} />
    </div>
  );
}

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
}

export function PasswordInput({ label, error, id, className = "", ...rest }: PasswordInputProps) {
  const [show, setShow] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className="w-full">
      {label && <Label htmlFor={inputId}>{label}</Label>}
      <div className="relative">
        <input
          id={inputId}
          type={show ? "text" : "password"}
          className={`${BASE_INPUT} pr-11 ${borderClass(error)} ${className}`}
          aria-invalid={error ? true : undefined}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
          title={show ? "Sembunyikan password" : "Tampilkan password"}
          className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 dark:hover:bg-surface-muted/10 dark:hover:text-slate-300"
        >
          <i className={`fa-solid ${show ? "fa-eye-slash" : "fa-eye"} text-sm`} aria-hidden="true" />
        </button>
      </div>
      <ErrorText error={error} />
    </div>
  );
}

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function SelectInput({ label, error, id, options, className = "", ...rest }: SelectInputProps) {
  return (
    <div className="w-full">
      {label && <Label htmlFor={id}>{label}</Label>}
      <div className="relative">
        <select
          id={id}
          className={`${BASE_INPUT} cursor-pointer appearance-none pr-10 ${borderClass(error)} ${className}`}
          aria-invalid={error ? true : undefined}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <i
          className="fa-solid fa-chevron-down pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-faint"
          aria-hidden="true"
        />
      </div>
      <ErrorText error={error} />
    </div>
  );
}
