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

const cardElement = document.querySelector('.profile-card');
const cardPosition = document.querySelector('#card-position');
const profileName = document.querySelector('#profile-name');
const profileCity = document.querySelector('#profile-city');
const profileBio = document.querySelector('#profile-bio');

function renderCard(card, position, total) {
  cardElement.dataset.cardId = card.id;
  cardPosition.textContent = `Thẻ ${position} / ${total}`;
  profileName.textContent = card.name;
  profileCity.textContent = card.city;
  profileBio.textContent = card.bio;
  cardElement.hidden = false;
}

renderCard(cards[0], 1, cards.length);
