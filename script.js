// script.js
function handleSubmit() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const age = document.getElementById('age').value;
    
    if (name && phone && age) {
        const output = document.getElementById('output');
        output.style.display = 'block';
        output.innerHTML = `
            <strong>Submitted Information:</strong><br>
            Name: ${name}<br>
            Phone: ${phone}<br>
            Age: ${age}
        `;
        
        // Clear form
        document.getElementById('name').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('age').value = '';
    } else {
        alert('Please fill in all fields');
    }
}