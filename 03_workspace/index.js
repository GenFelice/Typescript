"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jspdf_1 = require("jspdf");
// Default export is a4 paper, portrait, using millimeters for units
var doc = new jspdf_1.jsPDF();
doc.text("Hello world!", 10, 10);
doc.save("a4.pdf");
