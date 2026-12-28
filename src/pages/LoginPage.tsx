import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { isStudentEmail, normalizeStudentEmail, STUDENT_EMAIL_DOMAIN } from "../auth";

export function LoginPage({ onEnter }: { onEnter: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!isStudentEmail(value)) {
      setError(`Use your faculty mail ending in ${STUDENT_EMAIL_DOMAIN}.`);
      return;
    }
    setError(null);
    onEnter(normalizeStudentEmail(value));
  }

  return (
    <div className="login-screen">
      <form className="login" onSubmit={submit}>
        <h1 className="large-title">Studio LMS</h1>
        <p className="subtitle" style={{ textAlign: "center" }}>
          Neofficialni studentski portal. Samo adresa {STUDENT_EMAIL_DOMAIN}.
        </p>
        <div className="field-group">
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            placeholder={`you${STUDENT_EMAIL_DOMAIN}`}
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            required
          />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="fill-button" type="submit">
          Continue
        </button>
        <p className="fine">
          Email se ne provjerava i ne unosite lozinku ovdje. Ovo nije Microsoft prijava —
          materijali se i dalje otvaraju na SharePointu u drugoj kartici.{" "}
          <Link to="/privacy">Privatnost (pilot)</Link>
        </p>
      </form>
    </div>
  );
}