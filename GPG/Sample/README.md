# Information

Generated for dfirws with GnuPG and a throwaway key (`dfirws sample key (test only) <sample@dfirws.invalid>`). The private key was deleted after the files were made.

| File | Content |
| --- | --- |
| `message.txt` | The original text |
| `message.txt.asc` | Clear-signed text |
| `message.txt.sig` | Detached signature for `message.txt` |
| `message.txt.pgp` | Signed binary message that contains `message.txt` |
| `message.txt.gpg` | `message.txt` encrypted with the password `dfirwsTesting` (AES256) |
| `dfirws-sample-key.pub.asc` | Public key for verifying the signatures |

Import `dfirws-sample-key.pub.asc` in Kleopatra first to get a valid signature. Without it, the signature is reported as made by an unknown key.

Simple sample - no malware.

Test with the right-click menus **dfirws - ASC**, **dfirws - SIG**, **dfirws - PGP** and **dfirws - GPG** (Kleopatra) after `dfirws-install.ps1 -Gpg4win`.
