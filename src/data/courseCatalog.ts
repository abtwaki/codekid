import { CourseModule, LessonStage } from "../types/course";

// Course pricing
export const COURSE_PRICE = 3500;

// Setup Course - Free Introduction with Step-by-Step Lessons
const setupLessons: LessonStage[] = [
  {
    id: "setup-1",
    order: 1,
    title: "Welcome to Your Coding Journey!",
    description: "Introduction to CodeKid platform and what you'll learn",
    content: `Welcome to CodeKid! 🚀

This is your first step into the exciting world of web development. In this free course, you'll learn everything you need to know to get started and make the most of our platform.

## What You'll Learn:
- How to navigate the CodeKid platform
- Setting up your learning environment
- Understanding the course structure
- Tips for successful learning
- Your first coding concepts

## Why Start Here?
This foundation course ensures you have the best possible experience learning with us. We'll guide you through every step so you feel confident and prepared for your coding journey.

Let's get started!`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-1",
      title: "Platform Introduction",
      instructions:
        "What is the most important first step in learning to code?",
      options: [
        "Understanding the platform and setting up your environment",
        "Jumping straight into complex projects",
        "Memorizing all programming syntax",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-1-1",
        question: "What is CodeKid designed to help you do?",
        options: [
          "Learn web development step-by-step",
          "Become a professional gamer",
          "Create social media content",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-2",
    order: 2,
    title: "Navigating the CodeKid Platform",
    description: "Learn how to use all the features and tools available",
    content: `Getting Around CodeKid 📱

Let's explore the platform so you can learn efficiently and effectively!

## Main Features:
- **Course Catalog**: Browse all available courses
- **Progress Tracking**: See how far you've come
- **Interactive Lessons**: Learn by doing
- **Quizzes**: Test your knowledge
- **Certificates**: Earn achievements

## Navigation Tips:
- Use the hamburger menu (☰) to access your profile and settings
- Each course has 12 detailed lessons
- Progress is saved automatically
- You can learn at your own pace

## Course Structure:
Each course includes:
- Video-style content with examples
- Hands-on exercises
- Knowledge checks
- Real-world projects

Take time to explore and get comfortable with the interface!`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-2",
      title: "Platform Navigation",
      instructions: "Where do you find all available courses?",
      options: ["Course Catalog", "Profile Settings", "Logout Button"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-2-1",
        question: "What does the hamburger menu (☰) give you access to?",
        options: [
          "Profile, notifications, and settings",
          "Only course content",
          "Just the logout option",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-3",
    order: 3,
    title: "Setting Up Your Learning Environment",
    description: "Create the perfect space for effective learning",
    content: `Your Learning Workspace 🖥️

Setting up properly will make your learning experience much better!

## Physical Setup:
- **Comfortable seating**: You'll be learning for extended periods
- **Good lighting**: Reduce eye strain
- **Quiet environment**: Minimize distractions
- **Notebook and pen**: Take notes the old-fashioned way!

## Digital Setup:
- **Modern web browser**: Chrome, Firefox, Safari, or Edge
- **Stable internet connection**: For smooth progress saving
- **Disable distractions**: Turn off notifications while learning

## Learning Best Practices:
- **Take breaks**: 25-minute focused sessions work best
- **Practice daily**: Consistency beats cramming
- **Don't rush**: Understanding beats speed
- **Ask questions**: Use our help features when stuck

## Browser Recommendations:
We recommend using Chrome or Firefox for the best experience. Make sure your browser is updated to the latest version.

## Study Tips:
- Create a dedicated study schedule
- Find a study buddy if possible
- Celebrate small wins
- Review previous lessons regularly`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-3",
      title: "Learning Environment",
      instructions: "What's the recommended study session length?",
      options: [
        "25 minutes with breaks",
        "3 hours straight",
        "5 minutes total",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-3-1",
        question: "Which browser is recommended for the best experience?",
        options: [
          "Chrome or Firefox",
          "Only Internet Explorer",
          "No browser needed",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-4",
    order: 4,
    title: "Understanding Course Structure",
    description: "Learn how our courses are organized and how to progress",
    content: `How Our Courses Work 📚

Every course follows the same structure to make learning consistent and predictable.

## Course Organization:
- **12 Lessons per course**: Comprehensive coverage
- **Progressive difficulty**: Start easy, build up gradually
- **Real projects**: Apply what you learn immediately
- **Knowledge checks**: Ensure you understand each concept

## Lesson Components:
Each lesson includes:
1. **Introduction**: What you'll learn and why it matters
2. **Core Content**: Detailed explanations with examples
3. **Interactive Exercise**: Hands-on practice
4. **Quiz**: Test your understanding
5. **Summary**: Key takeaways

## Progression System:
- **Complete lessons in order**: Each builds on previous knowledge
- **Earn certificates**: When you complete courses
- **Track your progress**: See your growth over time
- **Unlock new content**: As you advance

## Learning Path:
We recommend this sequence:
1. HTML (Structure)
2. CSS (Styling) 
3. JavaScript (Interactivity)
4. React (Modern Frameworks)
5. Backend (Node.js)
6. Python (Programming Fundamentals)

## Tips for Success:
- Don't skip lessons - each is important
- Complete all exercises - practice makes perfect
- Review difficult concepts - mastery takes time
- Ask for help - we're here to support you`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-4",
      title: "Course Structure",
      instructions: "How many lessons does each course contain?",
      options: [
        "12 comprehensive lessons",
        "3 quick lessons",
        "50 detailed lessons",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-4-1",
        question: "What's the recommended learning sequence?",
        options: [
          "HTML → CSS → JavaScript → React",
          "React → Python → HTML → CSS",
          "JavaScript → HTML → CSS → React",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-5",
    order: 5,
    title: "Effective Learning Strategies",
    description: "Learn how to learn coding effectively and efficiently",
    content: `Learn Smarter, Not Harder 🧠

Coding is a skill that requires the right learning approach. Here's how to succeed!

## Learning Principles:
- **Active Learning**: Write code, don't just read
- **Immediate Practice**: Apply concepts right away
- **Spaced Repetition**: Review regularly
- **Problem-Solving**: Think through challenges

## Study Techniques:
1. **Code Along**: Type every example yourself
2. **Experiment**: Change code and see what happens
3. **Break Problems**: Divide complex issues into small parts
4. **Debug Systematically**: Find and fix errors methodically

## Common Mistakes to Avoid:
- ❌ Copy-pasting without understanding
- ❌ Skipping exercises because they seem "easy"
- ❌ Moving on too quickly from difficult concepts
- ❌ Not asking questions when confused
- ❌ Only watching without coding

## Success Habits:
- ✅ Code every single day, even if just for 15 minutes
- ✅ Take notes on important concepts
- ✅ Build small projects to apply learning
- ✅ Join coding communities for support
- ✅ Read documentation when stuck

## Mindset Tips:
- **Embrace errors**: They're learning opportunities
- **Be patient**: Mastery takes time
- **Stay curious**: Always ask "why"
- **Celebrate progress**: Acknowledge your growth
- **Help others**: Teaching reinforces learning

## Time Management:
- **Daily practice**: Better than weekly cramming
- **Morning sessions**: When your mind is fresh
- **Break tasks**: Small, achievable goals
- **Track time**: Understand your learning patterns`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-5",
      title: "Learning Strategies",
      instructions: "What's the most effective way to learn coding?",
      options: [
        "Code along with examples and practice daily",
        "Just watch videos without coding",
        "Memorize all syntax before starting",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-5-1",
        question: "Why should you embrace coding errors?",
        options: [
          "They're valuable learning opportunities",
          "Errors mean you're bad at coding",
          "Errors should be avoided at all costs",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-6",
    order: 6,
    title: "Getting Help and Support",
    description: "Know where to find help when you need it",
    content: `You're Never Alone! 🤝

Learning to code has challenges, but we've got your back with multiple support options.

## Help Resources:
- **In-App Help**: Built-in hints and explanations
- **Community Forums**: Connect with other learners
- **FAQ Section**: Answers to common questions
- **Email Support**: Direct help from our team
- **Video Tutorials**: Visual explanations for tough concepts

## When to Ask for Help:
- ❌ Don't ask immediately after trying once
- ✅ Do ask after genuine effort (15+ minutes)
- ✅ Do ask when concepts are unclear
- ✅ Do ask for debugging help
- ✅ Do ask for project guidance

## How to Ask Good Questions:
1. **Explain what you tried**: Show your effort
2. **Share your code**: Let us see what you wrote
3. **Describe the problem**: Be specific about errors
4. **State your goal**: What are you trying to achieve?
5. **Be patient**: Help will come!

## Self-Help Strategies:
- **Read error messages carefully**: They often contain clues
- **Break down problems**: Isolate the issue
- **Google effectively**: Use specific search terms
- **Consult documentation**: Official guides are comprehensive
- **Review previous lessons**: The answer might be in earlier content

## Community Benefits:
- **Learn from others**: See different approaches
- **Build network**: Connect with future developers
- **Practice communication**: Explain technical concepts
- **Gain confidence**: Realize everyone struggles sometimes
- **Give back**: Help others when you can

## Support Etiquette:
- Be respectful and patient
- Thank those who help you
- Pay it forward when you can
- Stay positive and encouraging`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-6",
      title: "Getting Help",
      instructions: "How long should you try before asking for help?",
      options: [
        "15+ minutes of genuine effort",
        "Immediately when stuck",
        "Never ask for help",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-6-1",
        question: "What's the first thing you should do when facing an error?",
        options: [
          "Read the error message carefully",
          "Immediately ask for help",
          "Give up and try something else",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-7",
    order: 7,
    title: "Setting Goals and Tracking Progress",
    description: "Create a roadmap for your coding journey",
    content: `Your Coding Roadmap 🗺️

Setting clear goals will keep you motivated and focused on your learning journey.

## Goal Setting Framework:
### Short-Term Goals (1-4 weeks):
- Complete 2-3 lessons per week
- Build a small project after each course
- Master specific concepts (HTML tags, CSS properties)
- Establish daily coding habit

### Medium-Term Goals (1-3 months):
- Complete an entire course track
- Build a portfolio website
- Understand core web technologies
- Join coding communities

### Long-Term Goals (3-12 months):
- Become job-ready in web development
- Build complex applications
- Contribute to open source projects
- Mentor other learners

## Progress Tracking Features:
- **Lesson Completion**: See what you've finished
- **Quiz Scores**: Track your understanding
- **Course Progress**: Overall completion percentage
- **Achievement Badges**: Celebrate milestones
- **Time Spent**: Monitor learning consistency

## Milestone Celebrations:
🎯 **First Program Written**
🎯 **First Course Completed**
🎯 **First Project Built**
🎯 **100 Lessons Completed**
🎯 **Portfolio Website Launched**

## Staying Motivated:
- **Visual Progress**: Charts and graphs show improvement
- **Social Sharing**: Share achievements with friends
- **Community Recognition**: Get featured for accomplishments
- **Personal Growth**: Reflect on how far you've come

## Adjusting Your Goals:
- **Review weekly**: Are your goals realistic?
- **Be flexible**: Life happens, adjust as needed
- **Stay positive**: Progress isn't always linear
- **Focus on consistency**: Small steps lead to big results

## Success Metrics:
- **Understanding over speed**: Quality matters most
- **Practical application**: Can you build things?
- **Problem-solving ability**: Can you think like a developer?
- **Confidence growth**: Do you believe in your skills?`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-7",
      title: "Goal Setting",
      instructions: "What's a realistic short-term goal?",
      options: [
        "Complete 2-3 lessons per week",
        "Become a senior developer in 1 month",
        "Learn all programming languages in 2 weeks",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-7-1",
        question: "What's more important than learning speed?",
        options: [
          "Understanding and practical application",
          "Memorizing everything quickly",
          "Finishing lessons without practice",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-8",
    order: 8,
    title: "Building Your First Project",
    description: "Apply what you've learned in a real project",
    content: `Time to Build! 🛠️

Theory is great, but real learning happens when you build things. Let's plan your first project!

## Project-Based Learning:
- **Apply Knowledge**: Use concepts from lessons
- **Problem-Solving**: Face real challenges
- **Portfolio Building**: Create something to show others
- **Confidence Boost**: Prove you can do it!

## Your First Project Ideas:
### Beginner Level:
- **Personal Profile Page**: About you with HTML/CSS
- **Recipe Website**: Display your favorite recipes
- **Travel Blog**: Share your experiences
- **Portfolio Site**: Showcase your skills

### Project Planning Steps:
1. **Define Purpose**: What will it do?
2. **Sketch Design**: Draw it on paper first
3. **Plan Structure**: What pages/sections needed?
4. **Gather Content**: Text, images, ideas
5. **Build Iteratively**: Start simple, add features

## Development Process:
- **Start Small**: Basic structure first
- **Add Style**: Make it look good
- **Test Everything**: Click every link/button
- **Get Feedback**: Share with friends/family
- **Iterate**: Improve based on feedback

## Project Best Practices:
- **Clean Code**: Organize and comment your work
- **Responsive Design**: Works on all screen sizes
- **Accessibility**: Everyone can use it
- **Performance**: Loads quickly
- **User Experience**: Easy and intuitive to use

## Showcasing Your Work:
- **GitHub**: Store your code professionally
- **Live Demo**: Host your project online
- **Portfolio**: Add to your collection
- **Social Media**: Share your achievements
- **Resume**: Include project experience

## Learning from Projects:
- **Mistakes are lessons**: Each error teaches something
- **Success builds confidence**: Each win motivates you
- **Complexity grows**: Each project gets more ambitious
- **Skills compound**: Each project builds on previous ones

Remember: Your first project doesn't need to be perfect - it needs to be finished!`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-8",
      title: "First Project",
      instructions: "What's the most important thing about your first project?",
      options: [
        "Finishing it, not making it perfect",
        "Making it complex and impressive",
        "Using every technology you know",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-8-1",
        question: "What's the first step in any project?",
        options: [
          "Define the purpose and sketch the design",
          "Start coding immediately",
          "Buy a domain name",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-9",
    order: 9,
    title: "Joining the Coding Community",
    description: "Connect with other learners and developers",
    content: `You're Part of Something Big! 🌍

Coding is better together. Let's connect you with the global developer community!

## Why Community Matters:
- **Learning Acceleration**: Learn from others' experiences
- **Motivation**: Stay inspired by peers' progress
- **Networking**: Build professional relationships
- **Support**: Get help when you're stuck
- **Opportunities**: Discover jobs and collaborations

## Community Platforms:
### CodeKid Community:
- **Discussion Forums**: Ask questions and share knowledge
- **Study Groups**: Join learners at your level
- **Project Showcases**: Share your work
- **Mentorship Programs**: Get guidance from experienced devs

### External Communities:
- **GitHub**: Collaborate on open source
- **Stack Overflow**: Ask and answer technical questions
- **Reddit**: Join programming subreddits
- **Discord/Slack**: Real-time chat with developers
- **Meetup Groups**: Local coding events

## Community Participation:
### Giving Back:
- **Answer questions**: Help newcomers
- **Share resources**: Useful links and tutorials
- **Review code**: Provide constructive feedback
- **Mentor others**: Guide less experienced learners

### Receiving Help:
- **Be specific**: Clear questions get better answers
- **Show effort**: Demonstrate you've tried to solve it
- **Be grateful**: Thank those who help you
- **Pay it forward**: Help others when you can

## Networking Tips:
- **Professional Profile**: Complete your community profiles
- **Contribute Regularly**: Stay active and visible
- **Share Your Journey**: Document your learning process
- **Attend Events**: Virtual and local meetups
- **Be Authentic**: Share your struggles and successes

## Building Relationships:
- **Find Your People**: Connect with similar interests
- **Be Consistent**: Regular interaction builds trust
- **Add Value**: Help before asking for help
- **Stay Positive**: Encourage and support others
- **Celebrate Others**: Cheer on community wins

## Safety Guidelines:
- **Protect Privacy**: Don't share personal information
- **Be Respectful**: Treat everyone with kindness
- **Report Issues**: Help maintain a safe environment
- **Think Before Sharing**: Consider consequences

Remember: Every expert was once a beginner. Don't be afraid to participate!`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-9",
      title: "Community Engagement",
      instructions: "What's the best approach to getting help in communities?",
      options: [
        "Be specific, show effort, and be grateful",
        "Demand immediate answers",
        "Only take, never give back",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-9-1",
        question: "Why is community important in coding?",
        options: [
          "Learning acceleration and support",
          "It's not really important",
          "Only for finding jobs",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-10",
    order: 10,
    title: "Career Pathways and Opportunities",
    description: "Explore where coding can take you professionally",
    content: `Your Future in Tech! 🚀

Coding skills open doors to amazing career opportunities. Let's explore what's possible!

## Web Development Careers:
### Frontend Developer:
- **What they do**: Build user interfaces and experiences
- **Skills needed**: HTML, CSS, JavaScript, React
- **Salary range**: $60,000 - $120,000+
- **Companies hiring**: Tech startups, agencies, corporations

### Backend Developer:
- **What they do**: Build server-side applications and databases
- **Skills needed**: Node.js, Python, databases, APIs
- **Salary range**: $70,000 - $140,000+
- **Companies hiring**: Tech companies, e-commerce, SaaS

### Full-Stack Developer:
- **What they do**: Handle both frontend and backend
- **Skills needed**: All web technologies
- **Salary range**: $80,000 - $160,000+
- **Companies hiring**: Startups, agencies, product companies

## Other Tech Careers:
- **Mobile App Developer**: iOS/Android applications
- **DevOps Engineer**: Deployment and infrastructure
- **UI/UX Designer**: User experience and interface design
- **Data Scientist**: Analyze and visualize data
- **Cybersecurity Specialist**: Protect systems and data
- **Game Developer**: Create interactive games

## Freelancing Opportunities:
- **Web Development**: Build websites for clients
- **WordPress Development**: Customize and maintain sites
- **E-commerce**: Set up online stores
- **Consulting**: Advise businesses on technology
- **Teaching**: Create courses and tutorials

## Building Your Career:
### Education Path:
- **Self-Taught**: Learn online (like you're doing now!)
- **Bootcamp**: Intensive 3-6 month programs
- **College Degree**: Computer Science or related
- **Certifications**: Specialized credentials

### Experience Building:
- **Personal Projects**: Show what you can build
- **Open Source**: Contribute to real projects
- **Internships**: Learn in professional environments
- **Freelance**: Paid client work
- **Volunteer**: Help non-profits with tech needs

### Job Search Strategy:
- **Portfolio**: Showcase your best work
- **Resume**: Highlight relevant skills and projects
- **Networking**: Connect with professionals
- **Interview Prep**: Practice technical questions
- **Continuous Learning**: Stay updated with new technologies

## Success Stories:
Many successful developers started exactly where you are now! With dedication and the right skills, you can achieve amazing things in tech.

## Industry Trends:
- **Remote Work**: Work from anywhere
- **High Demand**: More jobs than qualified candidates
- **Good Salaries**: Above-average compensation
- **Flexibility**: Choose your projects and schedule
- **Impact**: Build products that help people

The tech industry welcomes diverse backgrounds and perspectives. Your unique experiences are valuable!`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-10",
      title: "Career Planning",
      instructions: "What's most important for getting your first tech job?",
      options: [
        "Building a portfolio of real projects",
        "Having a perfect resume",
        "Knowing everything about programming",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-10-1",
        question: "What's the average starting salary for web developers?",
        options: [
          "$60,000 - $80,000",
          "$20,000 - $30,000",
          "$150,000 - $200,000",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-11",
    order: 11,
    title: "Staying Safe and Professional Online",
    description: "Learn digital citizenship and professional behavior",
    content: `Be Smart and Safe Online! 🔒

As you enter the tech world, understanding digital citizenship and professional behavior is crucial.

## Online Safety:
### Personal Security:
- **Strong Passwords**: Use unique, complex passwords
- **Two-Factor Authentication**: Add extra security layers
- **Privacy Settings**: Control who sees your information
- **Secure Networks**: Avoid public WiFi for sensitive work
- **Regular Updates**: Keep software current

### Protecting Your Work:
- **Backups**: Save your code in multiple places
- **Version Control**: Use Git for project history
- **License Awareness**: Understand open source licenses
- **Copyright**: Respect others' intellectual property
- **Documentation**: Keep records of your work

## Professional Behavior:
### Communication:
- **Clear and Concise**: Get to the point respectfully
- **Professional Tone**: Avoid slang and excessive emojis
- **Timely Responses**: Reply within 24 hours
- **Proofread**: Check for errors before sending
- **Cultural Awareness**: Respect global differences

### Collaboration:
- **Give Credit**: Acknowledge others' contributions
- **Constructive Feedback**: Help others improve
- **Meeting Deadlines**: Be reliable and accountable
- **Ask Questions**: Clarify expectations
- **Share Knowledge**: Help team members succeed

## Digital Footprint:
### What You Post:
- **Professional Image**: Represent yourself well
- **Thoughtful Content**: Share valuable insights
- **Respectful Disagreement**: Debate ideas, not people
- **Privacy Awareness**: Don't over-share personal details
- **Future Consideration**: Employers may see your posts

### Building Reputation:
- **Consistency**: Be reliable over time
- **Expertise**: Share what you know well
- **Helpfulness**: Contribute to communities
- **Integrity**: Be honest and ethical
- **Growth Mindset**: Show you're always learning

## Legal and Ethical Considerations:
### Intellectual Property:
- **Don't Plagiarize**: Create original work
- **Attribute Sources**: Credit others properly
- **Understand Licenses**: Know usage rights
- **Respect Copyright**: Don't use others' work without permission
- **Patent Awareness**: Avoid infringing on patents

### Ethical Coding:
- **Accessibility**: Build for all users
- **Data Privacy**: Protect user information
- **Security Considerations**: Prevent vulnerabilities
- **Environmental Impact**: Consider energy efficiency
- **Social Responsibility**: Consider broader implications

## Workplace Professionalism:
### Remote Work Etiquette:
- **Video Calls**: Dress appropriately, mute when not speaking
- **Communication**: Use clear, professional language
- **Time Management**: Respect working hours across time zones
- **Home Office**: Create a professional workspace
- **Boundaries**: Separate work and personal time

### Career Advancement:
- **Continuous Learning**: Stay updated with technology
- **Networking**: Build professional relationships
- **Mentorship**: Both seek and provide guidance
- **Leadership**: Develop management skills when ready
- **Specialization**: Become an expert in your niche

Remember: Your professional reputation is built over time through consistent, ethical behavior.`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-11",
      title: "Professional Behavior",
      instructions:
        "What's the most important aspect of online professional communication?",
      options: [
        "Being clear, respectful, and timely",
        "Using technical jargon to sound smart",
        "Responding immediately to every message",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-11-1",
        question: "Why is two-factor authentication important?",
        options: [
          "It adds an extra layer of security",
          "It's not really necessary",
          "It makes logging in faster",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "setup-12",
    order: 12,
    title: "Your Next Steps and Continued Learning",
    description: "Plan your journey forward and keep growing",
    content: `The Journey Continues! 🎯

Congratulations on completing the setup course! Here's how to keep momentum and achieve your goals.

## What You've Accomplished:
✅ **Platform Mastery**: You know how to use CodeKid effectively
✅ **Learning Foundation**: You understand how to learn coding
✅ **Study Habits**: You have strategies for success
✅ **Community Connection**: You know where to find help
✅ **Career Awareness**: You understand your opportunities
✅ **Professional Skills**: You know how to behave ethically

## Immediate Next Steps:
### Choose Your First Course:
- **HTML Fundamentals**: Start with web structure
- **CSS Styling**: Learn to make beautiful websites
- **JavaScript Programming**: Add interactivity
- **React Development**: Build modern applications

### Set Your Schedule:
- **Daily Practice**: 30-60 minutes per day
- **Weekly Goals**: 2-3 lessons completed
- **Monthly Targets**: 1 course section finished
- **Quarterly Review**: Assess and adjust your plan

## Long-Term Learning Plan:
### Year 1 Goals:
- **Master Web Fundamentals**: HTML, CSS, JavaScript
- **Build Portfolio**: 3-5 impressive projects
- **Join Community**: Active participation in forums
- **Explore Specialization**: Find what interests you most

### Year 2 Goals:
- **Advanced Skills**: Frameworks, backend, databases
- **Real Projects**: Client work or open source
- **Networking**: Professional connections
- **Career Preparation**: Resume, interview practice

### Year 3+ Goals:
- **Expertise**: Deep knowledge in chosen area
- **Leadership**: Mentor others, lead projects
- **Innovation**: Create original solutions
- **Continuous Growth**: Never stop learning

## Staying Motivated:
### Track Your Progress:
- **Learning Journal**: Document your journey
- **Skill Assessments**: Test your abilities regularly
- **Project Portfolio**: Update with new work
- **Achievement Celebrations**: Acknowledge milestones

### Overcoming Challenges:
- **Plateaus**: Everyone hits them - push through
- **Burnout**: Take breaks, vary your learning
- **Imposter Syndrome**: Remember how far you've come
- **Time Management**: Prioritize effectively
- **Resource Overload**: Focus on quality, not quantity

## Advanced Learning Resources:
- **Documentation**: Official guides and references
- **Books**: Deep dives into specific topics
- **Courses**: Advanced platforms like Coursera, edX
- **Conferences**: Learn from industry experts
- **Research Papers**: Academic understanding

## Giving Back:
- **Mentor Newcomers**: Help others starting their journey
- **Contribute to Open Source**: Improve tools you use
- **Share Knowledge**: Write tutorials, create videos
- **Speak at Events**: Share your experience
- **Build Educational Tools**: Create better learning resources

## Final Words of Wisdom:
- **Curiosity is Your Superpower**: Never stop asking "why"
- **Persistence Beats Talent**: Keep going when it's hard
- **Community Makes You Stronger**: You're not alone
- **Projects Build Confidence**: Build things, don't just learn
- **Your Journey is Unique**: Compare yourself to who you were yesterday

## You're Ready! 🚀

You have all the tools, knowledge, and support you need to succeed. The coding world is waiting for your unique contributions.

**Remember: Every expert was once a beginner. You're exactly where you need to be.**

Now go build something amazing!`,
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-setup-12",
      title: "Next Steps",
      instructions:
        "What's the most important key to long-term success in coding?",
      options: [
        "Consistent practice and never stopping learning",
        "Learning everything as quickly as possible",
        "Only focusing on one technology forever",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-setup-12-1",
        question: "What should you do when you hit a learning plateau?",
        options: [
          "Push through with persistence and vary your approach",
          "Give up and try something completely different",
          "Assume you're not meant to be a developer",
        ],
        correctIndex: 0,
      },
    ],
  },
];

// HTML Fundamentals Course - 12 Lessons
const htmlLessons: LessonStage[] = [
  {
    id: "html-1",
    order: 1,
    title: "Welcome to HTML!",
    description: "Learn the building blocks of web development",
    content:
      "HTML (HyperText Markup Language) is the foundation of every website. Learn tags, elements, and structure.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-1",
      title: "HTML Basics",
      instructions: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-1-1",
        question: "What is the purpose of HTML?",
        options: [
          "To structure web page content",
          "To style web pages",
          "To add interactivity",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-2",
    order: 2,
    title: "HTML Elements and Tags",
    description: "Master the fundamental building blocks of HTML",
    content:
      "HTML elements are the building blocks of web pages. Learn about tags, attributes, and proper structure.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-2",
      title: "HTML Elements",
      instructions: "Which tag is used for creating a hyperlink?",
      options: ["<a>", "<link>", "<href>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-2-1",
        question: "What is the correct structure of an HTML element?",
        options: ["<tag>content</tag>", "<tag>content>", "tag>content</tag>"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-3",
    order: 3,
    title: "Text Formatting and Semantic HTML",
    description: "Learn to format text and use semantic tags properly",
    content:
      "Text formatting and semantic HTML make your content meaningful and accessible. Learn about headings, paragraphs, and semantic tags.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-3",
      title: "Semantic HTML",
      instructions: "Which tag should you use for the main navigation menu?",
      options: ["<nav>", "<menu>", "<navigation>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-3-1",
        question: "What is the difference between <strong> and <b>?",
        options: [
          "<strong> indicates importance, <b> is just styling",
          "They are exactly the same",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-4",
    order: 4,
    title: "Links and Navigation",
    description: "Master hyperlinks and create navigation systems",
    content:
      "Links connect your web pages and create the web as we know it! Learn about anchor tags, attributes, and navigation best practices.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-4",
      title: "HTML Links",
      instructions: "How do you make a link open in a new tab?",
      options: ['target="_blank"', 'target="_new"', 'target="_tab"'],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-4-1",
        question: "What does href stand for?",
        options: ["hypertext reference", "hyperlink reference"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-5",
    order: 5,
    title: "Images and Media",
    description: "Add images, videos, and audio to your web pages",
    content:
      "Media elements make your web pages engaging and interactive! Learn about images, video, audio tags and best practices.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-5",
      title: "HTML Images",
      instructions: "Which attribute is required for accessibility on images?",
      options: ["alt", "title", "src"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-5-1",
        question: "What is the purpose of the alt attribute?",
        options: [
          "Provide alternative text for screen readers",
          "Add a tooltip to the image",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-6",
    order: 6,
    title: "Lists and Tables",
    description: "Organize data with lists and tables",
    content:
      "Lists and tables help organize information in structured ways! Learn about ordered, unordered lists and table structure.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-6",
      title: "HTML Lists and Tables",
      instructions: "Which tag creates an unordered list?",
      options: ["<ul>", "<ol>", "<list>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-6-1",
        question: "What does the <th> tag represent in a table?",
        options: ["Table header cell", "Table data cell"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-7",
    order: 7,
    title: "Forms and Input Elements",
    description: "Create interactive forms for user input",
    content:
      "Forms are how users interact with your website! Learn about input types, form elements, and validation.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-7",
      title: "HTML Forms",
      instructions: "Which input type is best for email addresses?",
      options: ["email", "text", "mail"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-7-1",
        question: "What attribute makes a form field mandatory?",
        options: ["required", "mandatory", "needed"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-8",
    order: 8,
    title: "HTML5 Form Features",
    description: "Explore modern HTML5 form capabilities",
    content:
      "HTML5 introduced powerful new form features! Learn about new input types, validation attributes, and modern form elements.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-8",
      title: "HTML5 Forms",
      instructions: "Which input type shows a color picker?",
      options: ["color", "picker", "palette"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-8-1",
        question: "What does the <datalist> element provide?",
        options: ["Predefined options for input", "Data storage"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-9",
    order: 9,
    title: "HTML5 Multimedia Elements",
    description: "Master audio, video, and canvas elements",
    content:
      "HTML5 revolutionized multimedia on the web! Learn about video, audio, canvas elements and modern media handling.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-9",
      title: "HTML5 Multimedia",
      instructions: "Which element is used for drawing graphics?",
      options: ["<canvas>", "<draw>", "<graphics>"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-9-1",
        question: "What attribute shows a thumbnail for video?",
        options: ["poster", "thumbnail", "preview"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-10",
    order: 10,
    title: "HTML5 APIs and Storage",
    description: "Explore browser storage and HTML5 APIs",
    content:
      "HTML5 provides powerful client-side storage and APIs! Learn about localStorage, geolocation, and modern browser APIs.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-10",
      title: "HTML5 APIs",
      instructions: "Which storage type persists after browser closes?",
      options: ["localStorage", "sessionStorage", "cache"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-10-1",
        question: "What API is used to get user location?",
        options: ["Geolocation", "Location", "GPS"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-11",
    order: 11,
    title: "Accessibility and ARIA",
    description: "Make your HTML accessible to all users",
    content:
      "Web accessibility ensures everyone can use your site! Learn about ARIA attributes, semantic HTML, and accessibility best practices.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-11",
      title: "HTML Accessibility",
      instructions:
        "Which attribute provides alternative text for screen readers?",
      options: ["aria-label", "alt", "title"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-11-1",
        question: "What does WCAG stand for?",
        options: [
          "Web Content Accessibility Guidelines",
          "Web Content Accessibility Guide",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "html-12",
    order: 12,
    title: "HTML Best Practices and SEO",
    description: "Optimize your HTML for performance and search engines",
    content:
      "Write clean, efficient HTML that ranks well in search engines! Learn about meta tags, performance optimization, and SEO best practices.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-html-12",
      title: "HTML Best Practices",
      instructions: "Which meta tag is essential for mobile responsiveness?",
      options: ["viewport", "mobile", "responsive"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-html-12-1",
        question: "What is the purpose of meta description?",
        options: ["Describe page content for search engines", "Style the page"],
        correctIndex: 0,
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
    description: "Learn how to style your web pages beautifully",
    content:
      "CSS (Cascading Style Sheets) is the language that brings your HTML to life! Learn about colors, fonts, spacing, and visual styling.",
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
        id: "quiz-css-1-1",
        question: "What is the purpose of CSS?",
        options: [
          "To style web pages",
          "To structure content",
          "To add interactivity",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-2",
    order: 2,
    title: "CSS Selectors and Specificity",
    description: "Master how to target HTML elements with CSS",
    content:
      "CSS selectors are patterns used to select and style HTML elements! Learn about basic selectors, combinators, and specificity rules.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-2",
      title: "CSS Selectors",
      instructions: "Which selector targets an element with ID 'header'?",
      options: ["#header", ".header", "header"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-2-1",
        question: "What does the universal selector (*) target?",
        options: ["All elements on the page", "Only div elements"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-3",
    order: 3,
    title: "CSS Box Model",
    description: "Understand how elements are sized and spaced",
    content:
      "The CSS box model is fundamental to layout and spacing! Learn about content, padding, border, margin, and box-sizing.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-3",
      title: "CSS Box Model",
      instructions: "Which property controls space inside an element?",
      options: ["padding", "margin", "border"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-3-1",
        question: "What does box-sizing: border-box do?",
        options: [
          "Includes padding and border in width/height",
          "Only applies to content area",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-4",
    order: 4,
    title: "Typography and Text Styling",
    description: "Master fonts and text formatting in CSS",
    content:
      "Typography is crucial for readability and design aesthetics! Learn about font properties, text styling, and web fonts.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-4",
      title: "CSS Typography",
      instructions: "Which property changes text to uppercase?",
      options: ["text-transform", "font-style", "text-decoration"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-4-1",
        question: "What is the recommended minimum font size for body text?",
        options: ["16px", "12px", "14px"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-5",
    order: 5,
    title: "Colors and Backgrounds",
    description: "Learn to use colors and backgrounds effectively",
    content:
      "Colors and backgrounds bring visual appeal to your designs! Learn about color formats, background properties, and color theory.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-5",
      title: "CSS Colors",
      instructions: "Which color format includes alpha transparency?",
      options: ["RGBA", "RGB", "Hex"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-5-1",
        question: "What is the minimum contrast ratio for normal text?",
        options: ["4.5:1", "3:1", "2:1"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-6",
    order: 6,
    title: "CSS Positioning and Layout",
    description: "Master element positioning and layout techniques",
    content:
      "Positioning controls where elements appear on the page! Learn about position values, floats, and layout methods.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-6",
      title: "CSS Positioning",
      instructions: "Which position value removes element from normal flow?",
      options: ["absolute", "relative", "static"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-6-1",
        question: "What property controls stacking order?",
        options: ["z-index", "stack-order", "layer"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-7",
    order: 7,
    title: "Flexbox Layout",
    description: "Master modern flexible box layout",
    content:
      "Flexbox is the modern way to create flexible layouts! Learn about flex containers, alignment, and common patterns.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-7",
      title: "CSS Flexbox",
      instructions: "Which property aligns items on the main axis?",
      options: ["justify-content", "align-items", "flex-direction"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-7-1",
        question: "What is the default flex-direction?",
        options: ["row", "column", "row-reverse"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-8",
    order: 8,
    title: "CSS Grid Layout",
    description: "Create powerful two-dimensional layouts with Grid",
    content:
      "CSS Grid is the ultimate layout system for web pages! Learn about grid containers, tracks, and responsive grids.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-8",
      title: "CSS Grid",
      instructions: "Which function creates responsive grid columns?",
      options: ["repeat(auto-fit, minmax(300px, 1fr))", "grid-auto-columns"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-8-1",
        question: "What is the main difference between Grid and Flexbox?",
        options: [
          "Grid is 2D, Flexbox is 1D",
          "Grid is older, Flexbox is newer",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-9",
    order: 9,
    title: "Responsive Design and Media Queries",
    description: "Create designs that work on all devices",
    content:
      "Responsive design adapts to different screen sizes! Learn about media queries, breakpoints, and responsive units.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-9",
      title: "Responsive Design",
      instructions: "Which meta tag is essential for responsive design?",
      options: ["viewport", "responsive", "mobile"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-9-1",
        question: "What unit is relative to viewport width?",
        options: ["vw", "%", "rem"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-10",
    order: 10,
    title: "CSS Animations and Transitions",
    description: "Bring your designs to life with motion",
    content:
      "Animations and transitions add engaging visual effects! Learn about transitions, keyframes, and performance tips.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-10",
      title: "CSS Animations",
      instructions: "Which property creates smooth state changes?",
      options: ["transition", "animation", "transform"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-10-1",
        question: "What @rule defines animation steps?",
        options: ["@keyframes", "@animation", "@steps"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-11",
    order: 11,
    title: "CSS Transforms and Effects",
    description: "Create 3D effects and visual transformations",
    content:
      "Transforms enable powerful visual effects and 3D capabilities! Learn about 2D/3D transforms, filters, and creative effects.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-11",
      title: "CSS Transforms",
      instructions: "Which transform rotates an element?",
      options: ["rotate", "translate", "scale"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-11-1",
        question: "Which property enables 3D transformations?",
        options: ["transform-style: preserve-3d", "3d-transform"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "css-12",
    order: 12,
    title: "Advanced CSS Techniques",
    description: "Master modern CSS features and best practices",
    content:
      "Advanced CSS techniques for professional development! Learn about custom properties, modern functions, and CSS architecture.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-css-12",
      title: "Advanced CSS",
      instructions:
        "Which function restricts a value between minimum and maximum?",
      options: ["clamp()", "min()", "max()"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-css-12-1",
        question: "How do you define a CSS variable?",
        options: ["--variable-name", "$variable-name"],
        correctIndex: 0,
      },
    ],
  },
];

// JavaScript Course - 12 Lessons
const jsLessons: LessonStage[] = [
  {
    id: "js-1",
    order: 1,
    title: "Welcome to JavaScript!",
    description: "Add interactivity and dynamic behavior to your websites",
    content:
      "JavaScript is the programming language that makes websites interactive! Learn about variables, functions, and DOM manipulation.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-js-1",
      title: "JavaScript Basics",
      instructions:
        "Which keyword is used to declare a variable in modern JavaScript?",
      options: ["let", "var", "int"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-js-1-1",
        question: "How do you write a comment in JavaScript?",
        options: ["// comment", "<!-- comment -->"],
        correctIndex: 0,
      },
    ],
  },
];

// React Course - 12 Lessons
const reactLessons: LessonStage[] = [
  {
    id: "react-1",
    order: 1,
    title: "Welcome to React!",
    description: "Build modern user interfaces with components",
    content:
      "React is a JavaScript library for building user interfaces! Learn about components, props, and state management.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-react-1",
      title: "React Basics",
      instructions: "What is React primarily used for?",
      options: [
        "Building user interfaces",
        "Database management",
        "Server-side programming",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-react-1-1",
        question: "What is a React component?",
        options: ["A reusable piece of UI", "A database table"],
        correctIndex: 0,
      },
    ],
  },
];

// Angular Course - 12 Lessons
const angularLessons: LessonStage[] = [
  {
    id: "angular-1",
    order: 1,
    title: "Welcome to Angular!",
    description: "Build powerful web applications with Google's framework",
    content:
      "Angular is a comprehensive framework for building web applications! Learn about components, services, and dependency injection.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-angular-1",
      title: "Angular Basics",
      instructions:
        "What programming language is Angular primarily written in?",
      options: ["TypeScript", "JavaScript", "Java"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-angular-1-1",
        question: "What is the Angular CLI used for?",
        options: ["Project management and generation", "Database operations"],
        correctIndex: 0,
      },
    ],
  },
];

// Next.js Course - 12 Lessons
const nextjsLessons: LessonStage[] = [
  {
    id: "nextjs-1",
    order: 1,
    title: "Welcome to Next.js!",
    description: "Build production-ready React applications",
    content:
      "Next.js is a React framework for production! Learn about SSR, SSG, and modern Next.js features.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-nextjs-1",
      title: "Next.js Basics",
      instructions: "What is Next.js built on top of?",
      options: ["React", "Angular", "Vue"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-nextjs-1-1",
        question: "What does SSR stand for in Next.js?",
        options: ["Server-Side Rendering", "Static Site Rendering"],
        correctIndex: 0,
      },
    ],
  },
];

// Node.js Course - 12 Lessons
const nodejsLessons: LessonStage[] = [
  {
    id: "nodejs-1",
    order: 1,
    title: "Welcome to Node.js!",
    description: "Build servers and APIs with JavaScript",
    content:
      "Node.js is JavaScript running outside the browser! Learn about server-side development, APIs, and Node.js ecosystem.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-nodejs-1",
      title: "Node.js Basics",
      instructions: "What does npm stand for?",
      options: ["Node Package Manager", "New Package Manager"],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-nodejs-1-1",
        question: "What is Node.js built on?",
        options: ["V8 JavaScript Engine", "Java Virtual Machine"],
        correctIndex: 0,
      },
    ],
  },
];

// Python Course - 12 Lessons
const pythonLessons: LessonStage[] = [
  {
    id: "python-1",
    order: 1,
    title: "Welcome to Python!",
    description: "Learn one of the most popular programming languages",
    content:
      "Python is a versatile, beginner-friendly programming language! Learn about Python basics, data structures, and applications.",
    sourceLabel: "CodeKid",
    exercise: {
      id: "ex-python-1",
      title: "Python Basics",
      instructions: "What is Python known for?",
      options: [
        "Simple, readable syntax",
        "Fastest performance",
        "Low-level programming",
      ],
      type: "multiple-choice",
      correctIndex: 0,
    },
    quiz: [
      {
        id: "quiz-python-1-1",
        question: "Which keyword is used to define a function in Python?",
        options: ["def", "function", "func"],
        correctIndex: 0,
      },
    ],
  },
];

// Course catalog with all courses
export const courseCatalog: CourseModule[] = [
  {
    id: "setup-introduction",
    title: "Setup & Introduction",
    description:
      "Complete step-by-step guide to master the platform and start your coding journey",
    price: 0, // Free course
    lessons: setupLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "2 hours",
    icon: "🚀",
  },
  {
    id: "html-fundamentals",
    title: "HTML Fundamentals",
    description: "Learn the building blocks of web development",
    price: COURSE_PRICE,
    lessons: htmlLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "8 hours",
    icon: "📝",
  },
  {
    id: "css-styling",
    title: "CSS Styling Mastery",
    description: "Master the art of beautiful web design",
    price: COURSE_PRICE,
    lessons: cssLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "10 hours",
    icon: "🎨",
  },
  {
    id: "javascript-programming",
    title: "JavaScript Programming",
    description: "Add interactivity and dynamic behavior to websites",
    price: COURSE_PRICE,
    lessons: jsLessons,
    totalLessons: 12,
    difficulty: "Intermediate",
    duration: "12 hours",
    icon: "⚡",
  },
  {
    id: "react-development",
    title: "React Development",
    description: "Build modern user interfaces with components",
    price: COURSE_PRICE,
    lessons: reactLessons,
    totalLessons: 12,
    difficulty: "Intermediate",
    duration: "14 hours",
    icon: "⚛️",
  },
  {
    id: "angular-framework",
    title: "Angular Framework",
    description: "Build powerful web applications with Google's framework",
    price: COURSE_PRICE,
    lessons: angularLessons,
    totalLessons: 12,
    difficulty: "Advanced",
    duration: "14 hours",
    icon: "🅰️",
  },
  {
    id: "nextjs-framework",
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
    id: "nodejs-backend",
    title: "Node.js Backend Development",
    description: "Build servers and APIs with JavaScript",
    price: COURSE_PRICE,
    lessons: nodejsLessons,
    totalLessons: 12,
    difficulty: "Advanced",
    duration: "16 hours",
    icon: "🟢",
  },
  {
    id: "python-programming",
    title: "Python Programming",
    description: "Learn one of the most popular programming languages",
    price: COURSE_PRICE,
    lessons: pythonLessons,
    totalLessons: 12,
    difficulty: "Beginner",
    duration: "15 hours",
    icon: "🐍",
  },
];

export default courseCatalog;
