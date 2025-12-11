// wait until the dom content is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // get all the references to the DOM elements
    const entryList = document.getElementById("entry-list");
    const totalIncome = document.getElementById("total-income");
    const totalExpenses = document.getElementById("total-expenses");
    const netBalance = document.getElementById("net-balance");

    const addEntryButton = document.getElementById("add-entry");
    const updateEntryButton = document.getElementById("update-entry");
    const resetEntry = document.getElementById("reset-entry");

    const descriptionInput = document.getElementById("description");
    const amountInput = document.getElementById("amount");
    const typeSelect = document.getElementById("type");

    const filterRadios = document.querySelectorAll('input[name="filter"]');

    // load the entries from local storage or initialize as an empty array
    let entries = JSON.parse(localStorage.getItem('entries')) || [];

    let editingIndex = -1; // index of the entry being edited

    // function to calculate and update totals
    const calculateTotals = () => {
        let income = 0;
        let expenses = 0;

        entries.forEach(entry => {
            if (entry.type === 'income') {
                income += parseFloat(entry.amount);
            } else {
                expenses += parseFloat(entry.amount);
            }
        });

        totalIncome.textContent = income.toFixed(2);
        totalExpenses.textContent = expenses.toFixed(2);
        netBalance.textContent = (income - expenses).toFixed(2);
    };

    // function to render entries based on the filter
    const renderEntries = (filter = 'all') => {
        entryList.innerHTML = ''; // clearing the existing list

        entries
            .filter(entry => filter === 'all' || entry.type === filter)
            .forEach((entry, index) => {

                const li = document.createElement('li');

                li.innerHTML = `
                    ${entry.description} - ₹${entry.amount} (${entry.type})
                    <button onclick="editEntry(${index})">Edit</button>
                    <button onclick="deleteEntry(${index})">Delete</button>
                `;

                entryList.appendChild(li);
            });

        calculateTotals();
    };

    // function to add or update entry
    const addEntry = () => {
        const description = descriptionInput.value.trim();
        const amount = parseFloat(amountInput.value);
        const type = typeSelect.value;

        // validate input fields
        if (description && !isNaN(amount) && amount > 0) {
            if (editingIndex > -1) {
                // update existing entry
                entries[editingIndex] = { description, amount, type };
                editingIndex = -1;

                addEntryButton.style.display = "inline";
                updateEntryButton.style.display = "none";
            } else {
                // add new entry
                entries.push({ description, amount, type });
            }

            // save to localStorage
            localStorage.setItem('entries', JSON.stringify(entries));

            // clear input fields
            descriptionInput.value = '';
            amountInput.value = '';
            typeSelect.value = 'income';

            // render updated list
            renderEntries();
        }
    };

    // function to edit an entry
    window.editEntry = (index) => {
        const entry = entries[index];

        descriptionInput.value = entry.description;
        amountInput.value = entry.amount;
        typeSelect.value = entry.type;

        editingIndex = index;
        
        addEntryButton.style.display = "none";
        updateEntryButton.style.display = "inline";
    };

    // function to delete the entry
    window.deleteEntry = (index) => {
        entries.splice(index, 1);  // remove the entry
        localStorage.setItem('entries', JSON.stringify(entries));
        renderEntries();
    };

    // event listener for the "add entry" button
    addEntryButton.addEventListener('click', addEntry);

    // event listener for "update entry" button
    updateEntryButton.addEventListener('click', addEntry);

    // event listeners for filter changes
    filterRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            renderEntries(radio.value);
        });
    });

    // initial rendering of the entries
    renderEntries();

});
