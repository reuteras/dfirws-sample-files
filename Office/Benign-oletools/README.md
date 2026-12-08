# Information

Test files from the [oletools](https://github.com/decalage2/oletools) test suite (BSD 2-Clause License, Copyright Philippe Lagadec), downloaded from commit `ec10260989db`:

- `embedded-simple-2007.*`: the same small document saved in all 19 Office formats (`.doc`, `.docm`, `.docx`, `.dot`, `.dotm`, `.dotx`, `.pot`, `.potm`, `.potx`, `.ppt`, `.pptm`, `.pptx`, `.xls`, `.xlsb`, `.xlsm`, `.xlsx`, `.xlt`, `.xltm`, `.xltx`) with a harmless embedded OLE object.
  From [tests/test-data/oleobj](https://github.com/decalage2/oletools/blob/ec10260989dbc48b9109e3d05d22beee19cf2333/tests/test-data/oleobj).
- `sample_with_vba.ppt`: PowerPoint file with a harmless VBA macro. From [tests/test-data/olevba](https://github.com/decalage2/oletools/blob/ec10260989dbc48b9109e3d05d22beee19cf2333/tests/test-data/olevba).
- `excel4_sample_macro.xlsm`: workbook with a harmless Excel 4.0 (XLM) `Auto_Open` macro. From [tests/test-data/excel4-macros](https://github.com/decalage2/oletools/blob/ec10260989dbc48b9109e3d05d22beee19cf2333/tests/test-data/excel4-macros).

Simple samples - no malware. Analysis tools still report the macros and the embedded object, so MaldocTrace gives `excel4_sample_macro.xlsm` the verdict MALICIOUS because of the auto-run macro.

Test with the right-click menus for each Office extension (mraptor, oleid, olevba, oledump.py and maldocTrace).
