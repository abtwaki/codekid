import type { LessonStage } from '../types/course';

export const setupCourse: LessonStage[] = [
  {
    id: 'setup-1',
    order: 1,
    title: 'Welcome to Your Coding Journey! 🚀',
    description: 'Let\'s get your computer ready for coding',
    content: `Welcome to CodeKid! We're so excited to help you start your coding adventure! 🎉

Before we can write our first lines of code, we need to set up your computer with the right tools. Think of it like preparing your kitchen before cooking - you need the right equipment to make something amazing!

In this setup course, you'll learn:
• What coding tools you need
• How to install them step by step
• How to create your first coding project
• How to write and run your first code

Don't worry if this sounds complicated - we'll guide you through every single step! By the end of this course, your computer will be ready for coding adventures.

Let's start this exciting journey together! 💻✨`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-1',
      title: 'What is an IDE?',
      instructions: 'IDE stands for Integrated Development Environment. What does it do?',
      options: ['Helps you write and manage code', 'Only runs code', 'Designs websites'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What do we need to do before coding?',
        options: ['Set up our computer with coding tools', 'Start writing code immediately', 'Buy a new computer'],
        correctIndex: 0,
        explanation: 'We need to prepare our computer with the right tools before we can start coding!',
      },
      {
        id: 'q2',
        question: 'What will you learn in this setup course?',
        options: ['How to install coding tools and write first code', 'Advanced programming', 'How to build websites'],
        correctIndex: 0,
        explanation: 'This course teaches you how to set up your computer and write your first code!',
      },
    ],
  },
  {
    id: 'setup-2',
    order: 2,
    title: 'What is Coding? 🤔',
    description: 'Understanding what programmers do',
    content: `Before we set up tools, let's understand what coding actually is!

Coding is like writing instructions for computers. Just like you write a recipe for cooking, you write code for computers to tell them what to do.

Think of it this way:
🧑‍🍳 A chef writes recipes → Food gets cooked
💻 A programmer writes code → Computer does amazing things!

What can you do with coding?
• Create websites (like Facebook, YouTube)
• Make mobile apps (like Instagram, TikTok)
• Build games (like Minecraft, Roblox)
• Create robots and smart devices
• Solve real-world problems

Every website, app, and game you use was created by someone who learned to code - and that someone could be YOU! 🌟

In this course, we'll start with web development because it's the easiest way to see your code come to life immediately. You'll write code and see results right in your web browser!

Ready to become a coder? Let's set up your tools! 🛠️`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-2',
      title: 'Coding is Like...',
      instructions: 'Coding is most like writing what?',
      options: ['Instructions for computers', 'Stories for books', 'Letters to friends'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What is coding like writing?',
        options: ['Instructions for computers', 'Magic spells', 'Secret codes'],
        correctIndex: 0,
        explanation: 'Coding is writing instructions that tell computers what to do!',
      },
      {
        id: 'q2',
        question: 'What can you create with coding?',
        options: ['Websites, apps, and games', 'Only websites', 'Only games'],
        correctIndex: 0,
        explanation: 'With coding, you can create websites, mobile apps, games, and so much more!',
      },
    ],
  },
  {
    id: 'setup-3',
    order: 3,
    title: 'Meet Your Coding Tools 🛠️',
    description: 'The essential tools every coder needs',
    content: `Every craftsman needs their tools, and every coder needs theirs! Let me introduce you to the essential tools you'll need:

🌐 **Web Browser** (You already have this!)
• Chrome, Firefox, Safari, or Edge
• This is where you'll see your code come to life
• Like a magic window that shows your creations

📝 **Text Editor** (Your main coding tool)
• This is where you'll write your code
• Like a special notebook for code
• We'll use VS Code - it's free and awesome!

🖥️ **Terminal/Command Prompt** (Your computer's control center)
• This lets you give commands to your computer
• Like talking to your computer in its own language
• Don't worry - we'll teach you the basic commands!

📁 **File Explorer** (Your coding workspace)
• Where you'll organize your projects
• Like having folders for different school subjects

The good news? You probably already have most of these! We'll just need to install VS Code and learn how to use them together.

Think of these tools like your superhero utility belt - each one has a special purpose! 🦸‍♀️🦸‍♂️`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-3',
      title: 'Main Coding Tool',
      instructions: 'What is the main tool where you\'ll write code?',
      options: ['Text Editor (VS Code)', 'Web Browser', 'Calculator'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What tool do you write code in?',
        options: ['Text Editor', 'Web Browser', 'Terminal'],
        correctIndex: 0,
        explanation: 'You write code in a text editor like VS Code!',
      },
      {
        id: 'q2',
        question: 'What do you use to see your code results?',
        options: ['Web Browser', 'Text Editor', 'File Explorer'],
        correctIndex: 0,
        explanation: 'You use a web browser to see how your code looks and works!',
      },
    ],
  },
  {
    id: 'setup-4',
    order: 4,
    title: 'Installing VS Code 📥',
    description: 'Step-by-step guide to installing your code editor',
    content: `Time to install your main coding tool - VS Code! This is the most important step, so follow along carefully!

🔍 **What is VS Code?**
VS Code (Visual Studio Code) is a free text editor made specially for coding. It's like having a super-smart notebook that helps you write perfect code!

📥 **How to Install VS Code:**

**Step 1:** Open your web browser (Chrome, Firefox, etc.)
**Step 2:** Go to: https://code.visualstudio.com/
**Step 3:** Click the big download button
**Step 4:** Choose your computer type (Windows, Mac, or Linux)
**Step 5:** Download the installer file
**Step 6:** Open the downloaded file and follow the installation steps
**Step 7:** Launch VS Code when installation is complete

💡 **Pro Tips:**
• During installation, keep all the default settings
• Say "yes" to adding VS Code to your context menu (this is helpful!)
• The installation might take a few minutes - that's normal!

🎯 **After Installation:**
When you first open VS Code, you'll see a welcome screen. Don't worry about all the buttons and options - we'll learn them together!

VS Code will look complicated at first, but I promise it will become your best coding friend! 🤝

Once VS Code is installed, let me know and we'll move to the next step!`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-4',
      title: 'VS Code Website',
      instructions: 'What website do you visit to download VS Code?',
      options: ['code.visualstudio.com', 'vscode.com', 'microsoft.com/vscode'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What does VS Code stand for?',
        options: ['Visual Studio Code', 'Very Smart Code', 'Virtual School Code'],
        correctIndex: 0,
        explanation: 'VS Code stands for Visual Studio Code!',
      },
      {
        id: 'q2',
        question: 'Is VS Code free?',
        options: ['Yes, completely free!', 'No, it costs money', 'Free for students only'],
        correctIndex: 0,
        explanation: 'VS Code is completely free for everyone - that\'s one reason it\'s so popular!',
      },
    ],
  },
  {
    id: 'setup-5',
    order: 5,
    title: 'VS Code Tour 🗺️',
    description: 'Getting familiar with your new coding environment',
    content: `Welcome to VS Code! Let's take a tour of your new coding home! 🏠

🎯 **The Main Areas:**

**1. Sidebar (Left side)**
📁 Explorer - Your files and folders (like a digital filing cabinet)
🔍 Search - Find things in your code
🌿 Source Control - For saving your work (we'll learn this later)
🐛 Run and Debug - For fixing problems in your code
📦 Extensions - Add extra features to VS Code

**2. Main Editor (Big middle area)**
This is where you'll write your code! Like a blank page ready for your story.

**3. Terminal (Bottom area)**
This is where you can type commands to your computer. Like talking to your computer directly!

**4. Activity Bar (Very left side)**
These colorful icons are shortcuts to different tools.

🎮 **Let's Practice!**
**Try this:**
1. Click the Explorer icon (looks like folders)
2. Click "Open Folder"
3. Create a new folder on your Desktop called "MyFirstCode"
4. Open that folder in VS Code
5. Right-click in the Explorer area and choose "New File"
6. Name it "hello.txt"
7. Type "Hello World!" in the file
8. Save the file (Ctrl+S or Cmd+S)

🎉 **Congratulations!** You've just created your first file in VS Code! You're officially on your way to becoming a coder! 🌟

Take some time to click around and explore. There's no way to break anything - promise!`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-5',
      title: 'File Explorer Icon',
      instructions: 'What icon looks like folders in the sidebar?',
      options: ['Explorer icon', 'Search icon', 'Debug icon'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'Where do you write code in VS Code?',
        options: ['Main Editor area', 'Sidebar', 'Terminal'],
        correctIndex: 0,
        explanation: 'You write code in the main editor area - the big middle section!',
      },
      {
        id: 'q2',
        question: 'What shortcut saves a file?',
        options: ['Ctrl+S or Cmd+S', 'Ctrl+C', 'Alt+F'],
        correctIndex: 0,
        explanation: 'Ctrl+S (on Windows) or Cmd+S (on Mac) saves your file!',
      },
    ],
  },
  {
    id: 'setup-6',
    order: 6,
    title: 'Creating Your First Project 🎨',
    description: 'Setting up your coding workspace',
    content: `Time to create your very first coding project! This is super exciting! 🚀

📁 **What is a Coding Project?**
A coding project is like a folder that holds all the files for one program. Just like you might have a folder for math homework and another for science homework, you'll have folders for different coding projects.

🎯 **Let's Create Your First Project:**

**Step 1:** Create a Project Folder
• Go to your Desktop
• Create a new folder called "CodeKid-Projects"
• Inside that, create another folder called "my-first-website"

**Step 2:** Open in VS Code
• Open VS Code
• Go to File > Open Folder
• Navigate to and select your "my-first-website" folder

**Step 3:** Create Your First Files
In the VS Code Explorer, create these files:
1. Right-click → New File → "index.html"
2. Right-click → New File → "style.css"
3. Right-click → New File → "script.js"

🎉 **What These Files Mean:**
• index.html - Your web page structure (like the skeleton)
• style.css - Your web page styles (like clothes and makeup)
• script.js - Your web page actions (like the brain)

💡 **Pro Tip:** Always use lowercase and hyphens for file names (like "my-first-website" not "My First Website"). This is a coding convention!

You now have a professional coding project setup! This is exactly how real developers organize their projects! 🏗️`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-6',
      title: 'File Naming',
      instructions: 'What\'s the best way to name a file with multiple words?',
      options: ['my-first-website', 'My First Website', 'my_first_website'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What does index.html contain?',
        options: ['Web page structure', 'Web page styles', 'Web page actions'],
        correctIndex: 0,
        explanation: 'index.html contains the structure and content of your web page!',
      },
      {
        id: 'q2',
        question: 'What is a coding project?',
        options: ['A folder with related code files', 'A single code file', 'A coding game'],
        correctIndex: 0,
        explanation: 'A coding project is a folder that contains all the files for one program!',
      },
    ],
  },
  {
    id: 'setup-7',
    order: 7,
    title: 'Writing Your First Code! 💻',
    description: 'Hello World - Your first program',
    content: `THE MOMENT YOU'VE BEEN WAITING FOR! Let's write your first actual code! 🎉

🌟 **Your First HTML Code:**

Open your "index.html" file in VS Code and type this EXACTLY:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My First Web Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>I'm a coder now! 🎉</p>
</body>
</html>
\`\`\`

🎯 **What This Code Means:**
• <!DOCTYPE html> - Tells browser this is an HTML page
• <html> - The container for your whole page
• <head> - Information about your page (like title)
• <body> - What people actually see on the page
• <h1> - Big heading text
• <p> - Regular paragraph text

🚀 **See Your Creation!**
1. Save your file (Ctrl+S or Cmd+S)
2. Find your "index.html" file in your folder
3. Double-click it to open in your web browser
4. MAGIC! You should see your first web page!

🎊 **CONGRATULATIONS!** You just wrote your first working code! You're officially a programmer! This is a huge milestone - every developer starts with "Hello World!"

Take a moment to feel proud. You're on your way to creating amazing things! 🌟`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-7',
      title: 'Main Content Tag',
      instructions: 'Which tag contains what people see on the page?',
      options: ['<body>', '<head>', '<html>'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What does <h1> create?',
        options: ['A big heading', 'A small text', 'A button'],
        correctIndex: 0,
        explanation: '<h1> creates a big heading text on your web page!',
      },
      {
        id: 'q2',
        question: 'How do you see your HTML page?',
        options: ['Open the .html file in a web browser', 'Open in VS Code only', 'Print it out'],
        correctIndex: 0,
        explanation: 'You open the HTML file in a web browser to see how it looks!',
      },
    ],
  },
  {
    id: 'setup-8',
    order: 8,
    title: 'Making It Pretty with CSS 🎨',
    description: 'Adding colors and styles to your page',
    content: `Your page works, but let's make it beautiful! Time to add some CSS magic! ✨

🎨 **What is CSS?**
CSS (Cascading Style Sheets) is like makeup and clothes for your web page. It makes plain HTML look amazing!

🌈 **Add Some Style:**
Open your "style.css" file and add this code:

\`\`\`css
body {
    background-color: #f0f4ff;
    font-family: Arial, sans-serif;
    text-align: center;
    padding: 50px;
}

h1 {
    color: #6366f1;
    font-size: 48px;
    margin-bottom: 20px;
}

p {
    color: #64748b;
    font-size: 20px;
}
\`\`\`

🔗 **Connect CSS to HTML:**
Go back to your "index.html" file and add this line inside the <head> section:

\`\`\`html
<head>
    <title>My First Web Page</title>
    <link rel="stylesheet" href="style.css">
</head>
\`\`\`

🎉 **See the Magic!**
1. Save both files
2. Refresh your browser (F5 or Cmd+R)
3. WOW! Your page is now beautiful!

🌟 **What Happened:**
• Your page now has a nice blue background
• The heading is big and blue
• Everything is centered and spaced nicely
• The text is more readable

You just learned how to style web pages! This is how professional developers make websites look amazing! 🎨`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-8',
      title: 'CSS Purpose',
      instructions: 'What does CSS do for web pages?',
      options: ['Makes them look beautiful', 'Adds structure', 'Connects to internet'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'How do you connect CSS to HTML?',
        options: ['<link rel="stylesheet" href="style.css">', '<style src="style.css">', '<css href="style.css">'],
        correctIndex: 0,
        explanation: 'You use the <link> tag to connect your CSS file to your HTML!',
      },
      {
        id: 'q2',
        question: 'What does background-color do?',
        options: ['Changes the page background color', 'Changes text color', 'Adds a background image'],
        correctIndex: 0,
        explanation: 'background-color changes the background color of your web page!',
      },
    ],
  },
  {
    id: 'setup-9',
    order: 9,
    title: 'Adding Interactivity with JavaScript ⚡',
    description: 'Making your page interactive and fun',
    content: `Ready to make your page DO things? Let's add JavaScript - the programming language that makes websites interactive! ⚡

🧠 **What is JavaScript?**
JavaScript is like giving your web page a brain. It can respond to clicks, change content, and do amazing things!

⚡ **Add Some Magic:**
Open your "script.js" file and add this code:

\`\`\`javascript
// This function runs when someone clicks the button
function sayHello() {
    alert('Hello! You clicked the button! 🎉');
}

// This changes the heading color when page loads
document.addEventListener('DOMContentLoaded', function() {
    const heading = document.querySelector('h1');
    heading.addEventListener('click', function() {
        this.style.color = '#10b981';
        this.textContent = 'You clicked me! 🌈';
    });
});
\`\`\`

🔗 **Connect JavaScript to HTML:**
Add this line just before the closing </body> tag in your "index.html":

\`\`\`html
    <p>I'm a coder now! 🎉</p>
    
    <button onclick="sayHello()">Click Me!</button>
    
    <script src="script.js"></script>
</body>
\`\`\`

🎮 **Test Your Interactive Page!**
1. Save all files
2. Refresh your browser
3. Try clicking the heading - it changes color!
4. Click the button - you get an alert!

🎊 **AMAZING!** You just made an interactive web page! The heading responds to clicks, and the button shows a message. This is real programming! 🚀

You now know HTML (structure), CSS (style), and JavaScript (interactivity) - the three languages of the web! 🌐`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-9',
      title: 'JavaScript Purpose',
      instructions: 'What does JavaScript add to web pages?',
      options: ['Interactivity and actions', 'Colors and styles', 'Structure and content'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'How do you connect JavaScript to HTML?',
        options: ['<script src="script.js"></script>', '<js src="script.js">', '<javascript src="script.js">'],
        correctIndex: 0,
        explanation: 'You use the <script> tag to connect your JavaScript file!',
      },
      {
        id: 'q2',
        question: 'What happens when you click the heading now?',
        options: ['It changes color and text', 'Nothing happens', 'It disappears'],
        correctIndex: 0,
        explanation: 'The heading changes color and text when you click it - that\'s JavaScript magic!',
      },
    ],
  },
  {
    id: 'setup-10',
    order: 10,
    title: 'Using the Terminal 🖥️',
    description: 'Learning basic command line skills',
    content: `The terminal might look scary, but it's actually a super powerful tool! Let's learn the basics! 🦸‍♀️

🖥️ **What is the Terminal?**
The terminal (or Command Prompt on Windows) is a way to talk to your computer using text commands instead of clicking buttons. It's like having a direct conversation with your computer!

🚀 **Open Your Terminal:**
• **Windows:** Press Win+R, type "cmd", press Enter
• **Mac:** Press Cmd+Space, type "terminal", press Enter
• **VS Code Terminal:** In VS Code, press Ctrl+\` (backtick) or Cmd+\`

📁 **Essential Commands:**

**1. See where you are:**
\`\`\`
pwd  # (Mac/Linux) - Print Working Directory
cd   # (Windows) - Shows current directory
\`\`\`

**2. List files:**
\`\`\`
ls   # (Mac/Linux) - List files
dir  # (Windows) - Directory listing
\`\`\`

**3. Navigate folders:**
\`\`\`
cd folder-name        # Go into a folder
cd ..                # Go back one level
cd Desktop           # Go to Desktop
\`\`\`

**4. Create folders:**
\`\`\`
mkdir new-folder     # Make a new directory
\`\`\`

🎯 **Practice Time:**
1. Open your terminal
2. Navigate to your Desktop: \`cd Desktop\`
3. List your files: \`ls\` or \`dir\`
4. Go to your project folder: \`cd CodeKid-Projects\`
5. Go back: \`cd..\`

💡 **Pro Tip:** Use Tab key to autocomplete file names - it's a huge time saver!

The terminal makes you feel like a real hacker! 🎛️`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-10',
      title: 'List Files Command',
      instructions: 'What command lists files in the terminal?',
      options: ['ls or dir', 'show files', 'list'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'How do you go into a folder in terminal?',
        options: ['cd folder-name', 'go folder-name', 'enter folder-name'],
        correctIndex: 0,
        explanation: 'cd (change directory) is how you navigate into folders in the terminal!',
      },
      {
        id: 'q2',
        question: 'What does cd .. do?',
        options: ['Go back one folder level', 'Go to Desktop', 'List files'],
        correctIndex: 0,
        explanation: 'cd .. takes you back one level in the folder structure!',
      },
    ],
  },
  {
    id: 'setup-11',
    order: 11,
    title: 'Developer Tools 🔧',
    description: 'Using browser tools to debug and improve your code',
    content: `Every modern web browser has built-in tools that help developers create amazing websites! Let's explore these secret weapons! 🕵️‍♀️

🛠️ **What are Developer Tools?**
Developer Tools (or DevTools) are special features in browsers that let you see behind the scenes of any website. It's like having X-ray vision for web pages!

🔍 **How to Open DevTools:**
• **Chrome/Edge:** Right-click anywhere → "Inspect" or press F12
• **Firefox:** Right-click → "Inspect Element" or press F12
• **Safari:** Develop → Show Web Inspector (enable in Preferences first)

🎯 **The Most Important Panels:**

**1. Elements Panel**
• See the HTML structure of any page
• Edit HTML in real-time
• Find and fix problems

**2. Styles Panel**
• See all CSS rules
• Change colors, fonts, sizes live
• Understand why styles aren't working

**3. Console Panel**
• See JavaScript errors and messages
• Run JavaScript code directly
• Debug your programs

**4. Network Panel**
• See what files are loading
• Check loading times
• Debug connection issues

🎮 **Try It Out:**
1. Open your website in Chrome
2. Right-click your heading → "Inspect"
3. In the Elements panel, find your <h1>
4. Double-click the text and change it!
5. In Styles panel, change the color!

🌟 **Why This Matters:**
Professional developers use DevTools every single day. They help you:
• Find and fix bugs quickly
• Understand how websites work
• Learn from other websites
• Test changes before saving

You now have the same tools that professional developers use! 🚀`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-11',
      title: 'Open DevTools',
      instructions: 'What keyboard shortcut opens Developer Tools in most browsers?',
      options: ['F12', 'F8', 'Ctrl+D'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What panel shows HTML structure?',
        options: ['Elements panel', 'Console panel', 'Network panel'],
        correctIndex: 0,
        explanation: 'The Elements panel shows you the HTML structure of web pages!',
      },
      {
        id: 'q2',
        question: 'What can you do in the Console panel?',
        options: ['Run JavaScript and see errors', 'Change HTML', 'Edit CSS'],
        correctIndex: 0,
        explanation: 'The Console panel lets you run JavaScript code and see any errors!',
      },
    ],
  },
  {
    id: 'setup-12',
    order: 12,
    title: 'You\'re Ready! 🎉 Next Steps in Your Coding Journey',
    description: 'Congratulations! You\'re ready to start learning HTML',
    content: `🎊 **CONGRATULATIONS, CODER!** 🎊

You did it! You've successfully set up your coding environment and written your first interactive web page! This is HUGE! 🌟

🏆 **What You've Accomplished:**
✅ Installed VS Code (your professional coding tool)
✅ Created your first coding project
✅ Written HTML, CSS, and JavaScript
✅ Made an interactive web page
✅ Learned to use the terminal
✅ Mastered browser Developer Tools

🚀 **You're Now Ready For:**
• HTML Fundamentals Course
• CSS Styling Course
• JavaScript Programming Course
• Building real projects
• Joining the coding community!

💡 **Remember This:**
• Every professional developer started exactly where you are now
• It's okay to make mistakes - that's how we learn!
• Google is your best friend - developers use it every day
• Practice a little bit every day
• Have fun and be creative!

🎯 **Your Next Step:**
Now that your computer is set up and you've had a taste of coding, it's time to dive deep into HTML! In the HTML Fundamentals course, you'll learn:
• All the HTML tags and what they do
• How to structure web pages properly
• Best practices for clean code
• How to build real web pages
• And so much more!

🌟 **You're Part of the Club Now!**
Welcome to the amazing world of coding! You've joined a community of creative problem-solvers who build the future. Whether you want to build websites, apps, games, or solve real-world problems - it all starts right here, right now.

**The journey of a thousand lines of code begins with a single "Hello World!" - and you've just written yours!** 🚀

Ready for the HTML course? Let's go! 📚`,
    sourceLabel: 'CodeKid',
    exercise: {
      id: 'ex-setup-12',
      title: 'Ready for HTML?',
      instructions: 'What are you ready to learn after this setup course?',
      options: ['HTML Fundamentals', 'Advanced Python', 'Game Development'],
      type: 'multiple-choice',
      correctIndex: 0,
    },
    quiz: [
      {
        id: 'q1',
        question: 'What tool do professional coders use every day?',
        options: ['VS Code', 'Notepad', 'Microsoft Word'],
        correctIndex: 0,
        explanation: 'VS Code is the most popular code editor used by professional developers!',
      },
      {
        id: 'q2',
        question: 'What\'s the most important thing to remember as a new coder?',
        options: ['It\'s okay to make mistakes', 'Never ask for help', 'Learn everything in one day'],
        correctIndex: 0,
        explanation: 'Making mistakes is how we learn coding - every developer makes mistakes every day!',
      },
    ],
  },
];

export default setupCourse;
