// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, true, false, false, false, false, false, false, true, false, false, false, false, false, true, false, true, false, false, false ];
var arrayMetadata    = [ [ "1", "GSM156711", "Cerebellum Control (AD) 1", "80 yo F", "PMD 1:09", "", "cy5", "NA", "09", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "CTRL" ], [ "2", "GSM156712", "Cerebellum Control (AD) 2", "83 yo M", "PMD 2:00", "", "cy5", "NA", "NA", "NA", "NA", "NA", "00", "NA", "NA", "NA", "NA", "NA", "NA", "CTRL" ], [ "3", "GSM156713", "Cerebellum Control (AD) 3", "82 yo F", "PMD 28:39", "", "cy3", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "39", "NA", "NA", "NA", "NA", "CTRL" ], [ "4", "GSM156714", "Cerebellum Control (AD) 4", "85 yo M", "PMD 5:03", "", "cy3", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "03", "NA", "CTRL" ], [ "5", "GSM156715", "Cerebellum Control (AD) 5", "75 yo M", "PMD 18:53", "", "cy3", "NA", "NA", "NA", "NA", "53", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "CTRL" ], [ "6", "GSM156716", "Cerebellum Control (AD) 6", "85 yo F", "PMD 15:45", "", "cy3", "NA", "NA", "45", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "CTRL" ], [ "7", "GSM156717", "Cerebellum Control (AD) 7", "90 yo M", "PMD 7:41", "", "cy3", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "41", "CTRL" ], [ "8", "GSM156718", "Cerebellum Control (AD) 8", "72 yo F", "PMD 30:00", "", "cy5", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "00", "NA", "NA", "CTRL" ], [ "9", "GSM156719", "Cerebellum Control (AD) 9", "88 yo F", "PMD 20:30", "", "cy5", "NA", "NA", "NA", "NA", "NA", "NA", "30", "NA", "NA", "NA", "NA", "NA", "CTRL" ], [ "10", "GSM156720", "Cerebellum Control (AD) 10", "88 yo M", "PMD 17:20", "", "cy5", "NA", "NA", "NA", "20", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "CTRL" ], [ "11", "GSM156701", "Cerebellum Alzheimer's disease 1", "84 yo M", "PMD 0:40", "Braak stage V", "cy3", "40", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ], [ "12", "GSM156702", "Cerebellum Alzheimer's disease 2", "82 yo M", "PMD 1:15", "Braak stage IV", "cy5", "NA", "15", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ], [ "13", "GSM156703", "Cerebellum Alzheimer's disease 3", "83 yo M", "PMD 2:00", "Braak stage V", "cy3", "NA", "NA", "NA", "NA", "NA", "00", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ], [ "14", "GSM156704", "Cerebellum Alzheimer's disease 4", "83 yo M", "PMD 3:10", "Braak stage IV", "cy5", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "10", "NA", "NA", "NA", "AD" ], [ "15", "GSM156705", "Cerebellum Alzheimer's disease 5", "81 yo F", "PMD 5:00", "Braak stage V", "cy5", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "00", "NA", "AD" ], [ "16", "GSM156706", "Cerebellum Alzheimer's disease 6", "85 yo F", "PMD 2:45", "Braak stage V", "cy5", "NA", "NA", "NA", "NA", "NA", "45", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ], [ "17", "GSM156707", "Cerebellum Alzheimer's disease 7", "79 yo F", "PMD 3:45", "Braak stage V", "cy5", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "45", "NA", "NA", "NA", "AD" ], [ "18", "GSM156708", "Cerebellum Alzheimer's disease 8", "85 yo F", "PMD 2:45", "Braak stage V", "cy3", "NA", "NA", "NA", "NA", "NA", "45", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ], [ "19", "GSM156709", "Cerebellum Alzheimer's disease 9", "80 yo F", "PMD 2:30", "Braak stage V", "cy3", "NA", "NA", "NA", "NA", "NA", "30", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ], [ "20", "GSM156710", "Cerebellum Alzheimer's disease 10", "82 yo F", "PMD 1:52", "Braak stage VI", "cy3", "NA", "52", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "AD" ] ];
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
