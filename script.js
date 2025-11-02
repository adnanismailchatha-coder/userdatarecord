document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Select the necessary DOM elements
    const form = document.querySelector('#userDataForm');
    const tableBody = document.querySelector('#userTable tbody');
    const tableHead = document.querySelector('#userTable thead');
    const deleteLastBtn = document.querySelector('#deleteLastBtn');
    const clearTableBtn = document.querySelector('#clearTableBtn');

    // -------------------------------------------------------------------
    // A. FORM SUBMISSION LOGIC (Add New Record)
    // -------------------------------------------------------------------
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get the values. 
        const name = document.querySelector('#name').value;
        const email = document.querySelector('#email').value;
        const phone = document.querySelector('#phone').value; // Using lowercase '#phone'

        if (!name || !email || !phone) {
            alert("Please fill out all fields before submitting.");
            return;
        }

        const newRow = document.createElement('tr');

        // Helper function to create and append cells (<td>)
        function createAndAppendCell(content) {
            const cell = document.createElement('td');
            cell.textContent = content; 
            newRow.appendChild(cell);
        }

        createAndAppendCell(name);
        createAndAppendCell(email);
        createAndAppendCell(phone);

        tableBody.appendChild(newRow);

        if (tableHead.style.display === 'none') {
            tableHead.style.display = 'table-header-group';
        }
        
        form.reset();
    });

    // -------------------------------------------------------------------
    // B. DELETE LAST RECORD LOGIC (Guaranteed to only remove the last row)
    // -------------------------------------------------------------------
    deleteLastBtn.addEventListener('click', function() {
        
        // Use lastElementChild for the fastest and most direct selection of the last row
        const lastRow = tableBody.lastElementChild;
        
        // 1. Check if an element exists
        if (lastRow) {
            // 2. Remove ONLY that last element
            tableBody.removeChild(lastRow);
            
            console.log("Removed the last row successfully.");

            // 3. Hide header if table is now empty
            if (tableBody.children.length === 0) {
                tableHead.style.display = 'none';
            }

        } else {
            alert('The table is already empty!');
        }
    });


    // -------------------------------------------------------------------
    // C. CLEAR ENTIRE TABLE LOGIC (Remains the same)
    // -------------------------------------------------------------------
    clearTableBtn.addEventListener('click', function() {
        if (confirm("Are you sure you want to clear ALL data from the table?")) {
            // Clears all child elements from the table body
            tableBody.innerHTML = ''; 
            
            // Hide the header
            tableHead.style.display = 'none';
        }
    });

});