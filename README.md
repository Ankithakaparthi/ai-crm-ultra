

# AI First CRM Ultra

## Run Full Stack

docker-compose up --build

Frontend:
http://localhost:3000

Backend:
http://localhost:8000/docs

## Overview

AI CRM Ultra is an AI-first Healthcare Professional (HCP) interaction logging module designed for pharmaceutical field representatives.

The system allows users to:
- log doctor interactions through a simple frontend
- send interaction notes to an AI backend
- generate intelligent summaries and insights
- support HCP engagement workflows in a CRM-style interface

This project demonstrates a lightweight AI-powered CRM workflow using React, FastAPI, and Groq.

---

## Problem Statement

Traditional CRM systems often require manual entry of field interaction details. This makes the process:
- slow
- repetitive
- inconsistent
- difficult to analyze later

This project solves that by allowing field reps to enter natural-language interaction notes and receive AI-generated structured insights.

---

## Features

- React frontend for HCP interaction entry
- FastAPI backend for API handling
- Groq LLM integration for AI-generated interaction insights
- Swagger UI for backend testing
- Simple CRM dashboard for demo and assignment submission

---

## Tech Stack

### Frontend
- React
- Axios
- React Scripts

### Backend
- FastAPI
- Uvicorn
- Groq Python SDK

### AI Model
- Groq LLM
- `llama-3.3-70b-versatile` or `gemma2-9b-it`

---

## Project Structure

```bash
ai-crm-ultra/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── agent.py
│   │   └── __init__.py
│   └── venv/
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
