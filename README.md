🚀 GenderApp

A modern Next.js application that predicts gender based on a given name using the Genderize API
.
Built with custom CSS, glowing animations, and sleek UI components.

✨ Features

🌐 Next.js App Router (Server + Client Components)

🔮 Predict gender, probability, and sample count from Genderize API

🎨 Custom CSS styling (no Tailwind)

🌈 Animated glowing Navbar & Footer

⚡ Smooth hover effects & transitions

📱 Responsive design (works on desktop & mobile)

📂 Project Structure

genderapp/
│
├── app/
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout with Navbar & Footer
│   ├── page.js            # Home page
│   └── gender/
│       ├── page.js        # Gender Predictor page (client component)
│       └── Gender.css     # Styles for gender form & results
│
├── components/
│   ├── Navbar.js          # Top navigation bar
│   └── Footer.js          # Footer with glowing effect
│
├── package.json
└── README.md

⚙️ Installation

Clone the repo:
git clone https://github.com/yourusername/genderapp.git
cd genderapp

Install dependencies:
npm install

Run the development server:
npm run dev

Open http://localhost:3000 in your browser.

🔮 Usage

Navigate to the Predict page.

Enter a name (e.g., peter).

Get results with:

Gender → male/female

Probability → prediction confidence (%)

Count → number of samples from dataset

Name → the searched name

🎨 Styling & Animations

Navbar → sticky top, gradient logo, animated glowing underline on hover

Footer → animated glowing border effect with gradient brand text

Forms & Cards → smooth hover, shadows, fade-in animations

📜 License

MIT License © 2025 — Built with ❤️ using Next.js
Ahmed Ayoub