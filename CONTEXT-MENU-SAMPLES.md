# Samples for the dfirws right-click menus

This file lists a sample to use for each file extension that has a dfirws
right-click menu. Paths are as they appear inside the dfirws sandbox, where
this repository is cloned to `C:\git\dfirws-sample-files` (shortened to
`samples\` below). Other repositories cloned by dfirws are also under `C:\git`.

Samples in `.zip` and `.7z` archives are malware. Extract them with the
password `dfirwsTesting` to `Desktop\readwrite` before testing. Folders named
`Benign-*` or `Sample` hold harmless files that can be used directly.

Menu entries marked with *(install)* appear after the tool is installed with
`dfirws-install.ps1`.

| Extension | Menu entries | Sample |
| --- | --- | --- |
| `.evtx` | hayabusa, chainsaw, Zircolite, EvtxECmd | `C:\git\EVTX-ATTACK-SAMPLES\Credential Access\sysmon_10_lsass_mimikatz_sekurlsa_logonpasswords.evtx` |
| `.csv` | Timeline Explorer | `samples\CSV\Sample\timeline.csv` (or hayabusa output) |
| `.exe` | FLOSS, ILSpy, dnSpy, pyinstxtractor-ng | `samples\NET\Benign-Hello\Hello.exe`, `samples\PYINSTALLER\Benign-Hello\hello_pyinstaller.exe` (pyinstxtractor-ng), `samples\NET\Sapphirestealer\*.7z`, `samples\EXE\*` |
| `.dll` | FLOSS, ILSpy, dnSpy | `samples\NET\Benign-Hello\HelloLib.dll` |
| `.apk`, `.dex` | jadx-gui *(install: Jadx)* | `samples\APK\Benign-jadx\small.apk`, `samples\APK\Benign-jadx\hello.dex` |
| `.jar` | jd-gui, Recaf, bytecode-viewer | `samples\JAR\RemcosRAT\*.zip`, `C:\Tools\lib\msgviewer.jar` (harmless) |
| `.class` | jd-gui | `C:\git\autopsy_addon_modules\ReportModules\SPAI_Model_Report_Module\SPAI_Model_Report_Module\SPAIModelReportModule$py.class` |
| `.one` | onedump.py, maldocTrace, pyOneNote | `samples\OneNote\*\*.zip`, `C:\git\one-extract\tests\files\example.one` (harmless) |
| `.rtf` | rtfobj, maldocTrace | `samples\RTF\Sample\ole-package.rtf` |
| `.msi` | lessmsi, lessmsi-gui, msidump.py, oledump.py | `samples\MSI\DarkGate\*.7z`, `samples\MSI\Unknown\*.zip`, `C:\downloads\7zip.msi` (harmless) |
| `.pyc` | pycdc, pycdas | `samples\PYC\Sample\hello.cpython-311.pyc` |
| `.js` | box-js, js-beautify, synchrony | `samples\JS\Sample\sample.js`, `Qft.js` in `samples\pcap\pikabot\2024-02-08-TA577-Pikabot-malware-and-artifacts.7z` |
| `.lnk` | lnkparse, LECmd | `C:\git\DFIRArtifactMuseum\Windows\LNK\Win10\*.lnk` |
| `.msg` | extract_msg, msgviewer, maldocTrace | `samples\MSG\Benign-poi\quick.msg`, `samples\MSG\Trojan\*.zip` |
| `.pdf` | pdf-parser.py, pdfid.py, pdfalyze, peepdf, qpdf, MarkItDown | `samples\PDF\Sample\sample.pdf`, `samples\PDF\*\*` |
| `.pst` | pstwalker, pst-extract.py | `samples\PST\enron\enron.pst` |
| `.eml` | emldump.py, MBox Viewer, maldocTrace | `samples\EML\Sample\test_sample_message.eml` |
| `.mbox` | MBox Viewer | `samples\MBOX\Sample\sample.mbox` |
| `.pcap` | NetworkMiner, PQSee, SSHniff, fq, Wireshark, capinfos, tshark *(install: Wireshark)* | `samples\pcap\Benign-HTTP\example-http.pcap`, `samples\pcap\pikabot\*.pcap.7z`, `samples\Multi\BB17-Qbot\*.pcap.zip` |
| `.pcapng` | NetworkMiner, Wireshark, capinfos, tshark *(install: Wireshark)* | `samples\pcap\Benign-HTTP\example-http.pcapng` |
| `.cap` | Wireshark, capinfos, tshark *(install: Wireshark)* | `samples\pcap\Benign-HTTP\example-http.cap` |
| `.scap` | Stratoshark *(install: Stratoshark)* | `samples\SCAP\Benign-falco\curl_google.scap` |
| `.elf` | XELFViewer | `C:\Tools\hashcat\extra\fpga\zc706-sdboot\fsbl.elf` (harmless), `samples\ELF\BRICKSTORM\*.7z` |
| `.so` | XELFViewer | `C:\git\PacketCircle\installer\linux-x86_64\v.0.4.7\packetcircle-ws40.so` |
| `.macho` | machofile.py | `samples\MACHO\Benign-radare2\libr_bp.dylib` (harmless), `samples\MACHO\Predator\*.7z` |
| `.dylib` | machofile.py | `samples\MACHO\Benign-radare2\libr_bp.dylib` |
| `.db`, `.sqlite`, `.sqlite3` | DB Browser for SQLite | `samples\SQLite\Sample\sample.*` |
| `.db` | Thumbcache Viewer | `C:\git\DFIRArtifactMuseum\Windows\Thumbcache\Win10\RathbunVM\thumbcache_96.db` |
| `.pf` | PECmd | `samples\Prefetch\Benign-Win10\*.pf` |
| `.automaticDestinations-ms`, `.customDestinations-ms` | JLECmd | `C:\git\DFIRArtifactMuseum\Windows\JumpLists\Win10\*` |
| `.doc`, `.dot`, `.ppt`, `.pot`, `.xls`, `.xlt` | mraptor, oleid, olevba, oledump.py, maldocTrace | `samples\Office\Benign-oletools\embedded-simple-2007.*`, `samples\Office\Benign-oletools\sample_with_vba.ppt` (VBA macro), `samples\OLE\Formbook\*.zip` (`.xls`) |
| `.docm`, `.dotm`, `.pptm`, `.potm`, `.xlsm`, `.xltm` | mraptor, oleid, olevba, oledump.py, maldocTrace | `samples\Office\Benign-oletools\embedded-simple-2007.*`, `samples\Office\Benign-oletools\excel4_sample_macro.xlsm` (Excel 4.0 macro), `samples\DOCM\IcedID\*.zip` (`.docm`) |
| `.docx`, `.dotx`, `.pptx`, `.potx`, `.xlsx`, `.xltx` | mraptor, oleid, olevba, oledump.py, maldocTrace | `samples\Office\Benign-oletools\embedded-simple-2007.*`, `samples\DOCX\APT28\*.zip` (`.docx`) |
| `.xlsb` | maldocTrace | `samples\Office\Benign-oletools\embedded-simple-2007.xlsb` |
| `.vmem`, `.raw`, `.mem`, `.dmp` | MemProcFS *(install: Dokany)* | `samples\Memory\Stuxnet\stuxnet.vmem.7z` |
| `.dmp` | minidump | A minidump made in the sandbox (the automated test dumps a sleeping pwsh process) |
| `.dmp` | WinDbg *(install: Windbg)* | A crash dump made in the sandbox, for example with Task Manager > Create dump file |
| `.kml`, `.kmz` | Google Earth Pro *(install: GoogleEarth)* | `samples\KML\Sample\sample.kml`, `samples\KML\Sample\sample.kmz` |
| `.asc`, `.sig`, `.pgp`, `.gpg` | Kleopatra *(install: Gpg4win)* | `samples\GPG\Sample\message.txt.*` (password `dfirwsTesting` for `.gpg`) |
| `.sys` | Sigcheck, readpe | `C:\Windows\System32\drivers\null.sys` |
| `.res` | Resource Hacker | `C:\git\IDR\Idr.res` |
| `.etl` | etl2pcapng | `C:\git\EVTX-ATTACK-SAMPLES\Credential Access\etw_ad_netlogon_provider_zerologon_mimikatz.etl` |
| `.ds_store` | DS Store | `C:\git\cutterref\sources\.DS_Store` |
| `.mft` | dfir_ntfs | `C:\git\DFIRArtifactMuseum\Windows\NTFSArtifacts\MFT\Unknown\NIST\DFR-16\$MFT` |
| `.bin` | usnjrnl | `C:\git\DFIRArtifactMuseum\Windows\NTFSArtifacts\J\Server2022\APTSimulatorVM\$J` |
| `.dat`, `.hiv` | regipy | `C:\git\DFIRArtifactMuseum\Windows\Amcache\Win2012R2\StolenSzechuan\Amcache.hve` |
| `.dat` | srum_dump | `C:\git\DFIRArtifactMuseum\Windows\SRUM\Win10\RathbunVM\Clean\SRUDB.dat` |
| `.parquet` | dsq | `samples\PARQUET\Sample\sample.parquet` |
| `.bmp`, `.gif`, `.ico`, `.jpeg`, `.jpg`, `.png`, `.tiff`, `.webp` | IrfanView, qrtool, Hachoir, fq | `samples\IMAGE\Sample\qr.*` |
| `.aiff`, `.flac`, `.mp3`, `.ogg`, `.wav` | Audacity, ffprobe, Hachoir, fq, VLC *(install: VLC)* | `samples\AUDIO\Sample\tone.*` |
| `.avi`, `.mkv`, `.mov`, `.mp4` | ffprobe, Hachoir, fq, VLC *(install: VLC)* | `samples\VIDEO\Sample\test.*` |
| `.tar`, `.gz`, `.bz2`, `.xz`, `.zst`, `.cab`, `.iso` | 7-Zip, Zstandard, fq, Dissect | `samples\ARCHIVE\Sample\sample.*` |
| `.rar` | 7-Zip | `C:\git\DFIRArtifactMuseum\Windows\Prefetch\Win10\*\*.rar` |
| `.dd`, `.img`, `.raw` | Sleuth Kit, Dissect, bulk_extractor, QEMU *(install: Qemu)* | `samples\DISK\Benign-dfvfs\ntfs-disk.dd` |
| `.001` (and INDXRipper for `.dd`, `.img`, `.raw`) | INDXRipper | `samples\DISK\Benign-dfvfs\ntfs-partition.001` |
| `.vmdk`, `.qcow2`, `.vdi`, `.vhd`, `.vhdx` | Sleuth Kit and Dissect (`.vmdk`), QEMU *(install: Qemu)* | `samples\DISK\Benign-dfvfs\ntfs-disk.*` |
| `.e01` | Sleuth Kit, Dissect, bulk_extractor | `samples\DISK\Benign-dfvfs-E01\ntfs-ewf.E01` |
| `.exe` made with Go | redress, GoReSym, go-size-analyzer | `C:\Tools\GoReSym\GoReSym.exe` (harmless) |
| `.exe` packed with UPX | upx | `C:\Tools\exeinfope\exeinfope.exe` (harmless) |
| `.wav` with a hidden message | HiddenWave | `C:\git\HiddenWave\Demo.wav` |
| `.cart` | CaRT | `samples\CART\Sample\sample.txt.cart` |
| `.encrypted`, `.locked`, `.enc` | White-Phoenix | `samples\ENCRYPTED\Sample\partly-encrypted.docx.encrypted` |
| `.md`, `.markdown` | Marp | `samples\MARKDOWN\Sample\slides.md` |
| `.ipynb` | JupyterLab | `samples\NOTEBOOK\Sample\sample.ipynb` |
| `.obj`, `.lib` | dumpbin | `samples\OBJ\Sample\sample.*` |
| any file | dfirws - Hash (including SHA256 to clipboard), dfirws - Investigate (including YARA) | any sample |
| any file, folder | clamscan *(install: ClamAV)* | any sample or folder |
| folder | dfirws - Folder (SHA256 and YARA recursive), dfirws - pwsh in selected folder | any folder |
| folder background | dfirws - pwsh here | right-click the empty space in an open folder |
