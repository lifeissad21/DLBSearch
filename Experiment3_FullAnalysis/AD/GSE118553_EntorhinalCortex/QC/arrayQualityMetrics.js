// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, true, false, false, false, false, false, false, false, false, false, false, false, false, false, true, true, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, true, true, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false ];
var arrayMetadata    = [ [ "1", "GSM3332692", "Entorhinal_Cortex AD (9371242082_K)", "gender: FEMALE", "age: 84", "individual: Subject  1", "disease state: AD", "84", "AD", "FEMALE", "Subject  1", "CTRL" ], [ "2", "GSM3332700", "Entorhinal_Cortex AD (9371242065_J)", "gender: MALE", "age: 89", "individual: Subject  4", "disease state: AD", "89", "AD", "MALE", "Subject  4", "CTRL" ], [ "3", "GSM3332707", "Entorhinal_Cortex AD (9371242065_D)", "gender: FEMALE", "age: 61", "individual: Subject  6", "disease state: AD", "61", "AD", "FEMALE", "Subject  6", "CTRL" ], [ "4", "GSM3332710", "Entorhinal_Cortex AsymAD (9031356094_L)", "gender: FEMALE", "age: 95", "individual: Subject  7", "disease state: AsymAD", "95", "AsymAD", "FEMALE", "Subject  7", "CTRL" ], [ "5", "GSM3332716", "Entorhinal_Cortex AsymAD (9216457022_K)", "gender: MALE", "age: 82", "individual: Subject  8", "disease state: AsymAD", "82", "AsymAD", "MALE", "Subject  8", "CTRL" ], [ "6", "GSM3332717", "Entorhinal_Cortex AsymAD (9216457027_K)", "gender: MALE", "age: 82", "individual: Subject  8", "disease state: AsymAD", "82", "AsymAD", "MALE", "Subject  8", "CTRL" ], [ "7", "GSM3332720", "Entorhinal_Cortex AD (9371242065_B)", "gender: MALE", "age: 74", "individual: Subject  9", "disease state: AD", "74", "AD", "MALE", "Subject  9", "CTRL" ], [ "8", "GSM3332724", "Entorhinal_Cortex AsymAD (9345344031_A)", "gender: FEMALE", "age: 79", "individual: Subject  11", "disease state: AsymAD", "79", "AsymAD", "FEMALE", "Subject  11", "CTRL" ], [ "9", "GSM3332730", "Entorhinal_Cortex AD (9031356088_E)", "gender: FEMALE", "age: 96", "individual: Subject  12", "disease state: AD", "96", "AD", "FEMALE", "Subject  12", "CTRL" ], [ "10", "GSM3332731", "Entorhinal_Cortex AD (9216457002_E)", "gender: FEMALE", "age: 96", "individual: Subject  12", "disease state: AD", "96", "AD", "FEMALE", "Subject  12", "CTRL" ], [ "11", "GSM3332747", "Entorhinal_Cortex AsymAD (9031356102_K)", "gender: MALE", "age: 86", "individual: Subject  16", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  16", "CTRL" ], [ "12", "GSM3332750", "Entorhinal_Cortex AsymAD (9216457002_I)", "gender: FEMALE", "age: 92", "individual: Subject  17", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  17", "CTRL" ], [ "13", "GSM3332751", "Entorhinal_Cortex AsymAD (9031356088_I)", "gender: FEMALE", "age: 92", "individual: Subject  17", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  17", "CTRL" ], [ "14", "GSM3332764", "Entorhinal_Cortex AsymAD (9031356094_K)", "gender: FEMALE", "age: 92", "individual: Subject  21", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  21", "CTRL" ], [ "15", "GSM3332771", "Entorhinal_Cortex AD (9371242082_G)", "gender: MALE", "age: 88", "individual: Subject  22", "disease state: AD", "88", "AD", "MALE", "Subject  22", "CTRL" ], [ "16", "GSM3332778", "Entorhinal_Cortex AsymAD (9345344014_L)", "gender: FEMALE", "age: 92", "individual: Subject  24", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  24", "CTRL" ], [ "17", "GSM3332783", "Entorhinal_Cortex AsymAD (9031356102_I)", "gender: FEMALE", "age: 99", "individual: Subject  26", "disease state: AsymAD", "99", "AsymAD", "FEMALE", "Subject  26", "CTRL" ], [ "18", "GSM3332788", "Entorhinal_Cortex AD (9371242073_B)", "gender: FEMALE", "age: 90", "individual: Subject  27", "disease state: AD", "90", "AD", "FEMALE", "Subject  27", "CTRL" ], [ "19", "GSM3332792", "Entorhinal_Cortex AD (9371242066_K)", "gender: MALE", "age: 97", "individual: Subject  28", "disease state: AD", "97", "AD", "MALE", "Subject  28", "CTRL" ], [ "20", "GSM3332795", "Entorhinal_Cortex AD (9371242066_L)", "gender: MALE", "age: 89", "individual: Subject  29", "disease state: AD", "89", "AD", "MALE", "Subject  29", "CTRL" ], [ "21", "GSM3332803", "Entorhinal_Cortex AsymAD (9345344027_H)", "gender: FEMALE", "age: 86", "individual: Subject  31", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  31", "CTRL" ], [ "22", "GSM3332812", "Entorhinal_Cortex AD (9371242073_F)", "gender: MALE", "age: 86", "individual: Subject  36", "disease state: AD", "86", "AD", "MALE", "Subject  36", "CTRL" ], [ "23", "GSM3332817", "Entorhinal_Cortex AD (9371242073_K)", "gender: FEMALE", "age: 91", "individual: Subject  37", "disease state: AD", "91", "AD", "FEMALE", "Subject  37", "CTRL" ], [ "24", "GSM3332825", "Entorhinal_Cortex AD (9371242073_I)", "gender: FEMALE", "age: 83", "individual: Subject  40", "disease state: AD", "83", "AD", "FEMALE", "Subject  40", "CTRL" ], [ "25", "GSM3332836", "Entorhinal_Cortex AsymAD (9216457027_L)", "gender: FEMALE", "age: 87", "individual: Subject  43", "disease state: AsymAD", "87", "AsymAD", "FEMALE", "Subject  43", "CTRL" ], [ "26", "GSM3332838", "Entorhinal_Cortex AsymAD (9216457022_L)", "gender: FEMALE", "age: 87", "individual: Subject  43", "disease state: AsymAD", "87", "AsymAD", "FEMALE", "Subject  43", "CTRL" ], [ "27", "GSM3332839", "Entorhinal_Cortex AsymAD (9345725010_L)", "gender: FEMALE", "age: 81", "individual: Subject  44", "disease state: AsymAD", "81", "AsymAD", "FEMALE", "Subject  44", "CTRL" ], [ "28", "GSM3332840", "Entorhinal_Cortex AD (9371242066_A)", "gender: MALE", "age: 80", "individual: Subject  45", "disease state: AD", "80", "AD", "MALE", "Subject  45", "CTRL" ], [ "29", "GSM3332848", "Entorhinal_Cortex AsymAD (9345344031_L)", "gender: FEMALE", "age: 92", "individual: Subject  48", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  48", "CTRL" ], [ "30", "GSM3332851", "Entorhinal_Cortex AsymAD (9216457027_J)", "gender: FEMALE", "age: 89", "individual: Subject  49", "disease state: AsymAD", "89", "AsymAD", "FEMALE", "Subject  49", "CTRL" ], [ "31", "GSM3332852", "Entorhinal_Cortex AsymAD (9216457022_J)", "gender: FEMALE", "age: 89", "individual: Subject  49", "disease state: AsymAD", "89", "AsymAD", "FEMALE", "Subject  49", "CTRL" ], [ "32", "GSM3332855", "Entorhinal_Cortex AD (9371242073_L)", "gender: MALE", "age: 71", "individual: Subject  50", "disease state: AD", "71", "AD", "MALE", "Subject  50", "CTRL" ], [ "33", "GSM3332866", "Entorhinal_Cortex AsymAD (9216457028_H)", "gender: FEMALE", "age: 86", "individual: Subject  53", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  53", "CTRL" ], [ "34", "GSM3332868", "Entorhinal_Cortex AD (9371242066_B)", "gender: FEMALE", "age: 82", "individual: Subject  54", "disease state: AD", "82", "AD", "FEMALE", "Subject  54", "CTRL" ], [ "35", "GSM3332875", "Entorhinal_Cortex AD (9371242066_C)", "gender: MALE", "age: 75", "individual: Subject  56", "disease state: AD", "75", "AD", "MALE", "Subject  56", "CTRL" ], [ "36", "GSM3332879", "Entorhinal_Cortex AD (9371242065_H)", "gender: FEMALE", "age: 69", "individual: Subject  57", "disease state: AD", "69", "AD", "FEMALE", "Subject  57", "CTRL" ], [ "37", "GSM3332882", "Entorhinal_Cortex AD (9371242066_J)", "gender: FEMALE", "age: 96", "individual: Subject  58", "disease state: AD", "96", "AD", "FEMALE", "Subject  58", "CTRL" ], [ "38", "GSM3332889", "Entorhinal_Cortex AD (9371242065_F)", "gender: FEMALE", "age: 84", "individual: Subject  60", "disease state: AD", "84", "AD", "FEMALE", "Subject  60", "CTRL" ], [ "39", "GSM3332896", "Entorhinal_Cortex AD (9371242082_E)", "gender: MALE", "age: 105", "individual: Subject  63", "disease state: AD", "105", "AD", "MALE", "Subject  63", "CTRL" ], [ "40", "GSM3332903", "Entorhinal_Cortex AD (9371242066_D)", "gender: MALE", "age: 67", "individual: Subject  64", "disease state: AD", "67", "AD", "MALE", "Subject  64", "CTRL" ], [ "41", "GSM3332910", "Entorhinal_Cortex AD (9371242073_J)", "gender: FEMALE", "age: 79", "individual: Subject  66", "disease state: AD", "79", "AD", "FEMALE", "Subject  66", "CTRL" ], [ "42", "GSM3332913", "Entorhinal_Cortex AD (9371242066_E)", "gender: FEMALE", "age: 87", "individual: Subject  67", "disease state: AD", "87", "AD", "FEMALE", "Subject  67", "CTRL" ], [ "43", "GSM3332915", "Entorhinal_Cortex AsymAD (9345344027_C)", "gender: FEMALE", "age: 90", "individual: Subject  68", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  68", "CTRL" ], [ "44", "GSM3332919", "Entorhinal_Cortex AsymAD (9031356102_J)", "gender: FEMALE", "age: 70", "individual: Subject  69", "disease state: AsymAD", "70", "AsymAD", "FEMALE", "Subject  69", "CTRL" ], [ "45", "GSM3332922", "Entorhinal_Cortex AD (9371242066_G)", "gender: FEMALE", "age: 84", "individual: Subject  70", "disease state: AD", "84", "AD", "FEMALE", "Subject  70", "CTRL" ], [ "46", "GSM3332928", "Entorhinal_Cortex AD (9216457027_G)", "gender: FEMALE", "age: 71", "individual: Subject  72", "disease state: AD", "71", "AD", "FEMALE", "Subject  72", "CTRL" ], [ "47", "GSM3332933", "Entorhinal_Cortex AD (9216457022_G)", "gender: FEMALE", "age: 71", "individual: Subject  72", "disease state: AD", "71", "AD", "FEMALE", "Subject  72", "CTRL" ], [ "48", "GSM3332937", "Entorhinal_Cortex AsymAD (9031356094_J)", "gender: FEMALE", "age: 92", "individual: Subject  73", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  73", "CTRL" ], [ "49", "GSM3332940", "Entorhinal_Cortex AD (9371242066_I)", "gender: FEMALE", "age: 80", "individual: Subject  74", "disease state: AD", "80", "AD", "FEMALE", "Subject  74", "CTRL" ], [ "50", "GSM3332943", "Entorhinal_Cortex AD (9371242082_B)", "gender: FEMALE", "age: 79", "individual: Subject  75", "disease state: AD", "79", "AD", "FEMALE", "Subject  75", "CTRL" ], [ "51", "GSM3332963", "Entorhinal_Cortex AsymAD (9345344031_H)", "gender: FEMALE", "age: 90", "individual: Subject  81", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  81", "CTRL" ], [ "52", "GSM3332971", "Entorhinal_Cortex AsymAD (9031356094_I)", "gender: FEMALE", "age: 84", "individual: Subject  82", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  82", "CTRL" ], [ "53", "GSM3332974", "Entorhinal_Cortex AsymAD (9031356088_K)", "gender: MALE", "age: 74", "individual: Subject  83", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  83", "CTRL" ], [ "54", "GSM3332976", "Entorhinal_Cortex AsymAD (9216457002_K)", "gender: MALE", "age: 74", "individual: Subject  83", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  83", "CTRL" ], [ "55", "GSM3332978", "Entorhinal_Cortex AD (9371242082_I)", "gender: MALE", "age: 79", "individual: Subject  84", "disease state: AD", "79", "AD", "MALE", "Subject  84", "CTRL" ], [ "56", "GSM3332981", "Entorhinal_Cortex AsymAD (9345725025_A)", "gender: MALE", "age: 79", "individual: Subject  85", "disease state: AsymAD", "79", "AsymAD", "MALE", "Subject  85", "CTRL" ], [ "57", "GSM3332992", "Entorhinal_Cortex AD (9371242073_G)", "gender: FEMALE", "age: 95", "individual: Subject  88", "disease state: AD", "95", "AD", "FEMALE", "Subject  88", "CTRL" ], [ "58", "GSM3333001", "Entorhinal_Cortex AD (9371242073_H)", "gender: FEMALE", "age: 83", "individual: Subject  90", "disease state: AD", "83", "AD", "FEMALE", "Subject  90", "CTRL" ], [ "59", "GSM3333007", "Entorhinal_Cortex AsymAD (9031356102_L)", "gender: MALE", "age: 93", "individual: Subject  92", "disease state: AsymAD", "93", "AsymAD", "MALE", "Subject  92", "CTRL" ], [ "60", "GSM3333020", "Entorhinal_Cortex AsymAD (9031356088_J)", "gender: FEMALE", "age: 99", "individual: Subject  94", "disease state: AsymAD", "99", "AsymAD", "FEMALE", "Subject  94", "CTRL" ], [ "61", "GSM3333021", "Entorhinal_Cortex AsymAD (9216457002_J)", "gender: FEMALE", "age: 99", "individual: Subject  94", "disease state: AsymAD", "99", "AsymAD", "FEMALE", "Subject  94", "CTRL" ], [ "62", "GSM3333025", "Entorhinal_Cortex AD (9371242073_D)", "gender: MALE", "age: 89", "individual: Subject  95", "disease state: AD", "89", "AD", "MALE", "Subject  95", "CTRL" ], [ "63", "GSM3333027", "Entorhinal_Cortex AsymAD (9345344027_F)", "gender: MALE", "age: 80", "individual: Subject  96", "disease state: AsymAD", "80", "AsymAD", "MALE", "Subject  96", "CTRL" ], [ "64", "GSM3333034", "Entorhinal_Cortex AD (9371242066_F)", "gender: MALE", "age: 90", "individual: Subject  97", "disease state: AD", "90", "AD", "MALE", "Subject  97", "CTRL" ], [ "65", "GSM3333040", "Entorhinal_Cortex AD (9371242073_E)", "gender: FEMALE", "age: 88", "individual: Subject  99", "disease state: AD", "88", "AD", "FEMALE", "Subject  99", "CTRL" ], [ "66", "GSM3333045", "Entorhinal_Cortex AsymAD (9345344027_L)", "gender: MALE", "age: 74", "individual: Subject  101", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  101", "CTRL" ], [ "67", "GSM3333048", "Entorhinal_Cortex AD (9371242073_C)", "gender: FEMALE", "age: 83", "individual: Subject  102", "disease state: AD", "83", "AD", "FEMALE", "Subject  102", "CTRL" ], [ "68", "GSM3333055", "Entorhinal_Cortex AsymAD (9345344031_C)", "gender: MALE", "age: 96", "individual: Subject  104", "disease state: AsymAD", "96", "AsymAD", "MALE", "Subject  104", "CTRL" ], [ "69", "GSM3333057", "Entorhinal_Cortex AsymAD (9216457027_I)", "gender: FEMALE", "age: 84", "individual: Subject  105", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  105", "CTRL" ], [ "70", "GSM3333061", "Entorhinal_Cortex AsymAD (9216457022_I)", "gender: FEMALE", "age: 84", "individual: Subject  105", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  105", "CTRL" ], [ "71", "GSM3333062", "Entorhinal_Cortex AsymAD (9216457002_L)", "gender: FEMALE", "age: 84", "individual: Subject  106", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  106", "CTRL" ], [ "72", "GSM3333064", "Entorhinal_Cortex AsymAD (9031356088_L)", "gender: FEMALE", "age: 84", "individual: Subject  106", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  106", "CTRL" ], [ "73", "GSM3333068", "Entorhinal_Cortex AD (9371242082_A)", "gender: FEMALE", "age: 98", "individual: Subject  107", "disease state: AD", "98", "AD", "FEMALE", "Subject  107", "CTRL" ], [ "74", "GSM3333074", "Entorhinal_Cortex AsymAD (9345725010_A)", "gender: FEMALE", "age: 55", "individual: Subject  108", "disease state: AsymAD", "55", "AsymAD", "FEMALE", "Subject  108", "CTRL" ], [ "75", "GSM3332695", "Entorhinal_Cortex control (9216457002_B)", "gender: FEMALE", "age: 51", "individual: Subject  3", "disease state: control", "51", "control", "FEMALE", "Subject  3", "AD" ], [ "76", "GSM3332698", "Entorhinal_Cortex control (9031356088_B)", "gender: FEMALE", "age: 51", "individual: Subject  3", "disease state: control", "51", "control", "FEMALE", "Subject  3", "AD" ], [ "77", "GSM3332701", "Entorhinal_Cortex control (9216457002_A)", "gender: FEMALE", "age: 92", "individual: Subject  5", "disease state: control", "92", "control", "FEMALE", "Subject  5", "AD" ], [ "78", "GSM3332702", "Entorhinal_Cortex control (9031356088_A)", "gender: FEMALE", "age: 92", "individual: Subject  5", "disease state: control", "92", "control", "FEMALE", "Subject  5", "AD" ], [ "79", "GSM3332706", "Entorhinal_Cortex control (9216457028_I)", "gender: FEMALE", "age: 92", "individual: Subject  5", "disease state: control", "92", "control", "FEMALE", "Subject  5", "AD" ], [ "80", "GSM3332741", "Entorhinal_Cortex control (9031356094_A)", "gender: FEMALE", "age: 52", "individual: Subject  15", "disease state: control", "52", "control", "FEMALE", "Subject  15", "AD" ], [ "81", "GSM3332754", "Entorhinal_Cortex control (9216457027_B)", "gender: MALE", "age: 81", "individual: Subject  19", "disease state: control", "81", "control", "MALE", "Subject  19", "AD" ], [ "82", "GSM3332758", "Entorhinal_Cortex control (9216457022_B)", "gender: MALE", "age: 81", "individual: Subject  19", "disease state: control", "81", "control", "MALE", "Subject  19", "AD" ], [ "83", "GSM3332759", "Entorhinal_Cortex control (9031356102_C)", "gender: MALE", "age: 77", "individual: Subject  20", "disease state: control", "77", "control", "MALE", "Subject  20", "AD" ], [ "84", "GSM3332797", "Entorhinal_Cortex control (9216457002_D)", "gender: FEMALE", "age: 91", "individual: Subject  30", "disease state: control", "91", "control", "FEMALE", "Subject  30", "AD" ], [ "85", "GSM3332799", "Entorhinal_Cortex control (9031356088_D)", "gender: FEMALE", "age: 91", "individual: Subject  30", "disease state: control", "91", "control", "FEMALE", "Subject  30", "AD" ], [ "86", "GSM3332820", "Entorhinal_Cortex control (9216457002_C)", "gender: MALE", "age: 78", "individual: Subject  39", "disease state: control", "78", "control", "MALE", "Subject  39", "AD" ], [ "87", "GSM3332822", "Entorhinal_Cortex control (9031356088_C)", "gender: MALE", "age: 78", "individual: Subject  39", "disease state: control", "78", "control", "MALE", "Subject  39", "AD" ], [ "88", "GSM3332831", "Entorhinal_Cortex control (9031356102_B)", "gender: MALE", "age: 73", "individual: Subject  41", "disease state: control", "73", "control", "MALE", "Subject  41", "AD" ], [ "89", "GSM3332884", "Entorhinal_Cortex control (9216457022_A)", "gender: MALE", "age: 80", "individual: Subject  59", "disease state: control", "80", "control", "MALE", "Subject  59", "AD" ], [ "90", "GSM3332886", "Entorhinal_Cortex control (9216457027_A)", "gender: MALE", "age: 80", "individual: Subject  59", "disease state: control", "80", "control", "MALE", "Subject  59", "AD" ], [ "91", "GSM3332950", "Entorhinal_Cortex control (9344744094_I)", "gender: MALE", "age: 78", "individual: Subject  77", "disease state: control", "78", "control", "MALE", "Subject  77", "AD" ], [ "92", "GSM3332991", "Entorhinal_Cortex control (9031356094_B)", "gender: MALE", "age: 51", "individual: Subject  87", "disease state: control", "51", "control", "MALE", "Subject  87", "AD" ], [ "93", "GSM3332997", "Entorhinal_Cortex control (9031356094_D)", "gender: MALE", "age: 67", "individual: Subject  89", "disease state: control", "67", "control", "MALE", "Subject  89", "AD" ], [ "94", "GSM3333012", "Entorhinal_Cortex control (9216457027_D)", "gender: FEMALE", "age: 43", "individual: Subject  93", "disease state: control", "43", "control", "FEMALE", "Subject  93", "AD" ], [ "95", "GSM3333013", "Entorhinal_Cortex control (9216457022_D)", "gender: FEMALE", "age: 43", "individual: Subject  93", "disease state: control", "43", "control", "FEMALE", "Subject  93", "AD" ], [ "96", "GSM3333077", "Entorhinal_Cortex control (9216457027_C)", "gender: FEMALE", "age: 80", "individual: Subject  110", "disease state: control", "80", "control", "FEMALE", "Subject  110", "AD" ], [ "97", "GSM3333081", "Entorhinal_Cortex control (9216457022_C)", "gender: FEMALE", "age: 80", "individual: Subject  110", "disease state: control", "80", "control", "FEMALE", "Subject  110", "AD" ], [ "98", "GSM3333085", "Entorhinal_Cortex control (9031356094_C)", "gender: MALE", "age: 65", "individual: Subject  111", "disease state: control", "65", "control", "MALE", "Subject  111", "AD" ] ];
var svgObjectNames   = [ "pca", "dens" ];

var cssText = ["stroke-width:1; stroke-opacity:0.4",
               "stroke-width:3; stroke-opacity:1" ];

// Global variables - these are set up below by 'reportinit'
var tables;             // array of all the associated ('tooltips') tables on the page
var checkboxes;         // the checkboxes
var ssrules;


function reportinit() 
{
 
    var a, i, status;

    /*--------find checkboxes and set them to start values------*/
    checkboxes = document.getElementsByName("ReportObjectCheckBoxes");
    if(checkboxes.length != highlightInitial.length)
	throw new Error("checkboxes.length=" + checkboxes.length + "  !=  "
                        + " highlightInitial.length="+ highlightInitial.length);
    
    /*--------find associated tables and cache their locations------*/
    tables = new Array(svgObjectNames.length);
    for(i=0; i<tables.length; i++) 
    {
        tables[i] = safeGetElementById("Tab:"+svgObjectNames[i]);
    }

    /*------- style sheet rules ---------*/
    var ss = document.styleSheets[0];
    ssrules = ss.cssRules ? ss.cssRules : ss.rules; 

    /*------- checkboxes[a] is (expected to be) of class HTMLInputElement ---*/
    for(a=0; a<checkboxes.length; a++)
    {
	checkboxes[a].checked = highlightInitial[a];
        status = checkboxes[a].checked; 
        setReportObj(a+1, status, false);
    }

}


function safeGetElementById(id)
{
    res = document.getElementById(id);
    if(res == null)
        throw new Error("Id '"+ id + "' not found.");
    return(res)
}

/*------------------------------------------------------------
   Highlighting of Report Objects 
 ---------------------------------------------------------------*/
function setReportObj(reportObjId, status, doTable)
{
    var i, j, plotObjIds, selector;

    if(doTable) {
	for(i=0; i<svgObjectNames.length; i++) {
	    showTipTable(i, reportObjId);
	} 
    }

    /* This works in Chrome 10, ssrules will be null; we use getElementsByClassName and loop over them */
    if(ssrules == null) {
	elements = document.getElementsByClassName("aqm" + reportObjId); 
	for(i=0; i<elements.length; i++) {
	    elements[i].style.cssText = cssText[0+status];
	}
    } else {
    /* This works in Firefox 4 */
    for(i=0; i<ssrules.length; i++) {
        if (ssrules[i].selectorText == (".aqm" + reportObjId)) {
		ssrules[i].style.cssText = cssText[0+status];
		break;
	    }
	}
    }

}

/*------------------------------------------------------------
   Display of the Metadata Table
  ------------------------------------------------------------*/
function showTipTable(tableIndex, reportObjId)
{
    var rows = tables[tableIndex].rows;
    var a = reportObjId - 1;

    if(rows.length != arrayMetadata[a].length)
	throw new Error("rows.length=" + rows.length+"  !=  arrayMetadata[array].length=" + arrayMetadata[a].length);

    for(i=0; i<rows.length; i++) 
 	rows[i].cells[1].innerHTML = arrayMetadata[a][i];
}

function hideTipTable(tableIndex)
{
    var rows = tables[tableIndex].rows;

    for(i=0; i<rows.length; i++) 
 	rows[i].cells[1].innerHTML = "";
}


/*------------------------------------------------------------
  From module 'name' (e.g. 'density'), find numeric index in the 
  'svgObjectNames' array.
  ------------------------------------------------------------*/
function getIndexFromName(name) 
{
    var i;
    for(i=0; i<svgObjectNames.length; i++)
        if(svgObjectNames[i] == name)
	    return i;

    throw new Error("Did not find '" + name + "'.");
}


/*------------------------------------------------------------
  SVG plot object callbacks
  ------------------------------------------------------------*/
function plotObjRespond(what, reportObjId, name)
{

    var a, i, status;

    switch(what) {
    case "show":
	i = getIndexFromName(name);
	showTipTable(i, reportObjId);
	break;
    case "hide":
	i = getIndexFromName(name);
	hideTipTable(i);
	break;
    case "click":
        a = reportObjId - 1;
	status = !checkboxes[a].checked;
	checkboxes[a].checked = status;
	setReportObj(reportObjId, status, true);
	break;
    default:
	throw new Error("Invalid 'what': "+what)
    }
}

/*------------------------------------------------------------
  checkboxes 'onchange' event
------------------------------------------------------------*/
function checkboxEvent(reportObjId)
{
    var a = reportObjId - 1;
    var status = checkboxes[a].checked;
    setReportObj(reportObjId, status, true);
}


/*------------------------------------------------------------
  toggle visibility
------------------------------------------------------------*/
function toggle(id){
  var head = safeGetElementById(id + "-h");
  var body = safeGetElementById(id + "-b");
  var hdtxt = head.innerHTML;
  var dsp;
  switch(body.style.display){
    case 'none':
      dsp = 'block';
      hdtxt = '-' + hdtxt.substr(1);
      break;
    case 'block':
      dsp = 'none';
      hdtxt = '+' + hdtxt.substr(1);
      break;
  }  
  body.style.display = dsp;
  head.innerHTML = hdtxt;
}
