# Smart Donkey

Free lessons on what school does not teach. Live at [smartdonkey.ustadbillu.in](https://smartdonkey.ustadbillu.in).

- **Learn**: three subjects, eight lessons each, in order. A lesson is one video made by somebody else, one small task, and two questions answered in our own words
- **Today**: the task of the last lesson of each subject, and a plan for the day
- **Week**: where your time went, and what got nothing
- **Reminders**: water, eyes, posture and stretching, while the site is open

## Adding or changing a lesson

Everything is in `lib/subjects.js`. The page, the sitemap, the search data and `llms.txt` follow from it. Check that a video allows playing on other sites: `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID` must answer with its title. Never rename an `id` or a `slug`, because people's progress is saved under it.

## The funny lines

They come from Work Watch, at `https://work-watch.vercel.app/lines.json`. A line added to `utils/careLines.json` there shows up here too. `lib/lines.js` is only for when that address cannot be read.

## Data

There is no login and no server. Progress is one JSON object in `localStorage`, described and checked in `lib/state.js`. New versions may add keys to it, never rename or drop one.

```
npm install
npm run dev
npm test
```

The site before this version is on the `v4-old-site` branch.
