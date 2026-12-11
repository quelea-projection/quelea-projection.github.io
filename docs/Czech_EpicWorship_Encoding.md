# Import souborů EpicWorship a kódování

V Quelea 2027.0 můžete importovat balíček skladeb EpicWorship (`.epc`) pomocí **Database → Import → EpicWorship**. Před případnými úpravami souboru si ponechte záložní kopii originálního exportu.

Quelea se pokusí zjistit kódování souboru; pokud se to nepodaří, použije UTF-8. Importér čte formát JSON, včetně sekvencí jako `\u2026` (výpustka) a `\n` (nový řádek). Tyto zápisy nemažte: jejich odstraněním byste změnili text nebo strukturu skladeb.

Pokud se české znaky po importu zobrazují nesprávně, zkontrolujte kódování exportu v textovém editoru, který jej umí správně rozpoznat a převést do UTF-8. Pracujte s kopií, zachovejte platnou strukturu JSON a zkuste import znovu. V editoru například [Notepad++](https://notepad-plus-plus.org/downloads/) nejprve ověřte, že se původní text zobrazuje správně, a pak použijte převod do UTF-8 a soubor uložte. Po importu zkontrolujte diakritiku a rozdělení slok u několika skladeb.
