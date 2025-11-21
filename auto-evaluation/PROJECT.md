# Project Name: F1 RACE ANALYTICS

- **Team Members:**
  - Maxime Sourdin
  - Grégoire Marchal
- **Deployed URL:** [https://webtech-204.vercel.app/](https://webtech-204.vercel.app/)

---

## 1. Concept & User Experience

### Key Features (UI/UX)

*Provide a few screenshots or a short animated GIF demonstrating some of the key features of your application.*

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
- [x]The UI updates based on user state

**Notes**: [Your notes here (optional)]

**Self-Evaluation:**: [Your self-evaluation here]

### CRUD Operations

- **Main Resource:** [e.g., "Recipes"]
- [x] Create
- [x] Read
- [x] Update
- [x] Delete

**Notes**: [Your notes here (optional)]

**Self-Evaluation:**: [Your self-evaluation here]

### Data Relationships

- **Tables Involved:** [e.g., "Users" and "Posts"]
- [x] Relationship implemented

**Notes**: [Your notes here (optional)]
**Self-Evaluation:**: [Your self-evaluation here]

### Search & Filtering

- [ ] Search implemented
- [x] Filter implemented, available options: [e.g., "by category", "by date"]

**Notes**: [Your notes here (optional)]

**Self-Evaluation:**: [Your self-evaluation here]

### External API Integration

- **API Used:** [Name and URL of the API] jolpi.ca F1 API: https://api.jolpi.ca/ergast
- **Data fetched:** [What data are you getting?] We are getting data from 1950 to 2025 about the drivers (names, code, wikipedia page, nationality, birth date), the constructors, the results of the differents races. 

**Notes**: [Your notes here (optional)]

**Self-Evaluation:**: [Your self-evaluation here]

---

## 3. Engineering & Architecture

### Database Schema

*Provide a screenshot of your Supabase Table Editor or a text description of your tables and relationships.*

<p align="center">
  <img src="../img/supabase.png" alt="Table Editor" width="800">
</p>

**Notes**: You can see all the details about our databse in **SUPABASE.md**

**Self-Evaluation:**: [Your self-evaluation here]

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

**Notes**: [Your notes here (optional)]

**Self-Evaluation:**: [Your self-evaluation here]

### Server vs. Client Components

*Identify one significant Server Component and one Client Component in your app.*

**Server Component:** [File path, e.g., `src/app/dashboard/page.tsx`]
    - *Why?* [e.g., "Directly fetches data from Supabase to ensure SEO and performance."]

**Client Component:** [File path, e.g., `src/components/LikeButton.tsx`]
    - *Why?* [e.g., "Needs access to `onClick` handlers and React state."]

---

## 4. Self-Reflection & Feedback

*This section must be completed **individually** by each team member.*

### Proudest Achievement

*What is the technically most difficult or most polished feature you built?*

Maxime Sourdin: For me, the most polished and technically challenging feature I built is the user account management system, particularly the account deletion functionality, which is securely handled through a custom Supabase Edge Function.

Grégoire Marchal: 

For me, the most technically challenging and polished features I built were the chat system and the full local deployment of the project using Docker.
Working with Docker was particularly difficult at first, and I struggled quite a bit to get everything running correctly. But once I finally managed to make it work, I was really happy and proud of the result.

### What Would You Improve?

*If you had more time, what would you add or improve in your project?*

Maxime Sourdin: If we had more time I would add a page to bet on drivers each race week-end.

Grégoire Marchal: 

If I had more time, I would turn the website into a 3D immersive experience.

### Course Feedback (Bonus)

*What did you enjoy about this course? What could be improved for next year?*

Maxime Sourdin: [Your answer here]

Grégoire Marchal: 

I found the course very educational and motivating.  
The Monday online sessions were especially helpful because they allowed us to review our projects in real time, which is much more effective than a simple lecture.  
These sessions kept us focused, which is often difficult in remote course, and helped us identify improvements both in our project and in our general development skills.
As for improvements, I do not have any particular ideas. However, the planned QCM platform could be very useful. It would allow us to train for the exams, but also to deepen our understanding of the topics covered in the course.

