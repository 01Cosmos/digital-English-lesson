# Restaurant Complaints: interactive English lesson

A 7-page lesson for A2 Advanced students of Boston English Center, made with React, TypeScript, Vite and Tailwind CSS. There is no backend: progress is saved in the student's browser.

**Live website:** https://digital-english-lesson.vercel.app/

## Run the project

You need Node.js 22.22 or newer.

```bash
npm install
npm run dev      # development
npm run lint     # code checks
npm run build    # production files in dist/
npm run preview  # open the production build
```

## The pages

| URL | What the student does |
|---|---|
| `/` | Starts the lesson |
| `/matching` | Matches keywords with dialogues |
| `/video` | Watches the video, which pauses to ask questions |
| `/quiz` | Answers the video questions and gets a score |
| `/vocabulary` | Turns cards to learn new words, and listens to them |
| `/apologies` | Reads and listens to useful expressions |
| `/unjumble` | Puts the words of a sentence in order |
| `/complete` | Sees the scores and can start again |

## Project structure

```text
public/audio/      Recordings for the speaker buttons
src/
├── data/          All the lesson content
├── types/         The shape of the content
├── pages/         One file per page
├── components/    The parts of each page, and shared pieces in ui/ and layout/
├── hooks/         Video player, video questions, full screen, speech
├── lib/           Plain functions: shuffle, check answers, YouTube, speech
├── state/         Answers, scores and saved progress
└── illustrations/ The drawings, made with code
```

## How it works

- **Content:** each page reads its text from `src/data/` and gives it to its components.
- **Progress:** answers and scores are shared by all pages and saved in `localStorage`.
- **Video:** a normal YouTube frame appears first, so the video plays even if the YouTube API does not load. The API is only used to pause for questions.
- **Voice:** speaker buttons play MP3 files, so they work in every browser. The browser's own voice is the backup.

## Change the content

Edit the files in `src/data/`. You do not need to change any component.

- **New lesson:** also change `storageKey` in `lesson.ts`, so old progress is not used.
- **New text with a speaker button:** also replace its MP3, or delete `audioSrc` to use the browser's voice.
- **Video pauses:** the times are in `videoPauses.ts`, in seconds and in order. They were estimated from the subtitles, so please check them. With `npm run dev`, the current time is shown under the video.

## Put the site online

Run `npm run build` and host the `dist/` folder. The host must send every URL to `index.html`. For Vercel, `vercel.json` already does this.
