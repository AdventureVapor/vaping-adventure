# Changelog

## 02.01.2027 – Puff-Counter / Stoppuhr
- Freigegebene Preview-Stoppuhr und Minimierfunktion in Produktionsquellcode übernommen (DE/EN/FR). Start/Stopp, Zeitanzeige, unabhängiger Zeit-Reset, Weiterlaufen im minimierten Zustand. Kein Cloudzugriff.
- 6/6 Offline-Funktionstests bestanden; Live-Abnahme im Desktop-Gastmodus bestätigt (Start/Stopp, Minimieren/Wiederöffnen, getrennte Resets). Mobile Abnahme offen.

Alle relevanten Änderungen für My Vaping Adventure werden hier nachvollziehbar festgehalten.

## Version 1.3 – öffentliche Veröffentlichung
**Stand: 21. November 2026**

### Konten und Cloud
- Registrierung und Anmeldung mit E-Mail-Adresse und Passwort.
- E-Mail-Bestätigung sowie Passwort-Zurücksetzen per E-Mail.
- Verschlüsselte Cloud-Spielstände mit AES-GCM und Synchronisierung zwischen Geräten.
- Wiederherstellungscode für den Zugriff auf neue verschlüsselte Cloud-Spielstände nach einem Passwort-Reset.
- Direkter Passwortwechsel mit Aktualisierung der clientseitigen Schlüsselhülle.
- Profilmenü und Speicherstatus für angemeldete Nutzer.

### Tagebuch und Datensicherung
- CSV-Import und -Export für Tagebucheinträge.
- Duplikaterkennung beim CSV-Import verbessert.
- Fehler bei der Erkennung des deutschen CSV-Spaltennamens „Gerät“ behoben.
- Duplikatvergleich berücksichtigt die exportierten Tagebuchfelder.
- JSON-Backup und Wiederherstellung für den vollständigen Spielstand.

### Oberfläche und Bedienung
- Deutsche und englische Benutzeroberfläche weiter vervollständigt.
- Englische Hilfesuche verbessert.
- Hilfebibliothek für Gast- und angemeldete Ansichten geprüft.
- Galerie- und Gerätebilder werden passend und ohne unerwünschten Beschnitt dargestellt.
- Profil-, Sprach- und Speicherfunktionen weiter geprüft.

### Sicherheit und Qualitätssicherung
- Supabase-Einrichtungsanleitung ergänzt und aus dem README verlinkt.
- Doppelte Deklarationen von Hilfsfunktionen in app.js entfernt.
- Supabase Row Level Security und nutzerbezogene Policies geprüft.
- Fremdschlüssel für Cloud-Spielstände und Löschweitergabe geprüft.
- Browser-Konfiguration auf versehentlich eingebundene geheime Supabase-Schlüssel geprüft.
- Synchronisierung zwischen iPhone und PC in beide Richtungen praktisch getestet.

### Status
Version 1.3 wurde am 21. November 2026 in den Produktionszweig `main` übernommen. Die Veröffentlichung ist erfolgt. Der vollständige Git-Historien-Secret-Scan und der Nachweis automatisierter CI-Prüfungen bleiben als technische Nacharbeiten dokumentiert.
