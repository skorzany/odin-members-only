# odin-members-only

A lightweight, single-thread message board built with Express, EJS, and PostgreSQL for The Odin Project. Very basic styling.

This project focuses on authentication, session management, and tiered role-based authorization:

- <b>Guests</b>: Can browse message topics and content, but author details are hidden.
- <b>Registered Users</b>: Can create new posts and view details of their own messages.
- <b>Club Members</b>: Can view sensitive details (username and full name) for all messages.
- <b>Admins</b>: Can view all message details regardless of club status and delete any message on the board.

You can see the app live in action at [this link](https://odin-members-only-t3nc.onrender.com/).

## Tech Stack & Features

- <b>Authentication & Sessions</b>: Handled with [Passport.js](https://www.passportjs.org/) (Local Strategy) and `express-session`.
- <b>Authorization</b>: Role-based views restricting author metadata to verified Club Members.
- <b>Security</b>: Passwords are salted and hashed using [bcryptjs](https://www.npmjs.com/package/bcryptjs).
- <b>Database</b>: PostgreSQL.

## Testing roles & permissions

- <b>Becoming an Admin</b>: Simply click the "Admin privileges" box when registering a new account.
- <b>Becoming a Club Member</b>: Log in, navigate to the <b>Change Your Member Status</b> page, and enter the secret passcode below:

<details>
    <summary>Click to reveal the secret</summary>

secret: `admin123`

</details>

## Local Setup Instructions

Clone this repository and install dependencies.

Create a `.env` file in the root directory and add the following: `CONNECTION_STRING` for your postgresql db, and `SECRET` for becoming a club member.

Create a local PostgreSQL Database and run `node db/create_tables.js` to set up the schema, then start your server.

Have fun!
