# Nightv Regelwerk

Dunkles Schwarz-Rot-Regelwerk mit Inhaltsverzeichnis, Suche und geschütztem Owner-Dashboard.

## Lokal ansehen
`index.html` im Browser öffnen. Die Beispielregeln sind Platzhalter und können später ersetzt werden.

## Kostenlos veröffentlichen
1. Erstelle ein Supabase-Projekt und öffne den SQL Editor.
2. Führe den Inhalt von `supabase.sql` aus.
3. In Supabase unter Authentication > Users deinen Login-Benutzer anlegen.
4. Die UUID dieses Benutzers kopieren und die letzte SQL-Anweisung in `supabase.sql` mit deiner UUID ausführen, um genau diesen Account als `owner` einzutragen.
5. In Supabase Project Settings > API die Project URL und den anon/public key kopieren.
6. Diese beiden Werte oben in `app.js` in `SUPABASE_URL` und `SUPABASE_ANON_KEY` eintragen. Niemals den `service_role` key in eine Website eintragen.
7. Die Dateien in ein GitHub-Repository laden und bei Vercel importieren. Vercel veröffentlicht die Seite unter einer kostenlosen `*.vercel.app`-Adresse.

## Sicherheit
- Der Owner-Status wird in der Datenbank geprüft; Schreib-/Löschrechte werden zusätzlich durch Row Level Security (RLS) geschützt.
- Öffentliche Besucher können Regeln lesen, aber nicht ändern.
- Vergib die Owner-Rolle nur deinem eigenen Benutzerkonto.
- Aktiviere in Supabase E-Mail-Bestätigung und verwende ein starkes, einzigartiges Passwort.

## Hinweise
Die Beispielregeln sind Demo-Platzhalter, keine vollständigen oder geprüften Serverregeln. Das Design orientiert sich am bereitgestellten Screenshot; es ist keine pixelgenaue Kopie einer fremden Website. Die Supabase-Verbindung muss mit deinen eigenen Zugangsdaten eingerichtet werden, bevor der Login funktioniert.
