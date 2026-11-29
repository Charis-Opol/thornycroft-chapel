# Update Guide – ThornyCroft Chapel Website

TODO: how to log in to /admin, add an event, add a video, post an announcement.

## Sermon videos (automatic)
New videos from youtube.com/ThornyCroftChapel and youtube.com/@TCKchapel are added to `site/data/videos.json` every three hours by the "Fetch new sermons" workflow on GitHub. To run it at once, open the repository's Actions tab, choose "Fetch new sermons" and press "Run workflow". On a computer: `node tools/fetch-sermons.mjs`.

- To correct a title, speaker or category, edit the entry in `site/data/videos.json`. The workflow never changes an existing entry.
- To keep a video off the site, delete its entry and add its id to `site/data/videos-hidden.json`, for example `["abc123def45"]`.

## Page text and photos
Edit `tools/build-pages.mjs`, then run `node tools/build-pages.mjs`. It rewrites the six pages in `site/`, so do not edit those pages by hand.

## Events
Add one-off events to `site/data/events.json`: `[{"title":"Carol Service","date":"2026-12-20","time":"17:00","place":"Nkoyoyo Hall"}]` (example only). Regular weekly gatherings appear by themselves.
