// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, false, false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false, false, false, false, true, false, false ];
var arrayMetadata    = [ [ "1", "GSM2055835", "4_4340_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: M", "additional neurological diagnosis: none", "age at death: 47", "postmortem interval (h): 12.5", "tissue: postmortem putamen tissue", "rin: 4.6", "", "", "", "none", "47", "NA", "M", "NA", "Normal control", "12.5", "4.6", "NA", "CTRL" ], [ "2", "GSM2055836", "5_4514_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: M", "additional neurological diagnosis: none", "age at death: 66", "postmortem interval (h): 17.3", "tissue: postmortem putamen tissue", "rin: 5.9", "", "", "", "none", "66", "NA", "M", "NA", "Normal control", "17.3", "5.9", "NA", "CTRL" ], [ "3", "GSM2055837", "6_4294_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: M", "additional neurological diagnosis: none", "age at death: 80", "postmortem interval (h): 19.2", "tissue: postmortem putamen tissue", "rin: 4", "", "", "", "none", "80", "NA", "M", "NA", "Normal control", "19.2", "4", "NA", "CTRL" ], [ "4", "GSM2055838", "10_3406_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: F", "additional neurological diagnosis: none", "age at death: 72", "postmortem interval (h): 20.1", "tissue: postmortem putamen tissue", "rin: 6.2", "", "", "", "none", "72", "NA", "F", "NA", "Normal control", "20.1", "6.2", "NA", "CTRL" ], [ "5", "GSM2055839", "11_3465_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: F", "additional neurological diagnosis: none", "age at death: 93", "postmortem interval (h): 20.3", "tissue: postmortem putamen tissue", "rin: 3.7", "", "", "", "none", "93", "NA", "F", "NA", "Normal control", "20.3", "3.7", "NA", "CTRL" ], [ "6", "GSM2055840", "12_3482_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: F", "additional neurological diagnosis: none", "age at death: 79", "postmortem interval (h): 14", "tissue: postmortem putamen tissue", "rin: 5.4", "", "", "", "none", "79", "NA", "F", "NA", "Normal control", "14", "5.4", "NA", "CTRL" ], [ "7", "GSM2055841", "13_3992_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: F", "additional neurological diagnosis: none", "age at death: 73", "postmortem interval (h): 15", "tissue: postmortem putamen tissue", "rin: 2.6", "", "", "", "none", "73", "NA", "F", "NA", "Normal control", "15", "2.6", "NA", "CTRL" ], [ "8", "GSM2055842", "14_4130_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: F", "additional neurological diagnosis: none", "age at death: 67", "postmortem interval (h): 11.8", "tissue: postmortem putamen tissue", "rin: 5.9", "", "", "", "none", "67", "NA", "F", "NA", "Normal control", "11.8", "5.9", "NA", "CTRL" ], [ "9", "GSM2055843", "17_4621_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: F", "additional neurological diagnosis: none", "age at death: 83", "postmortem interval (h): 17.6", "tissue: postmortem putamen tissue", "rin: 5.3", "", "", "", "none", "83", "NA", "F", "NA", "Normal control", "17.6", "5.3", "NA", "CTRL" ], [ "10", "GSM2055844", "18_3590_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: M", "additional neurological diagnosis: none", "age at death: 75", "postmortem interval (h): 11.5", "tissue: postmortem putamen tissue", "rin: 4.9", "", "", "", "none", "75", "NA", "M", "NA", "Normal control", "11.5", "4.9", "NA", "CTRL" ], [ "11", "GSM2055845", "19_4308_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: M", "additional neurological diagnosis: none", "age at death: 70", "postmortem interval (h): 11.8", "tissue: postmortem putamen tissue", "rin: 5.2", "", "", "", "none", "70", "NA", "M", "NA", "Normal control", "11.8", "5.2", "NA", "CTRL" ], [ "12", "GSM2055846", "20_4307_Ctrl", "Normal control_Putamen tissue", "neuropathology: Normal control", "gender: M", "additional neurological diagnosis: none", "age at death: 84", "postmortem interval (h): 11.8", "tissue: postmortem putamen tissue", "rin: 5.4", "", "", "", "none", "84", "NA", "M", "NA", "Normal control", "11.8", "5.4", "NA", "CTRL" ], [ "13", "GSM2055823", "1_4353_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: M", "additional neurological diagnosis: Alzheimer's disease", "age at death: 73", "age at onset: Not available", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 15", "tissue: postmortem putamen tissue", "rin: 4.3", "Alzheimer's disease", "73", "Not available", "M", "Yes", "Parkinson's disease", "15", "4.3", "Not available", "NA" ], [ "14", "GSM2055824", "2_4355_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: M", "additional neurological diagnosis: Alzheimer's disease (probable)", "age at death: 79", "age at onset: 73", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 12.3", "tissue: postmortem putamen tissue", "rin: 6", "Alzheimer's disease (probable)", "79", "73", "M", "Yes", "Parkinson's disease", "12.3", "6", "Not available", "NA" ], [ "15", "GSM2055825", "3_3366_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: M", "additional neurological diagnosis: none", "age at death: 72", "age at onset: Not available", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 7", "tissue: postmortem putamen tissue", "rin: 3.9", "none", "72", "Not available", "M", "Yes", "Parkinson's disease", "7", "3.9", "Not available", "NA" ], [ "16", "GSM2055826", "7_4078_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: F", "additional neurological diagnosis: none", "age at death: 81", "age at onset: 77", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 12", "tissue: postmortem putamen tissue", "rin: 4", "none", "81", "77", "F", "Yes", "Parkinson's disease", "12", "4", "Not available", "NA" ], [ "17", "GSM2055827", "8_4846_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: F", "additional neurological diagnosis: Olivio-ponto-cerebellar (OPCA)", "age at death: 64", "age at onset: Not available", "l-dopa/da agonist treatment: Not available", "updrs motor score: Not available", "postmortem interval (h): 16", "tissue: postmortem putamen tissue", "rin: 5.7", "Olivio-ponto-cerebellar (OPCA)", "64", "Not available", "F", "Not available", "Parkinson's disease", "16", "5.7", "Not available", "NA" ], [ "18", "GSM2055828", "9_3746_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: F", "additional neurological diagnosis: none", "age at death: 69", "age at onset: 55", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 24", "tissue: postmortem putamen tissue", "rin: 5.8", "none", "69", "55", "F", "Yes", "Parkinson's disease", "24", "5.8", "Not available", "NA" ], [ "19", "GSM2055829", "15_3760_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: F", "additional neurological diagnosis: Depression, Dementia", "age at death: 84", "age at onset: Not available", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 14.3", "tissue: postmortem putamen tissue", "rin: 2.8", "Depression, Dementia", "84", "Not available", "F", "Yes", "Parkinson's disease", "14.3", "2.8", "Not available", "NA" ], [ "20", "GSM2055830", "16_3790_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: F", "additional neurological diagnosis: Depression", "age at death: 93", "age at onset: 81", "l-dopa/da agonist treatment: Not available", "updrs motor score: Not available", "postmortem interval (h): 10.3", "tissue: postmortem putamen tissue", "rin: 3.1", "Depression", "93", "81", "F", "Not available", "Parkinson's disease", "10.3", "3.1", "Not available", "NA" ], [ "21", "GSM2055831", "21_4436_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: F", "additional neurological diagnosis: Depression", "age at death: 76", "age at onset: 73", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 14", "tissue: postmortem putamen tissue", "rin: 3.8", "Depression", "76", "73", "F", "Yes", "Parkinson's disease", "14", "3.8", "Not available", "NA" ], [ "22", "GSM2055832", "22_4050_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: M", "additional neurological diagnosis: Dementia, History of strokes, Depression, Cerebrovascular accident, Hallucination", "age at death: 74", "age at onset: Not available", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 13.2", "tissue: postmortem putamen tissue", "rin: 4.9", "Dementia, History of strokes, Depression, Cerebrovascular accident, Hallucination", "74", "Not available", "M", "Yes", "Parkinson's disease", "13.2", "4.9", "Not available", "NA" ], [ "23", "GSM2055833", "23_4021_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: M", "additional neurological diagnosis: Meningioma", "age at death: 84", "age at onset: Not available", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 12.7", "tissue: postmortem putamen tissue", "rin: 3.5", "Meningioma", "84", "Not available", "M", "Yes", "Parkinson's disease", "12.7", "3.5", "Not available", "NA" ], [ "24", "GSM2055834", "24_3989_PD", "Parkinson's disease_Putamen tissue", "neuropathology: Parkinson's disease", "gender: M", "additional neurological diagnosis: none", "age at death: 95", "age at onset: 83", "l-dopa/da agonist treatment: Yes", "updrs motor score: Not available", "postmortem interval (h): 10", "tissue: postmortem putamen tissue", "rin: 5.6", "none", "95", "83", "M", "Yes", "Parkinson's disease", "10", "5.6", "Not available", "NA" ] ];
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
