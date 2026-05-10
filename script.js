// Add event listener to play video on hover
const video = document.querySelector('video');
video.addEventListener('mouseover', () => {
    video.play();
});
video.addEventListener('mouseout', () => {
    video.pause();
});