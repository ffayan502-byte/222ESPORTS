function updateTournamentDates() {
    const today = new Date();
    // Format the date for better readability
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = today.toLocaleDateString('en-IN', options); // Example for Indian locale

    const duoDateElement = document.getElementById('duoDate');
    if (duoDateElement) {
        duoDateElement.innerHTML = `Date: ${formattedDate}`;
    }

    const soloDateElement = document.getElementById('soloDate');
    if (soloDateElement) {
        soloDateElement.innerHTML = `Date: ${formattedDate}`;
    }
}

// Update dates immediately on page load
updateTournamentDates();

// Set interval to update dates.
// For demonstration, it updates every 10 seconds.
// For a daily update, you would use: setInterval(updateTournamentDates, 24 * 60 * 60 * 1000);
setInterval(updateTournamentDates, 10 * 1000);
