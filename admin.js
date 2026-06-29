const form = document.getElementById('adminForm');
const statusBox = document.getElementById('status');

async function loadCurrent() {
  const res = await fetch('content.json', { cache: 'no-store' });
  const data = await res.json();

  document.getElementById('eyebrowInput').value = data.eyebrow || '';
  document.getElementById('headlineInput').value = data.headline || '';
  document.getElementById('subheadlineInput').value = data.subheadline || '';
  document.getElementById('footerTextInput').value = data.footerText || '';
  document.getElementById('previewImageInput').value = data.previewImage || '';

  statusBox.textContent = 'Current content loaded.';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const updated = {
    eyebrow: document.getElementById('eyebrowInput').value,
    headline: document.getElementById('headlineInput').value,
    subheadline: document.getElementById('subheadlineInput').value,
    footerText: document.getElementById('footerTextInput').value,
    previewImage: document.getElementById('previewImageInput').value
  };

  statusBox.textContent = JSON.stringify(updated, null, 2);
  alert('In a real deployment, this data should be sent to your backend and saved securely.');
});

document.getElementById('loadBtn').addEventListener('click', loadCurrent);
loadCurrent();