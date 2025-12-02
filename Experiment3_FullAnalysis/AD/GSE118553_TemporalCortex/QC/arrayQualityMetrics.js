// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, false, false, false, false, false, false, true, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, true, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, true, false, false, false, false, false, false, true, false, false, true, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false ];
var arrayMetadata    = [ [ "1", "GSM3332689", "Temporal_Cortex AD (9371242065_I)", "gender: FEMALE", "age: 84", "individual: Subject  1", "disease state: AD", "84", "AD", "FEMALE", "Subject  1", "CTRL" ], [ "2", "GSM3332709", "Temporal_Cortex AsymAD (9031356081_L)", "gender: FEMALE", "age: 95", "individual: Subject  7", "disease state: AsymAD", "95", "AsymAD", "FEMALE", "Subject  7", "CTRL" ], [ "3", "GSM3332713", "Temporal_Cortex AsymAD (9031292037_L)", "gender: FEMALE", "age: 95", "individual: Subject  7", "disease state: AsymAD", "95", "AsymAD", "FEMALE", "Subject  7", "CTRL" ], [ "4", "GSM3332715", "Temporal_Cortex AsymAD (9031356091_K)", "gender: MALE", "age: 82", "individual: Subject  8", "disease state: AsymAD", "82", "AsymAD", "MALE", "Subject  8", "CTRL" ], [ "5", "GSM3332721", "Temporal_Cortex AD (9031356085_F)", "gender: MALE", "age: 66", "individual: Subject  10", "disease state: AD", "66", "AD", "MALE", "Subject  10", "CTRL" ], [ "6", "GSM3332726", "Temporal_Cortex AsymAD (9345344009_A)", "gender: FEMALE", "age: 79", "individual: Subject  11", "disease state: AsymAD", "79", "AsymAD", "FEMALE", "Subject  11", "CTRL" ], [ "7", "GSM3332729", "Temporal_Cortex AD (9031356085_E)", "gender: FEMALE", "age: 96", "individual: Subject  12", "disease state: AD", "96", "AD", "FEMALE", "Subject  12", "CTRL" ], [ "8", "GSM3332733", "Temporal_Cortex AD (9031356081_E)", "gender: FEMALE", "age: 72", "individual: Subject  13", "disease state: AD", "72", "AD", "FEMALE", "Subject  13", "CTRL" ], [ "9", "GSM3332735", "Temporal_Cortex AD (9031292037_E)", "gender: FEMALE", "age: 72", "individual: Subject  13", "disease state: AD", "72", "AD", "FEMALE", "Subject  13", "CTRL" ], [ "10", "GSM3332737", "Temporal_Cortex AD (9031292027_F)", "gender: FEMALE", "age: 93", "individual: Subject  14", "disease state: AD", "93", "AD", "FEMALE", "Subject  14", "CTRL" ], [ "11", "GSM3332745", "Temporal_Cortex AsymAD (9031292027_K)", "gender: MALE", "age: 86", "individual: Subject  16", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  16", "CTRL" ], [ "12", "GSM3332752", "Temporal_Cortex AsymAD (9031356085_I)", "gender: FEMALE", "age: 92", "individual: Subject  17", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  17", "CTRL" ], [ "13", "GSM3332765", "Temporal_Cortex AsymAD (9031292037_K)", "gender: FEMALE", "age: 92", "individual: Subject  21", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  21", "CTRL" ], [ "14", "GSM3332766", "Temporal_Cortex AsymAD (9031356081_K)", "gender: FEMALE", "age: 92", "individual: Subject  21", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  21", "CTRL" ], [ "15", "GSM3332769", "Temporal_Cortex AD (9371242065_E)", "gender: MALE", "age: 88", "individual: Subject  22", "disease state: AD", "88", "AD", "MALE", "Subject  22", "CTRL" ], [ "16", "GSM3332773", "Temporal_Cortex AD (9371242082_L)", "gender: MALE", "age: 88", "individual: Subject  22", "disease state: AD", "88", "AD", "MALE", "Subject  22", "CTRL" ], [ "17", "GSM3332775", "Temporal_Cortex AsymAD (9345344009_J)", "gender: FEMALE", "age: 90", "individual: Subject  23", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  23", "CTRL" ], [ "18", "GSM3332779", "Temporal_Cortex AsymAD (9345344002_A)", "gender: FEMALE", "age: 92", "individual: Subject  24", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  24", "CTRL" ], [ "19", "GSM3332789", "Temporal_Cortex AD (9345725025_B)", "gender: FEMALE", "age: 90", "individual: Subject  27", "disease state: AD", "90", "AD", "FEMALE", "Subject  27", "CTRL" ], [ "20", "GSM3332790", "Temporal_Cortex AD (9345725010_G)", "gender: MALE", "age: 97", "individual: Subject  28", "disease state: AD", "97", "AD", "MALE", "Subject  28", "CTRL" ], [ "21", "GSM3332794", "Temporal_Cortex AD (9345725010_J)", "gender: MALE", "age: 89", "individual: Subject  29", "disease state: AD", "89", "AD", "MALE", "Subject  29", "CTRL" ], [ "22", "GSM3332802", "Temporal_Cortex AsymAD (9345344002_J)", "gender: FEMALE", "age: 86", "individual: Subject  31", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  31", "CTRL" ], [ "23", "GSM3332805", "Temporal_Cortex AD (9345725010_F)", "gender: MALE", "age: 88", "individual: Subject  32", "disease state: AD", "88", "AD", "MALE", "Subject  32", "CTRL" ], [ "24", "GSM3332807", "Temporal_Cortex AsymAD (9345344009_F)", "gender: MALE", "age: 86", "individual: Subject  33", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  33", "CTRL" ], [ "25", "GSM3332810", "Temporal_Cortex AD (9345725010_B)", "gender: FEMALE", "age: 85", "individual: Subject  34", "disease state: AD", "85", "AD", "FEMALE", "Subject  34", "CTRL" ], [ "26", "GSM3332814", "Temporal_Cortex AD (9345725025_F)", "gender: MALE", "age: 86", "individual: Subject  36", "disease state: AD", "86", "AD", "MALE", "Subject  36", "CTRL" ], [ "27", "GSM3332819", "Temporal_Cortex AD (9345725010_E)", "gender: FEMALE", "age: 85", "individual: Subject  38", "disease state: AD", "85", "AD", "FEMALE", "Subject  38", "CTRL" ], [ "28", "GSM3332824", "Temporal_Cortex AD (9345725025_K)", "gender: FEMALE", "age: 83", "individual: Subject  40", "disease state: AD", "83", "AD", "FEMALE", "Subject  40", "CTRL" ], [ "29", "GSM3332841", "Temporal_Cortex AD (9345344031_G)", "gender: MALE", "age: 80", "individual: Subject  45", "disease state: AD", "80", "AD", "MALE", "Subject  45", "CTRL" ], [ "30", "GSM3332846", "Temporal_Cortex AsymAD (9345344009_L)", "gender: FEMALE", "age: 92", "individual: Subject  48", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  48", "CTRL" ], [ "31", "GSM3332849", "Temporal_Cortex AsymAD (9031356091_J)", "gender: FEMALE", "age: 89", "individual: Subject  49", "disease state: AsymAD", "89", "AsymAD", "FEMALE", "Subject  49", "CTRL" ], [ "32", "GSM3332854", "Temporal_Cortex AD (9345725025_L)", "gender: MALE", "age: 71", "individual: Subject  50", "disease state: AD", "71", "AD", "MALE", "Subject  50", "CTRL" ], [ "33", "GSM3332861", "Temporal_Cortex AsymAD (9345344014_C)", "gender: FEMALE", "age: 89", "individual: Subject  52", "disease state: AsymAD", "89", "AsymAD", "FEMALE", "Subject  52", "CTRL" ], [ "34", "GSM3332867", "Temporal_Cortex AsymAD (9216457028_D)", "gender: FEMALE", "age: 86", "individual: Subject  53", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  53", "CTRL" ], [ "35", "GSM3332870", "Temporal_Cortex AD (9345725010_I)", "gender: FEMALE", "age: 82", "individual: Subject  54", "disease state: AD", "82", "AD", "FEMALE", "Subject  54", "CTRL" ], [ "36", "GSM3332871", "Temporal_Cortex AD (9216457028_C)", "gender: MALE", "age: 69", "individual: Subject  55", "disease state: AD", "69", "AD", "MALE", "Subject  55", "CTRL" ], [ "37", "GSM3332876", "Temporal_Cortex AD (9345344031_I)", "gender: MALE", "age: 75", "individual: Subject  56", "disease state: AD", "75", "AD", "MALE", "Subject  56", "CTRL" ], [ "38", "GSM3332883", "Temporal_Cortex AD (9345725010_H)", "gender: FEMALE", "age: 96", "individual: Subject  58", "disease state: AD", "96", "AD", "FEMALE", "Subject  58", "CTRL" ], [ "39", "GSM3332891", "Temporal_Cortex AD (9031356085_G)", "gender: MALE", "age: 72", "individual: Subject  61", "disease state: AD", "72", "AD", "MALE", "Subject  61", "CTRL" ], [ "40", "GSM3332893", "Temporal_Cortex AD (9216457028_B)", "gender: FEMALE", "age: 81", "individual: Subject  62", "disease state: AD", "81", "AD", "FEMALE", "Subject  62", "CTRL" ], [ "41", "GSM3332898", "Temporal_Cortex AD (9371242065_C)", "gender: MALE", "age: 105", "individual: Subject  63", "disease state: AD", "105", "AD", "MALE", "Subject  63", "CTRL" ], [ "42", "GSM3332899", "Temporal_Cortex AD (9371242082_J)", "gender: MALE", "age: 105", "individual: Subject  63", "disease state: AD", "105", "AD", "MALE", "Subject  63", "CTRL" ], [ "43", "GSM3332902", "Temporal_Cortex AD (9345725010_K)", "gender: MALE", "age: 67", "individual: Subject  64", "disease state: AD", "67", "AD", "MALE", "Subject  64", "CTRL" ], [ "44", "GSM3332906", "Temporal_Cortex AD (9031356091_H)", "gender: FEMALE", "age: 92", "individual: Subject  65", "disease state: AD", "92", "AD", "FEMALE", "Subject  65", "CTRL" ], [ "45", "GSM3332909", "Temporal_Cortex AD (9345725025_J)", "gender: FEMALE", "age: 79", "individual: Subject  66", "disease state: AD", "79", "AD", "FEMALE", "Subject  66", "CTRL" ], [ "46", "GSM3332911", "Temporal_Cortex AD (9345344031_K)", "gender: FEMALE", "age: 87", "individual: Subject  67", "disease state: AD", "87", "AD", "FEMALE", "Subject  67", "CTRL" ], [ "47", "GSM3332916", "Temporal_Cortex AsymAD (9345344002_F)", "gender: FEMALE", "age: 90", "individual: Subject  68", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  68", "CTRL" ], [ "48", "GSM3332925", "Temporal_Cortex AD (9345344031_B)", "gender: FEMALE", "age: 84", "individual: Subject  70", "disease state: AD", "84", "AD", "FEMALE", "Subject  70", "CTRL" ], [ "49", "GSM3332927", "Temporal_Cortex AD (9031356091_E)", "gender: MALE", "age: 81", "individual: Subject  71", "disease state: AD", "81", "AD", "MALE", "Subject  71", "CTRL" ], [ "50", "GSM3332931", "Temporal_Cortex AD (9031292027_E)", "gender: FEMALE", "age: 71", "individual: Subject  72", "disease state: AD", "71", "AD", "FEMALE", "Subject  72", "CTRL" ], [ "51", "GSM3332932", "Temporal_Cortex AD (9031356074_E)", "gender: FEMALE", "age: 71", "individual: Subject  72", "disease state: AD", "71", "AD", "FEMALE", "Subject  72", "CTRL" ], [ "52", "GSM3332936", "Temporal_Cortex AsymAD (9031356081_J)", "gender: FEMALE", "age: 92", "individual: Subject  73", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  73", "CTRL" ], [ "53", "GSM3332938", "Temporal_Cortex AsymAD (9031292037_J)", "gender: FEMALE", "age: 92", "individual: Subject  73", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  73", "CTRL" ], [ "54", "GSM3332941", "Temporal_Cortex AD (9345344031_D)", "gender: FEMALE", "age: 80", "individual: Subject  74", "disease state: AD", "80", "AD", "FEMALE", "Subject  74", "CTRL" ], [ "55", "GSM3332944", "Temporal_Cortex AD (9371242065_K)", "gender: FEMALE", "age: 79", "individual: Subject  75", "disease state: AD", "79", "AD", "FEMALE", "Subject  75", "CTRL" ], [ "56", "GSM3332946", "Temporal_Cortex AD (9031356091_G)", "gender: MALE", "age: 76", "individual: Subject  76", "disease state: AD", "76", "AD", "MALE", "Subject  76", "CTRL" ], [ "57", "GSM3332954", "Temporal_Cortex AD (9031356091_F)", "gender: MALE", "age: 66", "individual: Subject  78", "disease state: AD", "66", "AD", "MALE", "Subject  78", "CTRL" ], [ "58", "GSM3332955", "Temporal_Cortex AsymAD (9345344002_C)", "gender: MALE", "age: 86", "individual: Subject  79", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  79", "CTRL" ], [ "59", "GSM3332964", "Temporal_Cortex AsymAD (9345344009_H)", "gender: FEMALE", "age: 90", "individual: Subject  81", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  81", "CTRL" ], [ "60", "GSM3332967", "Temporal_Cortex AsymAD (9031356081_I)", "gender: FEMALE", "age: 84", "individual: Subject  82", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  82", "CTRL" ], [ "61", "GSM3332970", "Temporal_Cortex AsymAD (9031292037_I)", "gender: FEMALE", "age: 84", "individual: Subject  82", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  82", "CTRL" ], [ "62", "GSM3332973", "Temporal_Cortex AsymAD (9031356085_K)", "gender: MALE", "age: 74", "individual: Subject  83", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  83", "CTRL" ], [ "63", "GSM3332977", "Temporal_Cortex AD (9371242065_G)", "gender: MALE", "age: 79", "individual: Subject  84", "disease state: AD", "79", "AD", "MALE", "Subject  84", "CTRL" ], [ "64", "GSM3332984", "Temporal_Cortex AD (9031356081_H)", "gender: FEMALE", "age: 90", "individual: Subject  86", "disease state: AD", "90", "AD", "FEMALE", "Subject  86", "CTRL" ], [ "65", "GSM3332993", "Temporal_Cortex AD (9345725025_I)", "gender: FEMALE", "age: 95", "individual: Subject  88", "disease state: AD", "95", "AD", "FEMALE", "Subject  88", "CTRL" ], [ "66", "GSM3332999", "Temporal_Cortex AD (9345725025_H)", "gender: FEMALE", "age: 83", "individual: Subject  90", "disease state: AD", "83", "AD", "FEMALE", "Subject  90", "CTRL" ], [ "67", "GSM3333003", "Temporal_Cortex AD (9031292037_G)", "gender: MALE", "age: 68", "individual: Subject  91", "disease state: AD", "68", "AD", "MALE", "Subject  91", "CTRL" ], [ "68", "GSM3333004", "Temporal_Cortex AD (9031356081_G)", "gender: MALE", "age: 68", "individual: Subject  91", "disease state: AD", "68", "AD", "MALE", "Subject  91", "CTRL" ], [ "69", "GSM3333009", "Temporal_Cortex AsymAD (9031292027_L)", "gender: MALE", "age: 93", "individual: Subject  92", "disease state: AsymAD", "93", "AsymAD", "MALE", "Subject  92", "CTRL" ], [ "70", "GSM3333019", "Temporal_Cortex AsymAD (9031356085_J)", "gender: FEMALE", "age: 99", "individual: Subject  94", "disease state: AsymAD", "99", "AsymAD", "FEMALE", "Subject  94", "CTRL" ], [ "71", "GSM3333022", "Temporal_Cortex AD (9345725025_D)", "gender: MALE", "age: 89", "individual: Subject  95", "disease state: AD", "89", "AD", "MALE", "Subject  95", "CTRL" ], [ "72", "GSM3333029", "Temporal_Cortex AsymAD (9345344002_H)", "gender: MALE", "age: 80", "individual: Subject  96", "disease state: AsymAD", "80", "AsymAD", "MALE", "Subject  96", "CTRL" ], [ "73", "GSM3333032", "Temporal_Cortex AD (9345725010_D)", "gender: MALE", "age: 90", "individual: Subject  97", "disease state: AD", "90", "AD", "MALE", "Subject  97", "CTRL" ], [ "74", "GSM3333039", "Temporal_Cortex AD (9345725025_G)", "gender: FEMALE", "age: 88", "individual: Subject  99", "disease state: AD", "88", "AD", "FEMALE", "Subject  99", "CTRL" ], [ "75", "GSM3333042", "Temporal_Cortex AD (9031292037_F)", "gender: FEMALE", "age: 63", "individual: Subject  100", "disease state: AD", "63", "AD", "FEMALE", "Subject  100", "CTRL" ], [ "76", "GSM3333044", "Temporal_Cortex AD (9031356081_F)", "gender: FEMALE", "age: 63", "individual: Subject  100", "disease state: AD", "63", "AD", "FEMALE", "Subject  100", "CTRL" ], [ "77", "GSM3333047", "Temporal_Cortex AsymAD (9345344002_L)", "gender: MALE", "age: 74", "individual: Subject  101", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  101", "CTRL" ], [ "78", "GSM3333050", "Temporal_Cortex AD (9345725025_E)", "gender: FEMALE", "age: 83", "individual: Subject  102", "disease state: AD", "83", "AD", "FEMALE", "Subject  102", "CTRL" ], [ "79", "GSM3333054", "Temporal_Cortex AsymAD (9345344009_C)", "gender: MALE", "age: 96", "individual: Subject  104", "disease state: AsymAD", "96", "AsymAD", "MALE", "Subject  104", "CTRL" ], [ "80", "GSM3333060", "Temporal_Cortex AsymAD (9031356091_I)", "gender: FEMALE", "age: 84", "individual: Subject  105", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  105", "CTRL" ], [ "81", "GSM3333065", "Temporal_Cortex AsymAD (9031356085_L)", "gender: FEMALE", "age: 84", "individual: Subject  106", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  106", "CTRL" ], [ "82", "GSM3333069", "Temporal_Cortex AD (9371242082_H)", "gender: FEMALE", "age: 98", "individual: Subject  107", "disease state: AD", "98", "AD", "FEMALE", "Subject  107", "CTRL" ], [ "83", "GSM3333070", "Temporal_Cortex AD (9371242065_A)", "gender: FEMALE", "age: 98", "individual: Subject  107", "disease state: AD", "98", "AD", "FEMALE", "Subject  107", "CTRL" ], [ "84", "GSM3333073", "Temporal_Cortex AsymAD (9345344014_A)", "gender: FEMALE", "age: 55", "individual: Subject  108", "disease state: AsymAD", "55", "AsymAD", "FEMALE", "Subject  108", "CTRL" ], [ "85", "GSM3332693", "Temporal_Cortex control (9344744089_I)", "gender: FEMALE", "age: 82", "individual: Subject  2", "disease state: control", "82", "control", "FEMALE", "Subject  2", "AD" ], [ "86", "GSM3332697", "Temporal_Cortex control (9031356085_B)", "gender: FEMALE", "age: 51", "individual: Subject  3", "disease state: control", "51", "control", "FEMALE", "Subject  3", "AD" ], [ "87", "GSM3332703", "Temporal_Cortex control (9031356085_A)", "gender: FEMALE", "age: 92", "individual: Subject  5", "disease state: control", "92", "control", "FEMALE", "Subject  5", "AD" ], [ "88", "GSM3332739", "Temporal_Cortex control (9031356081_A)", "gender: FEMALE", "age: 52", "individual: Subject  15", "disease state: control", "52", "control", "FEMALE", "Subject  15", "AD" ], [ "89", "GSM3332742", "Temporal_Cortex control (9031292037_A)", "gender: FEMALE", "age: 52", "individual: Subject  15", "disease state: control", "52", "control", "FEMALE", "Subject  15", "AD" ], [ "90", "GSM3332753", "Temporal_Cortex control (9344744052_I)", "gender: FEMALE", "age: 87", "individual: Subject  18", "disease state: control", "87", "control", "FEMALE", "Subject  18", "AD" ], [ "91", "GSM3332755", "Temporal_Cortex control (9031356091_B)", "gender: MALE", "age: 81", "individual: Subject  19", "disease state: control", "81", "control", "MALE", "Subject  19", "AD" ], [ "92", "GSM3332760", "Temporal_Cortex control (9031356074_C)", "gender: MALE", "age: 77", "individual: Subject  20", "disease state: control", "77", "control", "MALE", "Subject  20", "AD" ], [ "93", "GSM3332762", "Temporal_Cortex control (9031292027_C)", "gender: MALE", "age: 77", "individual: Subject  20", "disease state: control", "77", "control", "MALE", "Subject  20", "AD" ], [ "94", "GSM3332800", "Temporal_Cortex control (9031356085_D)", "gender: FEMALE", "age: 91", "individual: Subject  30", "disease state: control", "91", "control", "FEMALE", "Subject  30", "AD" ], [ "95", "GSM3332811", "Temporal_Cortex control (9031292027_A)", "gender: MALE", "age: 95", "individual: Subject  35", "disease state: control", "95", "control", "MALE", "Subject  35", "AD" ], [ "96", "GSM3332821", "Temporal_Cortex control (9031356085_C)", "gender: MALE", "age: 78", "individual: Subject  39", "disease state: control", "78", "control", "MALE", "Subject  39", "AD" ], [ "97", "GSM3332828", "Temporal_Cortex control (9031292027_B)", "gender: MALE", "age: 73", "individual: Subject  41", "disease state: control", "73", "control", "MALE", "Subject  41", "AD" ], [ "98", "GSM3332829", "Temporal_Cortex control (9031356074_B)", "gender: MALE", "age: 73", "individual: Subject  41", "disease state: control", "73", "control", "MALE", "Subject  41", "AD" ], [ "99", "GSM3332835", "Temporal_Cortex control (9344744052_B)", "gender: MALE", "age: 86", "individual: Subject  42", "disease state: control", "86", "control", "MALE", "Subject  42", "AD" ], [ "100", "GSM3332843", "Temporal_Cortex control (9344744052_D)", "gender: MALE", "age: 40", "individual: Subject  46", "disease state: control", "40", "control", "MALE", "Subject  46", "AD" ], [ "101", "GSM3332859", "Temporal_Cortex control (9344744089_K)", "gender: FEMALE", "age: NA", "individual: Subject  51", "disease state: control", "NA", "control", "FEMALE", "Subject  51", "AD" ], [ "102", "GSM3332885", "Temporal_Cortex control (9031356091_A)", "gender: MALE", "age: 80", "individual: Subject  59", "disease state: control", "80", "control", "MALE", "Subject  59", "AD" ], [ "103", "GSM3332949", "Temporal_Cortex control (9344744043_D)", "gender: MALE", "age: 78", "individual: Subject  77", "disease state: control", "78", "control", "MALE", "Subject  77", "AD" ], [ "104", "GSM3332959", "Temporal_Cortex control (9031292037_D)", "gender: MALE", "age: 41", "individual: Subject  80", "disease state: control", "41", "control", "MALE", "Subject  80", "AD" ], [ "105", "GSM3332960", "Temporal_Cortex control (9031356081_D)", "gender: MALE", "age: 41", "individual: Subject  80", "disease state: control", "41", "control", "MALE", "Subject  80", "AD" ], [ "106", "GSM3332987", "Temporal_Cortex control (9031292037_B)", "gender: MALE", "age: 51", "individual: Subject  87", "disease state: control", "51", "control", "MALE", "Subject  87", "AD" ], [ "107", "GSM3332990", "Temporal_Cortex control (9031356081_B)", "gender: MALE", "age: 51", "individual: Subject  87", "disease state: control", "51", "control", "MALE", "Subject  87", "AD" ], [ "108", "GSM3332996", "Temporal_Cortex control (9216457028_A)", "gender: MALE", "age: 67", "individual: Subject  89", "disease state: control", "67", "control", "MALE", "Subject  89", "AD" ], [ "109", "GSM3333016", "Temporal_Cortex control (9031356091_D)", "gender: FEMALE", "age: 43", "individual: Subject  93", "disease state: control", "43", "control", "FEMALE", "Subject  93", "AD" ], [ "110", "GSM3333035", "Temporal_Cortex control (9031292027_D)", "gender: MALE", "age: 66", "individual: Subject  98", "disease state: control", "66", "control", "MALE", "Subject  98", "AD" ], [ "111", "GSM3333038", "Temporal_Cortex control (9216457028_E)", "gender: MALE", "age: 66", "individual: Subject  98", "disease state: control", "66", "control", "MALE", "Subject  98", "AD" ], [ "112", "GSM3333053", "Temporal_Cortex control (9344744043_B)", "gender: FEMALE", "age: 88", "individual: Subject  103", "disease state: control", "88", "control", "FEMALE", "Subject  103", "AD" ], [ "113", "GSM3333079", "Temporal_Cortex control (9031356091_C)", "gender: FEMALE", "age: 80", "individual: Subject  110", "disease state: control", "80", "control", "FEMALE", "Subject  110", "AD" ], [ "114", "GSM3333082", "Temporal_Cortex control (9031356081_C)", "gender: MALE", "age: 65", "individual: Subject  111", "disease state: control", "65", "control", "MALE", "Subject  111", "AD" ], [ "115", "GSM3333088", "Temporal_Cortex control (9344744052_K)", "gender: FEMALE", "age: 73", "individual: Subject  112", "disease state: control", "73", "control", "FEMALE", "Subject  112", "AD" ] ];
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
