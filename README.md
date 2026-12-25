# [MacVG v2](https://macvg.macweb.app)

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-black?style=for-the-badge&logo=vercel)

MacVG is the best gaming platform with 450+ free online games and a ton of features and content!

This is the open source repository for the second major version of this site, which was completely rewritten from scratch in Next.js, TypeScript, Postgres, and Tailwind to incorporate fullstack features and a fresh redesign! This means new social features like accounts, comments, leaderboards, profiles, and more will be coming to the site in the near future :D

⚠️ The preview site [here](https://macvg.macweb.app) will undergo a major update soon, so expect some bugs and unimplemented features.

## What is MacVG?

MacVG is the best game site built for your entertainment with more than 450 diverse games across multiple popular genres that you can choose from. With a crazy amount of features and content, MacVG makes it easy to browse, play, and enjoy different games! The games are all optimized to be as fast and smooth as possible, and you can customize the platform however you like, tailored to your prefrences!

## Tech stack

This is a [Next.js](https://nextjs.org) app hosted on [Vercel](https://vercel.com) built with [React](https://react.dev), [TypeScript](https://typescriptlang.org), [Postgres](https://postgresql.org), [Prisma](https://prisma.io), and [Tailwind](https://tailwindcss.com), and the libraries [Better Auth](https://better-auth.com), [Framer Motion](https://motion.dev), and [React Icons](https://react-icons.github.io). The app folder contains the frontend page routes, page-specific components, server actions, and the auth API. The components folder contains UI frontend components. The lib, prisma, and types folders contain other stuff for setup and the public folder contains frontend assets like icons and logos.

## Quick start

To host MacVG on your machine for local development or other purposes, simply follow these steps below:

1. Clone the GitHub [repository](https://github.com/Mac-Web/macvg-v2) using the command
   ```bash
   git clone https://github.com/Mac-Web/macvg-v2.git
   ```
2. Open it with your favorite code editor or through the terminal
3. Create the file `.env.local` at the root folder and initialize the following variables:
   ```
   NEXT_PUBLIC_ROOT_HOST="macweb.com:3000"
   NEXT_PUBLIC_ROOT_URL="http://macvg.macweb.com:3001"
   DATABASE_URL="YOUR_DATABASE_URL"
   BETTER_AUTH_SECRET="YOUR_AUTH_SECRET"
   BETTER_AUTH_URL="http://macvg.macweb.com:3001"
   NEXT_PUBLIC_AUTH_URL="http://macweb.com:3000"
   ```
4. If you don't have a Postgres database, only guest mode will be available (otherwise the app will crash because of obvious reasons)
5. Edit your operating system's hosts file as an administrator and type in these two custom hosts:

   ```
   127.0.0.1 macweb.com
   127.0.0.1 macvg.macweb.com
   ```

6. Open the terminal and run the commands

   ```bash
   npm install
   npx next dev -p 3001
   ```

   to start the Next.js dev server at macvg.macweb.com:3001!

7. Addionally, if you want to host the root MacWeb page as well, open a new terminal and run these commands:

   ```
   cd path_to_local_macweb_folder
   npx next dev -p 3000
   ```

   And you should be able to view the root domain at macweb.com:3000!

## Contribution

Any kind of contribution is welcome, but please follow the guideline below!

- Submit an issue if there's a bug/issue or if you want to suggest new features/subscriptions to be added.
- Submit a pull request if you want to add new features or improve the code base!
- Commit messages should be specific and address the issue
- Please don't submit random issues that aren't specific
- Please don't submit pull requests that "fix typo" or "improve formatting"
