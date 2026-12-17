# Information

Disk images built from the [dfvfs](https://github.com/log2timeline/dfvfs) test data (Apache License 2.0), commit `4699b0cb7b58`:

- `ntfs-partition.001` is [test_data/ntfs.raw](https://github.com/log2timeline/dfvfs/blob/4699b0cb7b5804e4176530b88b66af2e12b5f07f/test_data/ntfs.raw), an NTFS volume without a partition table. INDXRipper needs a volume like this.
- `ntfs-disk.vhdx` is [test_data/ntfs-fixed.vhdx](https://github.com/log2timeline/dfvfs/blob/4699b0cb7b5804e4176530b88b66af2e12b5f07f/test_data/ntfs-fixed.vhdx): a 4 MiB disk with an MBR partition table and one NTFS partition.
- `ntfs-disk.dd` is the same disk as a raw image: the first 4 MiB of [test_data/ntfs-fixed.vhd](https://github.com/log2timeline/dfvfs/blob/4699b0cb7b5804e4176530b88b66af2e12b5f07f/test_data/ntfs-fixed.vhd), which drops the VHD footer.
- `ntfs-disk.vmdk`, `ntfs-disk.qcow2`, `ntfs-disk.vdi` and `ntfs-disk.vhd` were converted from `ntfs-disk.dd` with `qemu-img convert`.

The E01 version of the disk is in `../Benign-dfvfs-E01`. It is kept in its own folder because readers look for more EWF segments next to an E01 file.

Simple sample - no malware.

Test with the right-click menus for raw disk images (`.dd`, `.img`, `.raw`), `.001`, `.vmdk` (Sleuth Kit, Dissect, bulk_extractor, INDXRipper) and `.qcow2`, `.vdi`, `.vhd`, `.vhdx` (QEMU after `dfirws-install.ps1 -Qemu`).
