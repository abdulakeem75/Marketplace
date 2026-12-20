# Marketplace Web App

A full-stack marketplace web application built from scratch as a learning project. It is deployed and live.

## Tech Stack

**Backend**
- FastAPI
- SQLAlchemy ORM
- SQLite
- JWT authentication

**Frontend**
- HTML, CSS and vanilla JavaScript (5 pages)

**Deployment**
- Backend: Render
- Frontend: Netlify

## Features

- User registration and login with JWT authentication
- Database-backed listings
- REST API connecting the frontend to the backend

## Run Locally

```bash
git clone https://github.com/abdulakeem75/<repo-name>
cd <repo-name>
pip install -r requirements.txt
uvicorn main:app --reload

## What I Learned

Debugging real deployment issues: bcrypt version incompatibility, CORS errors, redirect bugs, and case-sensitive file paths on Netlify.

## Live Demo

https://abdul-marketplace.netlify.app/

## Author

Sanusi Abdulakeem - [GitHub](https://github.com/abdulakeem75)
