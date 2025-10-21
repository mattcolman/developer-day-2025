# Memory Card Game

A fun and interactive memory card matching game built with vanilla HTML, CSS, and JavaScript.

## How to Play

1. Open `index.html` in your web browser
2. Click on any card to reveal its symbol
3. Click on a second card to try to find its match
4. If the cards match, they stay flipped over
5. If they don't match, they flip back after a brief delay
6. Continue until you've matched all 8 pairs
7. Try to complete the game in the fewest moves and shortest time possible!

## Features

- **8 pairs of cards** to match (16 cards total)
- **Move counter** to track how many attempts you've made
- **Timer** to see how quickly you can complete the game
- **Pairs counter** to show your progress
- **Win modal** that displays your final score
- **Responsive design** that works on desktop and mobile devices
- **Smooth animations** for card flipping and transitions
- **Beautiful gradient design** with modern UI

## Game Stats

The game tracks three statistics:

- **Moves**: The number of card pairs you've flipped
- **Time**: How long you've been playing
- **Pairs**: How many matches you've found out of 8 total

## Starting a New Game

Click the "New Game" button at any time to shuffle the cards and start over. When you win, you can click "Play Again" to start a fresh game.

## Technical Details

- **No dependencies**: Built with pure HTML, CSS, and JavaScript
- **Card shuffling**: Uses the Fisher-Yates algorithm for random card placement
- **Responsive grid**: 4x4 grid layout that adapts to screen size
- **CSS animations**: Smooth 3D card flip effects using CSS transforms

## File Structure

```
├── index.html    # Main HTML structure
├── styles.css    # Styling and animations
├── script.js     # Game logic and interactivity
└── README.md     # This file
```

## Browser Compatibility

Works in all modern browsers that support:
- CSS Grid
- CSS Transforms
- ES6 JavaScript

Enjoy the game!
