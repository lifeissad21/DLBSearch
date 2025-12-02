// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, false, false, false ];
var arrayMetadata    = [ [ "1", "GSM3332691", "Frontal_Cortex AD (9345344027_D)", "gender: FEMALE", "age: 84", "individual: Subject  1", "disease state: AD", "84", "AD", "FEMALE", "Subject  1", "CTRL" ], [ "2", "GSM3332708", "Frontal_Cortex AD (9344744094_L)", "gender: FEMALE", "age: 61", "individual: Subject  6", "disease state: AD", "61", "AD", "FEMALE", "Subject  6", "CTRL" ], [ "3", "GSM3332711", "Frontal_Cortex AsymAD (9031356077_L)", "gender: FEMALE", "age: 95", "individual: Subject  7", "disease state: AsymAD", "95", "AsymAD", "FEMALE", "Subject  7", "CTRL" ], [ "4", "GSM3332714", "Frontal_Cortex AsymAD (9031356097_K)", "gender: MALE", "age: 82", "individual: Subject  8", "disease state: AsymAD", "82", "AsymAD", "MALE", "Subject  8", "CTRL" ], [ "5", "GSM3332719", "Frontal_Cortex AD (9344744094_G)", "gender: MALE", "age: 74", "individual: Subject  9", "disease state: AD", "74", "AD", "MALE", "Subject  9", "CTRL" ], [ "6", "GSM3332722", "Frontal_Cortex AD (9031356076_F)", "gender: MALE", "age: 66", "individual: Subject  10", "disease state: AD", "66", "AD", "MALE", "Subject  10", "CTRL" ], [ "7", "GSM3332725", "Frontal_Cortex AsymAD (9344744089_F)", "gender: FEMALE", "age: 79", "individual: Subject  11", "disease state: AsymAD", "79", "AsymAD", "FEMALE", "Subject  11", "CTRL" ], [ "8", "GSM3332727", "Frontal_Cortex AD (9031356076_E)", "gender: FEMALE", "age: 96", "individual: Subject  12", "disease state: AD", "96", "AD", "FEMALE", "Subject  12", "CTRL" ], [ "9", "GSM3332732", "Frontal_Cortex AD (9031356077_E)", "gender: FEMALE", "age: 72", "individual: Subject  13", "disease state: AD", "72", "AD", "FEMALE", "Subject  13", "CTRL" ], [ "10", "GSM3332744", "Frontal_Cortex AsymAD (9031356052_K)", "gender: MALE", "age: 86", "individual: Subject  16", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  16", "CTRL" ], [ "11", "GSM3332748", "Frontal_Cortex AsymAD (9031356076_I)", "gender: FEMALE", "age: 92", "individual: Subject  17", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  17", "CTRL" ], [ "12", "GSM3332767", "Frontal_Cortex AsymAD (9031356077_K)", "gender: FEMALE", "age: 92", "individual: Subject  21", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  21", "CTRL" ], [ "13", "GSM3332770", "Frontal_Cortex AD (9345344027_K)", "gender: MALE", "age: 88", "individual: Subject  22", "disease state: AD", "88", "AD", "MALE", "Subject  22", "CTRL" ], [ "14", "GSM3332774", "Frontal_Cortex AsymAD (9344744094_K)", "gender: FEMALE", "age: 90", "individual: Subject  23", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  23", "CTRL" ], [ "15", "GSM3332781", "Frontal_Cortex AsymAD (9344744043_J)", "gender: FEMALE", "age: 92", "individual: Subject  24", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  24", "CTRL" ], [ "16", "GSM3332784", "Frontal_Cortex AsymAD (9031356052_I)", "gender: FEMALE", "age: 99", "individual: Subject  26", "disease state: AsymAD", "99", "AsymAD", "FEMALE", "Subject  26", "CTRL" ], [ "17", "GSM3332786", "Frontal_Cortex AD (9345344014_G)", "gender: FEMALE", "age: 90", "individual: Subject  27", "disease state: AD", "90", "AD", "FEMALE", "Subject  27", "CTRL" ], [ "18", "GSM3332791", "Frontal_Cortex AD (9345344002_E)", "gender: MALE", "age: 97", "individual: Subject  28", "disease state: AD", "97", "AD", "MALE", "Subject  28", "CTRL" ], [ "19", "GSM3332801", "Frontal_Cortex AsymAD (9344744052_J)", "gender: FEMALE", "age: 86", "individual: Subject  31", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  31", "CTRL" ], [ "20", "GSM3332806", "Frontal_Cortex AsymAD (9344744089_J)", "gender: MALE", "age: 86", "individual: Subject  33", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  33", "CTRL" ], [ "21", "GSM3332809", "Frontal_Cortex AD (9345344002_K)", "gender: FEMALE", "age: 85", "individual: Subject  34", "disease state: AD", "85", "AD", "FEMALE", "Subject  34", "CTRL" ], [ "22", "GSM3332813", "Frontal_Cortex AD (9345344014_K)", "gender: MALE", "age: 86", "individual: Subject  36", "disease state: AD", "86", "AD", "MALE", "Subject  36", "CTRL" ], [ "23", "GSM3332818", "Frontal_Cortex AD (9345344014_E)", "gender: FEMALE", "age: 91", "individual: Subject  37", "disease state: AD", "91", "AD", "FEMALE", "Subject  37", "CTRL" ], [ "24", "GSM3332827", "Frontal_Cortex AD (9345344009_D)", "gender: FEMALE", "age: 83", "individual: Subject  40", "disease state: AD", "83", "AD", "FEMALE", "Subject  40", "CTRL" ], [ "25", "GSM3332837", "Frontal_Cortex AsymAD (9031356097_L)", "gender: FEMALE", "age: 87", "individual: Subject  43", "disease state: AsymAD", "87", "AsymAD", "FEMALE", "Subject  43", "CTRL" ], [ "26", "GSM3332842", "Frontal_Cortex AD (9344744102_G)", "gender: MALE", "age: 80", "individual: Subject  45", "disease state: AD", "80", "AD", "MALE", "Subject  45", "CTRL" ], [ "27", "GSM3332845", "Frontal_Cortex AsymAD (9344744094_B)", "gender: FEMALE", "age: 92", "individual: Subject  48", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  48", "CTRL" ], [ "28", "GSM3332850", "Frontal_Cortex AsymAD (9031356097_J)", "gender: FEMALE", "age: 89", "individual: Subject  49", "disease state: AsymAD", "89", "AsymAD", "FEMALE", "Subject  49", "CTRL" ], [ "29", "GSM3332857", "Frontal_Cortex AD (9345344027_E)", "gender: MALE", "age: 71", "individual: Subject  50", "disease state: AD", "71", "AD", "MALE", "Subject  50", "CTRL" ], [ "30", "GSM3332860", "Frontal_Cortex AsymAD (9344744094_F)", "gender: FEMALE", "age: 89", "individual: Subject  52", "disease state: AsymAD", "89", "AsymAD", "FEMALE", "Subject  52", "CTRL" ], [ "31", "GSM3332863", "Frontal_Cortex AsymAD (9216457020_L)", "gender: FEMALE", "age: 86", "individual: Subject  53", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  53", "CTRL" ], [ "32", "GSM3332864", "Frontal_Cortex AsymAD (9216457028_L)", "gender: FEMALE", "age: 86", "individual: Subject  53", "disease state: AsymAD", "86", "AsymAD", "FEMALE", "Subject  53", "CTRL" ], [ "33", "GSM3332869", "Frontal_Cortex AD (9345344002_G)", "gender: FEMALE", "age: 82", "individual: Subject  54", "disease state: AD", "82", "AD", "FEMALE", "Subject  54", "CTRL" ], [ "34", "GSM3332874", "Frontal_Cortex AD (9344744102_I)", "gender: MALE", "age: 75", "individual: Subject  56", "disease state: AD", "75", "AD", "MALE", "Subject  56", "CTRL" ], [ "35", "GSM3332878", "Frontal_Cortex AD (9344744102_C)", "gender: FEMALE", "age: 69", "individual: Subject  57", "disease state: AD", "69", "AD", "FEMALE", "Subject  57", "CTRL" ], [ "36", "GSM3332881", "Frontal_Cortex AD (9345344009_E)", "gender: FEMALE", "age: 96", "individual: Subject  58", "disease state: AD", "96", "AD", "FEMALE", "Subject  58", "CTRL" ], [ "37", "GSM3332890", "Frontal_Cortex AD (9344744102_A)", "gender: FEMALE", "age: 84", "individual: Subject  60", "disease state: AD", "84", "AD", "FEMALE", "Subject  60", "CTRL" ], [ "38", "GSM3332892", "Frontal_Cortex AD (9216457020_J)", "gender: FEMALE", "age: 81", "individual: Subject  62", "disease state: AD", "81", "AD", "FEMALE", "Subject  62", "CTRL" ], [ "39", "GSM3332897", "Frontal_Cortex AD (9345344027_I)", "gender: MALE", "age: 105", "individual: Subject  63", "disease state: AD", "105", "AD", "MALE", "Subject  63", "CTRL" ], [ "40", "GSM3332900", "Frontal_Cortex AD (9345344002_I)", "gender: MALE", "age: 67", "individual: Subject  64", "disease state: AD", "67", "AD", "MALE", "Subject  64", "CTRL" ], [ "41", "GSM3332904", "Frontal_Cortex AD (9031356097_H)", "gender: FEMALE", "age: 92", "individual: Subject  65", "disease state: AD", "92", "AD", "FEMALE", "Subject  65", "CTRL" ], [ "42", "GSM3332907", "Frontal_Cortex AD (9345344014_D)", "gender: FEMALE", "age: 79", "individual: Subject  66", "disease state: AD", "79", "AD", "FEMALE", "Subject  66", "CTRL" ], [ "43", "GSM3332912", "Frontal_Cortex AD (9344744102_K)", "gender: FEMALE", "age: 87", "individual: Subject  67", "disease state: AD", "87", "AD", "FEMALE", "Subject  67", "CTRL" ], [ "44", "GSM3332917", "Frontal_Cortex AsymAD (9344744052_F)", "gender: FEMALE", "age: 90", "individual: Subject  68", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  68", "CTRL" ], [ "45", "GSM3332921", "Frontal_Cortex AsymAD (9031356052_J)", "gender: FEMALE", "age: 70", "individual: Subject  69", "disease state: AsymAD", "70", "AsymAD", "FEMALE", "Subject  69", "CTRL" ], [ "46", "GSM3332926", "Frontal_Cortex AD (9344744102_B)", "gender: FEMALE", "age: 84", "individual: Subject  70", "disease state: AD", "84", "AD", "FEMALE", "Subject  70", "CTRL" ], [ "47", "GSM3332929", "Frontal_Cortex AD (9031356052_E)", "gender: FEMALE", "age: 71", "individual: Subject  72", "disease state: AD", "71", "AD", "FEMALE", "Subject  72", "CTRL" ], [ "48", "GSM3332934", "Frontal_Cortex AsymAD (9031356077_J)", "gender: FEMALE", "age: 92", "individual: Subject  73", "disease state: AsymAD", "92", "AsymAD", "FEMALE", "Subject  73", "CTRL" ], [ "49", "GSM3332939", "Frontal_Cortex AD (9344744102_D)", "gender: FEMALE", "age: 80", "individual: Subject  74", "disease state: AD", "80", "AD", "FEMALE", "Subject  74", "CTRL" ], [ "50", "GSM3332945", "Frontal_Cortex AD (9345344031_E)", "gender: FEMALE", "age: 79", "individual: Subject  75", "disease state: AD", "79", "AD", "FEMALE", "Subject  75", "CTRL" ], [ "51", "GSM3332956", "Frontal_Cortex AsymAD (9344744043_L)", "gender: MALE", "age: 86", "individual: Subject  79", "disease state: AsymAD", "86", "AsymAD", "MALE", "Subject  79", "CTRL" ], [ "52", "GSM3332965", "Frontal_Cortex AsymAD (9344744089_L)", "gender: FEMALE", "age: 90", "individual: Subject  81", "disease state: AsymAD", "90", "AsymAD", "FEMALE", "Subject  81", "CTRL" ], [ "53", "GSM3332969", "Frontal_Cortex AsymAD (9031356077_I)", "gender: FEMALE", "age: 84", "individual: Subject  82", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  82", "CTRL" ], [ "54", "GSM3332972", "Frontal_Cortex AsymAD (9031356076_K)", "gender: MALE", "age: 74", "individual: Subject  83", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  83", "CTRL" ], [ "55", "GSM3332980", "Frontal_Cortex AD (9345344027_B)", "gender: MALE", "age: 79", "individual: Subject  84", "disease state: AD", "79", "AD", "MALE", "Subject  84", "CTRL" ], [ "56", "GSM3332982", "Frontal_Cortex AsymAD (9344744102_J)", "gender: MALE", "age: 79", "individual: Subject  85", "disease state: AsymAD", "79", "AsymAD", "MALE", "Subject  85", "CTRL" ], [ "57", "GSM3332986", "Frontal_Cortex AD (9031356077_H)", "gender: FEMALE", "age: 90", "individual: Subject  86", "disease state: AD", "90", "AD", "FEMALE", "Subject  86", "CTRL" ], [ "58", "GSM3332995", "Frontal_Cortex AD (9345344009_B)", "gender: FEMALE", "age: 95", "individual: Subject  88", "disease state: AD", "95", "AD", "FEMALE", "Subject  88", "CTRL" ], [ "59", "GSM3333000", "Frontal_Cortex AD (9345344014_B)", "gender: FEMALE", "age: 83", "individual: Subject  90", "disease state: AD", "83", "AD", "FEMALE", "Subject  90", "CTRL" ], [ "60", "GSM3333006", "Frontal_Cortex AD (9031356077_G)", "gender: MALE", "age: 68", "individual: Subject  91", "disease state: AD", "68", "AD", "MALE", "Subject  91", "CTRL" ], [ "61", "GSM3333008", "Frontal_Cortex AsymAD (9031356052_L)", "gender: MALE", "age: 93", "individual: Subject  92", "disease state: AsymAD", "93", "AsymAD", "MALE", "Subject  92", "CTRL" ], [ "62", "GSM3333018", "Frontal_Cortex AsymAD (9031356076_J)", "gender: FEMALE", "age: 99", "individual: Subject  94", "disease state: AsymAD", "99", "AsymAD", "FEMALE", "Subject  94", "CTRL" ], [ "63", "GSM3333024", "Frontal_Cortex AD (9345344014_I)", "gender: MALE", "age: 89", "individual: Subject  95", "disease state: AD", "89", "AD", "MALE", "Subject  95", "CTRL" ], [ "64", "GSM3333030", "Frontal_Cortex AsymAD (9344744052_H)", "gender: MALE", "age: 80", "individual: Subject  96", "disease state: AsymAD", "80", "AsymAD", "MALE", "Subject  96", "CTRL" ], [ "65", "GSM3333033", "Frontal_Cortex AD (9345344002_B)", "gender: MALE", "age: 90", "individual: Subject  97", "disease state: AD", "90", "AD", "MALE", "Subject  97", "CTRL" ], [ "66", "GSM3333041", "Frontal_Cortex AD (9345344009_K)", "gender: FEMALE", "age: 88", "individual: Subject  99", "disease state: AD", "88", "AD", "FEMALE", "Subject  99", "CTRL" ], [ "67", "GSM3333046", "Frontal_Cortex AsymAD (9344744052_L)", "gender: MALE", "age: 74", "individual: Subject  101", "disease state: AsymAD", "74", "AsymAD", "MALE", "Subject  101", "CTRL" ], [ "68", "GSM3333049", "Frontal_Cortex AD (9345344009_I)", "gender: FEMALE", "age: 83", "individual: Subject  102", "disease state: AD", "83", "AD", "FEMALE", "Subject  102", "CTRL" ], [ "69", "GSM3333056", "Frontal_Cortex AsymAD (9344744089_H)", "gender: MALE", "age: 96", "individual: Subject  104", "disease state: AsymAD", "96", "AsymAD", "MALE", "Subject  104", "CTRL" ], [ "70", "GSM3333058", "Frontal_Cortex AsymAD (9031356097_I)", "gender: FEMALE", "age: 84", "individual: Subject  105", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  105", "CTRL" ], [ "71", "GSM3333063", "Frontal_Cortex AsymAD (9031356076_L)", "gender: FEMALE", "age: 84", "individual: Subject  106", "disease state: AsymAD", "84", "AsymAD", "FEMALE", "Subject  106", "CTRL" ], [ "72", "GSM3333071", "Frontal_Cortex AD (9345344027_G)", "gender: FEMALE", "age: 98", "individual: Subject  107", "disease state: AD", "98", "AD", "FEMALE", "Subject  107", "CTRL" ], [ "73", "GSM3333072", "Frontal_Cortex AsymAD (9344744094_D)", "gender: FEMALE", "age: 55", "individual: Subject  108", "disease state: AsymAD", "55", "AsymAD", "FEMALE", "Subject  108", "CTRL" ], [ "74", "GSM3332694", "Frontal_Cortex control (9344744043_I)", "gender: FEMALE", "age: 82", "individual: Subject  2", "disease state: control", "82", "control", "FEMALE", "Subject  2", "AD" ], [ "75", "GSM3332699", "Frontal_Cortex control (9031356076_B)", "gender: FEMALE", "age: 51", "individual: Subject  3", "disease state: control", "51", "control", "FEMALE", "Subject  3", "AD" ], [ "76", "GSM3332705", "Frontal_Cortex control (9031356076_A)", "gender: FEMALE", "age: 92", "individual: Subject  5", "disease state: control", "92", "control", "FEMALE", "Subject  5", "AD" ], [ "77", "GSM3332738", "Frontal_Cortex control (9216457020_H)", "gender: FEMALE", "age: 52", "individual: Subject  15", "disease state: control", "52", "control", "FEMALE", "Subject  15", "AD" ], [ "78", "GSM3332740", "Frontal_Cortex control (9031356077_A)", "gender: FEMALE", "age: 52", "individual: Subject  15", "disease state: control", "52", "control", "FEMALE", "Subject  15", "AD" ], [ "79", "GSM3332757", "Frontal_Cortex control (9031356097_B)", "gender: MALE", "age: 81", "individual: Subject  19", "disease state: control", "81", "control", "MALE", "Subject  19", "AD" ], [ "80", "GSM3332763", "Frontal_Cortex control (9031356052_C)", "gender: MALE", "age: 77", "individual: Subject  20", "disease state: control", "77", "control", "MALE", "Subject  20", "AD" ], [ "81", "GSM3332782", "Frontal_Cortex control (9344744001_K)", "gender: MALE", "age: 71", "individual: Subject  25", "disease state: control", "71", "control", "MALE", "Subject  25", "AD" ], [ "82", "GSM3332798", "Frontal_Cortex control (9031356076_D)", "gender: FEMALE", "age: 91", "individual: Subject  30", "disease state: control", "91", "control", "FEMALE", "Subject  30", "AD" ], [ "83", "GSM3332823", "Frontal_Cortex control (9031356076_C)", "gender: MALE", "age: 78", "individual: Subject  39", "disease state: control", "78", "control", "MALE", "Subject  39", "AD" ], [ "84", "GSM3332833", "Frontal_Cortex control (9031356052_B)", "gender: MALE", "age: 73", "individual: Subject  41", "disease state: control", "73", "control", "MALE", "Subject  41", "AD" ], [ "85", "GSM3332834", "Frontal_Cortex control (9344744014_B)", "gender: MALE", "age: 86", "individual: Subject  42", "disease state: control", "86", "control", "MALE", "Subject  42", "AD" ], [ "86", "GSM3332858", "Frontal_Cortex control (9344744043_K)", "gender: FEMALE", "age: NA", "individual: Subject  51", "disease state: control", "NA", "control", "FEMALE", "Subject  51", "AD" ], [ "87", "GSM3332888", "Frontal_Cortex control (9031356097_A)", "gender: MALE", "age: 80", "individual: Subject  59", "disease state: control", "80", "control", "MALE", "Subject  59", "AD" ], [ "88", "GSM3332948", "Frontal_Cortex control (9344744001_D)", "gender: MALE", "age: 78", "individual: Subject  77", "disease state: control", "78", "control", "MALE", "Subject  77", "AD" ], [ "89", "GSM3332962", "Frontal_Cortex control (9031356077_D)", "gender: MALE", "age: 41", "individual: Subject  80", "disease state: control", "41", "control", "MALE", "Subject  80", "AD" ], [ "90", "GSM3332989", "Frontal_Cortex control (9031356077_B)", "gender: MALE", "age: 51", "individual: Subject  87", "disease state: control", "51", "control", "MALE", "Subject  87", "AD" ], [ "91", "GSM3333015", "Frontal_Cortex control (9031356097_D)", "gender: FEMALE", "age: 43", "individual: Subject  93", "disease state: control", "43", "control", "FEMALE", "Subject  93", "AD" ], [ "92", "GSM3333037", "Frontal_Cortex control (9031356052_D)", "gender: MALE", "age: 66", "individual: Subject  98", "disease state: control", "66", "control", "MALE", "Subject  98", "AD" ], [ "93", "GSM3333076", "Frontal_Cortex control (9344744001_I)", "gender: FEMALE", "age: 55", "individual: Subject  109", "disease state: control", "55", "control", "FEMALE", "Subject  109", "AD" ], [ "94", "GSM3333080", "Frontal_Cortex control (9031356097_C)", "gender: FEMALE", "age: 80", "individual: Subject  110", "disease state: control", "80", "control", "FEMALE", "Subject  110", "AD" ], [ "95", "GSM3333084", "Frontal_Cortex control (9031356077_C)", "gender: MALE", "age: 65", "individual: Subject  111", "disease state: control", "65", "control", "MALE", "Subject  111", "AD" ], [ "96", "GSM3333089", "Frontal_Cortex control (9344744014_K)", "gender: FEMALE", "age: 73", "individual: Subject  112", "disease state: control", "73", "control", "FEMALE", "Subject  112", "AD" ] ];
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
