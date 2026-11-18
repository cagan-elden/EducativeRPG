# EducativeRPG - TUBITAK2204a Project
Source code of the web application for tubitak2204a.

- For Turkish README: [TR](README.tr.md)

## Table of Contents
- [NPM Packages](#npm-packages)
- [Set Up](#set-up)
- [Project Structure](#project-structure)

## NPM Packages
The list of packages can be found in `package.json` and `package-lock.json`.

The repository uses `SvelteKit` v^**3.0.0**, `postgresjs` v^**4.1.0** and `@caganelden/markdjs` v^**1.0.5**.

## Set Up
To clone the repository on your device run the following command:

```
git clone "https://github.com/cagan-elden/EducativeRPG"
```

Then to set up the necessary libraries run:

```
cd EducativeRPG
npm install
```

Import `db_schema.sql` using a `PostgreSQL` client such as [PgAdmin](https://www.pgadmin.org/).

Then create an `.env` file in `/EducativeRPG` with the following code according to your `postgres` configurations:

```.env
DB = "postgres://username:password@host:port/db_name"
```

To run the web application locally on your device, run:

```git
npm run dev -- --open
```

## Project Structure
For someone who has never worked with a backend framework such as `Next.js`, `Flask` or `Laravel` before, the project structure may seem complex and messy.

The map of the project structure is bellow:

```
/EducativeRPG
↳ .env (this is gitignored so after cloning this must be created manually)
↳ /src
  ↳ env.js (exports environment variables)
  ↳ hooks.server.js (runs session checks)
  ↳ /src/lib
    ↳ /tools
      ↳ /passwordGenerator.js (helps generating secure passwords using Fisher-Yates)
      ↳ /timeConversion.js (a time conversion module to convert from millis to hours:minutes format)
    ↳ /server
      db.js (establishing database connection)
  ↳ /src/routes
    ↳ /(app) (what the clients with empty sessions view)
      ↳ +layout.svelte
      ↳ [...slug]
        ↳ +page.svelte
        ↳ +page.server.js
    ↳ /login
      ↳ +layout.svelte
      ↳ +page.server.js
      ↳ +page.svelte
    ↳ /admin (admin panel)
      ↳ +layout.svelte
      ↳ /[...slug]
        ↳ +page.svelte
        ↳ +page.server.js
      ↳ /accountManagement
        ↳ +page.svelte
        ↳ +page.server.js
    ↳ /teacher (teacher panel)
      ↳ +layout.svelte
      ↳ [...slug]
        ↳ +page.server.js
        ↳ +page.svelte
↳ /static
  ↳ /css
    ↳ crud.css
    ↳ style.css
```
