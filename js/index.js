import { loadHeaderFooter, getAsJson } from './util.js';

loadHeaderFooter();

let images = {
  id: 'PIA18033',
  name: 'Earth',
  date: '2012-01-30',
  center: 'JPL',
  keyword: 'Blue Marble',
};
try {
  images = await getAsJson('/images.json');
} catch (error) {
  console.error(error);
}

const id = images[Math.floor(Math.random() * images.length)].id;
const src = `https://images-assets.nasa.gov/image/${id}/${id}~small.jpg`;

document.querySelector('img').src = src;
