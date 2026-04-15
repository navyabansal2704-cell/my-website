function newTip() {
    let tips = [
        "Start with a smile 😊",
        "Maintain eye contact 👀",
        "Listen more than you speak 👂",
        "Be confident 💪"
    ];

    let random = Math.floor(Math.random() * tips.length);
    document.getElementById("tip").innerText = tips[random];
}

function newTopic() {
    let topics = [
        "Talk about your favorite movie",
        "Describe your best friend",
        "Your dream career",
        "Your favorite holiday"
    ];

    let random = Math.floor(Math.random() * topics.length);
    document.getElementById("topic").innerText = topics[random];
}