# Fanne Mwambi portfolio (React + Vite)

## Folder map

```
src/content.js      ← the built-in text (a backup once you use the admin page)
src/admin/          ← the admin page (yoursite/admin/)
src/styles.css      ← colours and fonts are at the very top
src/components/     ← one file per section of the page
public/images/      ← photos (keep each under ~300 KB)
public/.htaccess    ← https redirect and caching for cPanel
supabase.sql        ← run once in Supabase to create the messages table
.env.example        ← copy to .env and add your Supabase keys
dist/               ← the finished website you upload (created by "npm run build")
```

## 1. Set up (once)

1. Install **Node.js LTS** from nodejs.org.
2. Install **VS Code**, then open this folder with **File → Open Folder**.
3. Open the terminal in VS Code (**Terminal → New Terminal**) and run:
   ```
   npm install
   ```

## 2. Work on the site

```
npm run dev
```
Open the link it shows (http://localhost:5173). The page updates every time you save.
Stop it with **Ctrl+C**.

- Change text: `src/content.js`
- Add a portfolio piece: copy one line in the `work` list in `src/content.js`, put the photo in `public/images/`
- Change colours: the `:root` block at the top of `src/styles.css`

## 3. Connect Supabase (turns on the admin page and the contact form)

Do this once.

1. Create a free project at supabase.com.
2. **SQL Editor → New query**, paste everything in `supabase.sql`, click **Run**.
3. **Authentication → Users → Add user → Create new user.** Use your email and a strong password, and tick **Auto Confirm User**.
4. Back in the **SQL Editor**, run this line (with your email) to make that account the admin:
   ```
   insert into admins (user_id) select id from auth.users where email = 'fannemwambi@gmail.com' on conflict do nothing;
   ```
5. **Authentication → Sign In / Providers**: turn off **Allow new users to sign up**. Only you need an account.
6. **Authentication → URL Configuration**: set **Site URL** to `https://fannemwambi.co.ke` and add `https://fannemwambi.co.ke/admin/` under **Redirect URLs** (needed for "Forgot password").
7. **Project Settings → API**: copy the **Project URL** and the **anon public** key.
8. Copy `.env.example` to a new file called `.env` and paste them in.
9. Restart `npm run dev`, or run `npm run build` and upload again (step 4).

Never use the `service_role` key in this project.

## Editing the website (after step 3)

Go to **https://fannemwambi.co.ke/admin/** (or http://localhost:5173/admin/ while running `npm run dev`) and sign in.

- Pick a section on the left, change the text, click **Save changes**. The live site updates straight away. No rebuilding or uploading needed.
- **Upload image** shrinks the photo and stores it in Supabase.
- Lists (portfolio, career, services) have **Add**, **Up**, **Down** and **Remove**.
- **Messages** shows contact-form enquiries, with a reply button.

The first time you save, everything in `src/content.js` is copied into Supabase. From then on the admin page is the place to edit; `src/content.js` is only a backup the site uses if Supabase can't be reached.

You only need to rebuild and re-upload when the design or code changes, not for content.

## 4. Build and upload to cPanel

1. Run:
   ```
   npm run build
   ```
   This creates the `dist` folder: the whole finished website, including the `admin` folder.
   Your `.env` keys are built in at this step, so build after setting up `.env`.
2. Open `dist`, select **everything inside it** (including the hidden `.htaccess` file), and zip it.
3. cPanel → **File Manager** → `public_html` → **Upload** the zip → right-click → **Extract** → delete the zip.
   `index.html` must sit directly inside `public_html`.
4. cPanel → **SSL/TLS Status** → **Run AutoSSL**.

Every time you change something: `npm run build`, then upload the new `dist` contents again (replace the old files and the old `assets` folder).
