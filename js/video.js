document.addEventListener("DOMContentLoaded", function() {
    var videos = [
        { 
            src: 'https://www.youtube.com/embed/eg9iSgMAJZc?si=HdPwmIBtciWoEMfD',
            title: 'Video Title 1',
            thumbnail: 'https://img.youtube.com/vi/eg9iSgMAJZc/default.jpg'
        },
        { 
            src: 'https://www.youtube.com/embed/2NR4GFHwYSk?si=nabPUgSZdr0cl-TI',
            title: 'Video Title 2',
            thumbnail: 'https://img.youtube.com/vi/2NR4GFHwYSk/default.jpg'
        },
        { 
            src: 'https://www.youtube.com/embed/5ZkMbLkGims?si=5Pc4v0Cg_50xxber',
            title: 'Video Title 3',
            thumbnail: 'https://img.youtube.com/vi/5ZkMbLkGims/default.jpg'
        },
        { 
            src: 'https://www.youtube.com/embed/eg9iSgMAJZc?si=HdPwmIBtciWoEMfD',
            title: 'Video Title 4',
            thumbnail: 'https://img.youtube.com/vi/eg9iSgMAJZc/default.jpg'
        },
        { 
            src: 'https://www.youtube.com/embed/eg9iSgMAJZc?si=HdPwmIBtciWoEMfD',
            title: 'Video Title 5',
            thumbnail: 'https://img.youtube.com/vi/eg9iSgMAJZc/default.jpg'
        },
        { 
            src: 'https://www.youtube.com/embed/eg9iSgMAJZc?si=HdPwmIBtciWoEMfD',
            title: 'Video Title 6',
            thumbnail: 'https://img.youtube.com/vi/eg9iSgMAJZc/default.jpg'
        },
        { 
            src: 'https://www.youtube.com/embed/eg9iSgMAJZc?si=HdPwmIBtciWoEMfD',
            title: 'Video Title 7',
            thumbnail: 'https://img.youtube.com/vi/eg9iSgMAJZc/default.jpg'
        }
    ];

    var videoList = document.getElementById('videoList');
    var mainFrame = document.getElementById('mainFrame');
    var titleElement = document.querySelector('#mainVideo h2');

    function shuffleVideos() {
        for (var i = videos.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            [videos[i], videos[j]] = [videos[j], videos[i]];
        }
        renderVideos();
    }

    function renderVideos() {
        videoList.innerHTML = '';
        videos.forEach(function(video) {
            var videoContainer = document.createElement('div');
            videoContainer.className = 'video-container';

            var videoFrame = document.createElement('div');
            videoFrame.src = video.src;
            videoFrame.title = video.title;
            videoFrame.frameBorder = 0;
            videoFrame.allowFullscreen = true;

            var videoThumbnail = document.createElement('img');
            videoThumbnail.src = video.thumbnail;
            videoThumbnail.alt = video.title;

            var videoTitle = document.createElement('h3');
            videoTitle.textContent = video.title;

            videoContainer.addEventListener('click', function() {
                changeVideo(video.src, video.title);
            });

            videoContainer.appendChild(videoThumbnail);
            videoContainer.appendChild(videoTitle);
            videoContainer.appendChild(videoFrame);

            videoList.appendChild(videoContainer);
        });
    }

    renderVideos();

    function changeVideo(videoSrc, videoTitle) {
        mainFrame.src = videoSrc;
        titleElement.textContent = videoTitle;
    }

    // Set initial video title to the first video title
    titleElement.textContent = videos[0].title;

    // Add click event listener to the video list container
    videoList.addEventListener('click', function(event) {
        // Check if the click is on a video container or its children
        var videoContainer = event.target.closest('.video-container');
        if (videoContainer) {
            shuffleVideos();
        }
    });
});
