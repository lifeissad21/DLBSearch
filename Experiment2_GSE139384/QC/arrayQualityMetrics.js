// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, false, true, true, false, false, false, false, false, false, false, false ];
var arrayMetadata    = [ [ "1", "GSM4140293", "CT1_F", "Healthy Control_Frontal lobe", "subject id: CT1", "clinical phenotypes: Healthy Control", "age: 75", "tissue subtype: Frontal lobe", "75", "Healthy Control", "CT1", "Frontal lobe", "CTRL" ], [ "2", "GSM4140294", "CT1_T", "Healthy Control_Temporal lobe", "subject id: CT1", "clinical phenotypes: Healthy Control", "age: 76", "tissue subtype: Temporal lobe", "76", "Healthy Control", "CT1", "Temporal lobe", "CTRL" ], [ "3", "GSM4140295", "CT2_F", "Healthy Control_Frontal lobe", "subject id: CT2", "clinical phenotypes: Healthy Control", "age: 83", "tissue subtype: Frontal lobe", "83", "Healthy Control", "CT2", "Frontal lobe", "CTRL" ], [ "4", "GSM4140296", "CT2_T", "Healthy Control_Temporal lobe", "subject id: CT2", "clinical phenotypes: Healthy Control", "age: 84", "tissue subtype: Temporal lobe", "84", "Healthy Control", "CT2", "Temporal lobe", "CTRL" ], [ "5", "GSM4140297", "CT3_F", "Healthy Control_Frontal lobe", "subject id: CT3", "clinical phenotypes: Healthy Control", "age: 87", "tissue subtype: Frontal lobe", "87", "Healthy Control", "CT3", "Frontal lobe", "CTRL" ], [ "6", "GSM4140298", "CT3_T", "Healthy Control_Temporal lobe", "subject id: CT3", "clinical phenotypes: Healthy Control", "age: 88", "tissue subtype: Temporal lobe", "88", "Healthy Control", "CT3", "Temporal lobe", "CTRL" ], [ "7", "GSM4140299", "AD1_F", "Alzheimer`s Disease_Frontal lobe", "subject id: AD1", "clinical phenotypes: Alzheimer`s Disease", "age: 67", "tissue subtype: Frontal lobe", "67", "Alzheimer`s Disease", "AD1", "Frontal lobe", "AD" ], [ "8", "GSM4140300", "AD1_T", "Alzheimer`s Disease_Temporal lobe", "subject id: AD1", "clinical phenotypes: Alzheimer`s Disease", "age: 68", "tissue subtype: Temporal lobe", "68", "Alzheimer`s Disease", "AD1", "Temporal lobe", "AD" ], [ "9", "GSM4140301", "AD2_F", "Alzheimer`s Disease_Frontal lobe", "subject id: AD2", "clinical phenotypes: Alzheimer`s Disease", "age: 86", "tissue subtype: Frontal lobe", "86", "Alzheimer`s Disease", "AD2", "Frontal lobe", "AD" ], [ "10", "GSM4140302", "AD2_T", "Alzheimer`s Disease_Temporal lobe", "subject id: AD2", "clinical phenotypes: Alzheimer`s Disease", "age: 87", "tissue subtype: Temporal lobe", "87", "Alzheimer`s Disease", "AD2", "Temporal lobe", "AD" ], [ "11", "GSM4140303", "AD3_F", "Alzheimer`s Disease_Frontal lobe", "subject id: AD3", "clinical phenotypes: Alzheimer`s Disease", "age: 74", "tissue subtype: Frontal lobe", "74", "Alzheimer`s Disease", "AD3", "Frontal lobe", "AD" ], [ "12", "GSM4140304", "AD3_T", "Alzheimer`s Disease_Temporal lobe", "subject id: AD3", "clinical phenotypes: Alzheimer`s Disease", "age: 75", "tissue subtype: Temporal lobe", "75", "Alzheimer`s Disease", "AD3", "Temporal lobe", "AD" ] ];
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
