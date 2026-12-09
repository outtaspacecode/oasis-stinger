export async function getAsJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return await response.json();
}

export async function getAsText(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return await response.text();
}

export async function loadHeaderFooter() {
  let header = `
    <header>
      <strong>An error occurred loading the header and footer.</strong>
      <nav>
        <a href="/">Home</a>
      </nav>
    </header>
  `;
  try {
    header = await getAsText('/partials/header.html');
  } catch (error) {
    console.error(error);
  }

  document.body.insertAdjacentHTML('afterbegin', header);
}
