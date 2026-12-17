// dfirws sample JavaScript. Harmless: it only builds and prints a greeting.
/* global WScript -- Windows Script Host object, emulated by box-js */
var parts = ["dfirws", "sample", "script"];
var greeting = parts.join(" ");
WScript.Echo(greeting);
