# Local Containerized Environment (Docker / Supabase CLI)

For local development, we use the Supabase CLI for the database and
Docker Compose to containerize the Front-end application (`client/`).

## Additional Requirements

You must have the following tools installed:

-   **Docker Desktop** to run the containers
-   **Supabase CLI** to manage the local database 

------------------------------------------------------------------------

## Starting the Full Environment

The environment is started in two steps  
- first the database  
- then the client application

------------------------------------------------------------------------

## Step 1: Start and Configure the Database (Supabase)

This command starts all DB services and applies the schema using SQL migrations.  
Make sure **Docker Desktop is running** before executing it.

From the project root (`~/webtech-204/`):

```bash
supabase start
```

### Retrieve Local Keys

After running `supabase start`, the CLI prints two important values:

-   The **API URL** 
-   The **Anon Key**

These must be added to your Front-end environment variables.

------------------------------------------------------------------------

## Creating the `.env.local.docker` file

Inside the `supabase/` directory, create a new file called:

    .env.local.docker

Paste the following variables inside:

``` env
NEXT_PUBLIC_SUPABASE_URL='<Your retrieved API URL>'
NEXT_PUBLIC_SUPABASE_ANON_KEY='<Your retrieved Anon Key>'
```

Then replace these values with the **local keys displayed in your
terminal after running `supabase start`**.

This file is included in `.gitignore` and must **never** be committed.

------------------------------------------------------------------------

## Step 2: Start the Front-end Application (Docker Compose)

This command builds the client application image (via
`client/Dockerfile`) and runs it using the environment variables set in
Step 1.

Make sure you are in the project root (`~/webtech-204/supabase/`):

``` bash
docker compose up -d --build
```

The application is now available at:\
 **http://localhost:3000**

------------------------------------------------------------------------

## Essential Commands to Know

All commands below must be executed inside the **`supabase/` directory** of the project  
(`~/webtech-204/supabase/`).

| Action                         | Command                              | Description |
|-------------------------------|---------------------------------------|-------------|
| Start local database services | `supabase start`                      | Starts Postgres, Auth, Storage, Edge Functions, and loads migrations. |
| Stop local database services  | `supabase stop`                       | Stops all Supabase containers (data is preserved). |
| Reset local database          | `supabase db reset`                   | Resets the local database (drops everything, then reapplies migrations). Run **after** `supabase start`. |
| Start Front-end container     | `docker compose up -d`        | Starts the Next.js Front-end container. |
| Stop Front-end container      | `docker compose down`                 | Stops and removes only the Front-end container. |
| View local service status     | `docker compose ps`                   | Lists active Docker containers. Useful to ensure everything is running. |

---