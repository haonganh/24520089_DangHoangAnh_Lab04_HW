const cards = [
  {
    id: 'linh',
    name: 'Linh',
    city: 'Đà Lạt',
    bio: 'Mình thích ghé tiệm sách cũ vào cuối tuần. Gần đây bạn đọc cuốn gì hay?',
  },
  {
    id: 'minh',
    name: 'Minh',
    city: 'Đà Nẵng',
    bio: 'Mình thường chạy bộ dọc bờ biển vào sáng sớm. Cuối tuần bạn thích làm gì?',
  },
  {
    id: 'an',
    name: 'An',
    city: 'TP. Hồ Chí Minh',
    bio: 'Mình đang học làm gốm. Món đầu tiên mình làm là một chiếc cốc hơi méo.',
  },
];

const cardQueue = [...cards];
const undoStack = [];
const cardElement = document.querySelector('.profile-card');
const cardPosition = document.querySelector('#card-position');
const profileName = document.querySelector('#profile-name');
const profileCity = document.querySelector('#profile-city');
const profileBio = document.querySelector('#profile-bio');
const emptyDeck = document.querySelector('#empty-deck');
const swipeButtons = document.querySelectorAll('[data-direction]');
const undoButton = document.querySelector('#undo-swipe');
const scoreDisplay = document.querySelector('#score');
const loadStatus = document.querySelector('#load-status');
const retryLoad = document.querySelector('#retry-load');
const saveStatus = document.querySelector('#save-status');
const retrySave = document.querySelector('#retry-save');
const swipeThreshold = 60;
let activeGesture = null;
let deckReady = false;
let sessionId;
let pendingSave = null;
let saving = false;
let loading = false;

window.addEventListener('beforeunload', (event) => {
  if (saving || pendingSave) {
    event.preventDefault();
    event.returnValue = true;
  }
});

function renderCard(card, position, total) {
  cardElement.dataset.cardId = card.id;
  cardPosition.textContent = `Thẻ ${position} / ${total}`;
  profileName.textContent = card.name;
  profileCity.textContent = card.city;
  profileBio.textContent = card.bio;
}

function calculateScore(swipes) {
  return swipes.reduce((score, { direction }) => score + (direction === 'right' ? 2 : -1), 0);
}

function renderDeck() {
  activeGesture = null;
  const currentCard = cardQueue[0];
  const isEmpty = cardQueue.length === 0;
  cardElement.hidden = isEmpty;
  emptyDeck.hidden = !isEmpty;
  swipeButtons.forEach((button) => {
    button.disabled = isEmpty;
  });
  undoButton.disabled = undoStack.length === 0;
  scoreDisplay.textContent = `Điểm: ${calculateScore(undoStack)}`;

  if (currentCard) {
    const position = cards.length - cardQueue.length + 1;
    renderCard(currentCard, position, cards.length);
  }
}

function swipeCard(direction) {
  if (!deckReady || (direction !== 'left' && direction !== 'right') || cardQueue.length === 0) {
    return null;
  }

  const card = cardQueue.shift();
  const swipe = { card, direction };
  undoStack.push(swipe);
  renderDeck();
  saveProgress();
  return swipe;
}

function undoSwipe() {
  if (!deckReady) {
    return;
  }
  const swipe = undoStack.pop();
  if (!swipe) {
    return;
  }

  cardQueue.unshift(swipe.card);
  renderDeck();
  saveProgress();
}

function saveProgress() {
  pendingSave = {
    queue: cardQueue.map((card) => card.id),
    undoStack: undoStack.map(({ card, direction }) => ({ cardId: card.id, direction })),
  };
  flushSaves();
}

async function flushSaves() {
  if (saving || !pendingSave) return;
  saving = true;
  retrySave.hidden = true;
  saveStatus.textContent = 'Đang lưu tiến độ…';

  while (pendingSave) {
    const snapshot = pendingSave;
    pendingSave = null;
    try {
      const response = await fetch(`/api/progress/${encodeURIComponent(sessionId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
      });
      if (!response.ok) throw new Error('Save failed');
    } catch {
      pendingSave = pendingSave ?? snapshot;
      saveStatus.textContent = 'Không thể lưu tiến độ. Hãy kiểm tra kết nối và thử lại.';
      retrySave.hidden = false;
      saving = false;
      return;
    }
  }
  saveStatus.textContent = 'Đã lưu tiến độ.';
  saving = false;
}

retrySave.addEventListener('click', flushSaves);

swipeButtons.forEach((button) => {
  button.addEventListener('click', () => swipeCard(button.dataset.direction));
});
undoButton.addEventListener('click', undoSwipe);

cardElement.addEventListener('pointerdown', (event) => {
  if (!deckReady || !event.isPrimary || event.button !== 0 || activeGesture || cardQueue.length === 0) {
    return;
  }

  cardElement.setPointerCapture(event.pointerId);
  activeGesture = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
});

cardElement.addEventListener('pointerup', (event) => {
  if (activeGesture?.pointerId !== event.pointerId) {
    return;
  }

  const horizontal = event.clientX - activeGesture.x;
  const vertical = event.clientY - activeGesture.y;
  activeGesture = null;

  if (Math.abs(horizontal) >= swipeThreshold && Math.abs(horizontal) > Math.abs(vertical)) {
    swipeCard(horizontal < 0 ? 'left' : 'right');
  }
});

function cancelGesture(event) {
  if (activeGesture?.pointerId === event.pointerId) {
    activeGesture = null;
  }
}

cardElement.addEventListener('pointercancel', cancelGesture);
cardElement.addEventListener('lostpointercapture', cancelGesture);

const swipeKeys = new Map([
  ['ArrowLeft', 'left'],
  ['ArrowRight', 'right'],
]);

document.addEventListener('keydown', (event) => {
  const direction = swipeKeys.get(event.key);
  if (!direction || event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select'))) {
    return;
  }

  if (!deckReady || cardQueue.length === 0) {
    return;
  }

  event.preventDefault();
  if (!event.repeat) {
    swipeCard(direction);
  }
});

async function loadProgress() {
  if (loading) return;
  loading = true;
  retryLoad.hidden = true;
  loadStatus.textContent = 'Đang tải tiến độ…';
  try {
    sessionId = localStorage.getItem('homework1-session-id');
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem('homework1-session-id', sessionId);
    }
    const response = await fetch(`/api/progress/${encodeURIComponent(sessionId)}`);
    if (response.status !== 404) {
      if (!response.ok) throw new Error('Could not load progress');
      const progress = await response.json();
      if (!Array.isArray(progress.queue) || !Array.isArray(progress.undoStack)) throw new Error('Invalid progress');
      const byId = new Map(cards.map((card) => [card.id, card]));
      const ids = [...progress.queue, ...progress.undoStack.map((swipe) => swipe?.cardId)];
      if (ids.length !== cards.length || new Set(ids).size !== cards.length ||
          ids.some((id) => !byId.has(id)) ||
          progress.undoStack.some((swipe) => !['left', 'right'].includes(swipe.direction))) {
        throw new Error('Invalid progress');
      }
      cardQueue.splice(0, cardQueue.length, ...progress.queue.map((id) => byId.get(id)));
      undoStack.splice(0, undoStack.length, ...progress.undoStack.map((swipe) => ({
        card: byId.get(swipe.cardId), direction: swipe.direction,
      })));
    }
    deckReady = true;
    loadStatus.textContent = '';
    renderDeck();
  } catch {
    loadStatus.textContent = 'Không thể tải tiến độ. Hãy kiểm tra kết nối và thử lại.';
    retryLoad.hidden = false;
  } finally {
    loading = false;
  }
}

retryLoad.addEventListener('click', loadProgress);
loadProgress();
