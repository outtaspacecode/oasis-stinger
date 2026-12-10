import { loadHeaderFooter, getAPOD } from './util.js';

loadHeaderFooter();

async function loadAPOD() {
  const data = await getAPOD();

  const media = document.getElementById('apod-media');
  const title = document.getElementById('apod-title');
  const id = document.getElementById('apod-id');
  const date = document.getElementById('apod-date');

  title.innerHTML = `${data.title}<span>↗</span>`;
  title.href = data.permalink;
  id.textContent = `no. ${data.post_id}`;
  date.innerHTML = `Oasis <span>${data.date}</span>`;

  if (data.media_type === 'image') {
    const img = document.createElement('img');

    img.src = data.hdurl || data.url;
    img.alt = data.title || 'NASA astronomy image';

    media.appendChild(img);
  } else if (data.media_type === 'video') {
    const parser = new DOMParser();

    const doc = parser.parseFromString(data.basic_html || '', 'text/html');

    const videoEl = doc.querySelector('video');

    const videoUrl =
      videoEl?.querySelector('source')?.getAttribute('src') ||
      videoEl?.getAttribute('src');

    const video = document.createElement('video');

    video.src = new URL(videoUrl, data.url).href;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;

    media.appendChild(video);
    video.play();
  }
}

loadAPOD();
