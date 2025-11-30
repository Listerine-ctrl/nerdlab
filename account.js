// Get elements
const profilePicture = document.getElementById('profilePicture');
const profileName = document.getElementById('profileName');
const avatarPopup = document.getElementById('avatarPopup');
const avatars = document.querySelectorAll('.avatar');

// Load current logged-in user
const currentUsername = localStorage.getItem('currentUser');
let currentUser = JSON.parse(localStorage.getItem('user'));

// Set username and avatar on page load
if (currentUser && currentUser.username === currentUsername) {
  profileName.innerText = currentUser.username;
  profilePicture.style.backgroundImage = `url('pictures/${currentUser.avatar || 'pfp1.jpg'}')`;
} else {
  profileName.innerText = 'User';
  profilePicture.style.backgroundImage = `url('pictures/pfp1.jpg')`;
}

// Show/hide avatar popup
profilePicture.addEventListener('click', () => {
  avatarPopup.style.display = avatarPopup.style.display === 'flex' ? 'none' : 'flex';
  avatarPopup.style.flexDirection = 'column';
});

// Handle avatar selection
avatars.forEach(avatar => {
  avatar.addEventListener('click', () => {
    const avatarFile = avatar.getAttribute('data-avatar');
    profilePicture.style.backgroundImage = `url('pictures/${avatarFile}')`;
    avatarPopup.style.display = 'none';

    if (currentUser) {
      currentUser.avatar = avatarFile;
      localStorage.setItem('user', JSON.stringify(currentUser));
      localStorage.setItem('currentUser', currentUser.username); // keep synced
    }
  });
});
