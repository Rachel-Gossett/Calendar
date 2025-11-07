
//My helper functions so the tasks will move to the right days on the calendar.
function getNextDate(currentDateStr, frequency) {
    const date = new Date(currentDateStr);
    switch (frequency) {
        case 'daily':
            date.setDate(date.getDate() + 1);
            break;
        case '10-days':
            date.setDate(date.getDate() + 10);
            break;
        case 'weekly':
            date.setDate(date.getDate() + 7);
            break;
        case 'monthly':
            date.setMonth(date.getMonth() + 1); // Fix: use setMonth here
            break;
        default:
            return null;
    }
    return date.toISOString().split('T')[0];
}

function getDelayUntil(dateStr) {
    const now = new Date();
    const future = new Date(dateStr);
    const diff = future - now;
    return diff > 0 ? diff : 0;
}

// Add new events menu
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.getElementById('addEvents-menu');
    const input = document.getElementById('event-input');
    const addButton = document.getElementById('add-event');
    const submitButton = document.getElementById('submitEvent');
    const cancelButton = document.getElementById('cancelEvent');
    const eventBar = document.querySelector('.events');

    // Date inputs/buttons for events
    const dateMenu = document.getElementById('eventDate-menu');
    const openDateBtn = document.getElementById('openEventDate');
    const dateInput = document.getElementById('eventDateBtn');
    const timeInput = document.getElementById('eventTime');
    const freqInput = document.getElementById('eventFrequency');

    //this opens the menu to add more tasks
    addButton.addEventListener('click', () => {
        input.value = '';
        dateInput.value = '';
        timeInput.value = '';
        freqInput.value = 'na';

        menu.style.display = 'block';
        dateMenu.style.display = 'none';
        input.focus();
    });


    /* This submits the new task item and will add the date details if the user specified any.
    It also adds the delete and complete button to the item as well*/
    submitButton.addEventListener('click', () => {
        const userInput = input.value.trim();
        if (userInput !== '') {
            const newItem = document.createElement('div');
            const dayItem = document.createElement('div');
            dayItem.className = 'day-item';

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '🗑';
            deleteBtn.className = 'delete-button';

            const completeBtn = document.createElement('button');
            completeBtn.textContent = 'complete';
            completeBtn.className = 'complete-button';

            newItem.className = 'event-item';

            const eventTitle = document.createElement('div');
            eventTitle.className = 'event-title';
            eventTitle.textContent = userInput;
            newItem.appendChild(eventTitle);

            // Clone title for calendar
            const eventTitleClone = eventTitle.cloneNode(true);
            dayItem.appendChild(eventTitleClone);

            const metaInfo = document.createElement('div');
            metaInfo.className = 'event-meta';

            const dayMeta = document.createElement('div');
            dayMeta.className = 'day-meta';

            const dateItem = dateInput.value;
            newItem.dataset.eventDate = dateItem;
            if (dateItem !== '') {
                const dateString = document.createElement('div');
                dateString.className = 'event-meta';
                dateString.textContent = dateItem;

                dayMeta.appendChild(dateString);
                metaInfo.appendChild(dateString);
            }

            const timeItem = timeInput.value;
            if (timeItem !== '') {
                const timeString = document.createElement('div');
                timeString.className = 'event-meta';
                timeString.textContent = timeItem;

                dayMeta.appendChild(timeString);
                metaInfo.appendChild(timeString);
            }

            const freqItem = freqInput.value;
            if (freqItem && freqItem !== 'na') {
                const freqString = document.createElement('div');
                freqString.className = 'event-meta';
                freqString.textContent = freqItem;

                dayMeta.appendChild(freqString);
                metaInfo.appendChild(freqString);
            }

            if (metaInfo.children.length > 0) {
                dayItem.appendChild(dayMeta);

                const selectedDate = dateInput.value; // format: "YYYY-MM-DD"
                const calendarDay = document.querySelector(`.date[data-date="${selectedDate}"]`);

                if (calendarDay) {
                    calendarDay.appendChild(dayItem);
                }

                newItem.appendChild(metaInfo);
                newItem.appendChild(completeBtn);
            }

            //button that will hide the completed task, and then move it to another day if needed.
            completeBtn.addEventListener('click', () => {
                newItem.style.display = 'none';

                let currentEventDate = newItem.dataset.eventDate || dateInput.value;

                if (freqItem && freqItem !== 'na' && currentEventDate) {
                    const nextDate = getNextDate(currentEventDate, freqItem);

                    if (nextDate) {
                        newItem.dataset.eventDate = nextDate;

                        const oldCalendarDay = document.querySelector(`.date[data-date="${currentEventDate}"]`);
                        const newCalendarDay = document.querySelector(`.date[data-date="${nextDate}"]`);

                        if (oldCalendarDay && oldCalendarDay.contains(dayItem)) {
                            oldCalendarDay.removeChild(dayItem);
                        }

                        if (newCalendarDay) {
                            newCalendarDay.appendChild(dayItem);
                        }

                        const dateDivs = dayMeta.querySelectorAll('div.event-meta');
                        if (dateDivs.length > 0) {
                            dateDivs[0].textContent = nextDate;
                        }

                        newItem.style.display = 'flex';
                    }
                } else {
                    // If no frequency, permanently delete the task from calendar and list
                    const calendarDay = document.querySelector(`.date[data-date="${currentTaskDate}"]`);

                    if (calendarDay && calendarDay.contains(dayItem)) {
                        calendarDay.removeChild(dayItem);
                    }

                    if (newItem.parentElement) {
                        newItem.parentElement.removeChild(newItem);
                    }
                }
            });

            //this button will permanantly delete the task so it will not come back
            deleteBtn.addEventListener('click', () => {
                if (dayItem.parentElement) {
                    dayItem.parentElement.removeChild(dayItem);
                }

                if (newItem.parentElement) {
                    newItem.parentElement.removeChild(newItem);
                }
            });

            
            
            newItem.appendChild(deleteBtn);

            eventBar.appendChild(newItem);

            menu.style.display = 'none';
            dateMenu.style.display = 'none';

        } else {
            alert('INVALID: Please Try Again');
        }
    });

    //this closes the add more menu without saving the new task
    cancelButton.addEventListener('click', () => {
        menu.style.display = 'none';
        dateMenu.style.display = 'none';
    });

    //this opens the date menu so the user can specify date details
    openDateBtn.addEventListener('click', () => {
        input.value = '';
        dateMenu.style.display = 'block';
    });
});
