Event Requirement Posting App

A full-stack application for posting and managing event service requirements (Planners, Performers, Crew). Built with Next.js (Frontend) and Node.js/Express + MongoDB (Backend).

🚀 Features

Multi-Step Wizard Form: Interactive form to capture event details.

Conditional Logic: Form steps change dynamically based on the selected hiring category (Planner vs. Performer vs. Crew).

Live Listings: View submitted requirements filtered by category.

REST API: Backend API handling data validation and storage.

MongoDB Integration: Flexible schema design to store category-specific data.

🛠️ Tech Stack

Frontend: Next.js 14+ (App Router), Tailwind CSS, Lucide React icons.

Backend: Node.js, Express.js.

Database: MongoDB (Atlas or Local).

⚙️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

Prerequisites

Node.js (v18 or higher)

MongoDB URI (Local or Atlas Connection String)

1. Backend Setup

Navigate to the server directory:

cd server


Install dependencies:

npm install


Create a .env file in the server folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string_here


Start the server:

npm run dev
# or
node server.js


You should see: 🚀 Server running on port 5000 and ✅ MongoDB Connected

2. Frontend Setup

Open a new terminal and navigate to the client directory:

cd client


Install dependencies:

npm install


(Optional) Create a .env.local file if you deploy to production, otherwise it defaults to localhost:

NEXT_PUBLIC_API_URL=http://localhost:5000


Start the development server:

npm run dev


Open http://localhost:3000 in your browser.

📂 Project Structure

.
├── client/                 # Next.js Frontend
│   ├── src/app/            # App Router Pages
│   │   ├── page.tsx        # Landing Page
│   │   ├── post-job/       # Multi-step Form
│   │   └── listings/       # Requirements Feed
│   ├── src/components/     # Reusable UI & Form Steps
│   └── ...
└── server/                 # Express Backend
    ├── config/             # DB Connection
    ├── models/             # Mongoose Schemas
    ├── routes/             # API Routes
    ├── controllers/        # Request Logic
    └── server.js           # Entry Point


🔌 API Endpoints

Method

Endpoint

Description

POST

/api/requirements

Submit a new requirement

GET

/api/requirements

Get all requirements

GET

/api/requirements?category=crew

Filter by category

🧪 Testing the Flow

Go to the Home Page.

Click "Post a Requirement".

Select a Category (e.g., Performer) -> notice the specific fields (Genre, Duration).

Submit the form.

You will be redirected to the Success view.

Click "View Listings" to see your submitted data.

📝 Submission Notes

Database: The app uses a single collection strategy with a discriminator field (hiringCategory) to handle different data structures efficiently.

Validation: Basic validation is implemented on both client and server sides.