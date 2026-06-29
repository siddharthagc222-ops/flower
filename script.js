async function loadContent() {
  try {
    const res = await fetch('content.json', { cache: 'no-store' });
    const data = await res.json();

    document.getElementById('eyebrow').textContent = data.eyebrow;
    document.getElementById('headline').textContent = data.headline;
    document.getElementById('subheadline').textContent = data.subheadline;
    document.getElementById('footerText').textContent = data.footerText;

    if (data.previewImage) {
      document.getElementById('flowerImage').src = data.previewImage;
    }
  } catch (err) {
    console.error('Failed to load content:', err);
  }
}

document.getElementById('giftForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const recipient = document.getElementById('recipient').value.trim() || 'someone special';
  const message = document.getElementById('message').value.trim() || 'Sending you flowers and love.';
  document.getElementById('result').textContent = `Preview ready for ${recipient}: "${message}"`;
});

loadContent();