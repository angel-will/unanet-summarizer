# unanet-summarizer

| Latest Build                                                                                                                                                                                                                              | Deployment                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [![Build Status](https://dev.azure.com/excellaco/unanet-summarizer/_apis/build/status/excellalabs.unanet-summarizer?branchName=master)](https://dev.azure.com/excellaco/unanet-summarizer/_build/latest?definitionId=5&branchName=master) | [![Deployment Status](https://vsrm.dev.azure.com/excellaco/_apis/public/Release/badge/ab42bd87-c4a4-44b8-9bcc-02ab7408d6c0/1/1)](https://dev.azure.com/excellaco/unanet-summarizer/_release?definitionId=1) |

A link that you can add to any browser's bookmarks which adds a summary and some time-keeping helpers to your unanet timesheet page.

![screenshot of the tool in action](bookmarklet/summarizer-screenshot.png)

## For Users

### Purpose

We (and our supervisees) sometimes have a lot of time entry categories. It may be difficult to understand a high-level view of these entries at a glance.

The Unanet Summarizer allows you to:

* View your summary of time entries by time (INT, CORE+, BILL+, etc.)
* See how "over/under" you are for a given time period
  * ...and carry over the first timesheet's number to your second timesheet so you can see for the month
* Avoid using more PTO than you need to by seeing if you're over on `+` hours in a time period where you use PTO
* Quickly summarize your supervisees' timesheets to see where their hours land (and watch for signs of overwork/burnout, etc.)

### How to Get the Bookmarklet

Copy this code and add it to your browser as a bookmark. (you can rename it afterward, if you want)

```
javascript:(function()%7B'use%20strict'%3Bconst%20ASSUMED_HOURS_PER_DAY%3D8%3Bconst%20CONTAINER_ID%3D'unanet-summarizer'%3Bconst%20STYLESHEET_ID%3D'unanet-summarizer-style'%3Bconst%20CSS_CLASS%3D'unanet-summary'%3Bconst%20css%3D%60.priorPeriodOverUnder%7Bwidth%3A75px%3Btext-align%3Acenter%3B%7Dtr.dataRow%3Etd%7Bvertical-align%3Amiddle%3B%7D.unanet-summary%7Bpadding%3A0%200%2020px%2020px%3B%7D.unanet-summary%20table%7Bborder%3A2px%20solid%3B%7D.unanet-summary%20table%3Etbody%20td%7Btext-align%3Acenter%3B%7D.summary-header%7Bcolor%3A%23FFFFFF%3Bfont-weight%3Abold%3B%7D.summary-header.project-types%7Bbackground-color%3A%234F81BD%3B%7D.summary-header.totals%7Bbackground-color%3A%23F79646%3B%7D.summary-header.tracking%7Bbackground-color%3A%239BBB59%3B%7D.summary-header.prior-period%7Bbackground-color%3A%234BACC6%3B%7D.summary-header.other-calcs%7Bbackground-color%3A%238064A2%3B%7D.summary-subheader.project-types%7Bbackground-color%3A%23DCE6F1%3B%7D.summary-subheader.totals%7Bbackground-color%3A%23FDE9D9%3B%7D.summary-subheader.other-calcs%7Bbackground-color%3A%23E4DFEC%3B%7D.summary-subheader.tracking%7Bbackground-color%3A%23EBF1DE%3B%7D.summary-subheader.prior-period%7Bbackground-color%3A%23DAEEF3%3B%7D.negative-tracking%7Bbackground-color%3A%23DA9694%3B%7D%60%3Bconst%20isReadOnlyTimesheet%3Dfunction()%7Breturn%20document.querySelectorAll('input').length%3D%3D%3D0%3B%7D%3Bconst%20IsReadOnly%3DisReadOnlyTimesheet()%3Bconst%20toArray%3Dfunction(nodeList)%7Breturn%20%5B%5D.slice.call(nodeList)%3B%7D%3Bconst%20obtainTimeEntryRows%3Dfunction()%7Bconst%20rows%3DtoArray(document.querySelectorAll('table.timesheet%20%3E%20tbody%3Afirst-of-type%20%3E%20tr'))%3Breturn%20rows%20.map(function(timesheetRow)%7Bconst%20projectType%3DIsReadOnly%20%3F%20timesheetRow.querySelector('%3Anth-child(4)').textContent%20%7C%7C%20''%3AtimesheetRow.querySelector('td.project-type%20%3E%20input%5Btype%3D%22text%22%5D').value%3Bconst%20hoursSelector%3DIsReadOnly%20%3F%20'td.weekday%2Ctd.weekend'%3A'input.hours'%3Bconst%20hoursProperty%3DIsReadOnly%20%3F%20'textContent'%3A'value'%3Bconst%20timeValue%3DtoArray(timesheetRow.querySelectorAll(hoursSelector)).map(function(node)%7Breturn%20parseFloat(node%5BhoursProperty%5D)%7C%7C%200.0%3B%7D).reduce(function(sum%2Chours)%7Breturn%20sum%20%2B%20hours%3B%7D%2C0.0)%3Breturn%20projectType%20%26%26%7BprojectType%3AprojectType%2CtimeValue%3AtimeValue%7D%7C%7C%20null%3B%7D).filter(function(timesheetRow)%7Breturn%20timesheetRow%20!%3D%3Dnull%3B%7D)%3B%7D%3Bconst%20totalHoursByProjectType%3Dfunction(acc%2Cobj)%7Bif(!acc.find(function(element)%7Breturn%20element.projectType%3D%3D%3Dobj.projectType%3B%7D))%7Bacc.push(%7BprojectType%3Aobj.projectType%2Ctotal%3A0.0%7D)%3B%7Dconst%20entry%3Dacc.find(function(element)%7Breturn%20element.projectType%3D%3D%3Dobj.projectType%3B%7D)%3Bentry.total%20%2B%3Dobj.timeValue%3Breturn%20acc%3B%7D%3Bconst%20totalPlusHours%3Dfunction(acc%2Cobj)%7Bif(obj.projectType.includes('%2B'))%7Bacc%3Dacc%20%2B%20obj.timeValue%3B%7Dreturn%20acc%3B%7D%3Bconst%20totalNonPlusHours%3Dfunction(acc%2Cobj)%7Bif(!obj.projectType.includes('%2B'))%7Bacc%3Dacc%20%2B%20obj.timeValue%3B%7Dreturn%20acc%3B%7D%3Bconst%20totalHoursReduceFunction%3Dfunction(acc%2Cobj)%7Breturn%20acc%20%2B%20obj.timeValue%3B%7D%3Bconst%20getWeekdaysInTimesheet%3Dfunction()%7Bif(IsReadOnly)%7Breturn%20document.querySelectorAll('table.timesheet%20%3E%20tbody%20%3E%20tr%3Afirst-of-type%20%3E%20td.weekday').length%3B%7Delse%7Breturn%20document.querySelectorAll('%23timesheet%20%3E%20tbody%20%3E%20tr%3Afirst-of-type%20%3E%20td.weekday-hours').length%3B%7D%7D%3Bconst%20getBusinessDatesCount%3Dfunction(startDate%2CendDate)%7Blet%20count%3D0%3Bconst%20curDate%3Dnew%20Date(startDate)%3Bwhile(curDate%20%3C%3DendDate)%7Bconst%20dayOfWeek%3DcurDate.getDay()%3Bif(!((dayOfWeek%3D%3D6)%7C%7C(dayOfWeek%3D%3D0)))count%2B%2B%3BcurDate.setDate(curDate.getDate()%2B%201)%3B%7Dreturn%20count%3B%7D%3Bconst%20getDaysLeftInTimesheet%3Dfunction()%7Bif(IsReadOnly)%7Breturn%200%3B%7Delse%7Bconst%20dateElements%3Ddocument.querySelectorAll('span.dom')%3Bconst%20lastDateOnTimesheet%3DparseInt(dateElements%5BdateElements.length%20-%201%5D.textContent)%3Bconst%20today%3Dnew%20Date()%3Bconst%20fullLastDate%3Dnew%20Date(today.getFullYear()%2Ctoday.getMonth()%2ClastDateOnTimesheet)%3Bconst%20fullTodayDate%3Dnew%20Date(today.getFullYear()%2Ctoday.getMonth()%2Ctoday.getDate())%3Breturn%20getBusinessDatesCount(fullTodayDate%2CfullLastDate)%3B%7D%7D%3Bconst%20getPriorPeriodAmount%3Dfunction()%7Bconst%20storageKey%3D'unanet-summarizer-prior-period'%3Bconst%20titleElement%3Ddocument.getElementById('title-subsection')%3Bif(!titleElement)return%200%3Bconst%20titleText%3DtitleElement.innerHTML%3Bconst%20stored%3DlocalStorage.getItem(storageKey)%3Bif(stored)%7Btry%7Bconst%20data%3DJSON.parse(stored)%3Bif(data.title%3D%3D%3DtitleText)%7Breturn%20parseFloat(data.amount)%7C%7C%200%3B%7D%7Dcatch(e)%7Bconsole.error('Error%20parsing%20stored%20prior%20period%20amount'%2Ce)%3B%7D%7Dreturn%200%3B%7D%3Bconst%20savePriorPeriodAmount%3Dfunction(amount)%7Bconst%20storageKey%3D'unanet-summarizer-prior-period'%3Bconst%20titleElement%3Ddocument.getElementById('title-subsection')%3Bif(!titleElement)return%3Bconst%20titleText%3DtitleElement.innerHTML%3BlocalStorage.setItem(storageKey%2CJSON.stringify(%7Btitle%3AtitleText%2Camount%3Aamount%7D))%3B%7D%3Bconst%20isFirstPayPeriod%3Dfunction()%7Bconst%20dateElements%3Ddocument.querySelectorAll('span.dom')%3Bif(dateElements.length%3D%3D%3D0)return%20true%3Bconst%20firstDate%3DparseInt(dateElements%5B0%5D.textContent)%3Breturn%20firstDate%3D%3D%3D1%3B%7D%3Bconst%20generateSummaryHTML%3Dfunction(data)%7Blet%20projectTypeHeaders%3D''%3Blet%20projectTypeData%3D''%3Bdata.hoursByProjectType.forEach(function(pt)%7BprojectTypeHeaders%20%2B%3D'%3Cth%20class%3D%22summary-subheader%20project-types%22%3E'%20%2B%20pt.projectType%20%2B%20'%3C%2Fth%3E'%3BprojectTypeData%20%2B%3D'%3Ctd%3E'%20%2B%20pt.total.toFixed(2)%2B%20'%3C%2Ftd%3E'%3B%7D)%3Bconst%20priorPeriodDisabled%3Ddata.isFirstPayPeriod%20%3F%20'disabled%20title%3D%22textbox%20is%20disabled%20because%20hours%20can%20only%20be%20carried%20over%20from%20the%20first%20to%20the%20second%20pay%20period%2Cnot%20from%20the%20prior%20month.%22'%3A''%3Bconst%20trackingClass%3Ddata.negativeTracking%20%3F%20'class%3D%22negative-tracking%22'%3A''%3Breturn%20'%3Ch2%3EUnanet%20Time%20Summary%3C%2Fh2%3E%3Ctable%3E%3Cthead%3E%3Ctr%3E'%20%2B%20'%3Cth%20colspan%3D%221%22%20class%3D%22summary-header%20prior-period%22%3EPrior%20Period%3C%2Fth%3E'%20%2B%20'%3Cth%20colspan%3D%22'%20%2B%20data.hoursByProjectType.length%20%2B%20'%22%20class%3D%22summary-header%20project-types%22%3EProject%20Types%3C%2Fth%3E'%20%2B%20'%3Cth%20colspan%3D%223%22%20class%3D%22summary-header%20totals%22%3ETotals%3C%2Fth%3E'%20%2B%20'%3Cth%20colspan%3D%223%22%20class%3D%22summary-header%20tracking%22%3EPay%20Period%20Tracking%3C%2Fth%3E'%20%2B%20'%3Cth%20colspan%3D%222%22%20class%3D%22summary-header%20other-calcs%22%3EOther%20Calculations%3C%2Fth%3E'%20%2B%20'%3C%2Ftr%3E%3Ctr%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20prior-period%22%20title%3D%22A%20positive%20or%20negative%20number%20for%20the%20%5C'%2B%5C'%20hours%20from%20your%20last%20pay%20period(so%20we%20can%20help%20balance%20it%20with%20this%20one.)%22%3E%2B%20%2F%20-%3C%2Fth%3E'%20%2B%20projectTypeHeaders%20%2B%20'%3Cth%20class%3D%22summary-subheader%20totals%22%20title%3D%22The%20number%20of%20hours%20with%20a%20%5C'%2B%5C'%20designation%20that%20you%5C've%20worked%22%3E%2B%3Cbr%2F%3EHours%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20totals%22%20title%3D%22The%20number%20of%20hours%20without%20a%20%5C'%2B%5C'%20designation%20that%20you%5C've%20worked%22%3ENon%20%2B%3Cbr%2F%3EHours%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20totals%22%20title%3D%22The%20total%20hours%20you%5C've%20worked%2C%5C'%2B%5C'%20and%20non%22%3EGrand%3Cbr%2F%3ETotal%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20tracking%22%20title%3D%22The%20number%20of%20expected%20%5C'%2B%5C'%20hours%20for%20a%20given%20period%22%3E%2B%20Hours%3Cbr%2F%3Ein%20Period%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20tracking%22%20title%3D%22The%20number%20of%20hours%20with%20a%20%5C'%2B%5C'%20designation%20that%20you%5C've%20worked%22%3EYour%3Cbr%2F%3E%2B%20Hours%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20tracking%22%20title%3D%22How%20you%20are%20tracking%20so%20far%20for%20the%20pay%20period.%20Assumes%208%20hours%20per%20workday%20that%20you%20haven%5C't%20logged%20yet.%22%3ETracking%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20other-calcs%22%20title%3D%22On%20average%2Chow%20many%20total%20hours(%5C'%2B%5C'%20and%20non)you%5C've%20worked%20across%20all%20days%20you%5C've%20worked.%22%3EHours%20per%3Cbr%2F%3EWorkday%3C%2Fth%3E'%20%2B%20'%3Cth%20class%3D%22summary-subheader%20other-calcs%22%20title%3D%22Like%20the%20tracking%20number%2Cbut%20includes%20non%20%5C'%2B%5C'%20hours%20as%20well%2Cso%20it%5C's%20more%20of%20an%20FYI%20than%20an%20official%20tracking.%22%3EOver%20%2F%3Cbr%2F%3EUnder%3C%2Fth%3E'%20%2B%20'%3C%2Ftr%3E%3C%2Fthead%3E%3Ctbody%3E%3Ctr%20class%3D%22dataRow%22%3E'%20%2B%20'%3Ctd%3E%3Cinput%20type%3D%22text%22%20id%3D%22priorPeriodOverUnder%22%20class%3D%22priorPeriodOverUnder%22%20value%3D%22'%20%2B%20data.priorOverUnderAmount%20%2B%20'%22%20'%20%2B%20priorPeriodDisabled%20%2B%20'%3E%3C%2Ftd%3E'%20%2B%20projectTypeData%20%2B%20'%3Ctd%20title%3D%22The%20number%20of%20hours%20with%20a%20%5C'%2B%5C'%20designation%20that%20you%5C've%20worked%22%3E'%20%2B%20data.totalPlusHours.toFixed(2)%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20title%3D%22The%20number%20of%20hours%20without%20a%20%5C'%2B%5C'%20designation%20that%20you%5C've%20worked%22%3E'%20%2B%20data.totalNonPlusHours.toFixed(2)%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20title%3D%22The%20total%20hours%20you%5C've%20worked%2C%5C'%2B%5C'%20and%20non%22%3E'%20%2B%20data.grandTotalHours.toFixed(2)%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20title%3D%22The%20number%20of%20expected%20%5C'%2B%5C'%20hours%20for%20a%20given%20period%22%3E'%20%2B%20data.plusHoursInPayPeriod.toFixed(2)%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20title%3D%22The%20number%20of%20hours%20with%20a%20%5C'%2B%5C'%20designation%20that%20you%5C've%20worked%22%3E'%20%2B%20data.totalPlusHours.toFixed(2)%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20'%20%2B%20trackingClass%20%2B%20'%20title%3D%22How%20you%20are%20tracking%20so%20far%20for%20the%20pay%20period.%20Assumes%208%20hours%20per%20workday%20that%20you%20haven%5C't%20logged%20yet.%22%3E'%20%2B%20data.plusHoursTracking.toFixed(2)%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20title%3D%22On%20average%2Chow%20many%20total%20hours(%5C'%2B%5C'%20and%20non)you%5C've%20worked%20across%20all%20days%20you%5C've%20worked.%22%3E'%20%2B%20data.hoursPerWorkday%20%2B%20'%3C%2Ftd%3E'%20%2B%20'%3Ctd%20title%3D%22Like%20the%20tracking%20number%2Cbut%20includes%20non%20%5C'%2B%5C'%20hours%20as%20well%2Cso%20it%5C's%20more%20of%20an%20FYI%20than%20an%20official%20tracking.%22%3E'%20%2B%20data.overUnder%20%2B%20'%3C%2Ftd%3E'%20%2B%20'%3C%2Ftr%3E%3C%2Ftbody%3E%3C%2Ftable%3E'%3B%7D%3Bconst%20createStylesheet%3Dfunction()%7Bconst%20style%3Ddocument.createElement('style')%3Bstyle.id%3DSTYLESHEET_ID%3Bstyle.appendChild(document.createTextNode(css))%3Breturn%20document.head.appendChild(style)%3B%7D%3Bconst%20getStylesheet%3Dfunction()%7Breturn%20document.getElementById(STYLESHEET_ID)%7C%7C%20createStylesheet()%3B%7D%3Bconst%20createContainer%3Dfunction()%7Bconst%20container%3Ddocument.createElement('div')%3Bcontainer.id%3DCONTAINER_ID%3Bcontainer.className%3DCSS_CLASS%3Breturn%20document.body.insertBefore(container%2Cdocument.body.firstChild)%3B%7D%3Bconst%20getContainer%3Dfunction()%7Breturn%20document.getElementById(CONTAINER_ID)%7C%7C%20createContainer()%3B%7D%3Bconst%20summarize%3Dfunction()%7Bconst%20timeEntries%3DobtainTimeEntryRows()%3Bconst%20hoursByProjectType%3DtimeEntries.reduce(totalHoursByProjectType%2C%5B%5D)%3Bconst%20totalPlusHoursResult%3DtimeEntries.reduce(totalPlusHours%2C0.0)%3Bconst%20totalNonPlusHoursResult%3DtimeEntries.reduce(totalNonPlusHours%2C0.0)%3Bconst%20totalHoursResult%3DtimeEntries.reduce(totalHoursReduceFunction%2C0.0)%3Bconst%20weekdaysInTimesheet%3DgetWeekdaysInTimesheet()%3Bconst%20daysLeft%3DgetDaysLeftInTimesheet()%3Bconst%20hoursTargetForPayPeriod%3DweekdaysInTimesheet%20*%20ASSUMED_HOURS_PER_DAY%3Bconst%20priorPeriodAmount%3DgetPriorPeriodAmount()%3Bconst%20hoursForTracking%3D-(hoursTargetForPayPeriod%20-(daysLeft%20*%20ASSUMED_HOURS_PER_DAY)-%20totalPlusHoursResult)%3Bconst%20trackingPlusPriorPeriod%3DhoursForTracking%20%2B%20priorPeriodAmount%3Bconst%20daysWorked%3DweekdaysInTimesheet%20-%20daysLeft%3Bconst%20hoursPerWorkday%3DdaysWorked%20%3E%200%20%3F(totalHoursResult%20%2F%20daysWorked).toFixed(2)%3A'0.00'%3Bconst%20overUnder%3D(totalHoursResult%20-%20daysWorked%20*%208).toFixed(2)%3Bconst%20data%3D%7BhoursByProjectType%3AhoursByProjectType%2CtotalPlusHours%3AtotalPlusHoursResult%2CtotalNonPlusHours%3AtotalNonPlusHoursResult%2CgrandTotalHours%3AtotalHoursResult%2CplusHoursInPayPeriod%3AhoursTargetForPayPeriod%2CplusHoursTracking%3AtrackingPlusPriorPeriod%2CpriorOverUnderAmount%3ApriorPeriodAmount%2CisFirstPayPeriod%3AisFirstPayPeriod()%2CnegativeTracking%3AtrackingPlusPriorPeriod%20%3C%200%2ChoursPerWorkday%3AhoursPerWorkday%2CoverUnder%3AoverUnder%7D%3BgetContainer().innerHTML%3DgenerateSummaryHTML(data)%3Bconst%20priorPeriodInput%3Ddocument.getElementById('priorPeriodOverUnder')%3Bif(priorPeriodInput)%7BpriorPeriodInput.addEventListener('blur'%2Cfunction()%7Bconst%20value%3DparseFloat(priorPeriodInput.value)%7C%7C%200%3BsavePriorPeriodAmount(value)%3Bsummarize()%3B%7D)%3B%7D%7D%3Bconst%20onInputChanged%3Dfunction(event)%7Bif(event.target%20instanceof%20HTMLInputElement)%7Bsummarize()%3B%7D%7D%3BgetStylesheet()%3Bconst%20timesheetForm%3Ddocument.getElementById('time')%3Bif(timesheetForm)%7BtimesheetForm.addEventListener('change'%2ConInputChanged)%3B%7Dsummarize()%3B%7D)()%3B
```

Here's an animation of how that might work in a Firefox browser:

> ![Demo of dragging the link to bookmarks](images/demo_using-bookmarklet.gif)

### How to Use the Bookmarklet

When you're on your timesheet (or viewing your supervisees' timesheet), click the bookmarklet link to see the time summary.

> ![Demo of using the bookmarklet on a timesheet](images/demo_adding-bookmarklet.gif)

### Common Questions

#### Q: What's a Bookmarklet?

A: Most bookmarks point to a web site (e.g. <https://excellalabs.com>). A _bookmarklet_ actually contains some script that manipulates a web page in some way. In our case, that script downloads the unanet-summarizer code and runs it, which displays the summary box on the web page.

#### Q: What do you mean by my browser's bookmarks toolbar?

A: On many browsers, you can display a "bookmarks bar" below the main place where you enter web sites / searches. This lets you click on a bookmark directly, without going through your "bookmarks" or "favorites" folders. It makes things a little more accessible.

#### Q: Where Can I Find More Help Installing or Using This?

A: Ask [Sean Killeen](https://SeanKilleen.com) or the `#unanet-summarizer` channel in Slack.

## For Developers / Coders

### How it Works - Behind the Scenes

* The bookmarklet loads our script.
* This script scrapes the DOM in the web page to capture time entries and places them into an array
* It then uses several reducers to summarize the time in various ways
* It uses some rudimentary string templates to put together some contents
* It then puts those contents into a new section which it renders on top of the timesheet.

### How We're Deploying This

* We first developed a JavaScript that could be executed in the browser's console
* We then served that from GitHub pages (thanks, GitHub!)
* We then created a bookmarklet that can load the script and execute it

### Explaining the Bookmarklet

The bookmarklet is now fully self-contained with all code inline. This means:

- **No external dependencies** - All JavaScript and CSS is embedded directly in the bookmarklet
- **No CSP issues** - Since there are no external script loads, it bypasses Content-Security-Policy restrictions
- **Works immediately** - No network requests needed after the initial click

The bookmarklet contains all the logic to parse your timesheet, calculate summaries, and display the results directly on the page.

## Contributing to the Project

### How to build locally

* Pull this repository
* `cd bookmarklet`
* `npm install` gets the dependencies
* `npm run build` builds & outputs to `dist` folder

### How to test locally

* `npm start` allows you to view a bookmarklet for debug that you drag to your bookmarks bar
* open unanet
* edit a timesheet
* click the debug bookmarklet

### To Run the PowerBI analytics

* Download the PowerBI file (Azure --> `unanet-summarizer` RG --> `unanetsummarizer` storage account --> `analytics-powerbi` container --> `UnanetSummarizer.pbix`
* Open the powerbi file
* If prompted for the storage URL, use `https://summarizeranalytics.table.core.windows.net/analyticsentries` (the table storage within the `summarizeranalytics` storage group)

### A note on our build & release process

* The build and deployment steps run within Azure DevOps (status linked from this README file)
* A release is created upon a successful build
* The release is automatically pushed to production. By this, we mean the built JS output is pushed into the blob that we're using to serve the content.
