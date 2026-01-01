// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Get references to HTML elements
    const button = document.getElementById('magicButton');
    const output = document.getElementById('output');
    const colorPicker = document.getElementById('colorPicker');
    const heading = document.querySelector('h1');

    // Color picker event listener - changes heading color
    colorPicker.addEventListener('input', function() {
        heading.style.color = colorPicker.value;
        button.style.background = colorPicker.value;
    });
    
    // Array of AI-powered messages
    const messages = [
        "🤖 AI says: You're doing great!",
        "🌟 AI prediction: You'll be a great developer!",
        "💡 AI insight: Every expert was once a beginner.",
        "🚀 AI encouragement: Keep coding, keep learning!",
        "✨ AI wisdom: The best code is written one line at a time."
    ];
    
    // Add click event listener to button
    button.addEventListener('click', function() {
        // Pick a random message
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // Display the message
        output.textContent = randomMessage;
        output.classList.add('show');
        
        // Log to console
        console.log('Button clicked! Message:', randomMess