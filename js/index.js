import { loadHeaderFooter, getAPOD } from './util.js';

loadHeaderFooter();

async function loadAPOD() {
  const data = await getAPOD();

  const media = document.getElementById('apod-media');
  const title = document.getElementById('apod-title');
  const id = document.getElementById('apod-id');
  const date = document.getElementById('apod-date');

  title.innerHTML = `${data.title}<span>&nearr;&#xfe0e;</span>`;
  title.href = data.permalink;
  id.textContent = `no. ${data.post_id}`;
  date.innerHTML = `&copy; Oasis TCG <span>${data.date}</span>`;

  const img = document.createElement('img');
  const src = data.hdurl.split('?')[0] + '?w=840&h=840&fit=clip';
  console.log(src);
  img.src = src;
  img.alt = data.title || 'NASA astronomy image';

  media.appendChild(img);
}

loadAPOD();
