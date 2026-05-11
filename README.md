# ⚡ Avengers: Infinity Crisis

A browser-based text adventure game set in the Marvel universe. Play as one of four Avengers, make branching story choices, and stop Thanos from completing the Infinity Gauntlet.

Built by **Shreya** — no frameworks, no build tools, just vanilla HTML, CSS, and JavaScript.

---

## 🎮 How to Play

1. Open `index.html` in any modern browser — no server needed.
2. Pick your hero (Iron Man, Thor, Black Widow, or Hulk).
3. Read each scene and choose your path.
4. Protect the Soul Stone and defeat Thanos before it's too late.

---

## 🗂 Project Structure

```
avengers-game/
├── index.html   — Main page and HTML structure
├── style.css    — All visual styling (dark theme, animations, layout)
├── game.js      — Game logic, story data, and state management
└── README.md    — This file
```
Website link:- https://avengers-game.vercel.app/
---

## 🦸 Playable Heroes

| Hero        | Power            | HP  | Ability        |
|-------------|------------------|-----|----------------|
| Iron Man    | Tech Genius      | 80  | Energy Blast   |
| Thor        | God of Thunder   | 100 | Mjolnir Strike |
| Black Widow | Master Spy       | 70  | EMP Hack       |
| Hulk        | Unlimited Rage   | 120 | SMASH          |

---

## 🗺 Story Branches

The game has **3 opening paths** (assault, stealth, rally) that branch into **7 distinct scenes**, with two possible victory endings and one defeat ending. Choices affect your health and can cost or reward HP along the way.

```
intro
 ├─ assault ──┬─ victory ✅
 │            ├─ sacrifice ──┬─ victory ✅
 │            │              └─ victory_shared ✅
 │            └─ rally_late ─┬─ victory ✅
 │                           └─ final_stand ──┬─ victory ✅
 │                                            └─ victory_shared ✅
 ├─ stealth ──┬─ victory ✅
 │            ├─ assault (see above)
 │            └─ too_late ❌
 └─ rally ────┬─ final_stand (see above)
              ├─ victory ✅
              └─ too_late ❌
```

---

## 🛠 Extending the Game

The entire story lives in the `STORY` object in `game.js`. Each scene follows this shape:

```js
sceneName: {
  title: 'Scene Title',
  text: 'Scene description. Use <span class="highlight">gold</span> or <span class="danger">red</span> for emphasis.',
  choices: [
    { text: 'What the player does',  next: 'nextSceneName', healthCost: 10, stoneReward: true },
  ],
  isVictory: true,   // optional — triggers win screen
  isDefeat:  true,   // optional — triggers lose screen
}
```

Add a new scene key, write your text, and wire up `next` references — the engine handles the rest.

To add a new hero, push an entry into the `HEROES` array:

```js
{ id: 'spiderman', icon: '🕸', name: 'Spider-Man', power: 'Friendly Neighborhood', health: 75, ability: 'Web Shot' }
```

---

## ✨ Tech

- Pure HTML5, CSS3, and vanilla JavaScript
- [Orbitron](https://fonts.google.com/specimen/Orbitron) + [Rajdhani](https://fonts.google.com/specimen/Rajdhani) via Google Fonts
- No dependencies, no build step, no bundler
- Works offline after first font load

