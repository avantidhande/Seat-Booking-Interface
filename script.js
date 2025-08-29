document.addEventListener('DOMContentLoaded', () => {
    const matrixInput = document.getElementById('matrix-input');
    const blockedInput = document.getElementById('blocked-input');
    const generateBtn = document.getElementById('generate-btn');
    const seatGridContainer = document.getElementById('seat-grid-container');
    const bookedCountDisplay = document.getElementById('booked-count');
    const messageBox = document.getElementById('message-box');

    let bookedSeatsCount = 0;
    let totalSeats = 0;

    const showMessage = (message, isError = false) => {
        messageBox.textContent = message;
        messageBox.style.display = 'block';
        messageBox.style.backgroundColor = isError ? '#ff5555' : '#4CAF50';
        setTimeout(() => {
            messageBox.style.display = 'none';
        }, 3000);
    };

    generateBtn.addEventListener('click', (e) => {
        e.preventDefault();
        generateSeatGrid();
    });

    const generateSeatGrid = () => {
        const matrixValue = matrixInput.value;
        const blockedValue = parseInt(blockedInput.value);

        const matrixRegex = /^(\d+)\*(\d+)$/;
        const match = matrixValue.match(matrixRegex);
        if (!match) {
            showMessage('Invalid matrix format. Please use "rows*columns" (e.g., 5*3).', true);
            return;
        }

        const rows = parseInt(match[1]);
        const cols = parseInt(match[2]);
        totalSeats = rows * cols;

        if (isNaN(blockedValue) || blockedValue < 0 || blockedValue > totalSeats) {
            showMessage(`Invalid blocked seat count. Must be a number between 0 and ${totalSeats}.`, true);
            return;
        }
// reset seat count 
        bookedSeatsCount = 0;
        bookedCountDisplay.textContent = `Total Booked Seats: 0`;
        seatGridContainer.innerHTML = '';
        seatGridContainer.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

        const blockedIndices = new Set();
        while (blockedIndices.size < blockedValue) {
            const randomIndex = Math.floor(Math.random() * totalSeats);
            blockedIndices.add(randomIndex);
        }

        for (let i = 0; i < totalSeats; i++) {
            const seat = document.createElement('div');
            seat.classList.add('seat', 'seat-available');
            seat.dataset.index = i;

            if (blockedIndices.has(i)) {
                seat.classList.remove('seat-available');
                seat.classList.add('seat-blocked');
                seat.textContent = 'X';
            }

            seatGridContainer.appendChild(seat);
        }

        showMessage('Seat grid generated successfully!', false);
    };

    seatGridContainer.addEventListener('click', (e) => {
        const seat = e.target.closest('.seat');
        if (!seat) return;

        if (!seat.classList.contains('seat-blocked')) {
            if (seat.classList.contains('seat-available')) {
                seat.classList.remove('seat-available');
                seat.classList.add('seat-booked');
                bookedSeatsCount++;
            } else if (seat.classList.contains('seat-booked')) {
                seat.classList.remove('seat-booked');
                seat.classList.add('seat-available');
                bookedSeatsCount--;
            }
            bookedCountDisplay.textContent = `Total Booked Seats: ${bookedSeatsCount}`;
        }
    });
});
