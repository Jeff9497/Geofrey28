// Interactive Terminal Implementation for Geofrey28 Portfolio

class Terminal {
    constructor() {
        this.commands = {
            help: this.showHelp.bind(this),
            '--help': this.showHelp.bind(this),
            about: this.showAbout.bind(this),
            skills: this.showSkills.bind(this),
            projects: this.showProjects.bind(this),
            contact: this.showContact.bind(this),
            resume: this.showResume.bind(this),
            whoami: this.showWhoami.bind(this),
            clear: this.clearTerminal.bind(this),
            social: this.showSocial.bind(this),
            certifications: this.showCertifications.bind(this),
            experience: this.showExperience.bind(this),
            education: this.showEducation.bind(this),
            ls: this.listDirectory.bind(this),
            pwd: this.showCurrentDirectory.bind(this),
            cat: this.showFile.bind(this),
            echo: this.echo.bind(this),
            date: this.showDate.bind(this),
            uptime: this.showUptime.bind(this)
        };
        
        this.currentDirectory = '~';
        this.startTime = Date.now();
        this.commandHistory = [];
        this.historyIndex = -1;
        
        this.init();
    }

    init() {
        this.terminalInput = document.getElementById('terminalInput');
        this.terminalOutput = document.getElementById('terminalOutput');
        
        if (this.terminalInput) {
            this.terminalInput.addEventListener('keydown', this.handleKeyDown.bind(this));
            this.terminalInput.focus();
        }

        // Focus terminal input when terminal section is clicked
        const terminal = document.getElementById('terminal');
        if (terminal) {
            terminal.addEventListener('click', () => {
                this.terminalInput.focus();
            });
        }
    }

    handleKeyDown(event) {
        if (event.key === 'Enter') {
            const command = this.terminalInput.value.trim();
            if (command) {
                this.executeCommand(command);
                this.commandHistory.push(command);
                this.historyIndex = this.commandHistory.length;
            }
            this.terminalInput.value = '';
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.terminalInput.value = this.commandHistory[this.historyIndex];
            }
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (this.historyIndex < this.commandHistory.length - 1) {
                this.historyIndex++;
                this.terminalInput.value = this.commandHistory[this.historyIndex];
            } else {
                this.historyIndex = this.commandHistory.length;
                this.terminalInput.value = '';
            }
        } else if (event.key === 'Tab') {
            event.preventDefault();
            this.autoComplete();
        }
    }

    executeCommand(input) {
        const [command, ...args] = input.split(' ');
        
        // Add command to output
        this.addOutput(`geofrey28@portfolio:${this.currentDirectory}$ ${input}`, 'command');
        
        if (this.commands[command.toLowerCase()]) {
            this.commands[command.toLowerCase()](args);
        } else {
            this.addOutput(`Command not found: ${command}. Type 'help' for available commands.`, 'error');
        }
        
        this.scrollToBottom();
    }

    addOutput(text, type = 'normal') {
        const line = document.createElement('div');
        line.className = `terminal-line ${type}`;
        
        if (type === 'command') {
            line.innerHTML = `<span class="terminal-prompt">geofrey28@portfolio:${this.currentDirectory}$ </span>${text.replace(/^geofrey28@portfolio:.*\$ /, '')}`;
        } else {
            line.textContent = text;
        }
        
        this.terminalOutput.appendChild(line);
    }

    scrollToBottom() {
        this.terminalOutput.scrollTop = this.terminalOutput.scrollHeight;
    }

    autoComplete() {
        const input = this.terminalInput.value;
        const matches = Object.keys(this.commands).filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            this.terminalInput.value = matches[0];
        } else if (matches.length > 1) {
            this.addOutput(`Available commands: ${matches.join(', ')}`, 'info');
            this.scrollToBottom();
        }
    }

    // Command implementations
    showHelp() {
        const helpText = `
Available Commands:
==================
help, --help     Show this help message
about            Display personal information and bio
skills           Show technical skills and proficiencies
projects         List all projects with descriptions
contact          Show contact information
resume           Display/download resume information
whoami           Brief introduction
clear            Clear terminal screen
social           Display social media links
certifications   Show Oracle certification details
experience       Show work experience
education        Show educational background
ls               List directory contents
pwd              Show current directory
cat <file>       Display file contents
echo <text>      Display text
date             Show current date and time
uptime           Show system uptime

Navigation:
- Use Tab for auto-completion
- Use ↑/↓ arrows for command history
- Type any command and press Enter
        `;
        this.addOutput(helpText.trim(), 'info');
    }

    showAbout() {
        this.addOutput('Name: Geofrey N Kamau', 'info');
        this.addOutput('Title: Full-Stack Developer & AI/ML Enthusiast', 'info');
        this.addOutput('Status: Available for hire', 'success');
        this.addOutput('', 'info');
        this.addOutput('Bio:', 'info');
        this.addOutput('I am a Computer Scientist deeply immersed in the realms of AI,', 'info');
        this.addOutput('machine learning, software development, and networking. With a', 'info');
        this.addOutput('fervent passion for innovation, I\'ve honed my skills through', 'info');
        this.addOutput('engaging projects that showcase my ability to translate complex', 'info');
        this.addOutput('ideas into practical solutions.', 'info');
        this.addOutput('', 'info');
        this.addOutput('Whether crafting elegant code for software development or', 'info');
        this.addOutput('designing secure network architectures, I bring a dynamic', 'info');
        this.addOutput('approach to technology. Eager to contribute my enthusiasm and', 'info');
        this.addOutput('expertise to a forward-thinking team, I\'m excited about the', 'info');
        this.addOutput('prospect of driving impactful change in the tech landscape.', 'info');
    }

    showSkills() {
        this.addOutput('Technical Skills:', 'success');
        this.addOutput('================', 'success');
        this.addOutput('', 'info');
        this.addOutput('Programming Languages:', 'info');
        this.addOutput('• JavaScript (ES6+, Node.js)', 'success');
        this.addOutput('• Python (Django, Flask, FastAPI)', 'success');
        this.addOutput('• TypeScript', 'success');
        this.addOutput('• Java', 'success');
        this.addOutput('• HTML5 & CSS3', 'success');
        this.addOutput('• SQL', 'success');
        this.addOutput('', 'info');
        this.addOutput('Frontend Technologies:', 'info');
        this.addOutput('• React.js & Next.js', 'success');
        this.addOutput('• Vue.js', 'success');
        this.addOutput('• Tailwind CSS', 'success');
        this.addOutput('• Responsive Design', 'success');
        this.addOutput('• Progressive Web Apps', 'success');
        this.addOutput('', 'info');
        this.addOutput('Backend Technologies:', 'info');
        this.addOutput('• Node.js & Express', 'success');
        this.addOutput('• Python Web Frameworks', 'success');
        this.addOutput('• RESTful APIs', 'success');
        this.addOutput('• GraphQL', 'success');
        this.addOutput('• Microservices Architecture', 'success');
        this.addOutput('', 'info');
        this.addOutput('AI/ML Technologies:', 'info');
        this.addOutput('• Machine Learning', 'success');
        this.addOutput('• Computer Vision', 'success');
        this.addOutput('• Natural Language Processing', 'success');
        this.addOutput('• TensorFlow & PyTorch', 'success');
        this.addOutput('• Local LLM Deployment', 'success');
        this.addOutput('• AI Agent Development', 'success');
        this.addOutput('', 'info');
        this.addOutput('Cloud & DevOps:', 'info');
        this.addOutput('• Oracle Cloud Infrastructure', 'success');
        this.addOutput('• Docker & Containerization', 'success');
        this.addOutput('• CI/CD Pipelines', 'success');
        this.addOutput('• Git Version Control', 'success');
        this.addOutput('', 'info');
        this.addOutput('Databases:', 'info');
        this.addOutput('• MongoDB', 'success');
        this.addOutput('• PostgreSQL', 'success');
        this.addOutput('• MySQL', 'success');
        this.addOutput('• Redis', 'success');
    }

    showProjects() {
        this.addOutput('Featured Projects:', 'success');
        this.addOutput('=================', 'success');
        this.addOutput('', 'info');
        this.addOutput('1. DataLearn-Hub8', 'info');
        this.addOutput('   → Comprehensive data science learning platform', 'success');
        this.addOutput('   → Tech: React, Node.js, Python, Machine Learning', 'info');
        this.addOutput('   → URL: https://datalearnhub8.vercel.app', 'info');
        this.addOutput('', 'info');
        this.addOutput('2. Job8earch', 'info');
        this.addOutput('   → AI-Powered Job Search Platform', 'success');
        this.addOutput('   → Tech: React, AI/ML, Node.js, MongoDB', 'info');
        this.addOutput('   → URL: https://job8earch.vercel.app', 'info');
        this.addOutput('', 'info');
        this.addOutput('3. 200Model8-Chat', 'info');
        this.addOutput('   → Free AI Chat Interface with multiple AI models', 'success');
        this.addOutput('   → Tech: React, AI APIs, WebSocket, Node.js', 'info');
        this.addOutput('   → URL: https://200-model8-chat.vercel.app', 'info');
        this.addOutput('', 'info');
        this.addOutput('4. LAX - Local AI eXecution', 'info');
        this.addOutput('   → Local AI model deployment tool', 'success');
        this.addOutput('   → Tech: Python, Docker, AI/ML, CLI', 'info');
        this.addOutput('   → URL: https://github.com/Jeff9497/LAX', 'info');
        this.addOutput('', 'info');
        this.addOutput('Other Notable Projects:', 'info');
        this.addOutput('• 200Model8CLI - CLI for multiple AI models', 'success');
        this.addOutput('• 200Model8Dev - Development toolkit for AI integration', 'success');
        this.addOutput('• Ollama8Web - Modern web interface for Ollama', 'success');
        this.addOutput('• EvSentry8 - AI-powered tomato leaf disease detection', 'success');
        this.addOutput('• FarMVi8ioN - Farm Vision AI for agriculture', 'success');
        this.addOutput('• ChatBuddy28 - WhatsApp chat automation', 'success');
        this.addOutput('• Whatsapify - WhatsApp bot powered by ChatGPT', 'success');
    }

    showContact() {
        this.addOutput('Contact Information:', 'success');
        this.addOutput('===================', 'success');
        this.addOutput('Email: jeffkamau9497@gmail.com', 'info');
        this.addOutput('Phone: +254757024244', 'info');
        this.addOutput('GitHub: https://github.com/Jeff9497', 'info');
        this.addOutput('LinkedIn: https://www.linkedin.com/in/geofrey-kamau-807337222/', 'info');
        this.addOutput('Location: Kenya, Available Worldwide (Remote Ready)', 'info');
        this.addOutput('Status: Available for hire', 'success');
        this.addOutput('', 'info');
        this.addOutput('Feel free to reach out for:', 'info');
        this.addOutput('• Full-stack development projects', 'success');
        this.addOutput('• AI/ML consulting and development', 'success');
        this.addOutput('• Open source collaboration', 'success');
        this.addOutput('• Technical discussions', 'success');
    }

    showResume() {
        const resumeText = `
Resume Summary:
==============
Name: Geofrey
Title: Full-Stack Developer & AI Engineer
Education: Computer Science Student
Specializations: AI/ML, Web Development, Networking

Key Achievements:
• Developed multiple successful web applications
• Specialized in AI agent development and local LLM deployment
• Oracle certified in Cloud Infrastructure and AI Foundations
• Active open source contributor

To download full resume: [Feature coming soon]
        `;
        this.addOutput(resumeText.trim(), 'info');
    }

    showWhoami() {
        this.addOutput("Geofrey N Kamau - Full-Stack Developer & AI/ML Enthusiast", 'success');
        this.addOutput("Passionate about innovation and technology", 'info');
    }

    clearTerminal() {
        this.terminalOutput.innerHTML = `
            <div class="terminal-line">Welcome to Geofrey's Interactive Terminal</div>
            <div class="terminal-line">Type 'help' to see available commands</div>
        `;
    }

    showSocial() {
        this.addOutput('Social Media Links:', 'success');
        this.addOutput('==================', 'success');
        this.addOutput('GitHub: https://github.com/Jeff9497', 'info');
        this.addOutput('LinkedIn: https://www.linkedin.com/in/geofrey-kamau-807337222/', 'info');
        this.addOutput('Hugging Face: https://huggingface.co/Jeff28', 'info');
        this.addOutput('', 'info');
        this.addOutput('Connect with me to discuss:', 'info');
        this.addOutput('• AI and Machine Learning', 'success');
        this.addOutput('• Full-stack development', 'success');
        this.addOutput('• Open source projects', 'success');
        this.addOutput('• Technology trends', 'success');
    }

    showCertifications() {
        const certText = `
Certifications:
==============
• Oracle Certified Foundations Associate
• Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate
  (Achieved: July 17, 2025)

These certifications demonstrate expertise in:
• Cloud infrastructure management
• AI and machine learning foundations
• Oracle Cloud services and architecture
• Modern cloud-native development practices
        `;
        this.addOutput(certText.trim(), 'success');
    }

    showExperience() {
        const expText = `
Experience:
==========
Current Focus: Full-Stack Development & AI Engineering
• Developing AI-powered web applications
• Creating local LLM deployment solutions
• Building modern, responsive user interfaces
• Implementing machine learning models in production

Project Experience:
• Led development of multiple successful web applications
• Specialized in AI agent development and automation
• Experience with both frontend and backend technologies
• Active contributor to open source projects
        `;
        this.addOutput(expText.trim(), 'info');
    }

    showEducation() {
        const eduText = `
Education:
=========
Computer Science Student
• Focus on AI, Machine Learning, and Software Development
• Specialized coursework in networking and system architecture
• Hands-on experience with modern development frameworks
• Active in tech communities and continuous learning
        `;
        this.addOutput(eduText.trim(), 'info');
    }

    listDirectory() {
        const files = [
            'about.txt', 'projects/', 'skills.json', 'contact.md', 
            'resume.pdf', 'certifications/', 'social-links.txt'
        ];
        this.addOutput(files.join('  '), 'success');
    }

    showCurrentDirectory() {
        this.addOutput(`/home/geofrey${this.currentDirectory}`, 'info');
    }

    showFile(args) {
        const filename = args[0];
        if (!filename) {
            this.addOutput('Usage: cat <filename>', 'error');
            return;
        }

        const files = {
            'about.txt': 'Geofrey - Full-Stack Developer & AI Engineer\nPassionate about innovation and technology.',
            'contact.md': '# Contact\nEmail: geofrey.dev@example.com\nGitHub: Jeff9497',
            'skills.json': '{"languages": ["JavaScript", "Python"], "frameworks": ["React", "Node.js"]}'
        };

        if (files[filename]) {
            this.addOutput(files[filename], 'success');
        } else {
            this.addOutput(`cat: ${filename}: No such file or directory`, 'error');
        }
    }

    echo(args) {
        this.addOutput(args.join(' '), 'info');
    }

    showDate() {
        this.addOutput(new Date().toString(), 'info');
    }

    showUptime() {
        const uptime = Math.floor((Date.now() - this.startTime) / 1000);
        const minutes = Math.floor(uptime / 60);
        const seconds = uptime % 60;
        this.addOutput(`Terminal uptime: ${minutes}m ${seconds}s`, 'info');
    }
}

// Initialize terminal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure the terminal section exists
    setTimeout(() => {
        if (document.getElementById('terminalInput')) {
            new Terminal();
        }
    }, 100);
});

// Export for use in other modules
window.Terminal = Terminal;
