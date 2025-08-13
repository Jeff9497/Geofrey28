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

    // Helper method to add multiple lines
    addMultipleLines(lines, type = 'info') {
        lines.forEach(line => {
            this.addOutput(line, type);
        });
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
        const helpLines = [
            '',
            'Available Commands:',
            '==================',
            'help, --help     Show this help message',
            'about            Display personal information and bio',
            'skills           Show technical skills and proficiencies',
            'projects         List all projects with descriptions',
            'contact          Show contact information',
            'resume           Display/download resume information',
            'whoami           Brief introduction',
            'clear            Clear terminal screen',
            'social           Display social media links',
            'certifications   Show Oracle certification details',
            'experience       Show work experience',
            'education        Show educational background',
            'ls               List directory contents',
            'pwd              Show current directory',
            'cat <file>       Display file contents',
            'echo <text>      Display text',
            'date             Show current date and time',
            'uptime           Show system uptime',
            '',
            'Navigation:',
            '- Use Tab for auto-completion',
            '- Use ↑/↓ arrows for command history',
            '- Type any command and press Enter',
            ''
        ];
        this.addMultipleLines(helpLines, 'info');
    }

    showAbout() {
        const aboutLines = [
            'Name: Geofrey N Kamau',
            'Title: Full-Stack Developer & AI/ML Enthusiast',
            'Status: Available for hire',
            '',
            'Bio:',
            'Building tomorrow\'s technology, today. I specialize in the dynamic intersection',
            'of artificial intelligence, software engineering, and network security—creating',
            'solutions that don\'t just work, but evolve with changing demands. My expertise',
            'spans developing intelligent machine learning systems that adapt and learn,',
            'architecting scalable software applications that grow with user needs, and',
            'designing robust network infrastructures that safeguard digital assets.',
            '',
            'Every project is an opportunity to push boundaries, merge cutting-edge research',
            'with practical implementation, and redefine what\'s possible in our rapidly',
            'advancing digital world.'
        ];
        this.addMultipleLines(aboutLines, 'info');
    }

    showSkills() {
        const skillLines = [
            'Technical Skills:',
            '================',
            '',
            'Programming Languages:',
            '• JavaScript (ES6+, Node.js)',
            '• Python (Django, Flask, FastAPI)',
            '• TypeScript',
            '• Java',
            '• HTML5 & CSS3',
            '• SQL',
            '',
            'Frontend Technologies:',
            '• React.js & Next.js',
            '• Vue.js',
            '• Tailwind CSS',
            '• Responsive Design',
            '• Progressive Web Apps',
            '',
            'Backend Technologies:',
            '• Node.js & Express',
            '• Python Web Frameworks',
            '• RESTful APIs',
            '• GraphQL',
            '• Microservices Architecture',
            '',
            'AI/ML Technologies:',
            '• Machine Learning',
            '• Computer Vision',
            '• Natural Language Processing',
            '• TensorFlow & PyTorch',
            '• Local LLM Deployment',
            '• AI Agent Development',
            '',
            'Cloud & DevOps:',
            '• Oracle Cloud Infrastructure',
            '• Docker & Containerization',
            '• CI/CD Pipelines',
            '• Git Version Control',
            '',
            'Databases:',
            '• MongoDB',
            '• PostgreSQL',
            '• MySQL',
            '• Redis'
        ];
        this.addMultipleLines(skillLines, 'success');
    }

    showProjects() {
        const projectLines = [
            'Featured Projects:',
            '=================',
            '',
            '1. DataLearn-Hub8',
            '   → Comprehensive data science learning platform',
            '   → Tech: React, Node.js, Python, Machine Learning',
            '   → URL: https://datalearnhub8.vercel.app',
            '',
            '2. Job8earch',
            '   → AI-Powered Job Search Platform',
            '   → Tech: React, AI/ML, Node.js, MongoDB',
            '   → URL: https://job8earch.vercel.app',
            '',
            '3. 200Model8-Chat',
            '   → Free AI Chat Interface with multiple AI models',
            '   → Tech: React, AI APIs, WebSocket, Node.js',
            '   → URL: https://200-model8-chat.vercel.app',
            '',
            '4. LAX - Local AI eXecution',
            '   → Local AI model deployment tool',
            '   → Tech: Python, Docker, AI/ML, CLI',
            '   → URL: https://github.com/Jeff9497/LAX',
            '',
            'Other Notable Projects:',
            '• 200Model8CLI - CLI for multiple AI models',
            '• 200Model8Dev - Development toolkit for AI integration',
            '• Ollama8Web - Modern web interface for Ollama',
            '• EvSentry8 - AI-powered tomato leaf disease detection',
            '• FarMVi8ioN - Farm Vision AI for agriculture',
            '• ChatBuddy28 - WhatsApp chat automation',
            '• Whatsapify - WhatsApp bot powered by ChatGPT'
        ];
        this.addMultipleLines(projectLines, 'info');
    }

    showContact() {
        const contactLines = [
            'Contact Information:',
            '===================',
            'Email: jeffkamau9497@gmail.com',
            'Phone: +254757024244',
            'GitHub: https://github.com/Jeff9497',
            'LinkedIn: https://www.linkedin.com/in/geofrey-kamau-807337222/',
            'Location: Kenya, Available Worldwide (Remote Ready)',
            'Status: Available for hire',
            '',
            'Feel free to reach out for:',
            '• Full-stack development projects',
            '• AI/ML consulting and development',
            '• Open source collaboration',
            '• Technical discussions'
        ];
        this.addMultipleLines(contactLines, 'info');
    }

    showResume() {
        const resumeLines = [
            '',
            'Resume Summary:',
            '==============',
            'Name: Geofrey',
            'Title: Full-Stack Developer & AI Engineer',
            'Education: Computer Science Student',
            'Specializations: AI/ML, Web Development, Networking',
            '',
            'Key Achievements:',
            '• Developed multiple successful web applications',
            '• Specialized in AI agent development and local LLM deployment',
            '• Oracle certified in Cloud Infrastructure and AI Foundations',
            '• Active open source contributor',
            '',
            'To download full resume: [Feature coming soon]'
        ];
        this.addMultipleLines(resumeLines, 'info');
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
        const socialLines = [
            'Social Media Links:',
            '==================',
            'GitHub: https://github.com/Jeff9497',
            'LinkedIn: https://www.linkedin.com/in/geofrey-kamau-807337222/',
            'Hugging Face: https://huggingface.co/Jeff28',
            '',
            'Connect with me to discuss:',
            '• AI and Machine Learning',
            '• Full-stack development',
            '• Open source projects',
            '• Technology trends'
        ];
        this.addMultipleLines(socialLines, 'info');
    }

    showCertifications() {
        const certLines = [
            '',
            'Certifications:',
            '==============',
            '• Oracle Certified Foundations Associate',
            '• Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
            '  (Achieved: July 17, 2025)',
            '',
            'These certifications demonstrate expertise in:',
            '• Cloud infrastructure management',
            '• AI and machine learning foundations',
            '• Oracle Cloud services and architecture',
            '• Modern cloud-native development practices'
        ];
        this.addMultipleLines(certLines, 'success');
    }

    showExperience() {
        const expLines = [
            '',
            'Experience:',
            '==========',
            'Current Focus: Full-Stack Development & AI Engineering',
            '• Developing AI-powered web applications',
            '• Creating local LLM deployment solutions',
            '• Building modern, responsive user interfaces',
            '• Implementing machine learning models in production',
            '',
            'Project Experience:',
            '• Led development of multiple successful web applications',
            '• Specialized in AI agent development and automation',
            '• Experience with both frontend and backend technologies',
            '• Active contributor to open source projects'
        ];
        this.addMultipleLines(expLines, 'info');
    }

    showEducation() {
        const eduLines = [
            '',
            'Education:',
            '=========',
            'Computer Science Student',
            '• Focus on AI, Machine Learning, and Software Development',
            '• Specialized coursework in networking and system architecture',
            '• Hands-on experience with modern development frameworks',
            '• Active in tech communities and continuous learning'
        ];
        this.addMultipleLines(eduLines, 'info');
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
            'about.txt': ['Geofrey - Full-Stack Developer & AI Engineer', 'Passionate about innovation and technology.'],
            'contact.md': ['# Contact', 'Email: geofrey.dev@example.com', 'GitHub: Jeff9497'],
            'skills.json': ['{"languages": ["JavaScript", "Python"], "frameworks": ["React", "Node.js"]}']
        };

        if (files[filename]) {
            this.addMultipleLines(files[filename], 'success');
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
