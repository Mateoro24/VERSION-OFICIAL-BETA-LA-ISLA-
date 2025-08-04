# Overview
This project is a 3D multiplayer board game, "Bridge Building Game," where players collaborate in teams to construct bridges to a central island. It features dice rolling and strategic plank placement within a retro 80s arcade aesthetic, characterized by neon colors, floating animations, and immersive 3D environments including animated oceans, rafts, islands, and player characters. The game aims to deliver an engaging, visually distinct multiplayer experience with a focus on collaborative gameplay.

# User Preferences
Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application is built with **React 18** and TypeScript, utilizing the **Three.js ecosystem** (@react-three/fiber, @react-three/drei, @react-three/postprocessing) for 3D rendering. **Vite** is used as the build tool, and **Tailwind CSS** with **shadcn/ui** and **Radix UI** handles styling and UI components. **Zustand** manages client-side state.

## Backend Architecture
The backend is an **Express.js** server with TypeScript. It provides a **RESTful API** for game room management (creation, listing, joining, starting games) and uses a **memory-based storage interface** for temporary game state.

## Database Design
**Drizzle ORM** configured for **PostgreSQL** (with type-safe schema definitions) is integrated with **Neon Database** for serverless connection pooling. This setup primarily handles user data persistence.

## Game State Management
**Zustand stores** manage game state, audio, and player information. The game implements turn-based logic, including dice rolling, plank placement, team coordination, and win condition detection.

## 3D Rendering Pipeline
The 3D environment is rendered via a **Canvas-based pipeline** supporting shadow mapping and lighting. It features keyboard controls, GLTF model and texture loading, audio integration, and an animation system for floating objects, water effects, and player movements. Camera positioning is optimized for gameplay.

## UI/UX Decisions
The game features a retro 80s arcade aesthetic with neon colors, evolving into a "Habbo Summer Collection" theme. This includes pixelated interfaces, authentic Habbo-style UI elements (brown/gold window frames, drop shadows), and character/furniture sprites for loading and authentication. Team colors are updated to match this palette. Recent improvements include consistent application of the EXEPixelPerfect font and wooden plank-themed UI elements. Spectator mode includes specific UI for observing game progress.

## Feature Specifications
- **Multiplayer Modes**: Supports both local (user vs. NPCs) and online multiplayer.
- **Online Game Management**: Features host-controlled game ending with voting for restart or menu return, and exclusive online team selection with waiting indicators.
- **Custom Assets**: Integrates custom illustrations for game elements like planks, islands, and rafts with team color accents.
- **Victory System**: Win conditions are based on the number of teams and corresponding plank requirements.
- **Authentication**: Includes a guest mode and integrates with an "La Isla" branding concept, with potential for Habbo Origins integration for online play. Auto-login is available in development mode.
- **Team Progress Display**: A toggleable display shows team progress towards the island.
- **Spectator Mode**: Allows users to observe active online games, viewing real-time game state, team progress, and player turns without affecting gameplay. Includes dedicated UI elements.
- **Avatar System**: Integrates Habbo Origins API to display authentic Habbo avatars for both online players and local NPCs, with client-side caching and fallbacks.
- **One-Roll-Per-Turn System**: Server-side tracking and client-side integration to ensure players roll only once per turn, with visual feedback.
- **Online Restart Voting System**: Host-initiated restart proposals with real-time voting (unanimous YES required) and server-side state management.
- **Player Statistics System**: Comprehensive tracking system for verified Habbo Origins users in online games only:
  - PostgreSQL database stores games played, victories, points, experience, levels, streaks, and rankings
  - Real-time statistics display in main menu for authenticated users
  - Global leaderboard with player rankings, win rates, and achievement tracking
  - Automatic recording of game results upon completion of online matches
  - Advanced points system based on team placement and game mode:
    - 3 teams: 3/2/1 points (6 total), 30 exp for 1st place only
    - 4 teams: 4/3/2/1 points (10 total), 40 exp for 1st-2nd places
    - 5 teams: 6/4/2/2/1 points (15 total), 60 exp for 1st-3rd places  
    - 6 teams: 9/5/3/1/1/1 points (20 total), 80 exp for 1st-4th places
  - Experience-based leveling system with exponential requirements:
    - Level 1: 0 exp, Level 2: 100 exp, Level 3: 200 exp, Level 4: 400 exp
    - Each level doubles the requirement up to Level 10 (25,600 exp max)
  - Ranking system based on average points per game (total points / games played)
  - Guest users are excluded from statistics to maintain data integrity

# External Dependencies

## Core Framework Dependencies
- **React Three Fiber**: For 3D scene graph and rendering.
- **Vite**: Frontend build tool and development server.
- **Express.js**: Backend web application framework.
- **TypeScript**: For type safety across the application.

## Database and ORM
- **Drizzle ORM**: Type-safe database operations.
- **Neon Database**: Serverless PostgreSQL hosting.
- **PostgreSQL**: Primary database engine.

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework.
- **Radix UI**: Headless component primitives.
- **shadcn/ui**: Pre-built component library.
- **Lucide React**: Icon library.

## Audio and Interaction
- **Audio API**: Browser-native audio.
- **React Three Drei**: Provides utilities for keyboard controls.
- **TanStack React Query**: For server state management.

## 3D Graphics and Animation
- **Three.js**: Core 3D graphics library.
- **React Three Drei**: Utility components for Three.js.
- **React Three Postprocessing**: Visual effects and shaders.
- **vite-plugin-glsl**: GLSL shader language support.

## Third-Party APIs
- **Habbo Origins API**: Used for fetching user and avatar data for online and local players.
```