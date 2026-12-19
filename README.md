# Mistik Forest

**Mistik Forest** — a 2D survival game in the browser (HTML5 Canvas + JavaScript). A hunter searches for the cause of people's disappearance in a mysterious forest and encounters zombies.

## Game Rules

**Controls:** movement — arrow keys/WASD, attack — mouse click, Retry — restart after defeat.

**Goal:** destroy all zombies without losing health.

**Mechanics:**

- Health bar above the character.
- Player strike hits enemies within a 70 px radius; enemies attack at close range with a delay.
- Zombies chase the player within a 300 px sight radius.
- After all zombies are destroyed, they respawn with increased health; each respawned zombie becomes stronger.
- Victory only if the current result is better than the previous one; defeat at zero health.