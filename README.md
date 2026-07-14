# 🎬 Movie Search App

A premium, modern web application that allows users to search for movies using the **OMDb API**. Built with native HTML5, CSS3, and modern asynchronous JavaScript, it features a glassmorphic aesthetic, responsive grid layouts, custom shimmer animations, and a focus on sleek user interactions.

---

## ✨ Features

- **Dynamic Search Querying**: Instantly query thousands of films, series, and episode details using the ODb database.
- **Glassmorphic Backdrop Modal overlays**: Clicking on a movie card loads a full-screen detailed view with a beautiful dark translucent overlay, blurring the background cards (`backdrop-filter`) for focus.
- **Modern Shimmer Loader**: A premium visual animation loader (skeleton cards) runs while movie results are being fetched, creating a seamless user experience.
- **Robust Error States**: Dynamic visual alert states guide the user if structural queries or API fetches return empty responses.
- **Adaptive Vector Assets**: Responsive, scalable icon designs provided via the **Lucide Icons** library.
- **Smart Image Fallback**: Automatically fallbacks to clean cinematic placeholder graphics if the movie does not contain a poster (`Poster: "N/A"`) in the database.
- **No-Stretch Image Scaling**: Implements `object-fit: cover` parameters so all cards scale posters crop-consistently despite varying aspect ratios.

---

## 🛠️ Built With

- **HTML5**: Semantic tags to establish page hierarchy.
- **CSS3 (Custom Styling)**: Advanced variables, transitions, cubic-beziers, layout properties (`CSS Grid` and `Flexbox`), and blur filters.
- **JavaScript (ES6+)**: Async/Await fetch calls, DOM manipulation, custom event listeners, and dynamic template rendering.
- **OMDb API**: Open Movie Database integration.
- **Lucide Icons**: SVG vector library icons.

---

## 🚀 Getting Started

### Prerequisites
You need an API Key from OMDb to load results.
1. Visit [OMDb API](http://www.omdbapi.com/apikey.aspx).
2. Register for a **Free API Key** (up to 1,000 matches per day).

### Installation & Configuration

1. Clone or download this project's directory path.
2. Open `script.js` in a text editor of your choice.
3. Locate the `API_KEY` declaration at the top of the file:
   ```javascript
   const API_KEY = "YOUR_OMDB_API_KEY";
   ```
4. Replace `"YOUR_OMDB_API_KEY"` with the key sent to your email.
5. Save the file.

### Serving Locally
To view the project, simply open `index.html` directly in any web browser, or use a local development server like **Live Server** in VS Code.

---

## 🎨 Interactive Design Architecture

- **Primary Colors**: Deep space background (`#0D0B14`), Card highlights (`#2A2438`), Code-Red Accents (`#E8293C`).
- **Card Hover States**: Cards elevate vertically (`translateY(-5px)`) and change border boundaries with a drop-shadow.
- **Keyframe Animators**: Custom `@keyframes pulse-glow` for warning vectors and `@keyframes loading-shimmer` for skeleton grid blocks.
