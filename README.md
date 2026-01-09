# Flashcard AI 🧠

A premium, AI-powered flashcard application designed for efficient language learning. This project combines a modern Next.js interface with Spaced Repetition System (SRS) logic and AI-driven sentence recommendations.

![Flashcard AI Preview](https://via.placeholder.com/800x450?text=Flashcard+AI+Preview) 

## ✨ Features

- **Spaced Repetition System (SRS)**: Optimize your memory retention with graded difficulty buttons (Again, Hard, Good, Easy) that automatically schedule the next review time.
- **AI Sentence Recommendation**: Get contextually relevant example sentences for any English word using an external recommendation API.
- **Text-to-Speech (TTS)**: Built-in voice synthesis for words and example sentences to practice pronunciation.
- **Premium UI/UX**: Stunning glassmorphism design with fluid animations powered by Framer Motion and Lucide icons.
- **Fullstack Power**: Built with Next.js 15, Prisma ORM, and MySQL for a robust and persistent data experience.

## 🚀 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Database**: [MySQL](https://www.mysql.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **State Management**: React Hooks (useState)
- **Styling**: Vanilla CSS (Modern tokens & variables)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18+)
- MySQL Database
- External Recommendation API (Optional, defaults to `http://127.0.0.1:8000`)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hoonlucky7/flashcard.git
   cd flashcard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory and add your MySQL connection string:
   ```env
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/flashcard_db"
   ```

4. **Database setup**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🤖 API Integration

This app expects an external recommendation API running at `http://127.0.0.1:8000`. 

**Endpoint:** `POST /recommend`
**Request:** `{"word": "victory"}`
**Response:** `{"word": "victory", "sentences": [...]}`

The frontend uses a server action (`recommendSentence`) to proxy requests to this API, effectively bypassing CORS issues.

## 📄 License

MIT
