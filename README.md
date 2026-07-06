# Case 2 - Mini E-Commerce Website

This is a prototype of an e-commerce website developed for the case study. It includes a product listing page, product details with dynamic configuration options, and a local cart simulation.

## Technical Stack

* **Framework:** Next.js (React) with App Router
* **Styling:** Tailwind CSS
* **State Management:** Zustand
* **Data:** In-memory JSON structure
* **AI Tools:** Google Gemini and Claude (used for development assistance and layout structuring)

**Reasoning:** I chose Next.js for its efficient routing and Tailwind CSS for rapid UI development. Zustand was preferred for state management due to its lightweight structure and minimal boilerplate compared to alternatives like Redux. I used an in-memory JSON file to keep the application local and simple, as requested — no database was needed for this scope.

## How to Run

1. Clone the repository to your local machine.
2. Navigate to the project directory in your terminal.
3. Install dependencies:
```bash
   npm install
```
4. Start the development server:
```bash
   npm run dev
```
5. Open your browser and go to `http://localhost:3000`

## Self-Assessment

**What I would do differently:** In a real-world production environment, I would connect this project to a relational database (like PostgreSQL) using Prisma ORM to manage dynamic product data, rather than relying on a static JSON file.

**Challenges:** The main challenge was keeping the selected color/configuration in sync across the UI, the product image, and the cart item. I initially had a state mismatch where the cart displayed a different variant than the one actually selected on the product page. I resolved this by making sure the cart store always reads the currently selected variant object directly from the product state, instead of duplicating variant data separately — this guaranteed the color, config, and price shown in the cart always match what the user selected. I also paid attention to price calculations when switching between configurations, ensuring the total updates correctly based on the combination of screen size, processor, and memory selected.
