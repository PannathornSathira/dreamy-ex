# Dreamy Sky ☁️💖

A joyful, bright, and highly interactive anniversary celebration web application built with modern web technologies. This project is designed with an "app-like" aesthetic featuring soft rounded corners, pastel gradients, and engaging micro-animations.

## ✨ Features

- **Centralized Configuration:** A single `config.js` file handles all the textual content, dates, and images, making it incredibly easy to customize the webpage without diving into the component code.
- **Hero Sky:** A stunning landing section featuring an animated panning cloud background and a bouncy, real-time "count-up" timer displaying the time spent together.
- **Fun Facts:** A beautifully responsive grid showcasing key relationship statistics with customized `lucide-react` icons and overlapping profile pictures.
- **Polaroid Gallery:** A nostalgic, masonry-style photo gallery where images are styled like scattered polaroids. Hovering over them triggers a satisfying straightening and bounce effect.
- **Sticky Notes:** A grid of pastel-colored sticky notes for displaying heartfelt messages.
- **Confetti Action Button:** A massive, inviting action button that fires a localized confetti explosion and opens a modal to "write a love note".

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/) powered by [Vite](https://vitejs.dev/) for lightning-fast HMR and building.
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) for rapid, utility-first styling.
- **Animations:** [Framer Motion](https://www.framer.com/motion/) for buttery-smooth spring animations and scroll-reveals.
- **Icons:** [Lucide React](https://lucide.dev/) for clean, consistent SVG iconography.
- **Effects:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) for celebratory particle effects.
- **Typography:** [Quicksand (Google Fonts)](https://fonts.google.com/specimen/Quicksand) for a soft, bubbly, and modern look.

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd "Dreamy Sky"
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the local URL provided in the terminal (usually `http://localhost:5173`).

## ⚙️ Configuration & Customization

To customize the website for a specific couple, simply open `src/config.js`. 

You can easily modify:
- **`couplesNames`** & **`anniversaryDate`**: To automatically update the main header and the real-time timer.
- **`profileImages`**: Links to the couple's photos.
- **`funFacts`**: Add, remove, or modify the stats. The layout will adapt automatically!
- **`polaroids`**: Update the image URLs and captions for the photo gallery.
- **`stickyNotes`**: Change the heartfelt messages and their background colors.
- **All Thai Text**: Modify buttons, headers, and modal placeholders.

No complex coding is required to make the site your own! 

---
*Designed with love for celebrating love.*
