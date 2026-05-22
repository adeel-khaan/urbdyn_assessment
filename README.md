# Lunch Buddies

An internal enterprise scheduling application that allows MegaCorp employees to book lunch meetings with random coworkers across office locations.


## Setup Instructions

### Prerequisites

- Python 3.11+
- Node.js 20+
- npm

### Backend (Local)

```bash
# From project root
python -m venv venv
venv\Scripts\activate

pip install -r backend/requirements.txt

cd backend

python manage.py migrate
python manage.py seed_offices
python manage.py runserver
```

API available at: http://localhost:8000

### Frontend (Local)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend available at: http://localhost:3000

---

## Docker Instructions

```bash
# Build and run all services
docker-compose up --build

# Stop
docker-compose down
```

- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- API Docs: http://localhost:8000/api/docs/