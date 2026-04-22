/**
 * Triggers the audio and visual feedback
 * @param {Event} e - The keyboard or click event
 */
function playSound(e) {
  // 1. Determine the key code (e.keyCode for keyboard, data-key for clicks)
  const keyCode = e.keyCode || this.getAttribute('data-key');
  
  // 2. Select the corresponding audio and key elements
  const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
  const key = document.querySelector(`.key[data-key="${keyCode}"]`);

  // If no audio element is mapped to that key, exit the function
  if (!audio) return;

  // 3. Reset and Play Audio
  // .currentTime = 0 allows for rapid-fire hitting of the same key
  audio.currentTime = 0; 
  audio.play();

  // 4. Trigger CSS Animation
  key.classList.add('playing');
}

/**
 * Removes the 'playing' class after the CSS transition finishes
 * @param {TransitionEvent} e 
 */
function removeTransition(e) {
  // We only care about the 'transform' property to ensure we don't
  // run this multiple times for border/box-shadow changes
  if (e.propertyName !== 'transform') return;
  
  this.classList.remove('playing');
}

// --- SETUP EVENT LISTENERS ---

// Get all key elements
const keys = document.querySelectorAll('.key');

// Loop through each key to add listeners for clicks and transition cleanup
keys.forEach(key => {
  // Listen for the end of the CSS transition
  key.addEventListener('transitionend', removeTransition);
  
  // Optional: Listen for mouse clicks
  key.addEventListener('click', playSound);
});

// Listen for keyboard presses on the entire window
window.addEventListener('keydown', playSound);