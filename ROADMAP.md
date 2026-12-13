# Vaping Adventure – Roadmap

Diese Roadmap hält fest, was bereits vorhanden ist und welche Arbeiten bis zur Veröffentlichung von **Version 1.3** noch erledigt werden müssen. Die Häkchen werden erst gesetzt, wenn ein Punkt umgesetzt und – soweit sinnvoll – getestet wurde.

## Bereits umgesetzt

### Grundfunktionen
- [x] Tagebuch mit Einträgen und Verwaltungsfunktionen
- [x] Geräteverwaltung
- [x] Sammlung für Sorten
- [x] CSV-Import und -Export
- [x] JSON-Backup und -Wiederherstellung
- [x] Lokale Datenspeicherung
- [x] Vorhandene Cloud-Speicherfunktion mit Verschlüsselungsansatz

### Galerie – in Version 1.2/Alpha
- [x] Galerie-Kacheln passen Bilder an ihre Bildflächen an
- [x] Bilder lassen sich in einer vergrößerten Lightbox öffnen
- [x] Vor- und Zurück-Navigation in der Lightbox
- [x] Lightbox lässt sich schließen
- [x] Galerie-Änderungen in den Produktionszweig `main` übernommen

> Hinweis: Die Grundfunktionen sind im bisherigen Projektstand vorhanden. Nicht jede einzelne Funktion wurde im Rahmen der Vorbereitung von Version 1.3 erneut vollständig durchgetestet.

## Version 1.3 – noch zu erledigen

### 1. E-Mail-Anmeldung und Benutzerkonten
- [ ] Registrierung mit echter E-Mail-Adresse und Passwort fertigstellen
- [ ] Anmeldung mit E-Mail-Adresse und Passwort
- [x] E-Mail-Anbieter in Supabase aktiviert
- [x] E-Mail-Bestätigung in Supabase aktiviert
- [x] Site URL auf die Produktionsadresse gesetzt
- [x] Produktionsadresse als Redirect URL eingetragen
- [ ] Vorschau-Adresse zusätzlich als Redirect URL eintragen und bestätigen
- [ ] E-Mail-Adresse mit einem echten Testkonto bestätigen
- [ ] Passwort-Zurücksetzen per E-Mail praktisch testen
- [ ] Verhalten bei ungültigen Eingaben und Authentifizierungsfehlern prüfen

### 2. Verschlüsselte Cloud und Wiederherstellung
- [x] Supabase-Tabelle `public.mva_saves` angelegt
- [x] Tabellenspalten `user_id` (uuid), `payload` (jsonb) und `updated_at` (timestamptz) eingerichtet
- [x] `user_id` als Primärschlüssel eingerichtet
- [x] Fremdschlüssel von `user_id` auf `auth.users.id` mit ON DELETE CASCADE eingerichtet
- [x] Row Level Security (RLS) aktiviert
- [x] SELECT-Policy geprüft: Zugriff nur bei `auth.uid() = user_id`
- [x] INSERT-Policy geprüft: Schreiben nur bei `auth.uid() = user_id`
- [x] UPDATE-Policy geprüft: USING und WITH CHECK beschränken Zugriff auf `auth.uid() = user_id`
- [ ] Supabase-Einrichtung vollständig dokumentieren
- [ ] Sicherstellen, dass im Frontend ausschließlich der öffentliche Publishable-/Anon-Key verwendet wird
- [ ] Wiederherstellungscode beim Einrichten eines neuen Cloud-Speichers praktisch testen
- [ ] Zusammenspiel von Passwortänderung, Passwort-Zurücksetzen und Wiederherstellungscode testen
- [ ] Cloud-Synchronisierung auf mehreren Geräten testen
- [ ] Prüfen, dass keine Passwörter oder unverschlüsselten Tagebuchdaten in der Cloud abgelegt werden

### 3. Sicherheit und Kontentrennung
- [x] RLS-Regeln und Benutzerbindung der Datenbank geprüft
- [ ] Zwei getrennte Testkonten anlegen
- [ ] Praktisch prüfen, dass jedes Konto ausschließlich seine eigenen Cloud-Daten lesen und ändern kann
- [ ] Anmeldung, Abmeldung und Sitzungsablauf testen
- [ ] Sicherheits- und Konfigurationscheckliste vollständig abarbeiten

### 4. Übernahme älterer Daten
- [x] Alpha-1.2-Konten mit `benutzername@mva.invalid` dokumentiert: Anmeldung mit altem Benutzernamen bleibt im Kandidaten möglich; Daten bleiben an der bisherigen User-ID.
- [x] Sicherer JSON-Umzugsablauf für ein neues E-Mail-Konto dokumentiert; altes Konto erst nach erfolgreicher Prüfung und ausdrücklichem Löschauftrag entfernen.
- [x] Backup-Seite erkennt alte `@mva.invalid`-Konten und zeigt einen lokalisierten Migrationshinweis mit direktem JSON-Backup-Button; mobile/Live-Darstellung noch praktisch prüfen.
- [x] Hinweis ergänzt: Secure Email Change verlangt standardmäßig Bestätigung an alter und neuer Adresse; `@mva.invalid` ist dafür nicht erreichbar. Globale Sicherheitsoption nicht abschalten.
- [ ] Umzug mit Testkonto durchspielen: altes v1-Konto anmelden, Backup exportieren, lokal wiederherstellen, neues Konto erstellen, lokalen Spielstand in neue Cloud laden und alle Datengruppen prüfen.
- [ ] Einmaligen Wiederherstellungscode des neuen v2-Kontos sichern und Passwort-Reset mit diesem Testkonto prüfen.
- [ ] Verhalten eines alten Kontos ohne bekanntes Kennwort dokumentieren; keine Wiederherstellung ohne verfügbaren Entschlüsselungsschlüssel versprechen.
- [ ] CSV-Import und -Export erneut testen
- [ ] JSON-Backup und -Wiederherstellung erneut testen

### Statische Prüfung des Release-Kandidaten (13.12.2026)

- [x] Base64-Kodierung für große Cloud-Spielstände wieder in sichere Teilblöcke aufgeteilt; synthetische 5-MiB-Rundreise erfolgreich.
- [x] Cloud-Schreibvorgänge wieder serialisiert, damit eine ältere parallele Speicherung keinen neueren Stand überschreibt.
- [x] Wechsel zu lokal und Abmelden warten auf Cloud-Speicherung; bei Fehler wird der Wechsel abgebrochen, damit der Cloud-Spielstand nicht still verloren geht.
- [x] JavaScript-Syntax des Kandidaten geprüft.
- [ ] Anmeldung, Wiederherstellung, Kontentrennung und Cloud-Synchronisierung praktisch mit Testkonten prüfen; Production bleibt unverändert.

### 5. Qualitätssicherung und Veröffentlichung
- [ ] Alle wichtigen Funktionen einmal vollständig durchtesten
- [ ] Fehler aus den Tests beheben
- [ ] Hilfetexte und Einrichtungsanleitung aktualisieren
- [ ] Versionsnummer und Änderungsübersicht auf 1.3 aktualisieren
- [ ] Alpha-Tests abschließen
- [ ] Version 1.3 zur Veröffentlichung freigeben

## Deutsch und Englisch – umgesetzt

- [x] Sprachumschalter oben rechts integrieren (🇩🇪 Deutsch / 🇬🇧 English)
- [x] Deutsch als Standardsprache beim ersten Besuch einstellen
- [x] Englische Übersetzungen für Menüs, Schaltflächen, Hinweise und viele Fehlermeldungen ergänzen
- [x] Hilfebereich und fest eingebaute Texte übersetzen
- [x] Gewählte Sprache dauerhaft im Browser speichern
- [x] Tagebuch-Einträge und andere persönliche Inhalte unverändert lassen
- [x] Sprachwechsel in der Vorschau auf den wichtigsten Bereichen prüfen
- [x] Sprachfunktion in den Produktionszweig `main` übernehmen
- [x] Sprachfunktion mit dem neuen Alpha-1.3-Anmelde- und Verschlüsselungscode zusammenführen
- [x] Zusammengeführten Alpha-1.3-Stand in der separaten GitHub-Pages-Vorschau bereitstellen

> Hinweis: Deutsch/Englisch ist in `main` und im Alpha-1.3-Arbeitszweig integriert. Die separate Vorschau enthält den aktuellen Alpha-1.3-Code samt Sprachumschalter. Bei weiteren Tests gefundene fehlende Übersetzungen werden laufend ergänzt. Persönliche Inhalte werden nicht übersetzt.

## Version 1.4 – vorgemerkt

- [x] Kontaktbereich mit responsivem Kontaktformular in den Bereich „Mehr“ integrieren
- [x] Kontaktformular für Deutsch und Englisch ergänzen; Nachricht wird im persönlichen E-Mail-Programm vorbereitet
- [ ] Kontaktformular auf iPhone und Desktop praktisch testen

- [ ] Französische Sprache ergänzen
- [ ] Französische Flagge im Sprachumschalter ergänzen
- [ ] Benutzeroberfläche und Lerninhalte ins Französische übersetzen
- [ ] Sprachwahl für Französisch genauso speichern wie Deutsch und Englisch

## Technischer Stand

- **Produktionszweig:** `main` (bleibt bis zur Freigabe unverändert)
- **Entwicklungszweig:** `alpha-1.3-email-auth`  
- **Release-Kandidat auf Basis von main:** `release-1.3-candidate`
- **Status:** Der Release-Kandidat basiert direkt auf dem aktuellen `main`. Supabase-Grundkonfiguration, Tabelle, Fremdschlüssel und RLS-Policies sind eingerichtet und anhand der SQL-Definitionen geprüft. Die Browser- und Supabase-Abläufe sind noch nicht vollständig praktisch getestet.

---

*Die Roadmap wird während der Entwicklung laufend aktualisiert. Ein Häkchen bedeutet: umgesetzt und ausreichend geprüft – nicht nur geplant oder programmiert. Bei Sicherheitsregeln bedeutet die Prüfung der SQL-Definition noch nicht, dass die praktische Trennung mit zwei Testkonten bereits erfolgreich getestet wurde.*


## Main-Neuerungen in Alpha 1.3 (20.11.2026)
- [x] Profilmenü oben rechts mit Gast-/Cloud-Status und Navigation zu Speicher & Backup
- [x] Hilfe-Schaltfläche und Hilfe-Bibliothek eingebunden
- [x] Zusätzliche Main-UI-Stile und mobile Darstellung übernommen
- [x] Mehr-Bereich für Geräte, Galerie, Education und Speicher & Backup ergänzt
- [x] Main-Fotogalerie mit responsiver Großbildansicht und Tastatursteuerung übernehmen
- [x] Main-Profilmenü und Hilfe-Bibliothek in der Alpha-Vorschau bereitstellen
- [ ] Vorschau nach dem Deployment visuell und funktional prüfen

**Sicherheitsregel:** Die Alpha-1.3-E-Mail-Anmeldung, PBKDF2/AES-GCM-Verschlüsselung, Wiederherstellungscodes und `mva_saves`-Cloudlogik bleiben maßgeblich. Die ältere Main-Cloud-Implementierung wird nicht übernommen.


## Abgleich mit dem Produktionsstand main – 20.11.2026

Die folgenden Funktionen aus dem aktuellen Produktionsstand wurden gezielt in Alpha 1.3 übernommen. Die E-Mail-Anmeldung, Verschlüsselung und Wiederherstellung von Alpha bleiben dabei erhalten; der ältere Main-Anmeldecode wurde ausdrücklich nicht übernommen.

- [x] Profilmenü oben rechts einschließlich Abmelden
- [x] Hilfe-Bibliothek mit Suchfunktion
- [x] Bereich „Mehr“ mit zusätzlichen Seiten
- [x] Fotogalerie mit Großansicht, Vor-/Zurück-Navigation und Tastatursteuerung
- [x] Auswahlfenster für lokalen oder vorhandenen Cloud-Spielstand
- [x] Kontrastverbesserung für die Schaltfläche auf der Übersichtsseite
- [x] E-Mail-Adresse im angemeldeten Cloud-Konto hinterlegen oder ändern
- [x] Sprachumschalter und Übersetzungsdateien aus main
- [x] DHV-Unterstützung am Seitenende mit Logo und Verlinkung

### Noch praktisch zu prüfen
- [ ] Auswahlfenster mit einem Konto testen, das bereits einen Cloud-Spielstand besitzt
- [ ] E-Mail-Änderung mit Bestätigungslink vollständig testen
- [ ] Galerie, Lightbox und Navigation nach der Übernahme durchtesten
- [ ] Cloud-Synchronisierung und Kontentrennung mit zwei Konten testen


## Release-Kandidat 1.3 – Neuaufbau auf aktuellem Main (20.11.2026)

- [x] `index.html` direkt aus dem aktuellen Produktionszweig `main` als Ausgangspunkt übernommen
- [x] Aktuelles Main-Logo und die Main-Navigation bleiben im Release-Kandidaten erhalten
- [x] Alpha-1.3-E-Mail-Anmeldung, Verschlüsselung und Recovery gezielt in den Main-Aufbau eingesetzt
- [x] Aktuelles Main-CSS einschließlich der ergänzten Alpha-Styles übernommen
- [x] Deutsch/Englisch, Hilfe-Bibliothek und Cloud-Konfiguration aus dem Main-Stand beibehalten
- [x] Cache-Versionen für CSS und Alpha-1.3-JavaScript aktualisiert
- [ ] Release-Kandidat im Browser vollständig testen
- [ ] Supabase-E-Mail- und Wiederherstellungsabläufe mit Testkonten prüfen
- [ ] Erst nach erfolgreicher Prüfung Pull Request nach `main` freigeben

