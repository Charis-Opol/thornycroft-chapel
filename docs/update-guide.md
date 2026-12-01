# Update Guide – ThornyCroft Chapel Website

## For the chapel: the admin page
1. Open the website address followed by `/admin`, for example `https://thornycroftchapelkyaggweucu.netlify.app/admin`.
2. Sign in with your email and password. The first time, open the invitation email and choose a password of at least 10 characters. If you forget it, press **Forgot password**.
3. Choose **Events**, **Announcements** or **Videos**. Press **Add**, fill in the form and press **Save**. **Edit** and **Delete** are beside every item.

Changes are on the website in about a minute.

- **Events:** weekly services appear by themselves, so add only special events. Past events disappear from the site.
- **Announcements:** they show near the top of the home page until the last day you choose.
- **Videos:** new videos from youtube.com/ThornyCroftChapel and youtube.com/@TCKchapel arrive by themselves every three hours. Edit one to correct its title, speaker or group. A video you delete stays off the site. You can also paste any YouTube link.

If two people save at the same time, the second person is asked to try again, so nothing is lost.

## For the website owner: people who can sign in
In Netlify open the project, then **Identity**:
1. Press **Invite users** and enter the person's email address.
2. Open that person in the list, press **Edit settings** and type `editor` in **Roles**. Without this role they can sign in but cannot change anything.
3. To remove someone, open them and press **Delete user**.

Keep **Registration** set to **Invite only**.

## Page text and photos
Edit `tools/build-pages.mjs`, then run `node tools/build-pages.mjs`. It rewrites the six pages in `site/`, so do not edit those pages by hand.

Each published change uses 15 of the 300 free Netlify credits a month (about 20 publishes), so collect changes and publish them together. Changes made on the admin page use no publish.
