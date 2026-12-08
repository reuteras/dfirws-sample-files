# Information

System call capture from the [falcosecurity/libs](https://github.com/falcosecurity/libs) end-to-end tests (Apache License 2.0), downloaded from commit `ec44513c11ab`: [test/libsinsp_e2e/resources/captures/curl_google.scap](https://github.com/falcosecurity/libs/blob/ec44513c11ab12d496e00e67467b584ce8ff70cb/test/libsinsp_e2e/resources/captures/curl_google.scap). It records `curl` fetching google.com. The file is gzip compressed, which Stratoshark reads directly.

Simple sample - no malware.

Test with the right-click menu **dfirws - SCAP** (Stratoshark) after `dfirws-install.ps1 -Stratoshark`.
