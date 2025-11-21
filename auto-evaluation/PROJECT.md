# Project Name: F1 RACE ANALYTICS

- **Team Members:**
  - Maxime Sourdin
  - Grégoire Marchal
- **Deployed URL:** [https://webtech-204.vercel.app/](https://webtech-204.vercel.app/)

---

## 1. Concept & User Experience

### Key Features (UI/UX)

*Provide a few screenshots or a short animated GIF demonstrating some of the key features of your application.*

Our application allows Formula 1 fans to explore race results, drivers, constructors, statistics, and a real-time chat system.
We focused on delivering a clean and modern interface using **Next.js**, **TailwindCSS**, and **dynamic data visualizations**.

<p align="center">
  <img src="../img/homePage.png" alt="homePage" width="1000">
</p>

<p align="center">
  <img src="../img/results.png" alt="results" width="1000">
</p>

<p align="center">
  <img src="../img/drivers.png" alt="drivers" width="1000"/>
  <img src="../img/teams.png" alt="teams" width="1000"/>
</p>

<p align="center">
  <img src="../img/login.png" alt="login" width="1000">
</p>

<p align="center">
  <img src="../img/profile.png" alt="login" width="1000">
</p>

<p align="center">
  <img src="../img/stats.png" alt="stats" width="1000">
</p>

<p align="center">
  <img src="../img/chat.png" alt="chat" width="1000">
</p>

---

## 2. Full-Stack Functionality

*Briefly describe how you implemented the core requirements. Keep it concise (1-2 sentences per item).*

### Authentication

- [x] Sign-up implemented
- [x] Sign-in implemented
- [x] Sign-out implemented
- [x] The UI updates based on user state

**Notes**: 

Authentication is handled through Supabase Auth. The header and navigation dynamically adapt to the user’s session. Account deletion is protected behind an Edge Function to prevent client-side privilege misuse.

**Self-Evaluation:**: 

Fully functional. The user flow is smooth and all session states are properly reflected across the interface.

### CRUD Operations

- **Main Resource:** [e.g., "Recipes"]
- [x] Create
- [x] Read
- [x] Update
- [x] Delete

**Notes**: 

The main resource is the chat system, where users can create, read, update, and delete their messages.
All operations are protected by Row Level Security to ensure users can only modify their own content.

**Self-Evaluation:**: 

The CRUD flow is solid and respects Supabase security requirements.

### Data Relationships

- **Tables Involved:** 
`profiles`, `messages`, `reactions`
- [x] Relationship implemented

**Notes**: 

Each message belongs to a user (profiles.id). Reactions belong to both a message and a user. This allows clean joins and efficient server-side filtering. Messages are linked to user profiles through a foreign key. Deletion uses Row Level Security so a user can only delete their own content.

**Self-Evaluation:**: 

Clear relational model with properly enforced RLS.

### Search & Filtering

- [ ] Search implemented
- [x] Filter implemented, available options: [e.g., "by category", "by date"]

**Notes**: 

Filtering is implemented for race results and standings. Users can quickly view historical seasons from 1950 to 2025.

**Self-Evaluation:**: 

Filtering works well and improves usability, but search (e.g., driver name search) could be added with more time.

### External API Integration

- **API Used:** 

jolpi.ca F1 API: https://api.jolpi.ca/ergast
- **Data fetched:** 

We are getting data from 1950 to 2025 about the drivers (names, code, wikipedia page, nationality, birth date), the constructors, the results of the differents races. 
- Drivers (name, code, nationality, birth date, Wikipedia link)
- Constructors
- Race results (winner, race name, date of the race, constructor's names)
- Historical F1 seasons from 1950 → 2025

**Notes**: The API is called server-side for performance and to reduce client load.

**Self-Evaluation:**: The integration is clean, fast, and stable.

---

## 3. Engineering & Architecture

### Database Schema

*Provide a screenshot of your Supabase Table Editor or a text description of your tables and relationships.*

<p align="center">
  <img src="../img/supabase.png" alt="Table Editor" width="800">
</p>

**Notes**: You can see all the details about our databse in **SUPABASE.md**
Tables include:
- `profiles` (user metadata)
- `messages` (chat messages)
- `reactions` (message reactions)

**Self-Evaluation:**: Database structured clearly with strong security.

### Row Level Security (RLS)

*Provide a screenshot of the **Supabase Authentication > Policies** dashboard showing your active policies. This is mandatory.*

<p align="center">
  <img src="../img/rlsMessages.png" alt="rlsMessages" width="800">
</p>
<p align="center">
  <img src="../img/rlsProfiles.png" alt="rlsProfiles" width="800">
</p>
<p align="center">
  <img src="../img/rlsReactions.png" alt="rlsReactions" width="800">
</p>

**Notes**: 

Policies enforce that:
- users can only read/write their own profile
- users can only delete their own messages
- reactions can only be written by the authenticated user

**Self-Evaluation:**: RLS is correctly configured and fonctionnal.

### Server vs. Client Components

*Identify one significant Server Component and one Client Component in your app.*

**Server Component:** `src/app/results/page.tsx`
    - *Why?* Fetches F1 API data server-side for SEO, caching, and faster page load. Also avoids exposing API logic to the client.

**Client Component:** `src/app/chat.tsx`
    - *Why?* Requires React state, live updates, and event handlers for sending messages. Needs access to the Supabase client on the frontend.

---

## 4. Self-Reflection & Feedback

*This section must be completed **individually** by each team member.*

### Proudest Achievement

*What is the technically most difficult or most polished feature you built?*

Maxime Sourdin: 

For me, the most polished and technically challenging feature I built is the user account management system, particularly the account deletion functionality, which is securely handled through a custom Supabase Edge Function.

Grégoire Marchal: 

For me, the most technically challenging and polished features I built were the chat system and the full local deployment of the project using Docker.
Working with Docker was particularly difficult at first, and I struggled quite a bit to get everything running correctly. But once I finally managed to make it work, I was really happy and proud of the result.

### What Would You Improve?

*If you had more time, what would you add or improve in your project?*

Maxime Sourdin: 

If we had more time, I would add a page to bet on drivers each race weekend and compare predictions between users.

Grégoire Marchal: 

If I had more time, I would turn the website into a 3D immersive experience.

### Course Feedback (Bonus)

*What did you enjoy about this course? What could be improved for next year?*

Maxime Sourdin: 

I really enjoyed the Monday sessions conducted in an interview-style format. Even though we have oral exams, presenting a project as if it were a job interview is a great exercise for the future and very instructive. As for the lessons themselves, they were very clear and well-structured. The only point I would improve is including more coding examples alongside the concepts taught in class, for instance, showing how to integrate or implement specific functions in practice.

Grégoire Marchal: 

I found the course very educational and motivating.  
The Monday online sessions were especially helpful because they allowed us to review our projects in real time, which is much more effective than a simple lecture.  
These sessions kept us focused, which is often difficult in remote course, and helped us identify improvements both in our project and in our general development skills.
As for improvements, I do not have any particular ideas. However, the planned QCM platform could be very useful. It would allow us to train for the exams, but also to deepen our understanding of the topics covered in the course.

