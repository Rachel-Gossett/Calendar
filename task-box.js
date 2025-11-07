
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
            date.setDate(date.getMonth() + 1);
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

//Add new tasks menu
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.getElementById('addTasks-menu');
    const input = document.getElementById('tasks-input');
    const addButton = document.getElementById('add-task');
    const submitButton = document.getElementById('submitTask');
    const cancelButton = document.getElementById('cancelTask');
    const taskBar = document.querySelector('.tasks');

    //date buttons
    const dateMenu = document.getElementById('taskDate-menu'); 
    const openDateBtn = document.getElementById('openTaskDate'); 
    const dateInput = document.getElementById('taskDateBtn');
    const timeInput = document.getElementById('taskTime');
    const freqInput = document.getElementById('taskFrequency');

    
    
    //button that opens the input menu to input new tasks
    addButton.addEventListener('click', () => {
        input.value = '';
        dateInput.value = '';
        timeInput.value = '';
        freqInput.value = 'na';

        menu.style.display = 'block';
        dateMenu.style.display = 'none';
        input.focus();
    });

    
    //button that submits the tasks when input is detected
    submitButton.addEventListener('click',() => {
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

            newItem.className = 'task-item';

            const taskTitle = document.createElement('div');
            taskTitle.className = 'task-title';
            taskTitle.textContent = userInput;
            newItem.appendChild(taskTitle);

            // Clone the title for the calendar
            const taskTitleClone = taskTitle.cloneNode(true);
            dayItem.appendChild(taskTitleClone);

            const metaInfo = document.createElement('div');
            metaInfo.className = 'task-meta';

            
            

            const dayMeta = document.createElement('div');
            dayMeta.className = 'day-meta';

            const dateItem = dateInput.value;
            newItem.dataset.taskDate = dateItem;
            if (dateItem !== '') {
                const dateString = document.createElement('div');
                dateString.className = 'task-meta';
                dateString.textContent = dateItem;

                dayMeta.appendChild(dateString);
                metaInfo.appendChild(dateString);
                
            }

            const timeItem = timeInput.value;
            if (timeItem !== '') {
                const timeString = document.createElement('div');
                timeString.className = 'task-meta';
                timeString.textContent = timeItem;

                dayMeta.appendChild(timeString);
                metaInfo.appendChild(timeString);
            }

            const freqItem = freqInput.value;
            if (freqItem && freqItem !== 'na') {
                const freqString = document.createElement('div');
                freqString.className = 'task-meta';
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
                // Hide task temporarily
                newItem.style.display = 'none';

                // Get current task date stored in dataset
                let currentTaskDate = newItem.dataset.taskDate || dateInput.value;

                if (freqItem && freqItem !== 'na' && currentTaskDate) {
                    const nextDate = getNextDate(currentTaskDate, freqItem);

                    if (nextDate) {
                        // Update stored date on task element
                        newItem.dataset.taskDate = nextDate;

                        // Find calendar days for old and new dates
                        const oldCalendarDay = document.querySelector(`.date[data-date="${currentTaskDate}"]`);
                        const newCalendarDay = document.querySelector(`.date[data-date="${nextDate}"]`);

                        // Remove dayItem from old calendar day if it exists there
                        if (oldCalendarDay && oldCalendarDay.contains(dayItem)) {
                            oldCalendarDay.removeChild(dayItem);
                        }

                        // Append dayItem to new calendar day if it exists
                        if (newCalendarDay) {
                            newCalendarDay.appendChild(dayItem);
                        }

                        // Update displayed date text inside task meta info (dayMeta)
                        // Find the date div inside dayMeta (the first child with the date string)
                        const dateDivs = dayMeta.querySelectorAll('div.task-meta');
                        if (dateDivs.length > 0) {
                            // Usually the first meta div is the date — update it
                            dateDivs[0].textContent = nextDate;
                        }

                        // Show task immediately on new date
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
                // Remove the task from the calendar if it was added there
                if (dayItem.parentElement) {
                    dayItem.parentElement.removeChild(dayItem);
                }

                // Remove from the task list
                if (newItem.parentElement) {
                    newItem.parentElement.removeChild(newItem);
                }
            });

            
            newItem.appendChild(deleteBtn);

            taskBar.appendChild(newItem);

            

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






