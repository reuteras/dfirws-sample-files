# Information

Generated for dfirws: the source below built with PyInstaller (`--onefile --noupx`) and Python 3.13 to `hello_pyinstaller.exe`. It prints a greeting and a base64 encoded marker.

Simple sample - no malware.

Test with the right-click menu **dfirws - EXE** (pyinstxtractor-ng). The extracted `hello_pyinstaller.pyc` can then be tested with pycdc and pycdas.

## Source

```python
"""Benign PyInstaller sample for testing pyinstxtractor-ng in dfirws."""
import base64

SECRET = base64.b64encode(b"dfirws-pyinstaller-test-string").decode()


def main():
    print("Hello from a benign PyInstaller sample built for dfirws.")
    print("Encoded marker:", SECRET)


if __name__ == "__main__":
    main()
```
