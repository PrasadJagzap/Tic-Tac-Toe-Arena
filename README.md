# Tic Tac Toe Arena

A simple, browser-based Tic Tac Toe game for two players. Players take turns placing `X` and `O` on a 3 x 3 board, with automatic winner and draw detection.

## Features

- Two-player local gameplay
- Player turn indicator
- Winner detection across all rows, columns, and diagonals
- Draw detection
- Restart button
- Responsive, lightweight interface
- No external dependencies or build step

## Getting Started

### Run locally

1. Download or clone this repository.
2. Open `index.html` in a web browser.

You can also run it with a local server. For example, using the VS Code Live Server extension:

1. Open the project folder in VS Code.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

## How to Play

1. Player `X` starts the game.
2. Players alternate selecting empty cells.
3. The first player to place three marks in a row, column, or diagonal wins.
4. If every cell is filled without a winner, the result is a draw.
5. Select **Restart Game** to start a new round.

## Project Structure

```text
Tic-Tac-Toe-Arena/
|-- index.html  # Page structure and game layout
|-- style.css   # Board, button, and page styling
|-- script.js   # Game logic and player interactions
|-- README.md   # Project documentation
```

## Technologies

- HTML5
- CSS3
- JavaScript

## Future Improvements

- Single-player mode with a computer opponent
- Score tracking across rounds
- Difficulty levels
- Animations and sound effects
- Mobile and accessibility enhancements

## License

This project is available for personal and educational use.
