import { Link } from "react-router-dom";

export function PrivacyPage() {
  return (
    <div className="page">
      <Link
        className="nav-back"
        to={sessionStorage.getItem("lms-signed-in") === "1" ? "/" : "/login"}
      >
        ‹ Natrag
      </Link>
      <header>
        <h1 className="large-title">Privacy</h1>
        <p className="subtitle">Pilot — što ova stranica sprema (i što ne).</p>
      </header>

      <section className="section prose">
        <p className="quiet" style={{ marginBottom: 16 }}>
          Neofficialni studentski prototip. Nije Studomat niti službena stranica fakulteta.
        </p>

        <h2 className="section-label" style={{ marginLeft: 0 }}>
          Podaci u pregledniku
        </h2>
        <ul className="prose-list">
          <li>
            <strong>Email</strong> koji unesete na prijavi — u <code>sessionStorage</code> do odjave
            ili zatvaranja kartice.
          </li>
          <li>
            <strong>To-do</strong> i oznake predaje zadataka u prototipu — samo u ovoj sesiji; ne
            idu na server.
          </li>
        </ul>
        <p>
          Nema backend baze za pilot. Statička stranica se učitava s hostinga (npr. Cloudflare
          Pages); mi ne primamo te podatke.
        </p>

        <h2 className="section-label" style={{ marginLeft: 0 }}>
          Što ovdje ne radite
        </h2>
        <ul className="prose-list">
          <li>Ne unosite lozinku — ovo nije Microsoft prijava.</li>
          <li>Ne uploadajte predavanja ovdje — datoteke su na SharePointu.</li>
          <li>Službene ocjene: Studomat.</li>
        </ul>

        <h2 className="section-label" style={{ marginLeft: 0 }}>
          Email nije provjeren
        </h2>
        <p>
          Bilo tko s linkom može tehnički koristiti stranicu. Nemojte dijeliti osjetljive osobne
          podatke u poljima prototipa.
        </p>

        <h2 className="section-label" style={{ marginLeft: 0 }}>
          SharePoint i Microsoft
        </h2>
        <p>
          Gumb <strong>Open</strong> otvara fakultetski SharePoint u novoj kartici. Tamo vrijedi
          vaša školska Microsoft prijava.
        </p>

        <p className="fine" style={{ marginTop: 24 }}>
          Puni tekst u repozitoriju: docs/privacy-pilot.md
        </p>
      </section>
    </div>
  );
}