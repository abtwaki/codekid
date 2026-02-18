/**
 * Child-friendly HTML, CSS & JavaScript course content.
 * Curriculum structure aligned with freeCodeCamp (freecodecamp.org).
 * Lesson text and quizzes are written for elementary learners.
 */

import type { CourseModule, LessonStage } from '../types/course';

const htmlStages: LessonStage[] = [
  {
    id: 'html-1',
    order: 1,
    title: 'What is HTML?',
    description: 'Meet the language that builds web pages.',
    content: 'HTML stands for HyperText Markup Language. It is like the skeleton of a web page. Every website you visit is made with HTML! We use "tags" like <html>, <head>, and <body> to tell the computer what each part is.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-html-1',
      title: 'Spot the tag',
      instructions: 'Which tag is used to start every HTML page?',
      options: ['<html>', '<body>', '<head>'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What does HTML stand for?',
        options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language'],
        correctIndex: 0,
        explanation: 'HTML stands for HyperText Markup Language.',
      },
      {
        id: 'q2',
        question: 'HTML is like the _____ of a web page.',
        options: ['skeleton', 'skin', 'brain'],
        correctIndex: 0,
        explanation: 'HTML is the structure, like a skeleton.',
      },
    ],
  },
  {
    id: 'html-2',
    order: 2,
    title: 'Head and Body',
    description: 'Two main parts of a page.',
    content: 'An HTML page has two main parts inside <html>: <head> and <body>. The head holds information about the page (like its title). The body holds what you see: text, pictures, and buttons.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-html-2',
      title: 'Where does the title go?',
      instructions: 'Where do we put the page title?',
      options: ['In the <body>', 'In the <head>', 'After </html>'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What is inside the <body> tag?',
        options: ['What users see on the page', 'Secret information', 'Only the title'],
        correctIndex: 0,
      },
      {
        id: 'q2',
        question: 'Which tag comes first: <head> or <body>?',
        options: ['<head>', '<body>', 'Either'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'html-3',
    order: 3,
    title: 'Headings',
    description: 'Big and small titles.',
    content: 'We use heading tags to make titles. <h1> is the biggest (main title). Then <h2>, <h3>, up to <h6> get smaller. Always use only one <h1> per page!',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-html-3',
      title: 'Pick the biggest heading',
      instructions: 'Which tag makes the biggest heading?',
      options: ['<h6>', '<h1>', '<h3>'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'How many <h1> tags should you use on one page?',
        options: ['One', 'As many as you want', 'Zero'],
        correctIndex: 0,
      },
      {
        id: 'q2',
        question: 'Which is smaller: <h2> or <h4>?',
        options: ['<h2>', '<h4>', 'They are the same'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'html-4',
    order: 4,
    title: 'Paragraphs',
    description: 'Writing normal text.',
    content: 'To show a paragraph of text we use <p>. Everything between <p> and </p> is one paragraph. Browsers add a little space between paragraphs so they are easy to read.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-html-4',
      title: 'Paragraph tag',
      instructions: 'Which tag is used for a paragraph?',
      options: ['<par>', '<p>', '<text>'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What tag do we use for a paragraph?',
        options: ['<p>', '<para>', '<paragraph>'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'html-5',
    order: 5,
    title: 'Links',
    description: 'Click to go somewhere.',
    content: 'Links let users go to another page or website. We use the <a> tag. The "href" part tells where the link goes: <a href="https://example.com">Click here</a>. The text between the tags is what people click on.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-html-5',
      title: 'What does href do?',
      instructions: 'What does the href in <a href="..."> tell the browser?',
      options: ['The color of the link', 'Where the link goes', 'The size of the text'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'Which tag is used to make a link?',
        options: ['<link>', '<a>', '<url>'],
        correctIndex: 1,
      },
      {
        id: 'q2',
        question: 'Where do we put the URL in a link?',
        options: ['In the <body>', 'In the href attribute', 'After </a>'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'html-6',
    order: 6,
    title: 'Images',
    description: 'Adding pictures to your page.',
    content: 'We use <img> to show a picture. We need to tell the browser where the image is with "src": <img src="photo.jpg" alt="A photo">. The "alt" text describes the image for people who cannot see it.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-html-6',
      title: 'Image tag',
      instructions: 'Which attribute is required for <img> to show a picture?',
      options: ['alt', 'src', 'link'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'Why is "alt" text important on images?',
        options: ['It makes the image load faster', 'It describes the image for accessibility', 'It changes the image size'],
        correctIndex: 1,
      },
    ],
  },
];

const cssStages: LessonStage[] = [
  {
    id: 'css-1',
    order: 7,
    title: 'What is CSS?',
    description: 'Making pages pretty.',
    content: 'CSS stands for Cascading Style Sheets. It controls colors, fonts, sizes, and layout. HTML is the structure; CSS is the style. We can change how things look without changing the HTML.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-css-1',
      title: 'CSS purpose',
      instructions: 'What does CSS control?',
      options: ['The structure of the page', 'The style (colors, fonts)', 'Where the page is stored'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What does CSS stand for?',
        options: ['Cascading Style Sheets', 'Computer Style System', 'Color Size Shape'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'css-2',
    order: 8,
    title: 'Selectors',
    description: 'Choosing what to style.',
    content: 'We use "selectors" to choose which part of the page to style. For example: p { color: red; } styles all paragraphs. We can select by tag name (p, h1), or later by class and id.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-css-2',
      title: 'Select paragraphs',
      instructions: 'Which selector styles all paragraphs?',
      options: ['paragraph', 'p', '.p'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'In "p { color: red; }", what is "p"?',
        options: ['A property', 'A selector', 'A value'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'css-3',
    order: 9,
    title: 'Colors',
    description: 'Changing text and background color.',
    content: 'We can set color (text color) and background-color. Colors can be names (red, blue) or codes (#FF0000 for red). Try: p { color: blue; background-color: yellow; }',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-css-3',
      title: 'Background color',
      instructions: 'Which property sets the background color?',
      options: ['background-color', 'bgcolor', 'color-background'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'Which property changes the text color?',
        options: ['text-color', 'color', 'font-color'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'css-4',
    order: 10,
    title: 'Fonts and size',
    description: 'Changing how text looks.',
    content: 'font-family chooses the font (e.g. Arial, Georgia). font-size sets how big the text is (e.g. 16px, 1.5em). font-weight can be normal or bold.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-css-4',
      title: 'Font size',
      instructions: 'Which property sets the text size?',
      options: ['text-size', 'font-size', 'size'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What does font-weight: bold do?',
        options: ['Makes text bigger', 'Makes text bold', 'Makes text red'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'css-5',
    order: 11,
    title: 'Classes',
    description: 'Styling specific elements.',
    content: 'In HTML we can add class="my-class" to an element. In CSS we select it with a dot: .my-class { color: green; }. Many elements can share the same class.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-css-5',
      title: 'Class selector',
      instructions: 'How do we select elements with class "highlight" in CSS?',
      options: ['highlight', '.highlight', '#highlight'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'In CSS, what does a dot (.) before a name mean?',
        options: ['ID selector', 'Class selector', 'Tag selector'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'css-6',
    order: 12,
    title: 'Box model',
    description: 'Padding and margin.',
    content: 'Every element is a box. padding is space inside the box; margin is space outside. border goes around the edge. We can set each with padding: 10px; margin: 5px; border: 1px solid black;',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-css-6',
      title: 'Padding vs margin',
      instructions: 'Which is space *inside* the box?',
      options: ['margin', 'padding', 'border'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What is "margin" in the box model?',
        options: ['Space inside the box', 'Space outside the box', 'The border line'],
        correctIndex: 1,
      },
    ],
  },
];

const jsStages: LessonStage[] = [
  {
    id: 'js-1',
    order: 13,
    title: 'What is JavaScript?',
    description: 'Making pages interactive.',
    content: 'JavaScript (JS) is a programming language that runs in the browser. It can change what you see, react to clicks, and do math. HTML = structure, CSS = style, JS = behavior.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-js-1',
      title: 'JavaScript role',
      instructions: 'What does JavaScript add to a web page?',
      options: ['Structure', 'Style', 'Behavior and interactivity'],
      type: 'multiple-choice',
      correctIndex: 2,
    },
    quiz: [
      {
        id: 'q1',
        question: 'Where does JavaScript usually run?',
        options: ['On a server only', 'In the browser', 'Only on mobile'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'js-2',
    order: 14,
    title: 'Variables',
    description: 'Storing information.',
    content: 'A variable is a named box that holds a value. We create one with let: let name = "CodeKid"; Now name holds the text "CodeKid". We can change it later: name = "Super Coder";',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-js-2',
      title: 'Declare a variable',
      instructions: 'Which keyword do we use to create a variable we can change?',
      options: ['var', 'let', 'variable'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What is a variable?',
        options: ['A type of loop', 'A named place to store a value', 'A function'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'js-3',
    order: 15,
    title: 'Numbers and strings',
    description: 'Two kinds of data.',
    content: 'Numbers are for math: let age = 10; let sum = 5 + 3; Strings are text in quotes: let greeting = "Hello"; We can add strings: "Hello" + " " + "World" gives "Hello World".',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-js-3',
      title: 'String or number?',
      instructions: 'What is "42" in JavaScript?',
      options: ['A number', 'A string', 'A boolean'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'How do we write text (a string) in JavaScript?',
        options: ['In quotes', 'In brackets', 'In parentheses'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'js-4',
    order: 16,
    title: 'Functions',
    description: 'Reusable steps.',
    content: 'A function is a set of steps we can run again and again. We define: function sayHi() { console.log("Hi!"); } We call it: sayHi(); Functions can take inputs (parameters) and return a value.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-js-4',
      title: 'Call a function',
      instructions: 'How do we run a function named greet?',
      options: ['run greet();', 'greet();', 'call greet();'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What is a function?',
        options: ['A variable', 'A reusable set of steps', 'A CSS rule'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'js-5',
    order: 17,
    title: 'If and else',
    description: 'Making decisions.',
    content: 'We use if and else to run code only when something is true: if (age >= 10) { console.log("You are 10 or older"); } else { console.log("You are younger than 10"); }',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-js-5',
      title: 'Condition',
      instructions: 'What goes inside the parentheses of if (...)?',
      options: ['A number', 'A condition (true or false)', 'A string'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'When does the "else" block run?',
        options: ['Always', 'When the "if" condition is false', 'Only on Mondays'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'js-6',
    order: 18,
    title: 'Loops',
    description: 'Repeating actions.',
    content: 'A loop repeats code. for (let i = 0; i < 5; i++) { console.log(i); } runs 5 times with i = 0, 1, 2, 3, 4. We use loops when we want to do something many times.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-js-6',
      title: 'For loop',
      instructions: 'In for (let i = 0; i < 3; i++), how many times does the loop run?',
      options: ['0', '3', '4'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      {
        id: 'q1',
        question: 'Why do we use loops?',
        options: ['To make the code longer', 'To repeat actions', 'To style the page'],
        correctIndex: 1,
      },
    ],
  },
];

// React.js (order 19–24)
const reactStages: LessonStage[] = [
  {
    id: 'react-1',
    order: 19,
    title: 'What is React?',
    description: 'A library for building user interfaces.',
    content: 'React is a JavaScript library made by Facebook. It helps you build the part of a website that users see and click. Instead of writing lots of HTML by hand, you use small pieces called "components" that you can reuse.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-react-1',
      title: 'React purpose',
      instructions: 'What does React help you build?',
      options: ['The server', 'The user interface (what users see)', 'Databases'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'React is a _____ for building UIs.', options: ['language', 'library', 'browser'], correctIndex: 1 },
      { id: 'q2', question: 'Reusable pieces in React are called _____.', options: ['tags', 'components', 'scripts'], correctIndex: 1 },
    ],
  },
  {
    id: 'react-2',
    order: 20,
    title: 'Components',
    description: 'Building blocks of React.',
    content: 'A component is a function that returns what you want to show. For example: function Hello() { return <h1>Hi!</h1>; } You can use <Hello /> in your app and it will show "Hi!".',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-react-2',
      title: 'Component return',
      instructions: 'What does a React component return?',
      options: ['A number', 'What to show (JSX)', 'A string only'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'A React component is usually a _____.', options: ['variable', 'function', 'loop'], correctIndex: 1 },
    ],
  },
  {
    id: 'react-3',
    order: 21,
    title: 'JSX',
    description: 'HTML-like syntax in JavaScript.',
    content: 'JSX looks like HTML inside JavaScript. You write <div>Hello</div> instead of calling functions. React turns JSX into real HTML. You need one "root" element wrapping everything you return.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-react-3',
      title: 'JSX',
      instructions: 'What does JSX look like?',
      options: ['Plain text', 'HTML-like tags in JavaScript', 'Only numbers'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'JSX is turned into _____ by React.', options: ['CSS', 'HTML', 'sound'], correctIndex: 1 },
    ],
  },
  {
    id: 'react-4',
    order: 22,
    title: 'Props',
    description: 'Passing data into components.',
    content: 'Props are like inputs to a component. You pass them like attributes: <Greeting name="Alex" />. Inside the component you get them: function Greeting(props) { return <p>Hi, {props.name}!</p>; }',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-react-4',
      title: 'Props',
      instructions: 'What are props used for?',
      options: ['Styling', 'Passing data into a component', 'Loops'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Props are passed like _____ on a component.', options: ['styles', 'attributes', 'events'], correctIndex: 1 },
    ],
  },
  {
    id: 'react-5',
    order: 23,
    title: 'State',
    description: 'Data that can change.',
    content: 'State is data that can change over time (like a counter or what the user typed). We use useState: const [count, setCount] = useState(0); When we call setCount(1), the component re-renders with the new value.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-react-5',
      title: 'useState',
      instructions: 'What does useState do?',
      options: ['Fetches from the internet', 'Stores data that can change', 'Styles the page'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'When state changes, React _____.', options: ['stops', 're-renders the component', 'deletes the app'], correctIndex: 1 },
    ],
  },
  {
    id: 'react-6',
    order: 24,
    title: 'Handling events',
    description: 'Reacting to clicks and input.',
    content: 'You can respond to clicks with onClick: <button onClick={() => alert("Hi!")}>Click me</button>. Always use a function (arrow or regular), not the result of a function call.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-react-6',
      title: 'onClick',
      instructions: 'What do we pass to onClick?',
      options: ['A string', 'A function', 'A number'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'onClick is used for _____ events.', options: ['keyboard only', 'click', 'scroll'], correctIndex: 1 },
    ],
  },
];

// Angular (order 25–30)
const angularStages: LessonStage[] = [
  {
    id: 'angular-1',
    order: 25,
    title: 'What is Angular?',
    description: 'A framework for big web apps.',
    content: 'Angular is a framework by Google for building web applications. It gives you a full structure: routing, forms, and services. You write apps in TypeScript and use templates to show the UI.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-angular-1',
      title: 'Angular',
      instructions: 'Who made Angular?',
      options: ['Facebook', 'Google', 'Apple'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Angular is a _____.', options: ['library', 'framework', 'browser'], correctIndex: 1 },
    ],
  },
  {
    id: 'angular-2',
    order: 26,
    title: 'Components in Angular',
    description: 'Building the view.',
    content: 'In Angular, a component has a class (TypeScript) and a template (HTML). The template shows the view; the class holds the data and logic. You use @Component to define each component.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-angular-2',
      title: 'Component parts',
      instructions: 'What two parts does an Angular component have?',
      options: ['CSS and JS only', 'A class and a template', 'Only HTML'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Angular templates are written in _____.', options: ['JSON', 'HTML', 'CSS only'], correctIndex: 1 },
    ],
  },
  {
    id: 'angular-3',
    order: 27,
    title: 'Data binding',
    description: 'Connecting data to the screen.',
    content: 'Data binding connects your data to the template. {{ name }} shows a variable. [property]="value" sets a property. (event)="handler()" runs code when something happens.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-angular-3',
      title: 'Show variable',
      instructions: 'How do you show a variable in the template?',
      options: ['{{ variable }}', '<variable>', '#variable'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      { id: 'q1', question: 'Double curly braces {{ }} are used to _____.', options: ['style', 'show data', 'hide content'], correctIndex: 1 },
    ],
  },
  {
    id: 'angular-4',
    order: 28,
    title: 'Services',
    description: 'Shared logic and data.',
    content: 'Services are classes that hold shared logic or data. Instead of putting everything in a component, you inject a service. Many components can use the same service.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-angular-4',
      title: 'Services',
      instructions: 'What are services used for?',
      options: ['Only styling', 'Shared logic and data', 'Only HTML'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Components get a service by _____.', options: ['copy-paste', 'injecting it', 'writing it in the template'], correctIndex: 1 },
    ],
  },
  {
    id: 'angular-5',
    order: 29,
    title: 'Routing',
    description: 'Different pages in one app.',
    content: 'Routing lets you have different "pages" (URLs) in one app. When the user goes to /home, they see the Home component; /about shows About. You define routes in the app configuration.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-angular-5',
      title: 'Routing',
      instructions: 'What does routing do?',
      options: ['Changes colors', 'Shows different views for different URLs', 'Sends email'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'A route matches a _____ to a component.', options: ['color', 'URL', 'font'], correctIndex: 1 },
    ],
  },
  {
    id: 'angular-6',
    order: 30,
    title: 'Directives',
    description: 'Special instructions in templates.',
    content: 'Directives add behavior to the template. *ngIf shows something only when a condition is true. *ngFor repeats an element for each item in a list. They start with * or ng.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-angular-6',
      title: '*ngFor',
      instructions: 'What does *ngFor do?',
      options: ['Hides everything', 'Repeats an element for each item', 'Styles one element'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: '*ngIf is used to show something _____.', options: ['always', 'when a condition is true', 'never'], correctIndex: 1 },
    ],
  },
];

// Next.js (order 31–36)
const nextjsStages: LessonStage[] = [
  {
    id: 'nextjs-1',
    order: 31,
    title: 'What is Next.js?',
    description: 'React with superpowers.',
    content: 'Next.js is a framework built on top of React. It gives you server-side rendering, file-based routing, and easy deployment. Many companies use it for production websites.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-nextjs-1',
      title: 'Next.js',
      instructions: 'Next.js is built on top of _____.',
      options: ['Angular', 'React', 'Vue'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Next.js adds _____ to React.', options: ['only colors', 'routing, server rendering, and more', 'nothing'], correctIndex: 1 },
    ],
  },
  {
    id: 'nextjs-2',
    order: 32,
    title: 'Pages and file-based routing',
    description: 'Files become routes.',
    content: 'In Next.js, you put a file in the "pages" folder and it becomes a route. pages/about.js is the /about page. No need to configure routes by hand—the file system is the router!',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-nextjs-2',
      title: 'Route from file',
      instructions: 'Where do you put a file to make the /contact page?',
      options: ['In public/', 'In pages/contact.js (or similar)', 'In styles/'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'In Next.js, a file in pages/ becomes a _____.', options: ['style', 'route', 'component only'], correctIndex: 1 },
    ],
  },
  {
    id: 'nextjs-3',
    order: 33,
    title: 'Server and client',
    description: 'Where your code runs.',
    content: 'Next.js can run code on the server (when the page is requested) or on the client (in the browser). Server-rendered pages load fast and are good for search engines.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-nextjs-3',
      title: 'Server rendering',
      instructions: 'What is a benefit of server-side rendering?',
      options: ['Slower load', 'Good for SEO and fast first load', 'Only works offline'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Code can run on the _____ or in the browser.', options: ['printer', 'server', 'mouse'], correctIndex: 1 },
    ],
  },
  {
    id: 'nextjs-4',
    order: 34,
    title: 'Links and navigation',
    description: 'Moving between pages.',
    content: 'Use the Link component from Next.js to go to another page: <Link href="/about">About</Link>. This keeps navigation fast and smooth without reloading the whole page.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-nextjs-4',
      title: 'Link',
      instructions: 'Why use Next.js Link instead of <a>?',
      options: ['It is red', 'Faster navigation, no full reload', 'It only works on mobile'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Link href="/page" takes the user to _____.', options: ['the server', 'the /page route', 'another website'], correctIndex: 1 },
    ],
  },
  {
    id: 'nextjs-5',
    order: 35,
    title: 'API routes',
    description: 'Backend in the same project.',
    content: 'You can put API endpoints inside your Next.js app! Files in pages/api/ become API routes. So your front end and a simple backend can live in one project.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-nextjs-5',
      title: 'API route',
      instructions: 'Where do API route files go in Next.js?',
      options: ['pages/components/', 'pages/api/', 'public/'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'API routes let you build a _____ inside the same app.', options: ['game', 'backend/API', 'picture'], correctIndex: 1 },
    ],
  },
  {
    id: 'nextjs-6',
    order: 36,
    title: 'Deploying Next.js',
    description: 'Putting your app online.',
    content: 'Next.js is easy to deploy. You can use Vercel (made by the Next.js team), Netlify, or your own server. Often you just connect your code and it builds and goes live.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-nextjs-6',
      title: 'Deploy',
      instructions: 'A popular place to deploy Next.js is _____.',
      options: ['your notebook', 'Vercel', 'the moon'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Deploying means putting your app _____.', options: ['in a drawer', 'online', 'in a loop'], correctIndex: 1 },
    ],
  },
];

// Node.js (order 37–42)
const nodejsStages: LessonStage[] = [
  {
    id: 'node-1',
    order: 37,
    title: 'What is Node.js?',
    description: 'JavaScript on the server.',
    content: 'Node.js lets you run JavaScript outside the browser—on a server or your computer. So you can build the "backend": APIs, file handling, and apps that run in the terminal.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-node-1',
      title: 'Node.js',
      instructions: 'Where can Node.js run JavaScript?',
      options: ['Only in the browser', 'On the server or your computer', 'Only on phones'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'Node.js is used for _____ development.', options: ['only front-end', 'backend and servers', 'only design'], correctIndex: 1 },
    ],
  },
  {
    id: 'node-2',
    order: 38,
    title: 'Running Node',
    description: 'Running your first script.',
    content: 'You run a JavaScript file with: node myfile.js. Node runs the code and exits when it is done. You can also start a server that keeps running and listens for requests.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-node-2',
      title: 'Run script',
      instructions: 'How do you run a file named app.js with Node?',
      options: ['open app.js', 'node app.js', 'run app.js'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'The command to run Node is _____.', options: ['start', 'node', 'go'], correctIndex: 1 },
    ],
  },
  {
    id: 'node-3',
    order: 39,
    title: 'Modules and require',
    description: 'Using other people\'s code.',
    content: 'Node uses modules. You can use code from another file: const fs = require("fs"); to use the "fs" (file system) module. You can also install packages with npm and require them.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-node-3',
      title: 'require',
      instructions: 'What does require("fs") do?',
      options: ['Deletes files', 'Loads the file system module', 'Styles the page'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'npm is used to _____ packages.', options: ['delete', 'install', 'paint'], correctIndex: 1 },
    ],
  },
  {
    id: 'node-4',
    order: 40,
    title: 'Creating a simple server',
    description: 'Responding to HTTP requests.',
    content: 'You can create a web server in Node with the http module. The server listens on a port (e.g. 3000). When someone visits your server, you send back a response (HTML, JSON, or text).',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-node-4',
      title: 'Server',
      instructions: 'A server "listens" on a _____.',
      options: ['color', 'port (e.g. 3000)', 'file name'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'When a user visits your server, you send a _____.', options: ['letter', 'response', 'song'], correctIndex: 1 },
    ],
  },
  {
    id: 'node-5',
    order: 41,
    title: 'APIs with Node',
    description: 'Returning JSON data.',
    content: 'Many backends return JSON data. You set the header Content-Type to application/json and send a string made with JSON.stringify({ name: "CodeKid" }). Front-end apps can fetch this data.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-node-5',
      title: 'JSON response',
      instructions: 'What do we often use for API responses?',
      options: ['Pictures only', 'JSON', 'Only HTML'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'JSON.stringify turns an object into a _____.', options: ['number', 'string', 'button'], correctIndex: 1 },
    ],
  },
  {
    id: 'node-6',
    order: 42,
    title: 'npm and packages',
    description: 'Reusing code with npm.',
    content: 'npm is the package manager for Node. You run npm install to install dependencies from package.json. Millions of packages (like Express for web servers) are available.',
    sourceLabel: 'freeCodeCamp',
    exercise: {
      id: 'ex-node-6',
      title: 'npm install',
      instructions: 'What does npm install do?',
      options: ['Deletes node_modules', 'Installs dependencies from package.json', 'Runs the app'],
      type: 'multiple-choice',
      correctIndex: 1,
    },
    quiz: [
      { id: 'q1', question: 'package.json lists your project\'s _____.', options: ['colors', 'dependencies', 'pictures'], correctIndex: 1 },
    ],
  },
];

const stages: LessonStage[] = [
  ...htmlStages,
  ...cssStages,
  ...jsStages,
  ...reactStages,
  ...angularStages,
  ...nextjsStages,
  ...nodejsStages,
];

export const COURSE_MODULES: CourseModule[] = [
  { id: 'html', title: 'HTML Basics', topic: 'html', stages: stages.filter((s) => s.id.startsWith('html-')) },
  { id: 'css', title: 'CSS Basics', topic: 'css', stages: stages.filter((s) => s.id.startsWith('css-')) },
  { id: 'js', title: 'JavaScript Basics', topic: 'javascript', stages: stages.filter((s) => s.id.startsWith('js-')) },
  { id: 'react', title: 'React.js', topic: 'react', stages: stages.filter((s) => s.id.startsWith('react-')) },
  { id: 'angular', title: 'Angular', topic: 'angular', stages: stages.filter((s) => s.id.startsWith('angular-')) },
  { id: 'nextjs', title: 'Next.js', topic: 'nextjs', stages: stages.filter((s) => s.id.startsWith('nextjs-')) },
  { id: 'nodejs', title: 'Node.js', topic: 'nodejs', stages: stages.filter((s) => s.id.startsWith('node-')) },
];

export const ALL_STAGES: LessonStage[] = stages;

export function getStageById(id: string): LessonStage | undefined {
  return ALL_STAGES.find((s) => s.id === id);
}

export function getStageByOrder(order: number): LessonStage | undefined {
  return ALL_STAGES.find((s) => s.order === order);
}

export function getTotalStages(): number {
  return ALL_STAGES.length;
}
