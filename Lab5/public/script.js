const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

const artistSubmitBtn = document.getElementById("artistSubmit");
const songSubmitBtn = document.getElementById("songSubmit");

module.exports = eventEmitter;

artistSubmitBtn.addEventListener("click", => {
    eventEmitter.emit('artistSubmit');
});

songSubmitBtn.addEventListener("click", () => {
    eventEmitter.emit('songSubmit');
});
