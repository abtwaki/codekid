import type { CourseModule, LessonStage } from "../types/course";
import { COURSE_PRICE } from "../services/enrollmentService";
import setupCourse from "./setupCourse";

// HTML Course - 12 Lessons
const htmlLessons: LessonStage[] = [
  {
    id: "html-1",
    order: 1,
    title: "Welcome to HTML!",
    description: "Meet the language that builds websites",
    content: `HTML stands for HyperText Markup Language. Think of HTML as the skeleton of a web page. Just like your body needs bones to hold its shape, a web page needs HTML to hold its structure.

Every website you visit - from Google to YouTube to Facebook - is built with HTML! HTML uses special "tags" that look like this: <tag>. These tags tell the computer what each part of the page is.

The most important tags are:
• <html> - The container for the entire page
• <head> - Holds information about the page (like the title)
• <body> - Holds everything you can see on the page

HTML is like giving instructions to the computer. When you write <h1>Hello World</h1>, you're telling the computer: "Make this text big and important!"

Let's start our HTML adventure together! 🚀`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-1",
      title: "Find the HTML Tag",
      instructions: "Which tag starts every HTML page?",
      options: ["<html>", "<body>", "<head>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "High Tech Modern Language",
          "Home Tool Markup Language",
        ],
        correctIndex: 0,
        explanation:
          "HTML stands for HyperText Markup Language - it's the language that creates web pages!",
      },
      {
        id: "q2",
        question: "HTML is like the _____ of a web page.",
        options: ["skeleton", "skin", "brain"],
        correctIndex: 0,
        explanation:
          "HTML provides the structure, just like a skeleton provides structure for a body.",
      },
      {
        id: "q3",
        question: "Which part of HTML contains what you can see?",
        options: ["<body>", "<head>", "<html>"],
        correctIndex: 0,
        explanation:
          "The <body> tag contains all the visible content of the web page.",
      },
    ],
  },
  {
    id: "html-2",
    order: 2,
    title: "Headings and Paragraphs",
    description: "Learn to write text on your page",
    content: `Now that we know HTML is the skeleton, let's add some content! The most common things you'll put on a web page are headings and paragraphs.

HTML has six levels of headings, from <h1> to <h6>:
• <h1> is the biggest and most important heading
• <h2> is a little smaller
• <h3> is smaller still
• ...
• <h6> is the smallest heading

Think of headings like chapter titles in a book. <h1> is the main title, <h2> is a chapter title, and so on.

For regular text, we use the <p> tag (p stands for paragraph). Paragraphs automatically add space between them, making your text easy to read.

Example:
<h1>My Awesome Website</h1>
<p>This is a paragraph about my website. It's really cool!</p>
<p>This is another paragraph. See how there's space between them?</p>

Remember: Every opening tag needs a closing tag! <h1> needs </h1>, and <p> needs </p>.`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-2",
      title: "Create Your First Text",
      instructions: "Which tag would you use for the main title of your page?",
      options: ["<h1>", "<h2>", "<p>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "Which heading is the biggest?",
        options: ["<h1>", "<h3>", "<h6>"],
        correctIndex: 0,
        explanation: "<h1> is the largest and most important heading.",
      },
      {
        id: "q2",
        question: "What tag do you use for regular text?",
        options: ["<p>", "<text>", "<paragraph>"],
        correctIndex: 0,
        explanation:
          "The <p> tag stands for paragraph and is used for regular text.",
      },
      {
        id: "q3",
        question: "How many heading levels does HTML have?",
        options: ["6", "3", "10"],
        correctIndex: 0,
        explanation: "HTML has 6 heading levels from <h1> to <h6>.",
      },
    ],
  },
  {
    id: "html-3",
    order: 3,
    title: "Lists: Organizing Information",
    description: "Create ordered and unordered lists",
    content: `Sometimes you need to organize information in lists. HTML makes this super easy with two types of lists:

Unordered Lists (bullet points):
Use <ul> for "unordered list" and <li> for "list item":
<ul>
  <li>Apples</li>
  <li>Oranges</li>
  <li>Bananas</li>
</ul>

Ordered Lists (numbered):
Use <ol> for "ordered list" and <li> for "list item":
<ol>
  <li>Wake up</li>
  <li>Brush teeth</li>
  <li>Go to school</li>
</ol>

Think of it like making a shopping list (unordered) vs. following recipe steps (ordered).

You can even put lists inside lists! This is called nesting:
<ul>
  <li>Fruits
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
    </ul>
  </li>
  <li>Vegetables
    <ul>
      <li>Carrots</li>
      <li>Broccoli</li>
    </ul>
  </li>
</ul>

Lists help organize information so it's easy for people to read! 📝`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-3",
      title: "Choose the Right List",
      instructions:
        "You want to list steps to make a sandwich. Which list should you use?",
      options: ["<ol>", "<ul>", "<list>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "What does <ul> stand for?",
        options: ["Unordered List", "Underlined List", "Upper List"],
        correctIndex: 0,
        explanation:
          "<ul> stands for Unordered List, which creates bullet points.",
      },
      {
        id: "q2",
        question: "Which tag creates numbered lists?",
        options: ["<ol>", "<ul>", "<numbered>"],
        correctIndex: 0,
        explanation:
          "<ol> stands for Ordered List, which creates numbered items.",
      },
      {
        id: "q3",
        question: "What tag is used for each item in a list?",
        options: ["<li>", "<item>", "<list-item>"],
        correctIndex: 0,
        explanation:
          "<li> stands for List Item and is used for each item in both ordered and unordered lists.",
      },
    ],
  },
  {
    id: "html-4",
    order: 4,
    title: "Links and Navigation",
    description: "Connect pages with hyperlinks",
    content: `The magic of the web is that pages can connect to each other! We do this with links using the <a> tag (a stands for "anchor").

The most important part of a link is the href attribute:
<a href="https://www.google.com">Go to Google</a>

This creates a clickable text that says "Go to Google" and takes you to Google when clicked.

You can link to:
• Other websites: <a href="https://example.com">Visit Example</a>
• Other pages on your site: <a href="about.html">About Me</a>
• Different parts of the same page: <a href="#top">Go to Top</a>
• Email addresses: <a href="mailto:hello@email.com">Send Email</a>

You can even make images clickable:
<a href="https://example.com">
  <img src="cat.jpg" alt="A cute cat">
</a>

Links make the web a "web" - everything connected to everything else! 🕷️

Remember: Always use descriptive text for your links so people know where they're going!`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-4",
      title: "Create a Link",
      instructions:
        "Which attribute tells the browser where the link should go?",
      options: ["href", "src", "url"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "What tag is used to create links?",
        options: ["<a>", "<link>", "<url>"],
        correctIndex: 0,
        explanation: "The <a> tag (anchor) is used to create hyperlinks.",
      },
      {
        id: "q2",
        question: "What does href stand for?",
        options: [
          "Hypertext Reference",
          "Hyperlink Reference",
          "HTML Reference",
        ],
        correctIndex: 0,
        explanation:
          "href stands for Hypertext Reference - it specifies where the link goes.",
      },
      {
        id: "q3",
        question: "How do you create an email link?",
        options: [
          '<a href="mailto:email@email.com">',
          '<a email="email@email.com">',
          '<a to="email@email.com">',
        ],
        correctIndex: 0,
        explanation: "Use mailto: in the href attribute to create email links.",
      },
    ],
  },
  {
    id: "html-5",
    order: 5,
    title: "Images: Making Pages Beautiful",
    description: "Add pictures to your web pages",
    content: `A picture is worth a thousand words! Images make web pages interesting and beautiful. We use the <img> tag to add images.

The <img> tag has two important attributes:
• src: "source" - where the image file is located
• alt: "alternative text" - describes the image for people who can't see it

Example:
<img src="cute-cat.jpg" alt="A cute orange cat sleeping">

Unlike other tags, <img> is self-closing - it doesn't need a closing tag!

You can also control the size:
<img src="cat.jpg" alt="Cat" width="300" height="200">

Or use CSS for better control (we'll learn CSS later!).

Important image tips:
• Always use alt text - it helps people with screen readers
• Use descriptive file names (cute-cat.jpg is better than IMG_1234.jpg)
• Compress images so your page loads fast
• Use the right format (JPEG for photos, PNG for graphics)

Images make your web pages come alive! 🖼️`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-5",
      title: "Add an Image",
      instructions: "Which attribute specifies the image file location?",
      options: ["src", "alt", "file"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "What does the alt attribute do?",
        options: [
          "Describes the image for screen readers",
          "Makes the image alternate colors",
          "Aligns the image",
        ],
        correctIndex: 0,
        explanation:
          "The alt attribute provides alternative text for screen readers and when images can't load.",
      },
      {
        id: "q2",
        question: "Which tag is used for images?",
        options: ["<img>", "<image>", "<picture>"],
        correctIndex: 0,
        explanation: "The <img> tag is used to embed images in HTML.",
      },
      {
        id: "q3",
        question: "Does the <img> tag need a closing tag?",
        options: [
          "No, it's self-closing",
          "Yes, it needs </img>",
          "Only for animated images",
        ],
        correctIndex: 0,
        explanation:
          "The <img> tag is self-closing and doesn't need a closing tag.",
      },
    ],
  },
  {
    id: "html-6",
    order: 6,
    title: "Divs and Spans: Grouping Elements",
    description: "Organize your page with containers",
    content: `As your pages get more complex, you need ways to group elements together. That's where <div> and <span> come in!

<div> is a "block" element:
• Takes up the full width available
• Creates a new line before and after
• Great for grouping large sections

Example:
<div>
  <h2>About Me</h2>
  <p>I love coding!</p>
  <p>My favorite language is HTML.</p>
</div>

<span> is an "inline" element:
• Only takes up as much width as needed
• Doesn't create new lines
• Great for styling small parts of text

Example:
<p>I love <span style="color: red">red</span> and <span style="color: blue">blue</span>!</p>

Think of <div> like containers or boxes, and <span> like labels or stickers.

You can give them IDs and classes to target them with CSS:
<div id="header" class="main-header">
  <h1>My Website</h1>
</div>

This helps organize your page and makes it easier to style! 📦`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-6",
      title: "Choose the Right Container",
      instructions:
        "You want to group a heading and paragraph together. Which should you use?",
      options: ["<div>", "<span>", "<container>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "Which element creates a new line before and after?",
        options: ["<div>", "<span>", "<section>"],
        correctIndex: 0,
        explanation:
          "<div> is a block element that takes up full width and creates new lines.",
      },
      {
        id: "q2",
        question: "Which element is best for styling small parts of text?",
        options: ["<span>", "<div>", "<text>"],
        correctIndex: 0,
        explanation:
          "<span> is an inline element perfect for styling small portions of text.",
      },
      {
        id: "q3",
        question: "What does div stand for?",
        options: ["Division", "Display", "Design"],
        correctIndex: 0,
        explanation:
          "div stands for Division - it divides your page into sections.",
      },
    ],
  },
  {
    id: "html-7",
    order: 7,
    title: "Forms: Getting User Input",
    description: "Create interactive forms",
    content: `Forms make websites interactive! They let users type information, make choices, and submit data. The main tag is <form>.

Inside forms, we use different input types:

Text inputs:
<input type="text" placeholder="Enter your name">

Radio buttons (choose one):
<input type="radio" name="gender" value="male"> Male
<input type="radio" name="gender" value="female"> Female

Checkboxes (choose multiple):
<input type="checkbox" value="coding"> I love coding
<input type="checkbox" value="music"> I love music

Dropdown menus:
<select>
  <option>Choose a color</option>
  <option>Red</option>
  <option>Blue</option>
  <option>Green</option>
</select>

Text areas for longer text:
<textarea placeholder="Tell us about yourself"></textarea>

Submit button:
<input type="submit" value="Send Form">

Forms need two important attributes:
• action: where to send the form data
• method: how to send it (GET or POST)

Example:
<form action="/submit" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name">
  <input type="submit" value="Submit">
</form>

Forms let users interact with your website! 📝`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-7",
      title: "Create a Form",
      instructions: "Which input type lets users choose only one option?",
      options: ["radio", "checkbox", "text"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "Which input type lets users choose multiple options?",
        options: ["checkbox", "radio", "text"],
        correctIndex: 0,
        explanation: "Checkbox inputs allow users to select multiple options.",
      },
      {
        id: "q2",
        question: "What tag creates a dropdown menu?",
        options: ["<select>", "<dropdown>", "<menu>"],
        correctIndex: 0,
        explanation:
          "The <select> tag creates a dropdown menu with <option> elements inside.",
      },
      {
        id: "q3",
        question: "Which attribute specifies where to send form data?",
        options: ["action", "method", "target"],
        correctIndex: 0,
        explanation:
          "The action attribute specifies the URL where form data will be sent.",
      },
    ],
  },
  {
    id: "html-8",
    order: 8,
    title: "Tables: Organizing Data",
    description: "Create structured tables",
    content: `Sometimes you need to display data in rows and columns - that's what tables are for! Tables are perfect for schedules, price lists, or any organized information.

Basic table structure:
<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>City</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>25</td>
    <td>New York</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>30</td>
    <td>Los Angeles</td>
  </tr>
</table>

Table tags explained:
• <table> - The entire table container
• <tr> - Table row (horizontal row of cells)
• <th> - Table header (bold, centered text)
• <td> - Table data (regular cell)

You can merge cells:
• colspan="2" - Span across 2 columns
• rowspan="2" - Span across 2 rows

Example:
<table>
  <tr>
    <th colspan="2">Student Information</th>
  </tr>
  <tr>
    <td>Name: John</td>
    <td>Grade: A</td>
  </tr>
</table>

Tables organize data so it's easy to read and understand! 📊`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-8",
      title: "Build a Table",
      instructions: "Which tag creates a table row?",
      options: ["<tr>", "<td>", "<row>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "What does <th> stand for?",
        options: ["Table Header", "Table Heading", "Table Title"],
        correctIndex: 0,
        explanation:
          "<th> stands for Table Header and creates bold, centered text.",
      },
      {
        id: "q2",
        question: "Which tag creates a regular table cell?",
        options: ["<td>", "<tc>", "<cell>"],
        correctIndex: 0,
        explanation:
          "<td> stands for Table Data and creates regular table cells.",
      },
      {
        id: "q3",
        question: "Which attribute merges cells across columns?",
        options: ["colspan", "rowspan", "merge"],
        correctIndex: 0,
        explanation:
          "colspan specifies how many columns a cell should span across.",
      },
    ],
  },
  {
    id: "html-9",
    order: 9,
    title: "Semantic HTML: Meaningful Tags",
    description: "Use HTML5 tags for better structure",
    content: `HTML5 introduced semantic tags that tell browsers and developers what the content means, not just how it looks.

Instead of using lots of <div> tags, we can use meaningful tags:

<header> - Top section of a page or article
<nav> - Navigation links
<main> - Main content of the page
<section> - A section of related content
<article> - Independent content (like a blog post)
<aside> - Sidebar or related content
<footer> - Bottom section of a page or article

Example:
<body>
  <header>
    <h1>My Awesome Website</h1>
    <nav>
      <a href="home">Home</a>
      <a href="about">About</a>
      <a href="contact">Contact</a>
    </nav>
  </header>
  
  <main>
    <section>
      <h2>About Me</h2>
      <p>I'm a web developer!</p>
    </section>
    
    <article>
      <h2>My First Blog Post</h2>
      <p>Learning HTML is fun!</p>
    </article>
  </main>
  
  <footer>
    <p>&copy; 2024 My Website</p>
  </footer>
</body>

Semantic HTML helps:
• Search engines understand your content
• Screen readers help people with disabilities
• Other developers read your code
• Future-proof your website

Meaningful tags make your code better! 🏗️`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-9",
      title: "Choose Semantic Tags",
      instructions: "Which tag should you use for navigation links?",
      options: ["<nav>", "<navigation>", "<links>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "Which tag is used for the main content?",
        options: ["<main>", "<content>", "<section>"],
        correctIndex: 0,
        explanation: "<main> contains the main content of the page.",
      },
      {
        id: "q2",
        question: "What tag should you use for a blog post?",
        options: ["<article>", "<post>", "<blog>"],
        correctIndex: 0,
        explanation:
          "<article> is for independent content like blog posts or news stories.",
      },
      {
        id: "q3",
        question: "Which tag is for the top section of a page?",
        options: ["<header>", "<top>", "<head>"],
        correctIndex: 0,
        explanation:
          "<header> contains introductory content or navigation links.",
      },
    ],
  },
  {
    id: "html-10",
    order: 10,
    title: "HTML Attributes: Extra Information",
    description: "Add more details to your elements",
    content: `Attributes give extra information about HTML elements. They go inside the opening tag and look like: attribute="value".

Common attributes:

id - Unique identifier (only one per page):
<div id="main-content">This is the main content</div>

class - Can be used on multiple elements:
<p class="important">This is important!</p>
<p class="important">This is also important!</p>

style - Inline CSS (we'll learn CSS soon):
<p style="color: red; font-size: 20px;">Red text</p>

title - Tooltip text on hover:
<button title="Click me!">Submit</button>

alt - Alternative text for images:
<img src="cat.jpg" alt="A cute sleeping cat">

href - Link destination:
<a href="https://example.com">Visit Example</a>

src - Source for images/scripts:
<img src="photo.jpg" alt="Photo">

Special attributes:
• disabled: Disables form elements
• readonly: Makes inputs read-only
• required: Makes form inputs required
• placeholder: Shows hint text in inputs

Example with multiple attributes:
<input 
  type="email" 
  id="email-input" 
  class="form-control" 
  placeholder="Enter your email" 
  required
>

Attributes add power and control to your HTML! ⚡`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-10",
      title: "Use Attributes",
      instructions: "Which attribute gives an element a unique name?",
      options: ["id", "class", "name"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "Which attribute can be used on multiple elements?",
        options: ["class", "id", "unique"],
        correctIndex: 0,
        explanation:
          "class can be used on multiple elements, while id must be unique.",
      },
      {
        id: "q2",
        question: "What attribute shows tooltip text on hover?",
        options: ["title", "tooltip", "hover"],
        correctIndex: 0,
        explanation:
          "The title attribute shows tooltip text when you hover over an element.",
      },
      {
        id: "q3",
        question: "Which attribute makes a form input required?",
        options: ["required", "mandatory", "needed"],
        correctIndex: 0,
        explanation:
          "The required attribute makes form inputs mandatory to fill out.",
      },
    ],
  },
  {
    id: "html-11",
    order: 11,
    title: "HTML Best Practices",
    description: "Write clean, professional HTML",
    content: `Writing HTML is easy, but writing GOOD HTML takes practice! Here are the best practices:

1. Always close your tags:
✅ <p>Hello</p>
❌ <p>Hello

2. Use proper nesting (close tags in reverse order):
✅ <div><p>Hello</p></div>
❌ <div><p>Hello</div></p>

3. Use semantic tags:
✅ <header>, <nav>, <main>, <footer>
❌ <div class="header">, <div class="nav">

4. Always include alt text for images:
✅ <img src="cat.jpg" alt="A cute cat">
❌ <img src="cat.jpg">

5. Use proper document structure:
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Page</title>
</head>
<body>
  <!-- Your content here -->
</body>
</html>

6. Write comments to explain your code:
<!-- This is the main navigation -->
<nav>...</nav>

7. Use lowercase for tags and attributes:
✅ <div class="container">
❌ <DIV CLASS="container">

8. Quote your attribute values:
✅ <div class="box">
❌ <div class=box>

9. Keep your code clean and indented:
<div>
  <h1>Title</h1>
  <p>Content here</p>
</div>

10. Validate your HTML! Use tools like the W3C Validator.

Good HTML is easier to read, debug, and maintain! 🌟`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-11",
      title: "Find the Mistake",
      instructions: "What's wrong with this code: <div><p>Hello</div></p>?",
      options: [
        "Tags are not properly nested",
        "Missing alt text",
        "Using div instead of section",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "Should HTML tags be lowercase or uppercase?",
        options: ["Lowercase", "Uppercase", "Doesn't matter"],
        correctIndex: 0,
        explanation:
          "HTML tags should be written in lowercase for consistency and standards compliance.",
      },
      {
        id: "q2",
        question: "What should you always include for images?",
        options: ["Alt text", "Title attribute", "Width and height"],
        correctIndex: 0,
        explanation:
          "Always include alt text for accessibility and when images can't load.",
      },
      {
        id: "q3",
        question: "How do you write comments in HTML?",
        options: ["<!-- comment -->", "// comment", "/* comment */"],
        correctIndex: 0,
        explanation: "HTML comments use <!-- --> syntax.",
      },
    ],
  },
  {
    id: "html-12",
    order: 12,
    title: "HTML Project: Build Your First Website",
    description: "Put everything together in a real project",
    content: `Congratulations! You've learned all the HTML basics. Now let's build your first complete website!

Project: Personal Portfolio Website

We'll create a website with:
• Header with navigation
• About section
• Skills section
• Projects section
• Contact form
• Footer

Here's the complete HTML structure:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio - John Doe</title>
</head>
<body>
  <header>
    <nav>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="about">
      <h1>Hi, I'm John! 👋</h1>
      <p>I'm a beginner web developer learning HTML, CSS, and JavaScript.</p>
      <img src="profile.jpg" alt="John's profile picture">
    </section>

    <section id="skills">
      <h2>My Skills</h2>
      <ul>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript</li>
        <li>Problem Solving</li>
      </ul>
    </section>

    <section id="projects">
      <h2>My Projects</h2>
      <article>
        <h3>First Website</h3>
        <p>My very first HTML website with semantic tags and proper structure.</p>
        <a href="project1.html">View Project</a>
      </article>
    </section>

    <section id="contact">
      <h2>Contact Me</h2>
      <form action="/contact" method="POST">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required>
        
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
        
        <label for="message">Message:</label>
        <textarea id="message" name="message" required></textarea>
        
        <input type="submit" value="Send Message">
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2024 John Doe. Made with ❤️ and HTML!</p>
  </footer>
</body>
</html>

What makes this website great:
✅ Semantic HTML5 tags
✅ Proper document structure
✅ Navigation with anchor links
✅ Contact form with validation
✅ Images with alt text
✅ Clean, organized code
✅ Mobile-friendly viewport meta tag

Next steps:
1. Customize the content with your information
2. Add CSS to make it beautiful (next course!)
3. Add JavaScript for interactivity (future course!)
4. Host it online for free!

You're officially an HTML developer! 🎉 Ready for CSS?`,
    sourceLabel: "freeCodeCamp",
    exercise: {
      id: "ex-html-12",
      title: "Build Your Portfolio",
      instructions: "Which section should contain your contact form?",
      options: ['<section id="contact">', '<section id="about">', "<footer>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "q1",
        question: "What meta tag makes your site mobile-friendly?",
        options: [
          '<meta name="viewport">',
          '<meta name="mobile">',
          '<meta name="responsive">',
        ],
        correctIndex: 0,
        explanation:
          "The viewport meta tag ensures your site works well on mobile devices.",
      },
      {
        id: "q2",
        question: "Which HTML5 tag is best for individual projects?",
        options: ["<article>", "<section>", "<div>"],
        correctIndex: 0,
        explanation:
          "<article> is perfect for independent content like individual projects or blog posts.",
      },
      {
        id: "q3",
        question: "What should you put in the footer?",
        options: ["Copyright and contact info", "Main content", "Navigation"],
        correctIndex: 0,
        explanation:
          "Footers typically contain copyright information, contact details, and site credits.",
      },
    ],
  },
];

// CSS Course - 12 Lessons
const cssLessons: LessonStage[] = [
  {
    id: "css-1",
    order: 1,
    title: "Welcome to CSS!",
    description: "Make your web pages beautiful with styles",
    content: `CSS stands for Cascading Style Sheets. Think of CSS as the clothing and makeup for your web pages. While HTML provides the skeleton, CSS adds the beauty!

CSS lets you control:
• Colors and backgrounds
• Fonts and text styling
• Layouts and positioning
• Animations and effects
• Responsive design for different screens

Why "Cascading"? Because styles flow down from parent to child elements, like a waterfall!

In this course, you'll learn:
• Selectors and properties
• Box model and layout
• Flexbox for modern layouts
• Grid for complex designs
• Animations and transitions
• Responsive design principles

Let's make your web pages beautiful! 🎨`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-1",
      title: "CSS Purpose",
      instructions: "What is the main purpose of CSS?",
      options: [
        "Style and beautify web pages",
        "Create structure",
        "Add interactivity",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "css-q1",
        question: "What does CSS stand for?",
        options: [
          "Cascading Style Sheets",
          "Creative Style Sheets",
          "Computer Style Sheets",
        ],
        correctIndex: 0,
        explanation: "CSS stands for Cascading Style Sheets!",
      },
      {
        id: "css-q2",
        question: "What does CSS control?",
        options: [
          "Colors, fonts, and layout",
          "HTML structure",
          "Database connections",
        ],
        correctIndex: 0,
        explanation:
          "CSS controls the visual appearance of web pages including colors, fonts, and layout!",
      },
    ],
  },
  {
    id: "css-2",
    order: 2,
    title: "CSS Selectors",
    description: "Learn how to target HTML elements",
    content: `CSS selectors are like addresses that tell the browser which elements to style. Think of them as saying "I want to style THIS specific element!"

**Basic Selectors:**

**Element Selector:**
\`\`\`css
p {
  color: blue;
  font-size: 16px;
}
\`\`\`
This styles ALL paragraph elements.

**Class Selector:**
\`\`\`css
.highlight {
  background-color: yellow;
  font-weight: bold;
}
\`\`\`
This styles elements with class="highlight"

**ID Selector:**
\`\`\`css
#header {
  font-size: 24px;
  text-align: center;
}
\`\`\`
This styles the element with id="header"

**Combination Selectors:**
\`\`\`css
p.highlight {
  color: red;
}
\`\`\`
This styles paragraphs with class="highlight"

**Practice Tip:** Start with element selectors, then use classes for specific styling. IDs should be unique per page! 🎯`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-2",
      title: "Selector Types",
      instructions: "Which selector targets elements with a specific class?",
      options: [".classname", "#idname", "elementname"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "css-q3",
        question: "Which symbol is used for class selectors?",
        options: [".", "#", "*"],
        correctIndex: 0,
        explanation: "The dot (.) is used for class selectors in CSS!",
      },
      {
        id: "css-q4",
        question: "Which selector targets a unique element?",
        options: ["#id", ".class", "element"],
        correctIndex: 0,
        explanation: "ID selectors (#id) target unique elements on a page!",
      },
    ],
  },
  // Add more CSS lessons as needed...
];

// JavaScript Course - 12 Lessons
const jsLessons: LessonStage[] = [
  {
    id: "js-1",
    order: 1,
    title: "Welcome to JavaScript!",
    description: "Add interactivity and magic to your web pages",
    content: `JavaScript is the programming language that brings web pages to life! Think of it as giving your web page a brain and personality.

While HTML provides structure and CSS provides style, JavaScript provides:
• Interactivity (responding to clicks, typing, etc.)
• Dynamic content (changing things on the fly)
• Calculations and logic
• Animations and effects
• Communication with servers

**What can JavaScript do?**
• Validate forms before submission
• Create interactive games
• Build web applications
• Control multimedia
• Make responsive interfaces

**Why "JavaScript"?**
It was originally created to add "scripting" to Java applets, but evolved into its own powerful language!

**In this course, you'll learn:**
• Variables and data types
• Functions and logic
• DOM manipulation
• Event handling
• Modern JavaScript features
• Building interactive applications

Let's make your web pages come alive! ⚡`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-js-1",
      title: "JavaScript Purpose",
      instructions: "What is JavaScript mainly used for in web development?",
      options: ["Adding interactivity", "Styling pages", "Creating structure"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "js-q1",
        question: "What does JavaScript add to web pages?",
        options: [
          "Interactivity and behavior",
          "Colors and styles",
          "Structure and content",
        ],
        correctIndex: 0,
        explanation: "JavaScript adds interactivity and behavior to web pages!",
      },
      {
        id: "js-q2",
        question: "Which trio forms web development?",
        options: [
          "HTML, CSS, JavaScript",
          "Java, Python, JavaScript",
          "React, Vue, Angular",
        ],
        correctIndex: 0,
        explanation:
          "HTML, CSS, and JavaScript are the three core technologies of web development!",
      },
    ],
  },
  // Add more JavaScript lessons as needed...
];

// React Course - 12 Lessons
const reactLessons: LessonStage[] = [
  {
    id: "react-1",
    order: 1,
    title: "Welcome to React!",
    description: "Build modern user interfaces with components",
    content: `React is a powerful JavaScript library for building user interfaces. Think of it as LEGO blocks for web development!

Created by Facebook, React revolutionized how we build web applications by introducing:
• Component-based architecture
• Virtual DOM for performance
• Declarative programming
• One-way data flow
• Reusable UI elements

**What makes React special?**
Instead of updating the entire page when something changes, React only updates what changed. This makes apps super fast!

**Component Thinking:**
Break your UI into reusable pieces:
\`\`\`jsx
function Button() {
  return <button>Click me!</button>;
}

function App() {
  return (
    <div>
      <Button />
      <Button />
    </div>
  );
}
\`\`\`

**In this course, you'll learn:**
• JSX syntax
• Components and props
• State management
• Hooks (useState, useEffect)
• Event handling
• Building real applications

Let's build amazing user interfaces! ⚛️`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-react-1",
      title: "React Purpose",
      instructions: "What is React primarily used for?",
      options: [
        "Building user interfaces",
        "Database management",
        "Server deployment",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "react-q1",
        question: "Who created React?",
        options: ["Facebook", "Google", "Microsoft"],
        correctIndex: 0,
        explanation: "React was created by Facebook (now Meta)!",
      },
      {
        id: "react-q2",
        question: "What is React's main benefit?",
        options: [
          "Component-based architecture",
          "Faster database queries",
          "Better SEO",
        ],
        correctIndex: 0,
        explanation:
          "React's component-based architecture allows building reusable UI elements!",
      },
    ],
  },
  // Add more React lessons as needed...
];

// Angular Course - 12 Lessons
const angularLessons: LessonStage[] = [
  {
    id: "angular-1",
    order: 1,
    title: "Welcome to Angular!",
    description: "Build powerful web applications with Google's framework",
    content: `Angular is a comprehensive web application framework developed by Google. Think of it as a complete toolkit for building professional web apps!

Created by Google, Angular provides:
• Complete framework solution
• TypeScript integration
• Powerful CLI tools
• Component-based architecture
• Dependency injection
• Reactive programming

**What makes Angular special?**
Angular is opinionated - it has strong opinions about how applications should be structured. This means less decision-making for developers and more consistency across projects.

**Angular Ecosystem:**
• Angular CLI for project scaffolding
• Angular Material for UI components
• RxJS for reactive programming
• Angular Router for navigation
• Angular Forms for data handling

**In this course, you'll learn:**
• Components and templates
• Services and dependency injection
• Routing and navigation
• Forms and validation
• HTTP client for API calls
• Building enterprise applications

Let's build powerful web applications! 🅰️`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-angular-1",
      title: "Angular Creator",
      instructions: "Who created Angular?",
      options: ["Google", "Facebook", "Microsoft"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "angular-q1",
        question: "What is Angular?",
        options: ["Complete web framework", "CSS library", "Database system"],
        correctIndex: 0,
        explanation: "Angular is a complete web application framework!",
      },
      {
        id: "angular-q2",
        question: "What programming language does Angular use?",
        options: ["TypeScript", "JavaScript only", "Python"],
        correctIndex: 0,
        explanation:
          "Angular primarily uses TypeScript for better type safety!",
      },
    ],
  },
  // Add more Angular lessons as needed...
];

// Next.js Course - 12 Lessons
const nextjsLessons: LessonStage[] = [
  {
    id: "nextjs-1",
    order: 1,
    title: "Welcome to Next.js!",
    description: "Build modern, production-ready React applications",
    content: `Next.js is a powerful React framework that makes building production-ready applications easy! Think of it as React on steroids with superpowers!

Created by Vercel, Next.js enhances React with:
• Server-side rendering (SSR)
• Static site generation (SSG)
• API routes
• Automatic code splitting
• Image optimization
• Built-in routing

**Why Next.js is amazing:**
Instead of configuring complex build tools, Next.js gives you everything out of the box. It handles the hard parts so you can focus on building features!

**Next.js Features:**
• File-based routing
• API routes for backend
• Fast refresh during development
• Automatic optimization
• SEO friendly
• Deployment ready

**In this course, you'll learn:**
• Pages and layouts
• Dynamic routing
• API development
• Data fetching methods
• Performance optimization
• Deployment strategies

Let's build modern web applications! ▲`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-nextjs-1",
      title: "Next.js Purpose",
      instructions: "What is Next.js primarily built on?",
      options: ["React", "Vue", "Angular"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "nextjs-q1",
        question: "Who created Next.js?",
        options: ["Vercel", "Google", "Facebook"],
        correctIndex: 0,
        explanation: "Next.js was created by Vercel!",
      },
      {
        id: "nextjs-q2",
        question: "What is a key feature of Next.js?",
        options: ["Server-side rendering", "CSS-in-JS", "State management"],
        correctIndex: 0,
        explanation:
          "Server-side rendering (SSR) is one of Next.js's key features!",
      },
    ],
  },
  // Add more Next.js lessons as needed...
];

// Node.js Course - 12 Lessons
const nodejsLessons: LessonStage[] = [
  {
    id: "nodejs-1",
    order: 1,
    title: "Welcome to Node.js!",
    description: "Run JavaScript outside the browser and build servers",
    content: `Node.js revolutionized JavaScript by letting it run outside the browser! Think of it as JavaScript that can now talk to files, databases, and networks.

Created by Ryan Dahl, Node.js enables:
• Server-side JavaScript
• Command-line tools
• Desktop applications
• Real-time applications
• Microservices architecture
• API development

**Why Node.js is game-changing:**
Before Node.js, JavaScript was trapped in browsers. Now JavaScript can do everything Python, Java, or C++ can do!

**Node.js Features:**
• Non-blocking I/O
• Event-driven architecture
• NPM package manager
• Cross-platform support
• Huge ecosystem
• Enterprise ready

**In this course, you'll learn:**
• Core Node.js concepts
• File system operations
• HTTP server creation
• Express.js framework
• Database integration
• RESTful API development
• Real-time applications with WebSockets

Let's build powerful backend services! 🟢`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-nodejs-1",
      title: "Node.js Innovation",
      instructions: "What did Node.js allow JavaScript to do?",
      options: ["Run outside browser", "Create better CSS", "Improve HTML"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "nodejs-q1",
        question: "What is Node.js built on?",
        options: ["V8 JavaScript engine", "Chrome browser", "React framework"],
        correctIndex: 0,
        explanation: "Node.js is built on Google's V8 JavaScript engine!",
      },
      {
        id: "nodejs-q2",
        question: "What is NPM?",
        options: [
          "Node Package Manager",
          "New Programming Method",
          "Network Protocol Manager",
        ],
        correctIndex: 0,
        explanation:
          "NPM is the Node Package Manager for installing and sharing packages!",
      },
    ],
  },
  // Add more Node.js lessons as needed...
];

// CSS Course - 12 Lessons
const cssLessons: LessonStage[] = [
  {
    id: "css-1",
    order: 1,
    title: "Welcome to CSS!",
    description: "Learn how to style your web pages beautifully",
    content: `CSS (Cascading Style Sheets) is the language that brings your HTML to life! Think of it as the fashion designer for your web pages.

CSS controls:
• Colors, fonts, and spacing
• Layouts and positioning
• Animations and transitions
• Responsive design
• Visual effects and filters

**Why CSS is essential:**
Without CSS, websites would look like plain text documents. CSS adds the visual appeal that makes websites engaging and professional.

**What you'll learn:**
• Selectors and properties
• Box model and layout
• Flexbox and Grid
• Animations and transitions
• Responsive design principles
• Modern CSS techniques

Let's make your websites beautiful! 🎨`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-1",
      title: "CSS Basics",
      instructions: "What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Creative Style Sheets",
        "Computer Style Sheets",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "css-q1",
        question: "What is the purpose of CSS?",
        options: ["Structure content", "Style content", "Add functionality"],
        correctIndex: 1,
        explanation: "CSS is used to style and layout HTML content!",
      },
      {
        id: "css-q2",
        question: "Which property changes text color?",
        options: ["color", "text-color", "font-color"],
        correctIndex: 0,
        explanation: "The color property changes text color in CSS!",
      },
    ],
  },
  {
    id: "css-2",
    order: 2,
    title: "CSS Selectors",
    description: "Learn how to target HTML elements with CSS",
    content: `CSS selectors are like addresses that tell CSS which elements to style. They're the bridge between your HTML and your styles.

**Types of Selectors:**
• Element selectors (h1, p, div)
• Class selectors (.classname)
• ID selectors (#idname)
• Attribute selectors ([attribute])
• Pseudo-classes (:hover, :active)

**Selector Specificity:**
More specific selectors override less specific ones. This is the "cascading" part of CSS!

**Common Selectors:**
• * - Universal selector
• element - Element selector
• .class - Class selector
• #id - ID selector
• element.class - Combined selector

Let's master CSS selectors! 🎯`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-2",
      title: "Selector Practice",
      instructions: "Which selector targets all elements?",
      options: ["*", "#all", ".all"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "css-q3",
        question: "Which selector has highest specificity?",
        options: ["#id", ".class", "element"],
        correctIndex: 0,
        explanation: "ID selectors have the highest specificity!",
      },
    ],
  },
  // Add more CSS lessons as needed...
];

// JavaScript Course - 12 Lessons
const jsLessons: LessonStage[] = [
  {
    id: "js-1",
    order: 1,
    title: "Welcome to JavaScript!",
    description: "Add interactivity and dynamic behavior to your websites",
    content: `JavaScript is the programming language that makes websites interactive! Think of it as giving your web pages a brain.

JavaScript can:
• Respond to user actions
• Manipulate HTML elements
• Create animations
• Validate forms
• Fetch data from servers
• Build complex applications

**Why JavaScript is powerful:**
It turns static web pages into dynamic, interactive experiences. From simple form validation to complex web applications, JavaScript does it all.

**What you'll learn:**
• Variables and data types
• Functions and scope
• DOM manipulation
• Event handling
• Asynchronous programming
• Modern JavaScript (ES6+)

Let's make your websites interactive! ⚡`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-js-1",
      title: "JavaScript Basics",
      instructions: "How do you declare a variable in JavaScript?",
      options: ["let x = 5;", "variable x = 5;", "declare x = 5;"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "js-q1",
        question: "What is the purpose of JavaScript?",
        options: ["Style pages", "Add interactivity", "Structure content"],
        correctIndex: 1,
        explanation: "JavaScript adds interactivity and dynamic behavior!",
      },
      {
        id: "js-q2",
        question: "Which keyword declares a variable?",
        options: ["var", "let", "variable"],
        correctIndex: 1,
        explanation:
          "let is the modern way to declare variables in JavaScript!",
      },
    ],
  },
  // Add more JavaScript lessons as needed...
];

// React Course - 12 Lessons
const reactLessons: LessonStage[] = [
  {
    id: "react-1",
    order: 1,
    title: "Welcome to React!",
    description: "Build modern user interfaces with components",
    content: `React is a JavaScript library for building user interfaces! Think of it as building with LEGO blocks for your website.

React concepts:
• Components as building blocks
• Virtual DOM for performance
• One-way data flow
• State management
• Props for data passing
• Hooks for functionality

**Why React is popular:**
It makes complex UIs manageable by breaking them into reusable components. Used by Facebook, Netflix, and many major apps.

**What you'll learn:**
• JSX syntax
• Component lifecycle
• State and props
• Event handling
• Hooks (useState, useEffect)
• Modern React patterns

Let's build with components! ⚛️`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-react-1",
      title: "React Basics",
      instructions: "What does JSX stand for?",
      options: ["JavaScript XML", "JavaScript Extension", "JavaScript Syntax"],
      type: "multiple-choice",
      correctIndex: 1,
    },
    quiz: [
      {
        id: "react-q1",
        question: "What is a React component?",
        options: ["HTML element", "Reusable UI piece", "CSS style"],
        correctIndex: 1,
        explanation: "Components are reusable pieces of UI!",
      },
      {
        id: "react-q2",
        question: "Which hook manages state?",
        options: ["useEffect", "useState", "useContext"],
        correctIndex: 1,
        explanation: "useState is the hook for managing component state!",
      },
    ],
  },
  // Add more React lessons as needed...
];

// Angular Course - 12 Lessons
const angularLessons: LessonStage[] = [
  {
    id: "angular-1",
    order: 1,
    title: "Welcome to Angular!",
    description: "Build powerful enterprise web applications",
    content: `Angular is a comprehensive framework for building web applications! Think of it as a complete toolkit for professional apps.

Angular features:
• TypeScript by default
• Dependency injection
• Two-way data binding
• RxJS for reactive programming
• Powerful CLI tools
• Enterprise-ready architecture

**Why Angular is enterprise-ready:**
It provides everything you need out of the box for large-scale applications with strict typing and best practices.

**What you'll learn:**
• Components and modules
• Services and dependency injection
• Routing and navigation
• Forms and validation
• HTTP client and observables
• Testing and deployment

Let's build enterprise apps! 🅰️`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-angular-1",
      title: "Angular Basics",
      instructions: "What is Angular written in?",
      options: ["JavaScript", "TypeScript", "Java"],
      type: "multiple-choice",
      correctIndex: 1,
    },
    quiz: [
      {
        id: "angular-q1",
        question: "What is dependency injection?",
        options: [
          "Manual imports",
          "Automatic dependency supply",
          "Code organization",
        ],
        correctIndex: 1,
        explanation:
          "Dependency injection automatically provides dependencies to components!",
      },
      {
        id: "angular-q2",
        question: "Which directive handles loops?",
        options: ["ngFor", "ngRepeat", "ngLoop"],
        correctIndex: 0,
        explanation: "ngFor is the directive for handling loops in Angular!",
      },
    ],
  },
  // Add more Angular lessons as needed...
];

// Next.js Course - 12 Lessons
const nextjsLessons: LessonStage[] = [
  {
    id: "nextjs-1",
    order: 1,
    title: "Welcome to Next.js!",
    description: "Build production-ready React applications",
    content: `Next.js is a React framework for production-ready applications! Think of it as React supercharged with server capabilities.

Next.js features:
• Server-side rendering
• Static site generation
• API routes
• Automatic code splitting
• Image optimization
• Built-in routing

**Why Next.js is production-ready:**
It handles the complex setup and optimization that production apps need, right out of the box.

**What you'll learn:**
• Pages and routing
• Server-side rendering
• Static generation
• API development
• Performance optimization
• Deployment strategies

Let's build production apps! ▲`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-nextjs-1",
      title: "Next.js Basics",
      instructions: "What rendering does Next.js use by default?",
      options: ["Client-side", "Server-side", "Static"],
      type: "multiple-choice",
      correctIndex: 1,
    },
    quiz: [
      {
        id: "nextjs-q1",
        question: "What is the purpose of Next.js?",
        options: ["Styling", "Production-ready React", "Database"],
        correctIndex: 1,
        explanation: "Next.js makes React applications production-ready!",
      },
      {
        id: "nextjs-q2",
        question: "Which file creates API routes?",
        options: ["pages/api/", "api/", "routes/"],
        correctIndex: 0,
        explanation: "API routes are created in the pages/api/ directory!",
      },
    ],
  },
  // Add more Next.js lessons as needed...
];

// Python Course - 12 Lessons
const pythonLessons: LessonStage[] = [
  {
    id: "python-1",
    order: 1,
    title: "Welcome to Python!",
    description: "Learn one of the most popular programming languages",
    content: `Python is a powerful, beginner-friendly programming language that's perfect for starting your coding journey! Think of it as learning to write instructions that computers can understand.

Created by Guido van Rossum, Python is famous for:
• Simple, readable syntax
• Versatile applications
• Huge standard library
• Strong community support
• Cross-platform compatibility

**Why Python is amazing for beginners:**
Python reads almost like English, making it easier to learn than other languages. It's like giving instructions to a very smart assistant!

**What can you build with Python?**
• Web applications and websites
• Data analysis and visualization
• Artificial intelligence and machine learning
• Games and desktop applications
• Automation scripts
• Scientific computing

**Python Features:**
• Dynamic typing
• Object-oriented programming
• Extensive libraries (Django, Flask, NumPy, Pandas)
• Interactive shell
• Package management with pip

**In this course, you'll learn:**
• Python basics and syntax
• Data types and variables
• Control flow and functions
• Object-oriented programming
• Working with files and APIs
• Building real applications

Let's start your Python adventure! 🐍`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-python-1",
      title: "Python Creator",
      instructions: "Who created Python?",
      options: ["Guido van Rossum", "Dennis Ritchie", "James Gosling"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "python-q1",
        question: "What makes Python beginner-friendly?",
        options: ["Simple syntax", "Complex syntax", "Hard to read"],
        correctIndex: 0,
        explanation:
          "Python has simple, readable syntax that makes it beginner-friendly!",
      },
      {
        id: "python-q2",
        question: "What is pip used for?",
        options: [
          "Installing Python packages",
          "Running Python code",
          "Debugging Python",
        ],
        correctIndex: 0,
        explanation:
          "pip is Python's package installer for managing libraries!",
      },
    ],
  },
  // Add more Python lessons as needed...
];

// Course catalog with all courses
export const courseCatalog: CourseModule[] = [
  {
    id: "setup",
    title: "Coding Setup Guide",
    description: "Free course to set up your computer for coding success",
    price: 0, // Free course
    lessons: setupCourse,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "2 hours",
    icon: "🛠️",
  },
  {
    id: "html",
    title: "HTML Fundamentals",
    description: "Learn the building blocks of web pages",
    price: COURSE_PRICE,
    lessons: htmlLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "6 hours",
    icon: "🌐",
  },
  {
    id: "css",
    title: "CSS Styling Mastery",
    description: "Make your web pages beautiful and responsive",
    price: COURSE_PRICE,
    lessons: cssLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "8 hours",
    icon: "🎨",
  },
  {
    id: "javascript",
    title: "JavaScript Programming",
    description: "Add interactivity and build dynamic applications",
    price: COURSE_PRICE,
    lessons: jsLessons,
    totalLessons: 12,
    difficulty: "Intermediate",
    duration: "10 hours",
    icon: "⚡",
  },
  {
    id: "python",
    title: "Python Programming",
    description: "Learn versatile programming for web, data, and AI",
    price: COURSE_PRICE,
    lessons: pythonLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "12 hours",
    icon: "🐍",
  },
  {
    id: "react",
    title: "React Development",
    description: "Build modern user interfaces with components",
    price: COURSE_PRICE,
    lessons: reactLessons,
    totalLessons: 12,
    difficulty: "Intermediate",
    duration: "12 hours",
    icon: "⚛️",
  },
  {
    id: "angular",
    title: "Angular.js Development",
    description: "Build powerful enterprise web applications",
    price: COURSE_PRICE,
    lessons: angularLessons,
    totalLessons: 12,
    difficulty: "Advanced",
    duration: "14 hours",
    icon: "🅰️",
  },
  {
    id: "nextjs",
    title: "Next.js Framework",
    description: "Build production-ready React applications",
    price: COURSE_PRICE,
    lessons: nextjsLessons,
    totalLessons: 12,
    difficulty: "Advanced",
    duration: "12 hours",
    icon: "▲",
  },
  {
    id: "nodejs",
    title: "Node.js Backend Development",
    description: "Build servers and APIs with JavaScript",
    price: COURSE_PRICE,
    lessons: nodejsLessons,
    totalLessons: 12,
    difficulty: "Advanced",
    duration: "16 hours",
    icon: "🟢",
  },
  // Additional courses will be added in the next part...
];

export default courseCatalog;
