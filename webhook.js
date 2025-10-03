const readline = require('readline');
const fetch = require('node-fetch'); // This is the module that needs to be installed.

// --- Configuration ---
// Make sure to replace this placeholder with your actual Discord webhook URL.
const WEBHOOK_URL = 'https://discord.com/api/webhooks/1423489383062966434/a_ewJ35OIXqmtTFSnom-IjUhdKgU3UYoP2rNil1_ypBDQikzE7D2GYH4S7uW5xs6ULdg';
const COMMAND_WORD = 'say';

// Create a command-line interface for reading user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
});

console.log('Webhook script is running. Type "say <message>" to send a message.');
rl.prompt();

rl.on('line', (line) => {
    // Split the input into a command and the rest of the message
    const [command, ...messageParts] = line.trim().split(' ');
    const inputCommand = command.toUpperCase();
    const inputMessage = messageParts.join(' ');

    if (inputCommand === COMMAND_WORD && inputMessage) {
        sendMessageToDiscord(inputMessage);
    } else if (inputCommand === COMMAND_WORD && !inputMessage) {
        console.log('Error: "EXAMPLE" command requires a message. Example: EXAMPLE "Hello from my script!"');
    } else {
        console.log(`Command not recognized: "${line.trim()}"`);
    }

    rl.prompt();
});

rl.on('close', () => {
    console.log('Exiting webhook script.');
    process.exit(0);
});

/**
 * Sends a message to the Discord webhook.
 * @param {string} content The message content to send.
 */
async function sendMessageToDiscord(content) {
    try {
        const payload = {
            content: content
        };

        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (response.ok) {
            console.log('Message successfully sent to Discord!');
        } else {
            const errorText = await response.text();
            console.error(`Error sending message: ${response.status} ${response.statusText}`);
            console.error(`Discord API response: ${errorText}`);
        }
    } catch (error) {
        console.error('Failed to send message:', error);
    }
}
