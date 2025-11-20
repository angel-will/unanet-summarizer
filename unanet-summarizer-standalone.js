// Standalone self-contained version with no external dependencies
(function() {
    'use strict';

    const ASSUMED_HOURS_PER_DAY = 8;
    const CONTAINER_ID = 'unanet-summarizer';
    const STYLESHEET_ID = 'unanet-summarizer-style';
    const CSS_CLASS = 'unanet-summary';

    // CSS styles
    const css = `.priorPeriodOverUnder{width:75px;text-align:center;}tr.dataRow>td{vertical-align:middle;}.unanet-summary{padding:0 0 20px 20px;}.unanet-summary table{border:2px solid;}.unanet-summary table>tbody td{text-align:center;}.summary-header{color:#FFFFFF;font-weight:bold;}.summary-header.project-types{background-color:#4F81BD;}.summary-header.totals{background-color:#F79646;}.summary-header.tracking{background-color:#9BBB59;}.summary-header.prior-period{background-color:#4BACC6;}.summary-header.other-calcs{background-color:#8064A2;}.summary-subheader.project-types{background-color:#DCE6F1;}.summary-subheader.totals{background-color:#FDE9D9;}.summary-subheader.other-calcs{background-color:#E4DFEC;}.summary-subheader.tracking{background-color:#EBF1DE;}.summary-subheader.prior-period{background-color:#DAEEF3;}.negative-tracking{background-color:#DA9694;}`;

    const isReadOnlyTimesheet = function() {
        return document.querySelectorAll('input').length === 0;
    };

    const IsReadOnly = isReadOnlyTimesheet();

    const toArray = function(nodeList) {
        return [].slice.call(nodeList);
    };

    const obtainTimeEntryRows = function() {
        const rows = toArray(document.querySelectorAll('table.timesheet > tbody:first-of-type > tr'));

        return rows
            .map(function(timesheetRow) {
                const projectType = IsReadOnly ?
                    timesheetRow.querySelector(':nth-child(4)').textContent || ''
                    : timesheetRow.querySelector('td.project-type > input[type="text"]').value;

                const hoursSelector = IsReadOnly ? 'td.weekday, td.weekend' : 'input.hours';
                const hoursProperty = IsReadOnly ? 'textContent' : 'value';

                const timeValue = toArray(timesheetRow.querySelectorAll(hoursSelector))
                    .map(function(node) { return parseFloat(node[hoursProperty]) || 0.0; })
                    .reduce(function(sum, hours) { return sum + hours; }, 0.0);

                return projectType && { projectType: projectType, timeValue: timeValue } || null;
            })
            .filter(function(timesheetRow) {
                return timesheetRow !== null;
            });
    };

    const totalHoursByProjectType = function(acc, obj) {
        if (!acc.find(function(element) { return element.projectType === obj.projectType; })) {
            acc.push({ projectType: obj.projectType, total: 0.0 });
        }

        const entry = acc.find(function(element) { return element.projectType === obj.projectType; });
        entry.total += obj.timeValue;

        return acc;
    };

    const totalPlusHours = function(acc, obj) {
        if (obj.projectType.includes('+')) {
            acc = acc + obj.timeValue;
        }
        return acc;
    };

    const totalNonPlusHours = function(acc, obj) {
        if (!obj.projectType.includes('+')) {
            acc = acc + obj.timeValue;
        }
        return acc;
    };

    const totalHoursReduceFunction = function(acc, obj) {
        return acc + obj.timeValue;
    };

    const getWeekdaysInTimesheet = function() {
        if (IsReadOnly) {
            return document.querySelectorAll('table.timesheet > tbody > tr:first-of-type > td.weekday').length;
        } else {
            return document.querySelectorAll('#timesheet > tbody > tr:first-of-type > td.weekday-hours').length;
        }
    };

    const getBusinessDatesCount = function(startDate, endDate) {
        let count = 0;
        const curDate = new Date(startDate);
        while (curDate <= endDate) {
            const dayOfWeek = curDate.getDay();
            if (!((dayOfWeek == 6) || (dayOfWeek == 0)))
                count++;
            curDate.setDate(curDate.getDate() + 1);
        }
        return count;
    };

    const getDaysLeftInTimesheet = function() {
        if (IsReadOnly) {
            return 0;
        } else {
            const dateElements = document.querySelectorAll('span.dom');
            const lastDateOnTimesheet = parseInt(dateElements[dateElements.length - 1].textContent);

            const today = new Date();
            const fullLastDate = new Date(today.getFullYear(), today.getMonth(), lastDateOnTimesheet);
            const fullTodayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

            return getBusinessDatesCount(fullTodayDate, fullLastDate);
        }
    };

    const getPriorPeriodAmount = function() {
        const storageKey = 'unanet-summarizer-prior-period';
        const titleElement = document.getElementById('title-subsection');
        if (!titleElement) return 0;

        const titleText = titleElement.innerHTML;
        const stored = localStorage.getItem(storageKey);

        if (stored) {
            try {
                const data = JSON.parse(stored);
                if (data.title === titleText) {
                    return parseFloat(data.amount) || 0;
                }
            } catch (e) {
                console.error('Error parsing stored prior period amount', e);
            }
        }
        return 0;
    };

    const savePriorPeriodAmount = function(amount) {
        const storageKey = 'unanet-summarizer-prior-period';
        const titleElement = document.getElementById('title-subsection');
        if (!titleElement) return;

        const titleText = titleElement.innerHTML;
        localStorage.setItem(storageKey, JSON.stringify({
            title: titleText,
            amount: amount
        }));
    };

    const isFirstPayPeriod = function() {
        const dateElements = document.querySelectorAll('span.dom');
        if (dateElements.length === 0) return true;
        const firstDate = parseInt(dateElements[0].textContent);
        return firstDate === 1;
    };

    const generateSummaryHTML = function(data) {
        let projectTypeHeaders = '';
        let projectTypeData = '';

        data.hoursByProjectType.forEach(function(pt) {
            projectTypeHeaders += '<th class="summary-subheader project-types">' + pt.projectType + '</th>';
            projectTypeData += '<td>' + pt.total.toFixed(2) + '</td>';
        });

        const priorPeriodDisabled = data.isFirstPayPeriod ? 'disabled title="textbox is disabled because hours can only be carried over from the first to the second pay period, not from the prior month."' : '';
        const trackingClass = data.negativeTracking ? 'class="negative-tracking"' : '';

        return '<h2>Unanet Time Summary</h2><table><thead><tr>' +
            '<th colspan="1" class="summary-header prior-period">Prior Period</th>' +
            '<th colspan="' + data.hoursByProjectType.length + '" class="summary-header project-types">Project Types</th>' +
            '<th colspan="3" class="summary-header totals">Totals</th>' +
            '<th colspan="3" class="summary-header tracking">Pay Period Tracking</th>' +
            '<th colspan="2" class="summary-header other-calcs">Other Calculations</th>' +
            '</tr><tr>' +
            '<th class="summary-subheader prior-period" title="A positive or negative number for the \'+\' hours from your last pay period (so we can help balance it with this one.)">+ / -</th>' +
            projectTypeHeaders +
            '<th class="summary-subheader totals" title="The number of hours with a \'+\' designation that you\'ve worked">+<br/>Hours</th>' +
            '<th class="summary-subheader totals" title="The number of hours without a \'+\' designation that you\'ve worked">Non +<br/>Hours</th>' +
            '<th class="summary-subheader totals" title="The total hours you\'ve worked, \'+\' and non">Grand<br/>Total</th>' +
            '<th class="summary-subheader tracking" title="The number of expected \'+\' hours for a given period">+ Hours<br/>in Period</th>' +
            '<th class="summary-subheader tracking" title="The number of hours with a \'+\' designation that you\'ve worked">Your<br/>+ Hours</th>' +
            '<th class="summary-subheader tracking" title="How you are tracking so far for the pay period. Assumes 8 hours per workday that you haven\'t logged yet.">Tracking</th>' +
            '<th class="summary-subheader other-calcs" title="On average, how many total hours (\'+\' and non) you\'ve worked across all days you\'ve worked.">Hours per<br/>Workday</th>' +
            '<th class="summary-subheader other-calcs" title="Like the tracking number, but includes non \'+\' hours as well, so it\'s more of an FYI than an official tracking.">Over /<br/>Under</th>' +
            '</tr></thead><tbody><tr class="dataRow">' +
            '<td><input type="text" id="priorPeriodOverUnder" class="priorPeriodOverUnder" value="' + data.priorOverUnderAmount + '" ' + priorPeriodDisabled + '></td>' +
            projectTypeData +
            '<td title="The number of hours with a \'+\' designation that you\'ve worked">' + data.totalPlusHours.toFixed(2) + '</td>' +
            '<td title="The number of hours without a \'+\' designation that you\'ve worked">' + data.totalNonPlusHours.toFixed(2) + '</td>' +
            '<td title="The total hours you\'ve worked, \'+\' and non">' + data.grandTotalHours.toFixed(2) + '</td>' +
            '<td title="The number of expected \'+\' hours for a given period">' + data.plusHoursInPayPeriod.toFixed(2) + '</td>' +
            '<td title="The number of hours with a \'+\' designation that you\'ve worked">' + data.totalPlusHours.toFixed(2) + '</td>' +
            '<td ' + trackingClass + ' title="How you are tracking so far for the pay period. Assumes 8 hours per workday that you haven\'t logged yet.">' + data.plusHoursTracking.toFixed(2) + '</td>' +
            '<td title="On average, how many total hours (\'+\' and non) you\'ve worked across all days you\'ve worked.">' + data.hoursPerWorkday + '</td>' +
            '<td title="Like the tracking number, but includes non \'+\' hours as well, so it\'s more of an FYI than an official tracking.">' + data.overUnder + '</td>' +
            '</tr></tbody></table>';
    };

    const createStylesheet = function() {
        const style = document.createElement('style');
        style.id = STYLESHEET_ID;
        style.appendChild(document.createTextNode(css));
        return document.head.appendChild(style);
    };

    const getStylesheet = function() {
        return document.getElementById(STYLESHEET_ID) || createStylesheet();
    };

    const createContainer = function() {
        const container = document.createElement('div');
        container.id = CONTAINER_ID;
        container.className = CSS_CLASS;
        return document.body.insertBefore(container, document.body.firstChild);
    };

    const getContainer = function() {
        return document.getElementById(CONTAINER_ID) || createContainer();
    };

    const summarize = function() {
        const timeEntries = obtainTimeEntryRows();

        const hoursByProjectType = timeEntries.reduce(totalHoursByProjectType, []);
        const totalPlusHoursResult = timeEntries.reduce(totalPlusHours, 0.0);
        const totalNonPlusHoursResult = timeEntries.reduce(totalNonPlusHours, 0.0);
        const totalHoursResult = timeEntries.reduce(totalHoursReduceFunction, 0.0);

        const weekdaysInTimesheet = getWeekdaysInTimesheet();
        const daysLeft = getDaysLeftInTimesheet();
        const hoursTargetForPayPeriod = weekdaysInTimesheet * ASSUMED_HOURS_PER_DAY;
        const priorPeriodAmount = getPriorPeriodAmount();

        const hoursForTracking = -(hoursTargetForPayPeriod - (daysLeft * ASSUMED_HOURS_PER_DAY) - totalPlusHoursResult);
        const trackingPlusPriorPeriod = hoursForTracking + priorPeriodAmount;

        const daysWorked = weekdaysInTimesheet - daysLeft;
        const hoursPerWorkday = daysWorked > 0 ? (totalHoursResult / daysWorked).toFixed(2) : '0.00';
        const overUnder = (totalHoursResult - daysWorked * 8).toFixed(2);

        const data = {
            hoursByProjectType: hoursByProjectType,
            totalPlusHours: totalPlusHoursResult,
            totalNonPlusHours: totalNonPlusHoursResult,
            grandTotalHours: totalHoursResult,
            plusHoursInPayPeriod: hoursTargetForPayPeriod,
            plusHoursTracking: trackingPlusPriorPeriod,
            priorOverUnderAmount: priorPeriodAmount,
            isFirstPayPeriod: isFirstPayPeriod(),
            negativeTracking: trackingPlusPriorPeriod < 0,
            hoursPerWorkday: hoursPerWorkday,
            overUnder: overUnder
        };

        getContainer().innerHTML = generateSummaryHTML(data);

        const priorPeriodInput = document.getElementById('priorPeriodOverUnder');
        if (priorPeriodInput) {
            priorPeriodInput.addEventListener('blur', function() {
                const value = parseFloat(priorPeriodInput.value) || 0;
                savePriorPeriodAmount(value);
                summarize();
            });
        }
    };

    const onInputChanged = function(event) {
        if (event.target instanceof HTMLInputElement) {
            summarize();
        }
    };

    // Main execution
    getStylesheet();

    const timesheetForm = document.getElementById('time');
    if (timesheetForm) {
        timesheetForm.addEventListener('change', onInputChanged);
    }

    summarize();
})();
