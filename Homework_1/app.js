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
const cardElement = document.querySelector('.profile-card');
const cardPosition = document.querySelector('#card-position');
const profileName = document.querySelector('#profile-name');
const profileCity = document.querySelector('#profile-city');
const profileBio = document.querySelector('#profile-bio');
const emptyDeck = document.querySelector('#empty-deck');
const swipeButtons = document.querySelectorAll('[data-direction]');

function renderCard(card, position, total) {
  cardElement.dataset.cardId = card.id;
  cardPosition.textContent = `Thẻ ${position} / ${total}`;
  profileName.textContent = card.name;
  profileCity.textContent = card.city;
  profileBio.textContent = card.bio;
}

function renderDeck() {
  const currentCard = cardQueue[0];
  const isEmpty = cardQueue.length === 0;
  cardElement.hidden = isEmpty;
  emptyDeck.hidden = !isEmpty;
  swipeButtons.forEach((button) => {
    button.disabled = isEmpty;
  });

  if (currentCard) {
    const position = cards.length - cardQueue.length + 1;
    renderCard(currentCard, position, cards.length);
  }
}

function swipeCard(direction) {
  if ((direction !== 'left' && direction !== 'right') || cardQueue.length === 0) {
    return null;
  }

  const card = cardQueue.shift();
  renderDeck();
  return { card, direction };
}

swipeButtons.forEach((button) => {
  button.addEventListener('click', () => swipeCard(button.dataset.direction));
});

renderDeck();
