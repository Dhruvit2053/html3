 // Show welcome popup on window load
 window.onload = function() {
    const popup = document.getElementById('welcome-popup');
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 3000);
};

// Korean celebrity image URLs using Unsplash image queries
const images = [
    'https://preview.redd.it/4mpiizrw5m851.jpg?width=640&crop=smart&auto=webp&s=a720071a519dd9c77819ba00c4f43a6026862a81',
    'https://www.thestatesman.com/wp-content/uploads/2024/08/blackpink-jennie-jpg.webp',
    'https://rollingstoneindia.com/wp-content/uploads/2022/09/Kim-Soo-hyun_cover-image.jpg',
    'https://newsimg.koreatimes.co.kr/2025/01/09/d78a2e0b-7709-440a-a328-0a7a66131580.jpg',
    'https://m.media-amazon.com/images/M/MV5BMWZiOWE5OGEtYmMzOS00MzRhLThhMjYtM2IyMDFiMmMyMjliXkEyXkFqcGc@._V1_.jpg',
    'https://www.thestatesman.com/wp-content/uploads/2024/07/Park-Seo-Joon-1024x683.webp',
    'https://media.wired.com/photos/59480ca906e77f34177fdf59/master/pass/jooho.jpg',
    'https://humenglish.com/wp-content/uploads/2025/01/zara-dar.jpg',
    'https://wallpapers.com/images/featured/mia-khalifa-7eqmr734xd960yam.jpg'
];

// Create floating images
images.forEach((src, index) => {
    const img = document.createElement('img');
    img.src = src;
    img.classList.add('floating-image');
    img.style.left = `${Math.random() * 70 + 10}%`;
    img.style.top = `${Math.random() * 70 + 10}%`;
    img.style.animationDelay = `${index * 0.5}s`;
    document.body.appendChild(img);

    img.onclick = () => showModal(src);
});

// Modal functionality to display full-size image
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeButton = document.querySelector('.close-button');

function showModal(src) {
    modal.style.display = 'flex';
    modalImg.src = src;
}

closeButton.onclick = function() {
    modal.style.display = 'none';
};

// Close modal when clicking outside the image
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};
// <![CDATA[  <-- For SVG support
if ('WebSocket' in window) {
(function () {
    function refreshCSS() {
        var sheets = [].slice.call(document.getElementsByTagName("link"));
        var head = document.getElementsByTagName("head")[0];
        for (var i = 0; i < sheets.length; ++i) {
            var elem = sheets[i];
            var parent = elem.parentElement || head;
            parent.removeChild(elem);
            var rel = elem.rel;
            if (elem.href && typeof rel != "string" || rel.length == 0 || rel.toLowerCase() == "stylesheet") {
                var url = elem.href.replace(/(&|\?)_cacheOverride=\d+/, '');
                elem.href = url + (url.indexOf('?') >= 0 ? '&' : '?') + '_cacheOverride=' + (new Date().valueOf());
            }
            parent.appendChild(elem);
        }
    }
    var protocol = window.location.protocol === 'http:' ? 'ws://' : 'wss://';
    var address = protocol + window.location.host + window.location.pathname + '/ws';
    var socket = new WebSocket(address);
    socket.onmessage = function (msg) {
        if (msg.data == 'reload') window.location.reload();
        else if (msg.data == 'refreshcss') refreshCSS();
    };
    if (sessionStorage && !sessionStorage.getItem('IsThisFirstTime_Log_From_LiveServer')) {
        console.log('Live reload enabled.');
        sessionStorage.setItem('IsThisFirstTime_Log_From_LiveServer', true);
    }
})();
}
else {
console.error('Upgrade your browser. This Browser is NOT supported WebSocket for Live-Reloading.');
}
// ]]>