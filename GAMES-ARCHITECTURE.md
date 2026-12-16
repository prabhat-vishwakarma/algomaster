# Code Games Architecture

## Overview
Code Games live in `src/pages/Games/` and are data-driven from `src/data/games/`. All six game modes have playable challenges.

## Game modes
- Predict the Output
- Fix the Bug
- Complete the Code
- Arrange the Algorithm
- Data Structure Challenge
- Algorithm Detective

## Adding a game
1. Add a `GameMeta` entry in `src/data/games/types.ts`.
2. Add typed challenges in `src/data/games/challenges.ts` using `ChoiceChallenge` or `ArrangeChallenge`.
3. Register routes in `src/App.tsx` (the existing `/games/:gameId` route handles new games via `challengesForGame`).
4. Add optional six-language reference samples in `src/data/games/codeSamples.ts`.

## Challenge model
Common fields: `id`, `gameId`, `title`, `difficulty` (1-5), `prompt`, `explanation`, `steps`, `hints`, optional `relatedTopicSlug`.
- `ChoiceChallenge`: multiple choice with `options` and `correctIndex`. Used by output prediction, bug fixing, code completion, data-structure tracing, and algorithm detective.
- `ArrangeChallenge`: shuffled `items` with `correctOrder`, reordered with accessible up/down controls.

## Validation
Choice challenges compare the selected option index to `correctIndex`. Arrange challenges compare the ordered item indices to `correctOrder`. Hints are progressive and reduce earned XP. Answers are verified manually; no code is executed.

## Progress storage
Code Games add optional fields to `ProgressState`:
- `gameXp`
- `gameCompletedIds`
- `gameAttempts`
- `gameBadges`

They are stored in LocalStorage via `src/utils/progress.ts` and `src/hooks/useProgress.tsx`. XP is awarded only on a correct submission and only once per challenge. Opening a game or lesson never grants XP.

## Curriculum links
Set `relatedTopicSlug` on a challenge to link back to the relevant DSA topic page. No duplicate topic data is created.

## Compiler limitations
Games use predefined, verified questions only. They do **not** execute user code. Language runtime status labels (`Reference Only`, `Integration In Progress`, `Supported and Tested`) remain unchanged.

## Theme and responsiveness
The UI uses monochrome CSS variables (`src/index.css`), inherited light/dark theme support, responsive grid layouts, visible focus styles, and avoids horizontal overflow.
