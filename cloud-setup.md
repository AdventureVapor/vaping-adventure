# Vaping Adventure – Cloud-Einrichtung (Alpha 1.3)

Diese Anleitung beschreibt die Supabase-Seite der Cloud-Anbindung. Die Anwendung bleibt eine statische Website auf GitHub Pages; Supabase stellt Authentifizierung und Datenbank bereit.

> **Wichtig:** Diese Datei dokumentiert die geplante E-Mail-Anmeldung. Die Produktionsversion auf `main` verwendet weiterhin die bisherige Anmeldung. Der Release-Kandidat `release-1.3-candidate` basiert direkt auf dem aktuellen `main`; die neue Alpha-1.3-E-Mail-Anmeldung und Verschlüsselung sind dort gezielt integriert. `main` bleibt bis zum Abschluss der Praxistests unverändert.

## 1. Supabase-Projekt

Benötigt werden:
- Project URL
- Publishable Key (oder der bisherige anon/public key)

Diese beiden Werte dürfen im Browser in `cloud-config.js` stehen. **Niemals** einen `service_role`-Key, Secret API Key oder Datenbankpasswort in GitHub bzw. in eine Browserdatei eintragen.

## 2. Tabelle für verschlüsselte Spielstände

Im Supabase SQL Editor ausführen (vorhandene Datenbank vorher prüfen und sichern):

```sql
create table if not exists public.mva_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.mva_saves enable row level security;

drop policy if exists "Users can read their own save" on public.mva_saves;
create policy "Users can read their own save"
on public.mva_saves for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own save" on public.mva_saves;
create policy "Users can insert their own save"
on public.mva_saves for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own save" on public.mva_saves;
create policy "Users can update their own save"
on public.mva_saves for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

Die Richtlinien sind die eigentliche serverseitige Trennung der Konten. Ein Filter in JavaScript allein ist kein Zugriffsschutz.

## 3. E-Mail-Bestätigung

In Supabase unter **Authentication → Providers → Email**:
- E-Mail-Anbieter aktiviert lassen.
- E-Mail-Bestätigung aktivieren.
- Für produktiven Versand einen eigenen SMTP-Anbieter einrichten. Der Standardversand von Supabase ist für Tests begrenzt.

Unter **Authentication → URL Configuration**:
- Site URL auf die veröffentlichte GitHub-Pages-Adresse setzen.
- Site URL: `https://adventurevapor.github.io/vaping-adventure/` (Produktion)
- Redirect URLs: Produktionsadresse `https://adventurevapor.github.io/vaping-adventure/` und zusätzlich die Vorschau `https://adventurevapor.github.io/vaping-adventure-preview/` erlauben.
- Die Vorschau-URL ist nur eine zusätzliche Redirect URL; die Site URL bleibt auf Produktion.

Die Anwendung muss Bestätigungslinks wieder auf die App zurückführen können.

## 4. Passwort-Wiederherstellung und Verschlüsselung

Die Anwendung verschlüsselt Tagebuchdaten im Browser mit AES-GCM. Supabase erhält nur den verschlüsselten Spielstand.

Bei neu angelegten Cloud-Spielständen wird ein zufälliger Tagebuchschlüssel erzeugt. Dieser Schlüssel wird doppelt verpackt:
- einmal mit einem aus dem aktuellen Passwort abgeleiteten Schlüssel,
- einmal mit einem aus einem zufälligen Wiederherstellungscode abgeleiteten Schlüssel.

**Der Wiederherstellungscode wird bei der ersten Einrichtung einmalig angezeigt.** Nutzer müssen ihn sicher und getrennt vom Gerät aufbewahren. Bei einem Passwort-Reset über den E-Mail-Link fragt die App den Code ab, verpackt den Tagebuchschlüssel mit dem neuen Passwort und aktualisiert den verschlüsselten Datensatz. Ohne Passwort oder Wiederherstellungscode kann auch der Betreiber die Daten nicht entschlüsseln.

Ältere Spielstände im Format v1 (Alpha 1.2) verwenden noch die direkte Passwortableitung und besitzen keinen Wiederherstellungscode. Ein Passwort-Reset kann diese alten verschlüsselten Daten nicht wiederherstellen. Solche Nutzer sollten sich vor einem Passwortwechsel anmelden und ein JSON-Backup exportieren; die Migration auf das neue Format muss in einer angemeldeten Sitzung erfolgen.

## 5. Bestehende Alpha-1.2-Konten

Alpha 1.2 konnte statt einer echten E-Mail-Adresse interne Login-Adressen wie `benutzername@mva.invalid` anlegen. Der Release-Kandidat akzeptiert weiterhin den alten Benutzernamen und meldet das bestehende Auth-Konto mit dieser internen Adresse an. Der gespeicherte Cloud-Spielstand bleibt an dieselbe Supabase-User-ID gebunden.

Ein angemeldetes altes Konto kann seinen Cloud-Spielstand entschlüsseln und als vollständiges JSON-Backup exportieren. Alte Spielstände im Format v1 besitzen jedoch keinen Wiederherstellungsschlüssel. Wer das bisherige Kennwort nicht mehr kennt, kann den Spielstand deshalb nicht durch einen normalen Passwort-Reset entschlüsseln. Das Passwort nicht zurücksetzen, bevor ein Backup erstellt wurde.

### Empfohlener Umzug auf ein Konto mit echter E-Mail-Adresse

1. Im alten Konto mit dem bisherigen Benutzernamen und Kennwort anmelden. Prüfen, ob der erwartete Cloud-Spielstand geladen wurde.
2. Unter „Speicher & Backup“ ein vollständiges JSON-Backup herunterladen. Die Datei enthält persönliche, entschlüsselte Daten und muss privat aufbewahrt werden.
3. Zu lokalem Speicher wechseln und das JSON-Backup dort einspielen. Der Import ersetzt den lokalen Spielstand; die App lädt vorher eine Sicherheitskopie herunter.
4. Mit der echten E-Mail-Adresse ein neues Konto registrieren und den Bestätigungslink öffnen.
5. Mit dem neuen Konto anmelden. Wenn die neue Cloud noch leer ist, den vorbereiteten lokalen Spielstand hochladen und den einmalig angezeigten Wiederherstellungscode sicher speichern.
6. Einträge, Geräte, Sorten und Fotos in der neuen Cloud prüfen und dort ein weiteres JSON-Backup herunterladen.
7. Das alte Konto und seinen Cloud-Datensatz erst löschen, wenn der neue Stand geprüft ist und der Nutzer die Löschung ausdrücklich veranlasst.

Den verschlüsselten Datenbankdatensatz nicht direkt zwischen Konten kopieren: Er gehört zur alten User-ID und ist mit dem alten Verschlüsselungsschlüssel geschützt. Das JSON-Backup ist der vorgesehene Übertragungsweg.

### E-Mail-Adresse eines alten Kontos ändern

Supabase verlangt bei aktivierter Einstellung „Secure email change“ standardmäßig eine Bestätigung an die bisherige und die neue E-Mail-Adresse. Eine Adresse unter `@mva.invalid` kann die bisherige Bestätigung nicht empfangen. Deshalb ist die E-Mail-Änderung für diese Konten kein verlässlicher Umzugsweg. Die globale Sicherheitsoption nicht allein dafür abschalten. Details: [Supabase JavaScript Auth – Update a user](https://supabase.com/docs/reference/javascript/auth-updateuser).

Vor dem Release den vollständigen Ablauf zuerst mit einem eigens angelegten Testkonto und Testdaten prüfen. Den alten Kontostand nicht verändern oder entfernen, solange Export, Import und Prüfung nicht erfolgreich abgeschlossen sind.

## 6. Sicherheitscheck vor Veröffentlichung

- [ ] Nur Publishable-/Anon-Key im Frontend
- [ ] Keine Service-Role- oder Secret-Keys im Repository
- [ ] RLS für `mva_saves` aktiviert
- [ ] SELECT, INSERT und UPDATE jeweils auf `auth.uid() = user_id` beschränkt
- [ ] E-Mail-Bestätigung getestet
- [ ] Redirect-URLs geprüft
- [ ] Passwort-Reset und Schlüssel-Wiederherstellung gemeinsam getestet
- [ ] Zwei Testkonten angelegt und gegenseitiger Datenzugriff ausgeschlossen
- [ ] CSV-Import und JSON-Backup getestet
