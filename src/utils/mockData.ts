import { BlogPost } from '../types/blog';

export const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Getting Started with HTML5 Semantic Elements',
    description: 'Learn about HTML5 semantic elements and how they improve web accessibility and SEO.',
    content: `# Introduction to HTML5 Semantic Elements

HTML5 semantic elements provide meaningful structure to web documents, making them more accessible to both users and search engines. These elements clearly describe their meaning in a human and machine-readable way.

## What are Semantic Elements?

Semantic elements are HTML elements that have meaning. They tell both the browser and the developer what kind of content they contain. Examples include:

- <header> - Defines a header for a document or section
- <nav> - Defines navigation links
- <main> - Specifies the main content of a document
- <article> - Defines independent, self-contained content
- <section> - Defines a section in a document
- <aside> - Defines content aside from the page content
- <footer> - Defines a footer for a document or section

## Benefits of Using Semantic Elements

Using semantic HTML elements provides several advantages:

### Improved Accessibility
Screen readers and other assistive technologies can better understand and navigate your content when you use semantic elements properly.

### Better SEO
Search engines can better understand the structure and importance of your content, potentially improving your search rankings.

### Cleaner Code
Semantic elements make your HTML more readable and maintainable for other developers.

## Best Practices

When implementing semantic HTML:

- Use heading elements (h1-h6) in hierarchical order
- Wrap main content in a <main> element
- Use <article> for standalone content
- Implement proper landmark roles
- Always include alt text for images

By following these practices, you'll create more accessible and SEO-friendly web pages.`,
    category: 'Development',
    subcategory: 'HTML',
    tags: ['HTML5', 'Semantic', 'Web Development'],
    date: 'Jan 15, 2025',
    createdAt: new Date('2025-01-15')
  },
  {
    id: '2',
    title: 'CSS Grid vs Flexbox: When to Use What',
    description: 'A comprehensive guide to choosing between CSS Grid and Flexbox for your layouts.',
    content: `# CSS Grid vs Flexbox: The Ultimate Layout Guide

Understanding the differences between CSS Grid and Flexbox is crucial for modern web development. Both are powerful layout systems, but they excel in different scenarios.

## CSS Flexbox: One-Dimensional Layouts

Flexbox is designed for one-dimensional layouts - either a row or a column. It's perfect for:

- Navigation bars
- Card layouts
- Centering content
- Distributing space between items

### Key Flexbox Properties

- display: flex
- flex-direction: row | column
- justify-content: center | space-between | space-around
- align-items: center | flex-start | flex-end
- flex-wrap: wrap | nowrap

## CSS Grid: Two-Dimensional Layouts

CSS Grid excels at two-dimensional layouts where you need to control both rows and columns simultaneously.

### When to Use Grid

- Complex page layouts
- Magazine-style designs
- Dashboard interfaces
- Any layout requiring precise positioning

### Essential Grid Properties

- display: grid
- grid-template-columns: repeat(3, 1fr)
- grid-template-rows: auto
- grid-gap: 20px
- grid-area: header | main | sidebar

## Making the Right Choice

### Choose Flexbox when:
- Working with a single dimension
- Distributing space between items
- Aligning items within a container
- Building navigation components

### Choose Grid when:
- Creating complex layouts
- Need precise control over rows and columns
- Building responsive designs with specific breakpoints
- Working with overlapping elements

## Conclusion

Both Flexbox and Grid are essential tools in modern CSS. They complement each other perfectly - use Grid for overall page layout and Flexbox for component-level arrangements.`,
    category: 'Development',
    subcategory: 'CSS',
    tags: ['CSS', 'Grid', 'Flexbox', 'Layout'],
    date: 'Jan 12, 2025',
    createdAt: new Date('2025-01-12')
  },
  {
    id: '3',
    title: 'Modern JavaScript ES6+ Features Every Developer Should Know',
    description: 'Essential modern JavaScript features that will improve your code quality and productivity.',
    content: `# Essential ES6+ Features for Modern JavaScript Development

Modern JavaScript has evolved significantly with ES6+ features that make code more readable, maintainable, and powerful. Here are the most important features every developer should master.

## 1. Arrow Functions

Arrow functions provide a more concise syntax and lexical 'this' binding:

- Shorter syntax: const add = (a, b) => a + b
- No binding of 'this', 'arguments', 'super', or 'new.target'
- Cannot be used as constructors

## 2. Template Literals

Template literals allow embedded expressions and multi-line strings:

- Use backticks instead of quotes
- Embed variables with \${variable}
- Support multi-line strings naturally
- Enable tagged templates for advanced use cases

## 3. Destructuring Assignment

Extract values from arrays or properties from objects:

### Array Destructuring
- const [first, second] = array
- Skip elements with commas: [first, , third]
- Rest operator: [first, ...rest]

### Object Destructuring
- const {name, age} = person
- Rename variables: {name: fullName}
- Default values: {name = 'Unknown'}

## 4. Spread and Rest Operators

The three dots (...) operator has multiple uses:

### Spread Operator
- Expand arrays: [...array1, ...array2]
- Copy objects: {...originalObject}
- Function arguments: func(...args)

### Rest Parameters
- Collect remaining arguments: function(...args)
- Destructuring remainder: [first, ...rest]

## 5. Promises and Async/Await

Handle asynchronous operations elegantly:

### Promises
- Better than callbacks for async operations
- Chain with .then() and .catch()
- Use Promise.all() for concurrent operations

### Async/Await
- Write asynchronous code that looks synchronous
- Use try/catch for error handling
- Always return promises from async functions

## 6. Modules (Import/Export)

Organize code into reusable modules:

- Named exports: export const myFunction = () => {}
- Default exports: export default MyComponent
- Import syntax: import {myFunction} from './module'
- Dynamic imports: import('./module').then(...)

## Best Practices

- Use const by default, let when reassignment is needed
- Prefer arrow functions for callbacks and short functions
- Use template literals for string interpolation
- Destructure objects and arrays when appropriate
- Always handle promise rejections
- Use modules to organize your code

These features form the foundation of modern JavaScript development and will significantly improve your code quality and developer experience.`,
    category: 'Development',
    subcategory: 'JavaScript',
    tags: ['JavaScript', 'ES6', 'Modern JS'],
    date: 'Jan 10, 2025',
    createdAt: new Date('2025-01-10')
  },
  {
    id: '4',
    title: 'React Hooks: useState and useEffect in Practice',
    description: 'Master React\'s most important hooks with real-world examples and best practices.',
    content: `# Mastering React Hooks: useState and useEffect

React hooks have revolutionized how we write React components, allowing us to use state and lifecycle features in functional components. Let's dive deep into the two most essential hooks.

## useState Hook: Managing Component State

The useState hook allows you to add state to functional components.

### Basic Syntax

- const [state, setState] = useState(initialValue)
- Returns an array with current state and setter function
- State updates are asynchronous
- Functional updates: setState(prevState => newState)

### Common Patterns

#### Simple State
- const [count, setCount] = useState(0)
- const [name, setName] = useState('')
- const [isVisible, setIsVisible] = useState(false)

#### Object State
- const [user, setUser] = useState({name: '', email: ''})
- Always spread previous state: setUser({...user, name: 'John'})
- Consider multiple useState calls for unrelated state

#### Array State
- const [items, setItems] = useState([])
- Add item: setItems([...items, newItem])
- Remove item: setItems(items.filter(item => item.id !== id))
- Update item: setItems(items.map(item => item.id === id ? updatedItem : item))

## useEffect Hook: Side Effects and Lifecycle

The useEffect hook handles side effects in functional components.

### Basic Patterns

#### Effect on Every Render
- useEffect(() => { /* effect */ })
- Runs after every render
- Use sparingly to avoid performance issues

#### Effect with Dependencies
- useEffect(() => { /* effect */ }, [dependency])
- Only runs when dependencies change
- Empty array [] runs only once (componentDidMount)

#### Cleanup Function
- useEffect(() => { return () => { /* cleanup */ } })
- Runs before component unmounts
- Clean up subscriptions, timers, event listeners

### Real-World Examples

#### Data Fetching
- Fetch data on component mount
- Handle loading and error states
- Cancel requests on unmount to prevent memory leaks

#### Event Listeners
- Add listeners in useEffect
- Remove listeners in cleanup function
- Use dependency array to control when to re-add

#### Timers and Intervals
- Set up timers in useEffect
- Clear timers in cleanup function
- Be careful with dependencies to avoid infinite loops

## Best Practices

### useState Best Practices
- Use multiple useState calls for unrelated state
- Use functional updates when new state depends on previous state
- Consider useReducer for complex state logic
- Initialize state lazily for expensive computations

### useEffect Best Practices
- Always include dependencies in the dependency array
- Use ESLint plugin to catch missing dependencies
- Separate concerns into multiple useEffect hooks
- Clean up side effects to prevent memory leaks
- Use custom hooks to extract reusable logic

## Common Pitfalls

- Forgetting dependencies in useEffect
- Mutating state directly instead of using setter
- Creating infinite loops with useEffect
- Not cleaning up subscriptions and timers
- Overusing useEffect for derived state

## Conclusion

useState and useEffect are the foundation of React hooks. Master these two hooks, and you'll be well on your way to writing clean, efficient React components. Remember to always think about dependencies, cleanup, and state immutability.`,
    category: 'Development',
    subcategory: 'React',
    tags: ['React', 'Hooks', 'useState', 'useEffect'],
    date: 'Jan 8, 2025',
    createdAt: new Date('2025-01-08')
  },
  {
    id: '5',
    title: 'Crafting the Perfect Tech Resume',
    description: 'Tips and strategies for creating a resume that stands out in the tech industry.',
    content: `# Crafting the Perfect Tech Resume: A Complete Guide

Your resume is your first impression to potential employers in the competitive tech industry. Here's how to create a resume that stands out and gets you interviews.

## Resume Structure and Format

### Essential Sections
- Contact Information
- Professional Summary/Objective
- Technical Skills
- Work Experience
- Projects
- Education
- Certifications (if relevant)

### Formatting Guidelines
- Keep it to 1-2 pages maximum
- Use a clean, professional font (Arial, Calibri, or similar)
- Maintain consistent formatting throughout
- Use bullet points for easy scanning
- Include plenty of white space
- Save as PDF to preserve formatting

## Writing an Impactful Professional Summary

Your summary should be 2-3 lines that highlight:
- Your role and years of experience
- Key technical skills
- Notable achievements or specializations

### Example
"Full-stack developer with 3+ years of experience building scalable web applications using React, Node.js, and AWS. Proven track record of improving application performance by 40% and leading cross-functional teams."

## Technical Skills Section

### Organization Tips
- Group skills by category (Languages, Frameworks, Tools, etc.)
- List skills in order of proficiency
- Only include skills you can discuss confidently
- Use specific versions when relevant

### Categories to Include
- Programming Languages
- Frameworks and Libraries
- Databases
- Cloud Platforms
- Development Tools
- Methodologies (Agile, DevOps, etc.)

## Work Experience: The STAR Method

Use the STAR method (Situation, Task, Action, Result) to describe your achievements:

### Structure Each Bullet Point
- Start with action verbs (Developed, Implemented, Optimized)
- Include specific technologies used
- Quantify results whenever possible
- Focus on impact, not just responsibilities

### Example Bullet Points
- "Developed a React-based dashboard that reduced customer support tickets by 30%"
- "Optimized database queries resulting in 50% faster page load times"
- "Led a team of 4 developers to deliver a mobile app 2 weeks ahead of schedule"

## Projects Section

### What to Include
- Personal projects that demonstrate skills
- Open source contributions
- Hackathon projects
- Side projects with real users

### Project Description Format
- Brief description of what the project does
- Technologies used
- Your specific contributions
- Link to live demo or GitHub repository
- Quantifiable results if available

## Education Section

### For Recent Graduates
- Include GPA if 3.5 or higher
- Mention relevant coursework
- Include academic projects
- List honors and awards

### For Experienced Professionals
- Keep it brief (degree, school, graduation year)
- Focus more on experience and projects
- Include only if relevant to the position

## ATS Optimization

### Applicant Tracking System Tips
- Use standard section headings
- Include keywords from job descriptions
- Avoid graphics, tables, and complex formatting
- Use standard fonts and formatting
- Include both acronyms and full terms (e.g., "AI" and "Artificial Intelligence")

## Common Mistakes to Avoid

- Including irrelevant work experience
- Using generic job descriptions
- Forgetting to quantify achievements
- Including outdated technologies
- Making it too long or too short
- Using unprofessional email addresses
- Including personal information (age, photo, marital status)

## Final Tips

- Tailor your resume for each application
- Use active voice throughout
- Proofread multiple times for errors
- Get feedback from peers in the industry
- Keep your resume updated regularly
- Consider using a modern, clean template

Remember, your resume should tell a story of growth, impact, and technical expertise. Focus on achievements rather than responsibilities, and always quantify your impact when possible.`,
    category: 'Job Switch',
    subcategory: 'Resume',
    tags: ['Resume', 'Career', 'Tech Jobs'],
    date: 'Jan 5, 2025',
    createdAt: new Date('2025-01-05')
  },
  {
    id: '6',
    title: 'Daily Meditation: Building a Sustainable Practice',
    description: 'How to establish and maintain a daily meditation routine for mental clarity.',
    content: `# Building a Sustainable Daily Meditation Practice

Meditation has been a game-changer in my daily routine, providing mental clarity, reduced stress, and improved focus. Here's how to build and maintain a consistent practice.

## Why Meditate Daily?

### Mental Benefits
- Reduced stress and anxiety
- Improved focus and concentration
- Better emotional regulation
- Enhanced self-awareness
- Increased mental clarity

### Physical Benefits
- Lower blood pressure
- Improved sleep quality
- Reduced inflammation
- Stronger immune system
- Better pain management

## Starting Your Practice

### Begin Small
- Start with just 5 minutes daily
- Consistency matters more than duration
- Gradually increase time as habit forms
- Don't aim for perfection

### Choose Your Time
- Morning meditation sets positive tone for the day
- Evening practice helps process the day's events
- Lunch break meditation provides midday reset
- Pick a time you can stick to consistently

## Types of Meditation

### Mindfulness Meditation
- Focus on present moment awareness
- Observe thoughts without judgment
- Return attention to breath when mind wanders
- Most researched and accessible form

### Breathing Meditation
- Concentrate on natural breath rhythm
- Count breaths from 1 to 10, then repeat
- Notice sensations of breathing
- Simple and effective for beginners

### Body Scan Meditation
- Systematically focus on different body parts
- Notice sensations without trying to change them
- Promotes relaxation and body awareness
- Great for stress relief and sleep

### Loving-Kindness Meditation
- Send well-wishes to yourself and others
- Cultivates compassion and positive emotions
- Helps with difficult relationships
- Reduces negative self-talk

## Creating the Right Environment

### Physical Space
- Find a quiet, comfortable spot
- Use the same location daily
- Minimize distractions (phone, notifications)
- Consider using a meditation cushion or chair

### Mental Preparation
- Set clear intention for practice
- Let go of expectations
- Accept whatever arises during meditation
- Remember it's called "practice" for a reason

## Overcoming Common Challenges

### "I Can't Stop Thinking"
- This is normal and expected
- The goal isn't to stop thoughts
- Notice thoughts and gently return to focus
- Each return is a moment of mindfulness

### "I Don't Have Time"
- Even 5 minutes makes a difference
- Wake up 10 minutes earlier
- Use commute time (if not driving)
- Replace some social media time with meditation

### "I Keep Forgetting"
- Set a daily reminder on your phone
- Link meditation to existing habit
- Use meditation apps with notifications
- Put meditation cushion in visible location

## Building Consistency

### Habit Stacking
- Attach meditation to existing routine
- "After I brush my teeth, I will meditate"
- "Before I check email, I will meditate"
- Use established habits as triggers

### Track Your Progress
- Use a meditation app or journal
- Mark calendar days when you meditate
- Notice changes in mood and stress levels
- Celebrate small wins and streaks

## Advanced Practices

### Extending Duration
- Gradually increase by 2-5 minutes weekly
- Work up to 20-30 minutes daily
- Quality over quantity always
- Listen to your body and mind

### Exploring Different Techniques
- Try various meditation styles
- Attend meditation groups or classes
- Use guided meditations initially
- Eventually practice in silence

## Measuring Success

### Internal Indicators
- Increased calmness throughout day
- Better response to stressful situations
- Improved sleep quality
- Enhanced emotional awareness
- Greater sense of well-being

### External Indicators
- Better relationships
- Improved work performance
- More patience with others
- Clearer decision-making
- Increased creativity

## Final Thoughts

Remember that meditation is a practice, not a performance. Some days will feel easier than others, and that's completely normal. The key is showing up consistently, even when you don't feel like it.

Start small, be patient with yourself, and trust the process. The benefits of daily meditation compound over time, creating lasting positive changes in your mental, emotional, and physical well-being.

Your future self will thank you for starting this transformative practice today.`,
    category: 'Personal',
    subcategory: 'Spiritual',
    tags: ['Meditation', 'Mindfulness', 'Spiritual Growth'],
    date: 'Jan 3, 2025',
    createdAt: new Date('2025-01-03')
  }
];