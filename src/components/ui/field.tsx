type ControlProps = {
  id: string;
  name: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

type FieldProps = {
  label: string;
  name: string;
  hint?: string;
  errors?: string[];
  children: (props: ControlProps) => React.ReactNode;
};

/** Connects a label, hint and error message to one input. */
export function Field({ label, name, hint, errors, children }: FieldProps) {
  const error = errors?.[0];
  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = error ? `${name}-error` : undefined;

  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block font-bold">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {children({
        id: name,
        name,
        className: "control",
        "aria-invalid": Boolean(error),
        "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
      })}
      {error && (
        <p id={errorId} className="text-sm font-bold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
