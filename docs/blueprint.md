# **App Name**: Career Compass

## Core Features:

- Career Assessment Form: A multi-step form for users to input their name, email, career goal, and answer skill-related questions.
- Assessment Progress Tracker: A progress bar displayed at the top of the assessment screen indicating the completion percentage.
- Static Roadmap Display: A dedicated page to display a predefined roadmap based on the user's chosen career goal.
- Roadmap Sections: Show Skill Level, Recommended Track, Timeline & Suggested Pace, Pricing Transparency, and Peer Learning Suggestions sections.
- Data Persistence: Saves the user's assessment answers and corresponding roadmap in Firestore after form submission.
- User Roadmap Retrieval: Fetches roadmap data for a specific user from Firestore, given their ID.

## Style Guidelines:

- Primary color: A muted blue (#6699CC) evokes trust and reliability.
- Background color: A light, desaturated blue (#F0F8FF) creates a calm, professional atmosphere.
- Accent color: A soft green (#8FBC8F) will highlight important calls to action and progress indicators, giving a sense of forward motion.
- Font: 'Inter', a sans-serif with a modern, neutral look suitable for both headlines and body text.
- Ensure a fully responsive design to render seamlessly on various devices and screen sizes.
- Use a loading state with a subtle animation, such as a spinner, after form submission to indicate processing.