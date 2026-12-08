# Information

Generated for dfirws: the source below compiled with the .NET Framework 4 `csc.exe` to `Hello.exe` and `HelloLib.dll` (no debug information). Contains a small XOR encoded string.

Simple sample - no malware.

Test with the right-click menus **dfirws - EXE** and **dfirws - DLL** (ILSpy, dnSpy, FLOSS).

## Source

```csharp
// Benign .NET sample for testing ILSpy, dnSpy and FLOSS in dfirws.
using System;

namespace DfirwsSample
{
    public static class Greeter
    {
        private const string Secret = "dfirws-test-string";

        public static string Greet(string name)
        {
            return "Hello, " + name + "!";
        }

        public static string Encoded()
        {
            // Simple XOR so FLOSS has something to decode.
            char[] data = Secret.ToCharArray();
            for (int i = 0; i < data.Length; i++)
            {
                data[i] = (char)(data[i] ^ 0x20);
            }
            return new string(data);
        }
    }

    public static class Program
    {
        public static void Main()
        {
            Console.WriteLine(Greeter.Greet("dfirws"));
            Console.WriteLine(Greeter.Encoded());
        }
    }
}
```
