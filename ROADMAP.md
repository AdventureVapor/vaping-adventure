# Vaping Adventure – Roadmap

## Puff-Counter / Stoppuhr – Produktionsfreigabe (02.01.2027)
- Betreiber hat die Übernahme der Preview-Funktion ausdrücklich freigegeben. Minimieren/Wiederöffnen, Zeitmessung mm:ss mit Start/Stopp, getrennte Reset-Funktionen; Zeit läuft minimiert weiter, Schließen pausiert, Kontowechsel leert den flüchtigen Tool-Zustand. DE/EN/FR.
- 6/6 deterministische Offline-Funktionstests des tatsächlichen Tool-Skripts mit simuliertem DOM und Uhr bestanden. JavaScript-Syntax bestätigt. Produktions-Quellcode übernommen und Pages-Live-Abnahme im Desktop-Gastmodus bestätigt: Start/Stopp, minimiert weiterlaufende Anzeige, Wiederöffnen, Zeit-Reset bei unverändertem Puff-Zähler und separater Zähler-Reset. Mobile Abnahme noch offen. Keine Änderungen an Cloud, Datenbank oder Tagebuchdaten.

## Cloud-Bestandskonten – korrigierter Stand (02.01.2027)
- Ergänzender lesender Abgleich: 42/42 Hüllen mit `algorithm=A256GCM`, v1 und übereinstimmender Revision; 6/6 Konten mit aktivierter getrennter Cloud-Laufzeit und gesperrten Legacy-Schreibzugriffen.
- 6/6 Offline-Vertragstests für Einwilligung bei bereits vorhandenen Gruppen erfolgreich (echte Clientmodule/WebCrypto; Auth/RLS/DOM simuliert). Testbestand absichtlich neuer als Legacy-Snapshot. Testskript und Abnahmeplan im Preview-Repository, Commit `83195d0`. Gehostete Erst-Einwilligung noch offen: bestehender Test-Guard ist auf ein einzelnes Neukonto beschränkt. Keine Umwidmung oder Änderung bestehender Konten; dediziertes Bestands-Testziel separat vorbereiten.
- **6/6 Tagebuchkonten bereits auf getrennte Speicherung umgestellt:** lesender Produktionsabgleich bestätigt jeweils 7/7 erwartete Gruppen (insgesamt 42 JSON-Verschlüsselungshüllen v1 mit IV und Ciphertext). Alle sechs haben zusätzlich einen Legacy-Gesamtspielstand v2. Keine Entschlüsselung, kein Inhaltsvergleich und keine Änderung vorgenommen. Kontoidentitäten aus Datenschutzgründen nicht in der öffentlichen Roadmap.
- Die beiden 0/7-Konten in der getrennten Testdatenbank waren Community-Testkonten, keine MVA-Tagebuchkonten. Der Anmeldetest der Legacy-Vorprüfung wurde nicht abgeschlossen; diese Vorprüfung ist für die sechs bereits aufgeteilten Tagebuchkonten nicht erforderlich. Die alte Migrationsroutine bleibt ein separater Sonderfall für tatsächlich ungeteilte Altbestände.
- **Nächster Release-Schwerpunkt:** Einwilligung und Widerruf für bereits vorhandene sieben Gruppen (inkl. paralleler Sitzung, erneuter Freigabe und unverändertem Bestandsabgleich) mit künstlichem Bestand in der getrennten Testdatenbank testen. Bestehende verschlüsselte Formate und Altbestand erhalten; keine erneute Aufteilung, kein Zurücksetzen von Passwörtern und keine Löschung. Produktionsübernahme erst nach erfolgreicher Abnahme und ausdrücklicher Freigabe.
- Offene Punkte: authentifizierter Entschlüsselungs-/Inhaltsabgleich der bestehenden Tagebuchkonten; Verfahren für bereits gespeicherte Daten ohne neue Einwilligung; App-Integration und Browser-/Medienprüfung. 

## Altformat-Migration – Vorprüfung (02.01.2027, ausschließlich Testumgebung)
- Lesen der getrennten Testdatenbank: zwei ältere zugelassene Testkonten mit verschlüsseltem Legacy-Spielstand v2 und jeweils 0/7 getrennten Datengruppen; keine Teilmigration. Keine Produktionsdaten berührt.
- 13/13 Migrationssimulationen bestanden (Node/WebCrypto, Mock-Datenbank und -Storage, speicherbasierter Ersatz für IndexedDB). Der Browser-/IndexedDB-Wiederherstellungstest wurde nicht erneut ausgeführt und bleibt offen.
- Alte Vorprüfseite verweist auf Produktionskonfiguration: nicht für den Test nutzen. Neue isolierte Preview-Vorprüfung `new-account-test/legacy-preflight.html` (Commit `57446be`): nur Testkonto-Authentifizierung und Lesezugriffe, Prüfung der sieben Gruppen im Arbeitsspeicher, Medieninventar und zweiter Abgleich des unveränderten Ausgangsbestands. 6/6 Node-Mockfälle bestanden. Quellcode veröffentlicht im Preview-Repository; Pages-Auslieferung und authentifizierte Live-Prüfung noch zu bestätigen.
- Historischer Plan (für tatsächlich ungeteilte Altbestände): Live-Vorprüfung mit älterem Testkonto, Backup und separate Freigabe zur ausschließlich isolierten Migration. Für die sechs bereits aufgeteilten Tagebuchkonten nicht erforderlich. Keine bestehende Datenbankzeile überschreiben oder löschen.

## Cloud-Einwilligung – Paralleltest (02.01.2027, nur Testumgebung)
- **Wiederherstellung nach geräteübergreifendem Widerruf abgeschlossen:** Betreiber bestätigt nach erneuter Einwilligung 7/7 entschlüsselte Gruppen, 1 Testeintrag und 1 Testfoto. DB-Abgleich: Epoche 9 `granted`, alle sieben Revisionen weiterhin unverändert. Nächstes Arbeitspaket (korrigiert): Einwilligung für bereits aufgeteilte Bestandskonten isoliert prüfen; keine Produktionsänderung vor separater Abnahme.
- **Live-Abnahme erfolgreich:** veröffentlichter Leseprüfknopf bestätigt 7/7 erreichbare Gruppen vor Widerruf in der PC-Testsitzung. Nach PC-Widerruf (Epoche 8) meldete das iPhone in seiner weiterhin offenen Sitzung ohne Neuladen 0 Spielstände und 0 Datengruppen lesbar und wurde abgemeldet. Serverseitig sind Widerruf und später erneute Einwilligung (Epoche 9) protokolliert; 7/7 A256GCM-Hüllen vorhanden, Revisionen unverändert (entries/photos jeweils 2, übrige 1). Erneute Entschlüsselung nach Epoche 9 noch vom Betreiber bestätigen lassen. Keine Produktionsdaten verändert.
- Widerruf in der isolierten Testdatenbank bestätigt: Status `withdrawn`, Epoche 6; alle sieben Datengruppen weiterhin vorhanden. Neuladen am iPhone beendet die lokale Testsitzung, daher noch kein Nachweis für eine bestehende zweite Sitzung.
- Preview-Live-Testseite um lesende Schaltfläche „Cloud-Zugriff erneut prüfen“ ergänzt. Fünf isolierte Mock-Tests bestanden. Quellcode committed; beim ersten Live-Abruf noch alte Version, Pages-Auslieferung nicht bestätigt. PC/iPhone-Abnahme ausstehend. Keine Änderung der Produktions-App oder produktiver Benutzer-/Cloud-Daten.

## Eigene MVA-Domain – Umstellungsplanung (01.01.2027)

- **02.01.2027 – getrennte Info-Bereitstellung:** Neues öffentliches Repository [mva-info](https://github.com/AdventureVapor/mva-info), geprüfter Stand d050b44da731fb408643d503598ff8c79e6d9da5. 7/7 Medien-Blobs (Logo, Icon-Sprite, Video, Poster, drei Flyer) identisch; 0 fehlende relative HTML-Dateiverweise. [Pages-Testseite](https://adventurevapor.github.io/mva-info/) live, DE/EN/FR samt passender Flyer-Reihenfolge, App-Link, Logo und Video-Metadaten erfolgreich geprüft. Staging noindex, canonical auf bisherige Info-Seite; keine Cloud-Konfiguration oder Statistikaufrufe, Besucherzähler vorübergehend als nicht verfügbar markiert. Links zur App/Community/Kontakt bleiben auf bisheriger Produktion. Noch offen: netcup-DNS/CNAME für www (Sitzung abgelaufen), HTTPS, genaue Zähler-Origin-Freigabe/Tests, SEO-/QR-Umzug und separater App-Host. Keine App-/Benutzerdaten geändert.
- **02.01.2027:** Domain aktiv, nächste Abrechnung 01.01.2028. GitHub-Account `AdventureVapor`: Domainverifizierung angelegt; TXT-Record bei netcup hinzugefügt; öffentliche DNS-Abfrage bestätigt den passenden TXT-Wert. GitHub Pages bestätigt ausdrücklich „Successfully verified myvapingadventure.de“ / „Verified“. Vorhandener A-Record unverändert; HTTPS und beide Web-Hosts noch nicht eingerichtet. Keine App- oder Benutzerdaten geändert.
- [x] Betreiberentscheidung: `www.myvapingadventure.de` = öffentliche Info-Seite, `app.myvapingadventure.de` = App. Domain bei netcup im Kundenbereich vorhanden; 5,00 € Jahrespreis angezeigt, Status noch „Sobald aktiv“. Keine DNS- oder Pages-Änderung durchgeführt.
- [x] Domaininhaberschaft bei GitHub verifiziert (02.01.2027).
- [ ] Getrennte Pages-Bereitstellungen für Info und App vorbereiten, DNS-Einträge gezielt setzen, HTTPS für beide Hosts bestätigen. Keine Wildcard-DNS-Einträge.
- [ ] Info-Auslieferung: bestehende Info-Seite mit DE/EN/FR, Styles, Bildern, Video, Downloads, Zähler und Rechtsseiten unverändert inhaltlich übernehmen; App-/Forum-/Gästebuchlinks, Canonical, Sprach-URLs, Sitemap und QR-Links gezielt aktualisieren. Bestehende GitHub-Info-URL zunächst erhalten.
- [ ] App-Auslieferung: bestehende GitHub-URL ohne automatische Umleitung erhalten, bis Backup/Import, Cloud-Anmeldung und Abmeldung, Medien, Passwort-Reset/Redirect-Allowlist, Registrierungssperre sowie lokale Daten auf PC/iPhone geprüft wurden. Browser-Speicher ist ursprungsgebunden: ein neuer Host kann alte lokale Daten nicht direkt lesen. Keine automatische Löschung, kein Überschreiben und keine Migration von Benutzerdaten. Vor einer Umleitung gesonderte Abnahme.
- [ ] Vor öffentlicher Umstellung Preview-Test, Funktions-/Links-/HTTPS-Abnahme, SEO-Umzug und Versionshistorie aktualisieren. Status: konzipiert, noch nicht live.

## Pflanzenwissen – unabhängiger Katalog (29.12.2026)
- Erste 7 eigenständig recherchierte Einträge: gerätespezifische Herstellerangaben, separate traditionelle Arzneimittelanwendungen, Quellen und Wissensgrenzen, DE/EN/FR. Alte 85er-Quelltabelle bleibt privat archiviert; weitere Einträge erst nach Recherche. Keine Kontodaten oder Datenbankänderungen.


## Alpha 1.4.1 – gebündelter Release (29.12.2026)
- Bereinigter Preview-Live-Stand als zusammenhängender Produktionskandidat; Dokumentationskonto: Anmeldung, Tagebuch, Geräte, Sorten und Fotos vom Betreiber bestätigt.
- Kontrolliert Vapen sowie externe Lernmaterialien mit ungeklärten Rechten nicht im aktuellen Release. Produktionskonfiguration, Kontaktformular und Zähler bleiben erhalten.
- Registrierung bleibt geschlossen; keine Datenbankmigration und keine Änderung bestehender Kontodaten. Allgemeine Freigaben bleiben an bestehende serverseitige Kontoberechtigungen gebunden. Produktions-Abnahme nach Deployment.


## Sonderarbeitspaket 27.12.2026 – Urheberrecht und gestaffelter Release
- Preview-Repository bleibt privat; unveränderter Entwicklungsstand zusätzlich im privaten Archivzweig `archive/kontrolliert-vapen-2026-12-27` gesichert.
- Kontrolliert Vapen ist bis zur schriftlichen Rechteklärung vom öffentlichen Release ausgeschlossen. Keine Übernahme von Programmtexten, Arbeitsblättern oder Modulen.
- 1.4.1 wird schrittweise aus der Produktion aufgebaut: zuerst geprüfte Navigation und 3D-Icons für vorhandene Seiten; danach freigegebene Ansichten, Cloud-Funktionen, Nachrichten und Berichte. Education separat auf Rechte prüfen.
- Topbar: größeres MVA-Logo, Website-Globus und integrierte Leitbildseite (DE/EN) gezielt aus der Preview übernommen; Live-Abnahme steht aus.
- 28.12.2026: 10 Designs und rollierende 7-Tage-Übersicht (Zeitfenster, Kategorien, Tages- und Wochensummen, Eintragsdetails) für Produktions-Tagebuch übernommen. Separater Produktions-Counter ohne Zugriff auf private Nutzerdaten; Live-Abnahme offen.
- Registrierungssperre und Produktionskonfiguration bleiben unverändert. Kein Eingriff in Benutzer- oder Supabase-Daten.
- Offen: Preview-Pages-Erreichbarkeit, Prüfung früherer öffentlicher Stände, tatsächliche Rechteinhaber und schriftliche Nutzungserlaubnis. Keine automatische Wiederveröffentlichung des privaten Repositorys.


## SEO-Grundausstattung vor Weihnachtsrelease (21.12.2026)
- Betreiberfreigabe nach Registrierungssperre: öffentliche Infoseite bereits vor Release auffindbar; neue Konten bleiben serverseitig gesperrt.
- [x] Produktions-Info: Titel und Beschreibungen DE/EN/FR, selbstreferenzielle Canonical-URL, Open Graph/Twitter-Metadaten mit MVA-Logo, WebSite-JSON-LD; bestehende Inhalte, Kontaktlinks und Zähler unverändert.
- [x] Nur die Info-Seite in der Produktions-Sitemap. App-Shell, Betreiberpostfach, Entwürfe, Kontakt-/Rechtsseiten und eingebundene Lernmaterialien mit noindex,nofollow; Preview bleibt noindex. Meta-Anweisung ersetzt keine Zugriffskontrolle.
- [x] Google Search Console URL-Präfix `https://adventurevapor.github.io/vaping-adventure/` im Betreiberkonto eingerichtet; Inhaberschaft per HTML-Meta-Tag erfolgreich bestätigt. Den Verifizierungs-Meta-Tag beim Release in `index.html` unbedingt beibehalten.
- [x] GitHub Pages erfolgreich veröffentlicht ([Deployment](https://github.com/AdventureVapor/vaping-adventure/actions/runs/50858604968)); Sitemap im Browser als XML erreichbar und bei Google eingereicht. Google meldete zunächst „Konnte nicht abgerufen werden“, deshalb Status nach erneuter Verarbeitung prüfen.
- [x] Google-URL-Prüfung: Info-Seite zuvor nicht indexiert; Indexierung beantragt und Aufnahme in bevorzugte Crawling-Warteschlange bestätigt. Noch keine bestätigte Indexierung.
- [x] 22.12.2026: Google Search Console URL-Prüfung für die öffentliche `info.html`: „URL ist auf Google“ / „Seite ist indexiert“, HTTPS bestätigt. [URL-Prüfung](https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fadventurevapor.github.io%2Fvaping-adventure%2F&id=xdHXej1ZFwtojYhFws2U6Q).
- [x] 22.12.2026 (erneute Prüfung): Google meldet weiterhin „URL ist auf Google“ / „Seite ist indexiert“; Sitemap erneut eingereicht und Einreichungsbestätigung erhalten, Abrufstatus unmittelbar danach noch „Konnte nicht abgerufen werden“. [Aktuelle URL-Prüfung](https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fadventurevapor.github.io%2Fvaping-adventure%2F&id=hgh3aUV6EO1v4nwPaZ7Drw).
- [ ] Sitemap-Abruf weiter prüfen: Google meldet noch „Sitemap konnte nicht gelesen werden“ (letztes Lesen 21.12., 0 erkannte Seiten), unabhängig von bestätigter Indexierung der Info-Seite.
- [x] 22.12.2026: Bing Webmaster Tools über bestehendes Google-Betreiberkonto eingerichtet. Produktions-Property erfolgreich aus Google Search Console importiert; Sitemap automatisch importiert, Status Processing, 0 Fehler und Warnungen. URL-Prüfung `info.html`: zunächst nicht bekannt; Indexierung beantragt, Bing bestätigt „URL submitted successfully“.
- [ ] Bing-Indexierung und Sitemap-Verarbeitung später erneut prüfen; bisher keine bestätigte Bing-Indexierung. [Bing Webmaster Tools](https://www.bing.com/webmasters/). Keine Registrierung neuer MVA-Benutzer vor ausdrücklicher Releasefreigabe.
- [x] 22.12.2026: Vertiefte Onpage-SEO der öffentlichen Infoseite: prägnanter Titel „My Vaping Adventure – Kostenloses Vaping-Tagebuch“, überarbeitete Beschreibung, Einstiegs- und Angebots-Texte für DE/EN/FR; Open Graph, Twitter und JSON-LD konsistent auf Deutsch. Fokus auf Vaping-Tagebuch, Konsumtagebuch, Gewohnheiten und kontrollierten Konsum; sachliche Information für Erwachsene, keine Keyword-Listen oder Produktwerbung. JS-Syntax und JSON-LD lokal geprüft, Canonical unverändert. [Änderung](https://github.com/AdventureVapor/vaping-adventure/commit/bc5791bc74ab941ccc073ec78838c54c2a52ee94).
- [x] 22.12.2026: Live-Infoseite nach SEO-Änderung im Browser geprüft: neuer Titel, Meta-Beschreibung, Canonical und Einstiegs-/Angebotstexte werden ausgeliefert; Sprachwechsel DE→EN→FR→DE mit neuen Titeln und Einstiegstexten erfolgreich.
- [x] 22.12.2026: [Google-Leistungsbericht](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fadventurevapor.github.io%2Fvaping-adventure%2F) abgerufen. Google zeigt „Die Daten werden verarbeitet – bitte versuch es in einem Tag noch einmal“; letzte Aktualisierung vor 3,5 Stunden, keine Suchanfragedaten. Dies ist kein bestätigter Nullwert für Impressionen oder Klicks.
- [ ] Ab 23.12.2026 Google-Leistungsbericht erneut prüfen: Suchanfragen, Impressionen, Klicks, CTR und durchschnittliche Position. Indexierung der aktualisierten Texte noch nicht bestätigt.
- Hostwurzel-robots.txt nicht im Projektunterordner anlegen; Sitemap direkt bei Webmaster-Tools einreichen. Indexierung und Suchranking sind nicht garantiert. Mehrsprachige eigene URLs und vertiefte SEO später.

## Alpha 1.4.1 – Entwicklungsstand zum 22.12.2026 (nur Preview)
- Technische Tagesergebnisse und noch offene Freigaben gebündelt in der [Preview-Roadmap](https://github.com/AdventureVapor/vaping-adventure-preview/blob/main/roadmap.md#tagesabschluss--kumulierte-ergebnisse-22122026). Vorläufige Dateiliste, Counter-Umgebungsschutz und Medien-Sitzungsbindung vorbereitet; drei CI-Workflows auf dem geprüften Preview-Code erfolgreich.
- Produktions-App bleibt Alpha 1.3; keine Übernahme des Preview-App-Codes, keine Backend-Migration, kein neuer produktiver App-Counter und keine Änderung bestehender Konten. Nur die zuvor freigegebenen SEO-Änderungen der öffentlichen Infoseite sind live.
- Zieltermin 24.12.2026 (Reserve 25.–26.12.) nur nach vollständiger Speicher-/Medien-/Rückweg-Regression, Betreiberabnahme und ausdrücklicher Freigabe. PC-Praxistests (u.a. Schritt 12, Kontodaten, Backup) vertagt, Registrierung bleibt gesperrt.

## Weihnachtsrelease – vorübergehende Registrierungssperre (21.12.2026)
- [x] Supabase Auth: `Allow new users to sign up` deaktiviert, gespeichert und nach erneutem Laden im Dashboard bestätigt. E-Mail-Anmeldung und E-Mail-Bestätigung unverändert; anonyme Anmeldung bereits deaktiviert. Produktion und Preview verwenden dasselbe Auth-Projekt; bestehende Konten und Daten wurden nicht geändert. Isoliertes MVA Migration Test-Projekt unverändert.
- [x] Temporärer Registrierungshinweis im App-Frontend DE/EN/FR; serverseitige Sperre ist maßgeblich. Quelltext-/Handler-Test erfolgreich; Live-Test ausstehend.
- [ ] Erst nach expliziter Releasefreigabe Supabase-Registrierung wieder aktivieren, Hinweis-Script aus index.html entfernen, neue Registrierung und bestehende Anmeldung prüfen. Keine automatische Zeitfreigabe.

**Arbeitsstand:** Alpha 1.3  
**Aktive Entwicklungsumgebung:** Preview  
**Produktivversion:** Version 1.3 wurde am 21. November 2026 veröffentlicht.

Diese Roadmap dokumentiert umgesetzte und vom Nutzer bestätigte Funktionen sowie noch offene Prüfungen. Ein Häkchen bedeutet, dass die Funktion umgesetzt und – soweit sinnvoll – erfolgreich geprüft wurde.

## Öffentliche Info-Startseite – Seitenaufrufzähler (21.12.2026)
- [x] Nach Betreiberfreigabe aus der Preview übernommen: kompakter dunkelgrüner Footer-Counter, DE/EN/FR, festes Startdatum 21.12.2026; Produktionszähler separat ab 0, kein Import von Preview-Aufrufen.
- [x] Produktionsmigration `20261221104350_mva_info_counter` und neue Edge Function `mva-info-counter`: getrennte Tabelle und RPC, öffentliche direkte Lese-/Schreibzugriffe gesperrt, aggregiertes Limit 60 pro Minute. Rollen-, Inkrement- und Limitprüfungen in zurückgerollter Transaktion erfolgreich; Startwert 0 bestätigt. Keine Änderungen an bestehenden Tagebuch- oder Kontodaten. Datenschutz-Arbeitsfassung technisch ergänzt.
- [x] [GitHub-Pages-Veröffentlichung](https://github.com/AdventureVapor/vaping-adventure/actions/runs/50783233093) erfolgreich; gezielter Live-Chrome-Test: erster Aufruf 1, Sprachwechsel DE/EN/FR unverändert, Neuladen 2, Datenbank-Read-back Produktion 2; Preview separat 12. Zentriertes dunkelgrünes Kästchen mit weißem Text und kleinerer Datumszeile visuell geprüft. Lokale JavaScript-Tests für Sprachwechsel, Einmalinitialisierung und Fehlerzustände erfolgreich.
- [ ] Der Counter zählt Aufrufe, keine eindeutigen Personen und bietet keinen vollständigen Botschutz. Rechtliche Prüfung und Anbieterprotokolle bleiben offen.
- [ ] App-Startseiten-Counter und spätere geschützte Betreiberstatistik separat geplant.

## Alpha 1.3 – umgesetzt und geprüft

### Konten und Anmeldung
- [x] Registrierung mit echter E-Mail-Adresse
- [x] E-Mail-Bestätigung und SMTP-Versand eingerichtet
- [x] Anmeldung und Abmeldung
- [x] Passwort-Zurücksetzen per E-Mail
- [x] Unterstützung des bisherigen Benutzernamens `PlatinVapor`
- [x] Zwei-Konten-Test: Konten sehen ausschließlich ihre eigenen Daten

### Verschlüsselte Cloud und Datenspeicherung
- [x] Supabase Auth und `mva_saves` eingerichtet
- [x] Tabellenstruktur von `mva_saves` geprüft: `user_id` (`uuid`), `payload` (`jsonb`) und `updated_at` (`timestamptz`)
- [x] Fremdschlüssel von `mva_saves.user_id` auf `auth.users.id` geprüft; `ON DELETE CASCADE` ist aktiv (beim Löschen eines Auth-Benutzerkontos wird auch dessen Cloud-Spielstand gelöscht)
  - [x] Vier vorhandene Datensätze geprüft; keiner verweist auf ein nicht existentes Auth-Benutzerkonto
- [x] Row Level Security (RLS) aktiviert und Policies in Supabase geprüft
  - [x] SELECT: `auth.uid() = user_id` – Nutzer können nur ihren eigenen Spielstand lesen
  - [x] INSERT: `auth.uid() = user_id` – Nutzer können nur einen Spielstand mit ihrer eigenen Benutzer-ID anlegen
  - [x] UPDATE: `auth.uid() = user_id` in `USING` und `WITH CHECK` – Nutzer können nur ihren eigenen Spielstand ändern und die Benutzerzuordnung nicht auf eine fremde ID ändern
  - [x] Alle drei Policies gelten für die Rolle `authenticated`
  - [x] Nutzer hat die Aktivierung von RLS (Anzeige „Disable RLS“) und die SQL-Bedingungen aller drei Policies in der Supabase-Oberfläche bestätigt
- [x] Verschlüsselte Cloud-Speicherung (AES-GCM)
- [x] Lokalen und Cloud-Spielstand auswählen
- [x] Cloud-Spielstand laden und nach erneutem Login wiederherstellen
- [x] Lokalen Spielstand verwenden
- [x] Cloud-Speicherung von Tagebucheinträgen und Geräten
- [x] Galerie-Fotos werden im Cloud-Spielstand gespeichert
- [x] Fehler bei großen Base64-Daten behoben; Foto-Upload und erneutes Laden geprüft
- [x] Nutzer bestätigt: Auf dem iPhone erstellter Tagebuch-Testeintrag blieb nach Abmeldung, erneutem Login und erneutem Laden des Cloud-Spielstands erhalten
- [x] Nutzer bestätigt: iPhone-Testeintrag und zugehöriges Foto waren nach Anmeldung am PC und Laden des Cloud-Spielstands ebenfalls vorhanden
- [x] Nutzer bestätigt: Am PC erstellter Tagebuch-Testeintrag war nach erneutem Laden des Cloud-Spielstands auf dem iPhone vorhanden

### Datenimport und Backups
- [x] CSV-Import
- [x] CSV-Export
- [x] JSON-Backup und Wiederherstellung
- [x] Import älterer CSV-Daten getestet

### Galerie und Geräte
- [x] Galerie-Kacheln zeigen Bilder vollständig und ohne Beschnitt
- [x] Großbildansicht (Lightbox)
- [x] Vor- und Zurück-Navigation in der Lightbox
- [x] Gerätebilder passen sich dem Bildrahmen an
- [x] Gerätebilder behalten ihr Seitenverhältnis und werden nicht beschnitten
- [x] Gerätebild-Darstellung an die Galerie angepasst (4:3-Fläche, `object-fit: contain`)
- [x] Gerätebild-Anpassung vom Nutzer in Preview bestätigt

### Oberfläche und Bedienung
- [x] Aktive-Speicher-Anzeige für lokalen und Cloud-Spielstand
- [x] Profilmenü für angemeldete Nutzer
- [x] Gastansicht mit Anmelde- und Registrierungsoptionen
- [x] Wiederherstellungscode-Dialog mit Kopierfunktion implementiert und in Preview erfolgreich getestet
- [x] Deutsch-/Englisch-Umschalter
- [x] Hilfebibliothek öffnet sich und funktioniert im Praxistest
- [x] Übersetzungen in allen linken Navigationsbereichen vom Nutzer auf Deutsch und Englisch geprüft
- [x] Speicher-/Datensicherungsseite auf fehlende englische Übersetzung geprüft und Satz ergänzt
- [x] Nutzer bestätigt: Bei der abschließenden Durchsicht der Bereiche wurden keine weiteren Übersetzungsfehler gefunden

## Nach Veröffentlichung – technische Nacharbeiten zu Version 1.3

### Qualitätssicherung
- [x] Doppelte Deklarationen von Hilfsfunktionen in app.js entfernt.
- [x] Fehlende cloud-setup.md ergänzt und im README verlinkt; Supabase-/RLS-Einrichtung dokumentiert.
- [x] Hilfebibliothek im Gast- und angemeldeten Modus geprüft
  - [x] Gastmodus: Hilfebibliothek öffnen und englische Suche testen
  - [x] Angemeldeter Modus: Hilfebibliothek öffnen und englische Suche testen
  - [x] Nutzer bestätigt, dass die Suche in beiden Modi funktioniert
- [x] Kopierfunktion des Wiederherstellungscode-Dialogs mit einem separaten Testkonto geprüft; Kopieren des Feldinhalts funktioniert
- [x] Sprachumschaltung und sichtbare Übersetzungen in allen linken Bereichen geprüft
- [x] Synchronisierungstest zwischen iPhone und PC in beide Richtungen erfolgreich
  - [x] iPhone → PC: Testeintrag und Foto nach Anmeldung am PC und Laden des Cloud-Spielstands vorhanden
  - [x] PC → iPhone: PC-Testeintrag nach erneutem Laden des Cloud-Spielstands auf dem iPhone vorhanden
  - [x] iPhone: Testeintrag nach Abmeldung, erneutem Login und erneutem Laden des Cloud-Spielstands wiedergefunden
- [x] Abschließende QA-Runde: Anmeldung mit Testkonto 2 erfolgreich
- [x] Abschließende QA-Runde: Tagebucheintrag angelegt, gespeichert und erneut geöffnet; Nutzer bestätigt korrekte Anzeige
- [x] Abschließende QA-Runde: Tagebucheintrag bearbeitet und Änderung gespeichert; Nutzer bestätigt korrekte Anzeige
- [x] Abschließende QA-Runde: Tagebucheintrag gelöscht; Nutzer bestätigt, dass er korrekt aus der Liste verschwindet
- [x] Abschließende QA-Runde: Foto hinzugefügt; Nutzer bestätigt, dass es in der Galerie erscheint (nicht direkt im Tagebucheintrag)
- [x] Abschließende QA-Runde: Nach vollständigem Neuladen erneute Anmeldung erforderlich; Foto war anschließend weiterhin in der Galerie vorhanden (Nutzerbestätigung)
- [x] Abschließende QA-Runde: CSV-Export und CSV-Import vom Nutzer erfolgreich bestätigt
- [x] Abschließende QA-Runde: Vollständiges JSON-Backup heruntergeladen und wieder eingelesen; Nutzer bestätigt erfolgreichen Ablauf
- [x] Abschließende QA-Runde: Nach Abmeldung und erneutem Login Tagebucheinträge, Geräte und Galeriefotos weiterhin vorhanden (Nutzerbestätigung)
- [x] Abschließende QA-Runde: Passwortwechsel-Formular und Cloud-Anmeldebeschriftung in englischer Sprache korrigiert; Nutzer bestätigt die Anzeige nach erneutem Laden
- [x] Abschließende QA-Runde: Neues Gerät mit Foto angelegt und gespeichert; Nutzer bestätigt erfolgreichen Ablauf
- [x] Abschließende QA-Runde: Gerät gelöscht; Nutzer bestätigt erfolgreichen Ablauf
- [x] Abschließende QA-Runde: Galerie-Foto in der Großbildansicht geöffnet, Vor-/Zurück-Navigation und Schließen erfolgreich geprüft (Nutzerbestätigung)
- [x] Abschließende QA-Runde: Galerie und Geräteverwaltung nach Sprachwechsel auf Englisch geprüft; sichtbare Beschriftungen wechseln korrekt (Nutzerbestätigung)
- [x] Abschließende QA-Runde: Hilfebibliothek geöffnet und Suche nach „backup“ erfolgreich getestet (Nutzerbestätigung)
- [x] Abschließende QA-Runde: Nach Abmeldung und erneutem Login Geräte, Tagebucheinträge und Galerie-Fotos weiterhin vorhanden (Nutzerbestätigung)
- [x] Gesamten zentralen Ablauf (Registrierung, Bestätigung und erfolgreiche Anmeldung) mit Testkonto 2 erfolgreich durchlaufen
  - [x] Mit Testkonto abmelden und erneut anmelden
  - [x] Nach erneutem Login: Tagebucheinträge, Geräte und Galerie-Fotos weiterhin vorhanden
  - [x] Registrierung und E-Mail-Bestätigung in einem vollständigen Durchlauf mit Testkonto 2 geprüft
  - [x] Testkonto 2 erfolgreich registriert; Wiederherstellungscode wurde ausgegeben (Nutzerbestätigung)
  - [x] Bestätigungs-E-Mail erhalten und Bestätigungslink erfolgreich angeklickt; Registrierung abgeschlossen (Nutzerbestätigung)
- [x] Fehler aus der abschließenden Testrunde behoben; die gemeldeten englischen Beschriftungen wurden ergänzt und vom Nutzer erneut geprüft
- [x] CSV-Import-Duplikaterkennung nach Korrektur erneut praktisch getestet; Nutzer bestätigt: funktioniert
  - [x] Ursache gefunden: CSV-Export-Überschrift „Gerät“ wurde nach Normalisierung als `gerat` eingelesen, der Import suchte aber nur `geraet`; dadurch blieb das Gerätefeld leer und Duplikate wurden nicht erkannt
  - [x] Import-Mapping für `gerat` ergänzt und Duplikaterkennung auf alle exportierten Tagebuchfelder erweitert
  - [x] Cache-Version der Preview aktualisiert
  - [x] Durch den fehlerhaften Testimport entstandene Duplikate betreffen ausschließlich das Testkonto; keine Bereinigung erforderlich

### Sicherheit und Wiederherstellung
- [x] Direkten Passwortwechsel im angemeldeten Cloud-Konto in Preview getestet; Nutzer bestätigt, dass er funktioniert
- [x] Passwort-Zurücksetzen über „Passwort vergessen“ in Preview erneut getestet; Nutzer bestätigt, dass es funktioniert
- [x] Zusammenspiel von Passwortänderung, Passwort-Zurücksetzen und Wiederherstellungscode abschließend geprüft
  - [x] Wiederherstellungscode extern aufbewahrt und Wiederherstellungsablauf mit Testkonto 2 praktisch getestet
  - [x] Nach Passwort-Reset neues Passwort gesetzt und Zugriff auf den zuvor gespeicherten verschlüsselten Cloud-Spielstand erfolgreich wiederhergestellt (Nutzerbestätigung)
- [x] Umgang mit älteren Cloud-Spielständen ohne Wiederherstellungsumschlag als bekannte Einschränkung dokumentiert; für Alpha 1.3 nicht erforderlich, vor einer späteren Migration erneut bewerten
- [x] Weitere Sicherheits- und Konfigurationspunkte geprüft
  - [x] RLS-Policies und Tabellenstruktur von `mva_saves` geprüft
  - [x] Fremdschlüssel `mva_saves.user_id` → `auth.users.id` einschließlich `ON DELETE CASCADE` geprüft; vier vorhandene Datensätze ohne verwaiste Benutzerzuordnung
  - [x] Browser-Konfiguration `cloud-config.js` geprüft: verwendet einen `sb_publishable_`-Schlüssel und die richtige Supabase-Projektadresse
  - [x] App-Dateien `app.js`, `index.html`, `help.js`, `i18n.js`, `cloud-config.js` und `README.md` auf typische Muster geheimer Supabase-/Datenbank-Schlüssel geprüft; keine entsprechenden Treffer in ausführbarem App-Code oder Konfiguration gefunden
  - [ ] Vor Produktionsfreigabe vollständigen automatisierten Secret-Scan des gesamten Git-Verlaufs und Prüfung externer Deployment-Einstellungen durchführen (bisher nur gezielte Quelltextprüfung)

### Veröffentlichung
- [x] Hilfetexte und Einrichtungsanleitung finalisiert
  - [x] README auf Alpha 1.3 aktualisiert: Einstieg, Speicherarten, Cloud-Sicherheit, Backups und Preview-/Produktionsablauf
  - [x] Hilfebibliothek und bestehende Hilfethemen geprüft
- [x] Versionsnummer und Änderungsübersicht geprüft
  - [x] README und Roadmap führen Alpha 1.3
  - [x] CHANGELOG.md für Alpha 1.3 Release Candidate ergänzt
  - [x] App-Skript verwendet den aktualisierten Cache-Parameter für den CSV-Fix; Release bleibt ausdrücklich RC bis zur finalen Freigabe
- [ ] Alpha-1.3-Qualitätssicherung abschließen – letzte Release-Prüfungen und Sicherheitsprüfung stehen noch aus
- [x] Nach Merge der QA-Vorbereitung in Preview-main: Anmeldung erfolgreich geprüft
- [x] Nach Merge: vorhandene Tagebucheinträge sichtbar
- [x] Nach Merge: Geräte und gespeicherte Fotos vorhanden
- [x] Nach Merge: Galerie zeigt gespeicherte Bilder; Bilder lassen sich öffnen
- [x] Nach Merge: Sprachwechsel Deutsch/Englisch und sichtbare Beschriftungen geprüft
- [x] Nach Merge: „Speicher & Backup“ zeigt Cloud-Konto und Sicherungsfunktionen
- [x] Nach Merge: JSON-Backup-Download erfolgreich gestartet und Datei heruntergeladen (Nutzerbestätigung)
- [x] Nach Merge: CSV-Export und CSV-Import vom Nutzer erfolgreich bestätigt
- [x] Nach Merge: nach Abmeldung und erneutem Login Tagebucheinträge, Geräte und Galeriefotos weiterhin vorhanden (Nutzerbestätigung)
- [ ] Nach Merge: weitere noch offene Regressionstests und vollständige Sicherheitsprüfung
- [ ] Produktionsübernahme vorbereiten – erst nach Abschluss der Release-Prüfungen
- [ ] Produktionsübernahme erst nach QA und ausdrücklicher Freigabe

## Spätere Ausbaustufe

### Version 1.4 – Planung und Reihenfolge

Die Umsetzung erfolgt in dieser Reihenfolge:

#### 1. Optik und Design-Themen
- [ ] Auswahl verschiedener Designs für die gesamte App (zunächst eine überschaubare Auswahl, später auf etwa 5–10 Themen erweiterbar)
- [ ] Einheitliche Gestaltung aller Bereiche: Farben, Hintergründe, Schaltflächen, Karten, Menüs und Eingabefelder
- [ ] Design-Auswahl direkt in der App mit Vorschau ermöglichen
- [ ] Gewähltes Design dauerhaft pro Benutzer speichern und nach erneutem Login bzw. auf anderen Geräten wiederherstellen
- [ ] Lesbarkeit, Kontraste und Bedienbarkeit in jedem Design sicherstellen

#### 2. Gästebuch
- [ ] Öffentliches Gästebuch für Besucher einführen
- [ ] Einträge mit Name, Datum und Nachricht ermöglichen
- [ ] Einträge vor Veröffentlichung moderieren können bzw. unerwünschte Einträge löschen
- [ ] Spam-Schutz und Schutz vor missbräuchlichen Inhalten vorsehen
- [ ] Festlegen, welche Angaben öffentlich sichtbar sind und welche Verwaltungsrechte nur dem Betreiber zustehen

#### 3. Französische Sprache
- [ ] Französisch als zusätzliche Sprache ergänzen
- [ ] Französische Flagge und Sprachwahl integrieren
- [ ] App-Oberfläche und Hilfebibliothek vollständig ins Französische übersetzen
- [ ] Gewählte Sprache dauerhaft speichern
- [ ] Sprachwechsel und Übersetzungen in allen Bereichen prüfen

#### Weitere Idee für Version 1.4
- [ ] Individuelle Registrierungs-/Bestätigungsmail gestalten (Absendername, Betreff, Text, Logo/Branding und Gestaltung; abhängig von Supabase-/SMTP-Anbieter)

## Technischer Stand

- **Preview-Repository:** `AdventureVapor/vaping-adventure-preview`
- **Preview-Branch:** `main`; QA-Vorbereitungsbranch `release-1.3-qa-prep` wurde per PR #1 in `main` übernommen
- **Produktions-Repository:** `AdventureVapor/vaping-adventure`
- **Produktionsbranch:** `main` – bleibt bis zur ausdrücklichen Freigabe unangetastet.
- **Release-Kandidat:** QA-Vorbereitungsänderungen sind in Preview `main` enthalten (Merge-Commit `491971abdf6afbcacfb3e8f72b9959886203e0bc`).
- **Pull Request:** Preview-PR #1 wurde gemergt; Produktions-Repository und Produktionsbranch wurden nicht verändert.

---

*Die Roadmap wird während der Entwicklung fortgeschrieben. Bereits bestätigte Funktionen werden nicht erneut als offen geführt; noch nicht abschließend geprüfte Funktionen bleiben als QA-Punkte markiert.*
