# Kontaktpostfach – Produktionsfreigabe (16.12.2026)

Status: vorbereitet, nicht aktiviert.

## Architektur
Empfehlung bei zwei vorhandenen Supabase-Projekten: separate Kontakt-Tabellen im bestehenden Hauptprojekt, keine Testdatenübernahme und keine Änderungen an den Tagebuchtabellen. Das Migrations-Testprojekt bleibt für synthetische Tests reserviert. Kein neues kostenpflichtiges Projekt eingeplant. Ein bestätigtes Betreiberkonto existiert im Hauptprojekt; dessen Anmeldung ist gesondert zu prüfen. Das Testpasswort ist nicht automatisch auf das Hauptprojekt übertragbar.

## Freigabeschritte
- [x] Browser-Tests für Versand, Passwortanmeldung, Anzeige, Gelesen/Ungelesen, Löschen, Abmelden, Bearbeitungsabschluss, erneutes Öffnen und Löschsperren bestätigt.
- [x] Testdatenbank: kein direkter SELECT/INSERT/UPDATE/DELETE-Zugriff für anon und authenticated; service_role besitzt die benötigten Rechte.
- [x] 90-Tage-Löschprädikat mit vier synthetischen Fällen transaktional geprüft; täglicher Testjob eingerichtet, erste geplante Ausführung noch nicht nachgewiesen.
- [x] Produktions-SQL und Serverfunktionen als Entwurf in diesem Branch vorbereitet.
- [ ] Betreiber bestätigt die getrennten Kontakt-Tabellen im Hauptprojekt und die tatsächlichen Verträge mit Supabase/Cloudflare, Drittlandgarantien, Backup-Löschung und Prüfung offener Anfragen/Löschsperren.
- [ ] SQL nur im Hauptprojekt nach Freigabe und vorherigem Backup-/Schema-Check ausführen. Rechte nachlesen; keine Änderungen an mva_saves/mva_data.
- [ ] Serverfunktionen zunächst deaktiviert bereitstellen; Admin mit JWT-Prüfung, Einreichung mit eigener CAPTCHA-Prüfung (verify_jwt=false). Produktionsparameter MVA_CONTACT_PUBLIC_KEY (öffentlicher Schlüssel), TURNSTILE_SECRET_KEY (nur serverseitig), MVA_CONTACT_ADMIN_UID und die beiden separaten ENABLED-Schalter konfigurieren. Keine Secrets in GitHub.
- [ ] Produktionsfrontend mit korrektem Projekt und getrenntem CAPTCHA-Action-Wert abstimmen, Anmelde-/Recovery-Redirect prüfen; Passwort niemals im Chat oder Repository ablegen.
- [ ] Negative Zugriffstests, Testbetrieb mit ausschließlich fiktiven Daten, Cron-Laufkontrolle, produktive 90-Tage-Routine mit Löschsperren; keine automatische Löschung offener Anfragen.
- [ ] Datenschutz und Impressum auf tatsächlichen Betrieb umstellen; AGB-Annahme und Vorschriften gesondert prüfen. Video-Assets und Navigation prüfen.
- [ ] Erst anschließend den direkten Versand aktivieren und PR #12 veröffentlichen.

Rollback: Versand-Gate deaktivieren, Mailkontakt beibehalten, Daten nicht unbeabsichtigt löschen. Bei Rücknahme des Frontends bleiben rechtmäßig gespeicherte Nachrichten geschützt erhalten.
