const audios = document.querySelectorAll("audio");

audios.forEach((audio, index) => {

    // Pause others when one plays
    audio.addEventListener("play", () => {
        audios.forEach(otherAudio => {
            if (otherAudio !== audio) {
                otherAudio.pause();
            }
        });
    });

    // Play next song when current ends
    audio.addEventListener("ended", () => {
        let nextAudio = audios[index + 1];

        if (nextAudio) {
            nextAudio.play();
        }
    });

});

