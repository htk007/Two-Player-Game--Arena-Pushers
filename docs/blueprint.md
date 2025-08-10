# **App Name**: Arena Pushers

## Core Features:

- Shared Arena Gameplay: Players compete on a shared screen arena to push each other out of bounds, with responsive layout adapting to desktop and mobile devices.
- Player Movement: Players can move their characters within the arena using keyboard inputs on desktop and on-screen controls on mobile.
- Dash Attack: Players can trigger a short dash move to push other player, controlled by the cooldown to balance its usage.
- KO and Win Conditions: Keep track of match rounds to decide player match wins.
- HUD Score Display: Show live score counters on the game board to track each players KOs/Wins in the game.
- Local Game Data Persistence: Utilize browser local storage to retain simple stats, so user stats are remembered, even if session based.

## Style Guidelines:

- Primary color: Saturated blue (#29ABE2) for an energetic and competitive feel.
- Background color: Light gray (#EEEEEE) to reduce eye strain during fast-paced gameplay.
- Accent color: Vibrant orange (#F2711D) for interactive elements and visual cues.
- Body and headline font: 'Inter', a grotesque-style sans-serif known for its modern and neutral aesthetic.
- Minimalist vector icons for game controls, dash cooldown indicator and score visualization.
- Responsive design using CSS Grid to adapt arena and HUD to desktop and mobile screens, includes scaled on-screen D-pad for touch inputs.
- Subtle, fast-paced animations for dash activation and impact, improving UX through clear feedback, but maintaining frame rate and smooth game play.