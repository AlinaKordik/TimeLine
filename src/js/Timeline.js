import getCurrentPosition from './geolocation';
import parseCoordinates from './coordinates';

export default class Timeline {
  constructor() {
    this.timelineEl = document.getElementById('timeline');
    this.postForm = document.getElementById('post-form');
    this.postInput = document.getElementById('post-input');

    this.coordsModal = document.getElementById('coords-modal');
    this.coordsForm = document.getElementById('coords-form');
    this.coordsInput = document.getElementById('coords-input');
    this.coordsError = document.getElementById('coords-error');
    this.coordsCancel = document.getElementById('coords-cancel');

    this.pendingCoordsResolve = null;
  }

  init() {
    this.postForm.addEventListener('submit', (e) => this.handleTextSubmit(e));
    this.coordsForm.addEventListener('submit', (e) => this.handleManualCoordsSubmit(e));
    this.coordsCancel.addEventListener('click', () => this.closeCoordsModal(null));
  }

  async resolveCoords() {
    try {
      return await getCurrentPosition();
    } catch (err) {
      return this.requestManualCoords();
    }
  }

  requestManualCoords() {
    this.coordsInput.value = '';
    this.coordsError.classList.add('hidden');
    this.coordsModal.classList.remove('hidden');
    this.coordsInput.focus();

    return new Promise((resolve) => {
      this.pendingCoordsResolve = resolve;
    });
  }

  handleManualCoordsSubmit(e) {
    e.preventDefault();
    try {
      const coords = parseCoordinates(this.coordsInput.value);
      this.closeCoordsModal(coords);
    } catch (err) {
      this.coordsError.textContent = err.message;
      this.coordsError.classList.remove('hidden');
    }
  }

  closeCoordsModal(result) {
    this.coordsModal.classList.add('hidden');
    if (this.pendingCoordsResolve) {
      this.pendingCoordsResolve(result);
      this.pendingCoordsResolve = null;
    }
  }

  async handleTextSubmit(e) {
    e.preventDefault();
    const text = this.postInput.value.trim();
    if (!text) return;

    const coords = await this.resolveCoords();
    if (!coords) return;

    this.addPost({ content: text, coords });
    this.postInput.value = '';
  }

  formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
  }

  addPost({ content, coords }) {
    const postEl = document.createElement('article');
    postEl.className = 'post';

    const headerEl = document.createElement('div');
    headerEl.className = 'post-header';
    headerEl.textContent = this.formatDate(new Date());

    const contentEl = document.createElement('div');
    contentEl.className = 'post-content';
    contentEl.textContent = content;

    const footerEl = document.createElement('div');
    footerEl.className = 'post-footer';
    footerEl.textContent = `[${coords.latitude}, ${coords.longitude}] 👁`;

    postEl.append(headerEl, contentEl, footerEl);
    this.timelineEl.prepend(postEl);
  }
}
