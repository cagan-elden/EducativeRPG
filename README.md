# EducativeRPG - TUBITAK2204a Project
Source code of the web application for tubitak2204a.

- For Turkish README: [TR](README.tr.md)

## Set Up
To clone the repository on your device run the following command:

```
git clone "https://github.com/cagan-elden/EducativeRPG"
```

Then to set up the necessary libraries run:

```
cd EducativeRpg
npm install
```

Import `db.schema` using a `PostgreSQL` client such as [PgAdmin](https://www.pgadmin.org/).

Then create an `.env` file in `/EducativeRPG` with the following code according to your `postgres` configurations:

```.env
DB = "postgres://username:password@host:port/db_name"
```

To run the web application locally on your device, run:

```
npm run dev -- --open
```
