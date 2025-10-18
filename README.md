# HN Scout

A modern, responsive Hacker News client built with Next.js that ranks stories by a custom quality score.

## Features

- **Paginated Story List**: Browse Hacker News front page stories with pagination
- **Custom Quality Score**: Stories are ranked by a proprietary algorithm considering points, comments, and recency
- **Detail Pages**: View full story details and latest comments
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Grid Layout**: YouTube-like card grid UI for better visual exploration
- **Accessibility**: Keyboard navigation and ARIA attributes
- **Error Handling**: Graceful error states with retry functionality

## Scoring Algorithm

The quality score is calculated using this heuristic formula:

```
score = (points × 0.6) + (num_comments × 0.3) - (age_in_hours × 0.1)
```

This formula prioritizes:
- **Points (60%)**: Community upvotes
- **Comments (30%)**: Discussion engagement
- **Recency (10% penalty)**: Penalizes older stories to favor fresh content

Stories are sorted by score in descending order on each page (not globally across all pages).

## Tech Stack

- **Next.js 14** (Pages Router)
- **Tailwind CSS** for styling
- **Axios** for API calls
- **date-fns** for time formatting
- **Hacker News Algolia API**

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
hn-scout/
├── pages/
│   ├── [page].js          # Paginated story list
│   └── item/[id].js       # Story detail page
├── components/
│   ├── PostCard.js        # Individual story card
│   ├── Pagination.js      # Pagination controls
│   ├── Loader.js          # Loading spinner
│   └── ErrorState.js      # Error display
├── utils/
│   └── scoring.js         # Quality score calculation
├── styles/
│   └── globals.css        # Global styles
├── public/
│   └── favicon.ico        # App favicon
└── README.md
```

## API Usage

This app uses the [Hacker News Algolia API](https://hn.algolia.com/api):

- `/api/v1/search`: Fetch front page stories
- `/api/v1/items/{id}`: Fetch individual story details
- `/api/v1/search?tags=comment,story_{id}`: Fetch story comments

## UI/UX Decisions

- **Light Theme with Orange Accents**: Matches Hacker News branding
- **Inter Font**: Clean, modern typography
- **Skeleton Loaders**: Smooth loading experience
- **Mobile-First**: Responsive design prioritizing mobile users
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## Deployment

Deploy to Vercel for optimal performance:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

## Possible Improvements

- **Global Ranking**: Implement cross-page ranking for true "best" stories
- **Infinite Scroll**: Alternative to pagination for better UX
- **Domain Filtering**: Filter stories by source domain
- **Reading List**: Save interesting stories locally
- **Search Functionality**: Search through HN stories
- **Real-time Updates**: Live story ranking updates

## AI Tools Used

This project was built with assistance from Blackbox AI, which helped with:
- Code generation and optimization
- Algorithm design for quality scoring
- UI/UX suggestions
- Documentation writing

## License

MIT License - feel free to use and modify as needed.
