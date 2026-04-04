const jokeDisplay = document.getElementById('joke-display');
const jokeBtn = document.getElementById('joke-btn');

// The API URL (Filtering for 'Programming' jokes that are 'Safe')
const url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single";

async function getJoke() {
    try {
        jokeDisplay.textContent = "Searching for something funny...";
        
        const response = await fetch(url);
        const data = await response.json();

        // Update the UI with the joke
        if (data.joke) {
            jokeDisplay.textContent = data.joke;
        } else {
            // Some jokes come in "setup" and "delivery" format
            jokeDisplay.textContent = `${data.setup} ... ${data.delivery}`;
        }
    } catch (error) {
        jokeDisplay.textContent = "Oops! My funny bone is broken. Try again.";
        console.error("Error fetching joke:", error);
    }
}

// Event Listener
jokeBtn.addEventListener('click', getJoke);