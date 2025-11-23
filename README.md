# Project - F1 Race Analytics (React)

## Short Description

### The goal of this project is to **build a complete Formula 1 web platform** using **React** and a **database with authentication**.

<p align="center">
  <img src="img/homePage.png" alt="homePage" width="1000">
</p>

### The web application allows users to:
- Visualize **Formula 1 statistics** for drivers and constructors.  
- Filter results by **year range** and compare multiple seasons.

<p align="center">
  <img src="img/results.png" alt="results" width="1000">
</p>
  
- Switch between **drivers** and **constructors** modes. 
<p align="center">
  <img src="img/drivers.png" alt="drivers" width="1000"/>
  <img src="img/teams.png" alt="teams" width="1000"/>
</p>

- **Create** an account, **log in** and **reset** your password.
<p align="center">
  <img src="img/login.png" alt="login" width="1000">
</p>

- **View** all your account informations, **save** them, **change** your password and **delete** your account. 
<p align="center">
  <img src="img/profile.png" alt="profile" width="1000">
</p>

- View interactive **ranking tables** and **charts** of wins. 
<p align="center">
  <img src="img/stats.png" alt="stats" width="1000">
</p>

- **Chat** with other fan of F1 !
<p align="center">
  <img src="img/chat.png" alt="chat" width="1000">
</p>



---

## Prerequisites if you want to run it locally

### You must have Node.js and npm. If you don't have them follow the following steps.

#### Install **Node.js**:
- Update packages
```bash
sudo apt update
```
- Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```
- Verify installation
```bash
node -v
npm -v
```
#### Install project dependencies:
```bash
cd ./client/
npm install
```

#### Create a file **.env.local**:
Go in the client folder
```bash
cd ./client/
```
Create a new file .env.local with the following informations: 

```text
NEXT_PUBLIC_SUPABASE_URL=<https://supabase_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<Public_Key>
```

## Usage instructions

### Start the server

```bash
cd ./client/
```

```bash
npm run dev
```

The server will run at: [http://localhost:3000](http://localhost:3000)

### Run locally with Docker
You can also run the project with **docker**.
Follow the step on the **Docker.md** in the folder `supabase`

## Deployment

The project is deployed on **Vercel** : [https://webtech-204.vercel.app/](https://webtech-204.vercel.app/)

---

**Team Members**  
- Maxime Sourdin : maxime.sourdin@edu.ece.fr  
- Grégoire Marchal : gregoire.marchal@edu.ece.fr  
