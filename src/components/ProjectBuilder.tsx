import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';

interface ProjectBuilderProps {
  topic: string;
  stageTitle: string;
  onBack: () => void;
  onSave: (code: string) => void;
}

const projectTemplates: Record<string, { title: string; description: string; starter: string; hint: string }> = {
  'HTML': {
    title: 'Build Your First Web Page',
    description: 'Create a personal "About Me" page with HTML tags you learned!',
    starter: `<!DOCTYPE html>
<html>
<head>
    <title>About Me</title>
</head>
<body>
    <h1>Your Name Here</h1>
    <p>Tell us about yourself...</p>
    <!-- Add your content here -->
</body>
</html>`,
    hint: 'Try adding: headings, paragraphs, links, and images!'
  },
  'CSS': {
    title: 'Style Your Web Page',
    description: 'Add colors, fonts, and styles to make your page beautiful!',
    starter: `/* CSS Styles */
body {
    font-family: Arial, sans-serif;
    background-color: #f0f4ff;
    color: #1e293b;
}

h1 {
    color: #6366f1;
    text-align: center;
}

/* Add your styles here */`,
    hint: 'Try adding: colors, font sizes, margins, and borders!'
  },
  'JavaScript': {
    title: 'Add Interactivity',
    description: 'Make your page interactive with JavaScript!',
    starter: `// JavaScript Code
function greetUser() {
    const name = prompt("What's your name?");
    alert("Hello, " + name + "!");
}

// Add your interactive code here
greetUser();`,
    hint: 'Try adding: variables, functions, and event listeners!'
  },
  'React.js': {
    title: 'Build a React Component',
    description: 'Create a reusable React component!',
    starter: `import React, { useState } from 'react';

function UserProfile() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    return (
        <div>
            <h2>User Profile</h2>
            {/* Add your component code here */}
        </div>
    );
}

export default UserProfile;`,
    hint: 'Try adding: state, props, and event handlers!'
  },
  'Angular': {
    title: 'Create an Angular Component',
    description: 'Build a component with Angular features!',
    starter: `import { Component } from '@angular/core';

@Component({
    selector: 'app-user-card',
    template: \`
        <div class="user-card">
            <h3>User Card</h3>
            <!-- Add your template here -->
        </div>
    \`,
    styles: [\`
        .user-card {
            border: 1px solid #ddd;
            padding: 16px;
            border-radius: 8px;
        }
    \`]
})
export class UserCardComponent {
    // Add your component logic here
}`,
    hint: 'Try adding: data binding, services, and directives!'
  },
  'Next.js': {
    title: 'Build a Next.js Page',
    description: 'Create a full-stack page with Next.js!',
    starter: `// pages/index.js
import Head from 'next/head';

export default function Home() {
    return (
        <div>
            <Head>
                <title>My Next.js App</title>
            </Head>
            <main>
                <h1>Welcome to My App</h1>
                <p>Build something amazing!</p>
            </main>
        </div>
    );
}`,
    hint: 'Try adding: routing, API routes, and server-side rendering!'
  },
  'Node.js': {
    title: 'Create a Node.js Server',
    description: 'Build a backend server with Node.js!',
    starter: `// server.js
const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Hello from Node.js!</h1>');
});

server.listen(port, () => {
    console.log(\`Server running at http://localhost:\${port}\`);
});`,
    hint: 'Try adding: routing, middleware, and database connections!'
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
    padding: 20,
  },
  header: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
    marginBottom: 20,
  },
  codeContainer: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
  },
  codeInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    fontFamily: 'monospace',
    textAlignVertical: 'top',
  },
  hint: {
    backgroundColor: '#FEF3C7',
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  hintTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 4,
  },
  hintText: {
    fontSize: 14,
    color: '#78350F',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonSecondary: {
    backgroundColor: '#64748b',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default function ProjectBuilder({ topic, stageTitle, onBack, onSave }: ProjectBuilderProps) {
  const [code, setCode] = useState('');
  const template = projectTemplates[topic];

  React.useEffect(() => {
    if (template) {
      setCode(template.starter);
    }
  }, [topic, template]);

  const handleSave = () => {
    if (code.trim().length === 0) {
      Alert.alert('Oops!', 'Please write some code before saving!');
      return;
    }
    
    onSave(code);
    Alert.alert(
      'Project Saved! 🎉',
      'Great job! You\'ve created your own code. Keep practicing and building amazing things!',
      [{ text: 'Awesome!', style: 'default' }]
    );
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Code?',
      'This will reset your code to the template. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => setCode(template?.starter || ''),
        },
      ]
    );
  };

  if (!template) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Project Coming Soon!</Text>
        <Text style={styles.description}>
          Projects for {topic} will be available soon!
        </Text>
        <TouchableOpacity style={styles.button} onPress={onBack} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{template.title}</Text>
        <Text style={styles.description}>{template.description}</Text>
      </View>

      <View style={styles.codeContainer}>
        <TextInput
          style={styles.codeInput}
          value={code}
          onChangeText={setCode}
          placeholder="Start coding here..."
          placeholderTextColor="#64748b"
          multiline
          textAlignVertical="top"
        />
      </View>

      <View style={styles.hint}>
        <Text style={styles.hintTitle}>💡 Pro Tip:</Text>
        <Text style={styles.hintText}>{template.hint}</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={onBack} activeOpacity={0.8}>
          <Text style={styles.buttonText}>← Back</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={handleReset} activeOpacity={0.8}>
          <Text style={styles.buttonText}>🔄 Reset</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={handleSave} activeOpacity={0.8}>
          <Text style={styles.buttonText}>💾 Save Project</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
