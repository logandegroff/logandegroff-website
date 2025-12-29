# Logan De Groff - Personal Website

A modern personal website combining a professional portfolio/resume with a life tracking dashboard.

## Features

### Public Portfolio
- **Hero Section** - Eye-catching introduction with animated gradients
- **About Section** - Personal background and key highlights
- **Experience** - Professional work history at Nextiva
- **Achievements** - Notable accomplishments including Eagle Scout
- **Contact** - Social links and contact information

### Private Life Dashboard
- **Daily Habits** - Track and maintain daily habits with streaks
- **Goals Progress** - Monitor yearly goals with visual progress bars
- **Health Metrics** - Water intake, sleep, steps, and more
- **Mood Tracking** - Daily mood check-ins
- **Calendar** - Upcoming events and appointments
- **Quick Actions** - Fast logging for workouts, reading, expenses

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Authentication**: NextAuth.js
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/logandegroff/logandegroff-website.git
cd logandegroff-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create environment file:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Update the environment variables in `.env.local`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
src/
├── app/
│   ├── dashboard/     # Life tracking dashboard
│   ├── login/         # Authentication page
│   ├── globals.css    # Global styles
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Homepage (portfolio)
├── components/
│   └── Navigation.tsx # Main navigation component
└── lib/               # Utility functions
\`\`\`

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
- `primary` - Main brand colors (blue tones)
- `accent.coral` - Warm accent color
- `accent.gold` - Achievement highlights
- `accent.mint` - Success/completion states
- `accent.lavender` - Calm/meditation themes

### Content
Update the content in `src/app/page.tsx` to reflect your own:
- Professional experience
- Achievements and awards
- Social media links
- Contact information

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Configure environment variables
4. Deploy

### Other Platforms
Build the static site:
\`\`\`bash
npm run build
\`\`\`

## Demo Access

For testing the dashboard, use:
- **Email**: logan@logandegroff.com
- **Password**: demo123

## License

MIT License - feel free to use this as a template for your own personal site!

## Author

**Logan De Groff**
- LinkedIn: [@logandegroff](https://www.linkedin.com/in/logandegroff/)
- Instagram: [@logandegroff](https://www.instagram.com/logandegroff/)
- Website: [logandegroff.com](https://logandegroff.com)

