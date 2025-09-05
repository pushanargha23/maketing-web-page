document.addEventListener("DOMContentLoaded", function() {
    const audio = document.getElementById('photo-audio');
    const icon = document.getElementById('audio-icon');

    icon.addEventListener('click', function() {
        if (audio.paused) {
            audio.play();
            icon.classList.remove('fa-wave-square');
            icon.classList.add('fa-volume-up');
            icon.style.color = "#27ae60"; // green while playing
        } else {
            audio.pause();
            icon.classList.remove('fa-volume-up');
            icon.classList.add('fa-wave-square');
            icon.style.color = "#0272f3"; // blue while paused
        }
    });

    // Optional: change icon if audio ends
    audio.addEventListener('ended', function() {
        icon.classList.remove('fa-volume-up');
        icon.classList.add('fa-wave-square');
        icon.style.color = "#0272f3";
    });
});