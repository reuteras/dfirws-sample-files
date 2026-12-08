# Samples for the dfirws right-click menus

Sample to use for each file extension that has a dfirws right-click menu.
Paths are given as they appear inside the dfirws sandbox, where this
repository is cloned to `C:\git\dfirws-sample-files` (shortened to `samples\`
below). Other repositories cloned by dfirws are also under `C:\git`.

Samples in `.zip` and `.7z` archives are malware. Extract them with the
password `dfirwsTesting` to `Desktop\readwrite` before testing.

| Extension | Menu entries | Sample |
| --- | --- | --- |
| `.evtx` | hayabusa, chainsaw, Zircolite, EvtxECmd | `C:\git\EVTX-ATTACK-SAMPLES\Credential Access\sysmon_10_lsass_mimikatz_sekurlsa_logonpasswords.evtx` |
| `.csv` | Timeline Explorer | `samples\CSV\Sample\timeline.csv` (or hayabusa output) |
| `.exe` | FLOSS, ILSpy, dnSpy, pyinstxtractor-ng | `samples\NET\Benign-Hello\Hello.exe`, `samples\NET\Sapphirestealer\*.7z`, `samples\EXE\*` |
| `.dll` | FLOSS, ILSpy, dnSpy | `samples\NET\Benign-Hello\HelloLib.dll` |
| `.apk`, `.dex` | jadx-gui | **Missing** |
| `.jar` | jd-gui | `samples\JAR\RemcosRAT\*.zip` |
| `.class` | jd-gui | `C:\git\autopsy_addon_modules\ReportModules\SPAI_Model_Report_Module\SPAI_Model_Report_Module\SPAIModelReportModule$py.class` |
| `.one` | onedump.py | `samples\OneNote\*\*.zip` |
| `.rtf` | rtfobj | `samples\RTF\Sample\ole-package.rtf` |
| `.msi` | lessmsi, lessmsi-gui, msidump.py, oledump.py | `samples\MSI\DarkGate\*.7z`, `samples\MSI\Unknown\*.zip` |
| `.pyc` | pycdc, pycdas | `samples\PYC\Sample\hello.cpython-311.pyc` |
| `.js` | box-js, js-beautify, synchrony | `Qft.js` in `samples\pcap\pikabot\2024-02-08-TA577-Pikabot-malware-and-artifacts.7z` |
| `.lnk` | lnkparse, LECmd | `C:\git\DFIRArtifactMuseum\Windows\LNK\Win10\*.lnk` |
| `.msg` | extract_msg, msgviewer | `samples\MSG\Trojan\*.zip` |
| `.pdf` | pdf-parser.py, pdfid.py, pdfalyze, peepdf, qpdf | `samples\PDF\*\*` |
| `.pst` | pstwalker, pst-extract.py | `samples\PST\enron\enron.pst` |
| `.eml` | emldump.py, MBox Viewer | `samples\EML\Sample\test_sample_message.eml` |
| `.mbox` | MBox Viewer | `samples\MBOX\Sample\sample.mbox` |
| `.pcap` | NetworkMiner | `samples\pcap\pikabot\*.pcap.7z`, `samples\Multi\BB17-Qbot\*.pcap.zip` |
| `.pcapng` | NetworkMiner | `samples\pcap\Benign-HTTP\example-http.pcapng` |
| `.elf` | XELFViewer | `samples\ELF\BRICKSTORM\*.7z` |
| `.so` | XELFViewer | `C:\git\PacketCircle\installer\linux-x86_64\v.0.4.7\packetcircle-ws40.so` |
| `.macho` | machofile.py | `samples\MACHO\Predator\*.7z` |
| `.dylib` | machofile.py | **Missing** |
| `.db`, `.sqlite`, `.sqlite3` | DB Browser for SQLite | `samples\SQLite\Sample\sample.*` |
| `.pf` | PECmd | **Missing** (try `C:\Windows\Prefetch` in the sandbox) |
| `.automaticDestinations-ms`, `.customDestinations-ms` | JLECmd | `C:\git\DFIRArtifactMuseum\Windows\JumpLists\Win10\*` |
| `.doc`, `.dot`, `.ppt`, `.pot`, `.xlt` | mraptor, oleid, olevba, oledump.py | **Missing** (same handler as `.xls`) |
| `.docm`, `.dotm`, `.pptm`, `.potm`, `.xlsm`, `.xltm` | mraptor, oleid, olevba, oledump.py | `samples\DOCM\IcedID\*.zip` for `.docm`, others **missing** |
| `.docx`, `.dotx`, `.pptx`, `.potx`, `.xlsx`, `.xltx` | mraptor, oleid, olevba, oledump.py | `samples\DOCX\APT28\*.zip` for `.docx`, others **missing** |
| `.xls` | mraptor, oleid, olevba, oledump.py | `samples\OLE\Formbook\*.zip` |
| any file | dfirws - Hash, dfirws - Investigate | any sample |
| folder | dfirws - pwsh in selected folder | any folder |

A PyInstaller-built `.exe` is also missing for testing pyinstxtractor-ng.
