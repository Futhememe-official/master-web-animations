import gsap from 'gsap'
class App {
    constructor() {

        this.DOM = {
            $projects: document.querySelectorAll('.lookbook__each'),
            $projects_video: document.querySelectorAll('.lookbook__video video')
        }

        this.applyHasVideo()
    }

    applyHasVideo() {
        this.DOM.$projects_video.forEach((video) => {
            const liWithVideo = video.closest('li')
            liWithVideo.classList.add('has-video')
            liWithVideo.addEventListener('mouseenter', () => {
                video.play()
            })
            liWithVideo.addEventListener('mouseleave', () => {
                video.pause()
            })
        })
    }
}


new App();