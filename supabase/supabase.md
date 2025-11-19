# Supabase Database – README

## 1. Introduction

This database is used for:  

- **User management and authentication**, including login functionality.  
- **Messaging between users**, with support for message threads.  
- **Message reactions** using emojis.  

It leverages Supabase's built-in `auth.users` table to handle user authentication.

---

## 2. Tables

### 2.1 `profiles`

The `profiles` table stores users' personal information. Each profile is linked to a user in `auth.users` and is used for authentication and display purposes.  

| Column       | Type   | Constraints                         | Description |
|--------------|--------|-------------------------------------|-------------|
| `id`         | uuid   | PK, FK → `auth.users(id)`           | Unique identifier for the user |
| `username`   | text   | UNIQUE, CHECK (≥3 characters)       | Unique username |
| `email`      | text   | UNIQUE                              | User's email address |
| `first_name` | text   | NULLABLE                             | User's first name |
| `last_name`  | text   | NULLABLE                             | User's last name |
| `birth_date` | date   | NULLABLE                             | User's birth date |
| `age`        | integer| NULLABLE                             | User's age |
| `address`    | text   | NULLABLE                             | User's address |

**Notes**:  
- `profiles` is used for both **displaying user information** and **authentication**.  
- `username` must be unique and have at least 3 characters.

---

### 2.2 `messages`

The `messages` table stores all messages sent by users. It also supports replies via the `parent_id` field (message threads).  

| Column       | Type                          | Constraints                                | Description |
|--------------|-------------------------------|--------------------------------------------|-------------|
| `id`         | bigint                        | PK, GENERATED ALWAYS AS IDENTITY           | Unique message ID |
| `user_id`    | uuid                          | FK → `auth.users(id)`                       | User who sent the message |
| `content`    | text                          | NOT NULL, CHECK (non-empty content)        | Message text |
| `created_at` | timestamp with time zone      | DEFAULT now()                              | Message creation date |
| `parent_id`  | bigint                        | FK → `messages(id)`                        | Parent message ID for replies |

**Notes**:  
- Messages can be standalone or replies (`parent_id`).  
- Constraints prevent empty messages from being inserted.

---

### 2.3 `reactions`

The `reactions` table allows users to react to messages with emojis.  

| Column       | Type   | Constraints                         | Description |
|--------------|--------|-------------------------------------|-------------|
| `id`         | bigint | PK, GENERATED ALWAYS AS IDENTITY    | Unique reaction ID |
| `message_id` | bigint | FK → `messages(id)`                  | ID of the message being reacted to |
| `user_id`    | uuid   | FK → `auth.users(id)`                | User who reacted |
| `emoji`      | text   | NOT NULL, CHECK (≤4 characters)     | Emoji used for reaction |

**Notes**:  
- Each reaction is associated with a specific message and user.  
- Emojis are limited to 4 characters.

---

## 3. Table Relationships

1. **`profiles` ↔ `auth.users`**  
   - Each profile corresponds to an authenticated user and is used for login.  

2. **`messages` ↔ `auth.users`**  
   - Each message is posted by a user.  

3. **`messages` ↔ `messages`**  
   - A message can have a parent, allowing message threads.  

4. **`reactions` ↔ `messages` & `auth.users`**  
   - Each reaction is linked to a message and the user who added it.

---

## 4. Important Constraints

- Primary keys (`PK`) ensure unique records.  
- Foreign keys (`FK`) maintain consistency between tables and authentication.  
- `CHECK` constraints prevent invalid values (empty content, overly long emoji, username too short).

---

## 5. Simplified Diagram
- Here is the ERD showing the relationships between tables:


<p align="center">
  <img src="img/supabase.png" alt="homePage" width="900">
</p>
