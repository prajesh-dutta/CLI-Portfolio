import { portfolioData } from '../data/portfolio';

export interface CommandOutput {
    command: string;
    output: string[];
    isError?: boolean;
}

// File system structure for navigation
export interface FileNode {
    type: 'file' | 'directory';
    name: string;
    content?: string;
    children?: Record<string, FileNode>;
}

export const fileSystem: Record<string, FileNode> = {
    home: {
        type: 'directory',
        name: 'home',
        children: {
            prajesh: {
                type: 'directory',
                name: 'prajesh',
                children: {
                    Documents: {
                        type: 'directory',
                        name: 'Documents',
                        children: {
                            'resume.txt': {
                                type: 'file',
                                name: 'resume.txt',
                                content: `${portfolioData.name}\n${portfolioData.title}\n\nEducation: ${portfolioData.about.education}\nLocation: ${portfolioData.about.location}\n\nContact:\nEmail: ${portfolioData.contact.email}\nGitHub: ${portfolioData.contact.github}\nLinkedIn: ${portfolioData.contact.linkedin}`,
                            },
                            'about.txt': {
                                type: 'file',
                                name: 'about.txt',
                                content: portfolioData.about.bio,
                            },
                        },
                    },
                    Projects: {
                        type: 'directory',
                        name: 'Projects',
                        children: {
                            'telehub.txt': {
                                type: 'file',
                                name: 'telehub.txt',
                                content: `TeleHub - Cloud-Native Media Processing Platform\n\nTech Stack: ${portfolioData.projects[0].tech.join(', ')}\n\nHighlights:\n${portfolioData.projects[0].highlights.map(h => `• ${h}`).join('\n')}`,
                            },
                            'securenet.txt': {
                                type: 'file',
                                name: 'securenet.txt',
                                content: `SecureNet SOC Dashboard\n\nTech Stack: ${portfolioData.projects[1].tech.join(', ')}\n\nHighlights:\n${portfolioData.projects[1].highlights.map(h => `• ${h}`).join('\n')}`,
                            },
                        },
                    },
                    '.bashrc': {
                        type: 'file',
                        name: '.bashrc',
                        content: '# Bash configuration\nexport PS1="\\u@portfolio:\\w\\$ "',
                    },
                },
            },
        },
    },
};

let currentPath = '/home/prajesh';

export const getCurrentPath = () => currentPath;
export const setCurrentPath = (path: string) => {
    currentPath = path;
};

const getNodeAtPath = (path: string): FileNode | null => {
    const parts = path.split('/').filter(p => p);
    let current: FileNode = fileSystem.home;

    for (const part of parts.slice(1)) {
        if (current.children && current.children[part]) {
            current = current.children[part];
        } else {
            return null;
        }
    }
    return current;
};

const getDirectoryContents = (path: string): FileNode[] => {
    const node = getNodeAtPath(path);
    if (node?.type === 'directory' && node.children) {
        return Object.values(node.children);
    }
    return [];
};

export const commands = {
    help: (): CommandOutput => ({
        command: 'help',
        output: [
            '',
            '╔═══════════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                         AVAILABLE COMMANDS                            </span>║',
            '╠═══════════════════════════════════════════════════════════════════════╣',
            '║<span style="color: #eaeaea">  LINUX COMMANDS:                                                      </span>║',
            '║    <span style="color: #eaeaea">ls [path]</span>..............<span style="color: #666">List directory contents</span>                     ║',
            '║    <span style="color: #eaeaea">cd <path></span>..............<span style="color: #666">Change directory</span>                            ║',
            '║    <span style="color: #eaeaea">pwd</span>...................<span style="color: #666">Print working directory</span>                     ║',
            '║    <span style="color: #eaeaea">cat <file></span>.............<span style="color: #666">Display file contents</span>                       ║',
            '║    <span style="color: #eaeaea">mkdir <dir></span>............<span style="color: #666">Create directory (simulation)</span>               ║',
            '║    <span style="color: #eaeaea">touch <file></span>...........<span style="color: #666">Create file (simulation)</span>                    ║',
            '║    <span style="color: #eaeaea">whoami</span>.................<span style="color: #666">Display current user</span>                        ║',
            '║    <span style="color: #eaeaea">date</span>...................<span style="color: #666">Show current date and time</span>                  ║',
            '║    <span style="color: #eaeaea">uptime</span>.................<span style="color: #666">Show system uptime</span>                          ║',
            '║    <span style="color: #eaeaea">uname</span>..................<span style="color: #666">Show system information</span>                     ║',
            '║    <span style="color: #eaeaea">ifconfig</span>..............<span style="color: #666">Display network configuration</span>               ║',
            '║    <span style="color: #eaeaea">hostname</span>..............<span style="color: #666">Show hostname</span>                               ║',
            '║    <span style="color: #eaeaea">echo <text></span>............<span style="color: #666">Print text to terminal</span>                      ║',
            '║    <span style="color: #eaeaea">clear</span>.................<span style="color: #666">Clear the terminal (or Ctrl+L)</span>              ║',
            '║                                                                       ║',
            '║<span style="color: #eaeaea">  PORTFOLIO COMMANDS:                                                  </span>║',
            '║    <span style="color: #eaeaea">about</span>.................<span style="color: #666">Display information about me</span>                ║',
            '║    <span style="color: #eaeaea">skills</span>................<span style="color: #666">List my technical skills</span>                    ║',
            '║    <span style="color: #eaeaea">experience</span>............<span style="color: #666">Show my work experience</span>                     ║',
            '║    <span style="color: #eaeaea">projects</span>..............<span style="color: #666">Display my projects</span>                         ║',
            '║    <span style="color: #eaeaea">education</span>.............<span style="color: #666">Show education details</span>                      ║',
            '║    <span style="color: #eaeaea">certifications</span>........<span style="color: #666">List my certifications</span>                      ║',
            '║    <span style="color: #eaeaea">achievements</span>.........<span style="color: #666">Display achievements</span>                        ║',
            '║    <span style="color: #eaeaea">contact</span>..............<span style="color: #666">Show contact information</span>                    ║',
            '║    <span style="color: #eaeaea">social</span>...............<span style="color: #666">Display social media links</span>                  ║',
            '║    <span style="color: #eaeaea">banner</span>...............<span style="color: #666">Show the welcome banner</span>                     ║',
            '║    <span style="color: #eaeaea">theme <color></span>.........<span style="color: #666">Change theme (green|amber|blue|red|purple)</span>  ║',
            '║                                                                       ║',
            '║<span style="color: #eaeaea">  SHORTCUTS:                                                           </span>║',
            '║    <span style="color: #eaeaea">Tab</span>...................<span style="color: #666">Autocomplete commands</span>                       ║',
            '║    <span style="color: #eaeaea">↑/↓</span>...................<span style="color: #666">Navigate command history</span>                    ║',
            '║    <span style="color: #eaeaea">Ctrl+L</span>................<span style="color: #666">Clear terminal</span>                              ║',
            '║    <span style="color: #eaeaea">Ctrl+Mouse Wheel</span>......<span style="color: #666">Zoom in/out</span>                                 ║',
            '╚═══════════════════════════════════════════════════════════════════════╝',
            '',
        ],
    }),

    about: (): CommandOutput => ({
        command: 'about',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                          ABOUT ME                              </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            `<span style="color: #eaeaea">Name:</span> <span style="color: #b5e853">${portfolioData.name}</span>`,
            `<span style="color: #eaeaea">Title:</span> <span style="color: #b5e853">${portfolioData.title}</span>`,
            '',
            `<span style="color: #666">${portfolioData.about.bio}</span>`,
            '',
            `<span style="color: #eaeaea">Education:</span> <span style="color: #b5e853">${portfolioData.about.education}</span>`,
            `<span style="color: #eaeaea">Location:</span> <span style="color: #b5e853">${portfolioData.about.location}</span>`,
            '',
        ],
    }),

    skills: (): CommandOutput => ({
        command: 'skills',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                      TECHNICAL SKILLS                          </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            '<span style="color: #eaeaea">Languages:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.languages.join(', ')}</span>`,
            '',
            '<span style="color: #eaeaea">Frontend:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.frontend.join(', ')}</span>`,
            '',
            '<span style="color: #eaeaea">Backend:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.backend.join(', ')}</span>`,
            '',
            '<span style="color: #eaeaea">AI/ML:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.aiml.join(', ')}</span>`,
            '',
            '<span style="color: #eaeaea">Databases:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.databases.join(', ')}</span>`,
            '',
            '<span style="color: #eaeaea">DevOps/Cloud:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.devops.join(', ')}</span>`,
            '',
            '<span style="color: #eaeaea">Security Tools:</span>',
            `   <span style="color: #b5e853">${portfolioData.skills.security.join(', ')}</span>`,
            '',
        ],
    }),

    experience: (): CommandOutput => {
        const output = ['', '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                     WORK EXPERIENCE                            </span>║',
            '╚════════════════════════════════════════════════════════════════╝', ''];

        portfolioData.experience.forEach((exp, idx) => {
            output.push(`<span style="color: #eaeaea">${idx + 1}. ${exp.company} - ${exp.role}</span>`);
            output.push(`   <span style="color: #666">${exp.period} | ${exp.location}</span>`);
            output.push('');
            exp.description.forEach(desc => {
                output.push(`   <span style="color: #b5e853">• ${desc}</span>`);
            });
            output.push('');
        });

        return { command: 'experience', output };
    },

    projects: (): CommandOutput => {
        const output = ['', '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                        PROJECTS                                </span>║',
            '╚════════════════════════════════════════════════════════════════╝', ''];

        portfolioData.projects.forEach((proj, idx) => {
            output.push(`<span style="color: #eaeaea">${idx + 1}. ${proj.name}</span>`);
            output.push(`   <span style="color: #666">${proj.description} (${proj.period})</span>`);
            output.push(`   <span style="color: #666">Tech: ${proj.tech.join(', ')}</span>`);
            output.push('');
            proj.highlights.forEach(highlight => {
                output.push(`   <span style="color: #b5e853">✓ ${highlight}</span>`);
            });
            output.push('');
        });

        return { command: 'projects', output };
    },

    education: (): CommandOutput => ({
        command: 'education',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                         EDUCATION                              </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            '<span style="color: #eaeaea">Vellore Institute of Technology (VIT)</span>',
            '<span style="color: #b5e853">B.Tech in Computer Science and Engineering</span>',
            '<span style="color: #666">Duration: Sep 2022 – Jun 2026</span>',
            '<span style="color: #666">Location: Vellore, India</span>',
            '',
            '<span style="color: #eaeaea">Relevant Coursework:</span>',
            '<span style="color: #b5e853">• Data Structures & Algorithms</span>',
            '<span style="color: #b5e853">• Operating Systems</span>',
            '<span style="color: #b5e853">• Database Management Systems</span>',
            '<span style="color: #b5e853">• Artificial Intelligence</span>',
            '<span style="color: #b5e853">• Computer Networks</span>',
            '<span style="color: #b5e853">• Information Security</span>',
            '<span style="color: #b5e853">• Blockchain</span>',
            '',
        ],
    }),

    certifications: (): CommandOutput => ({
        command: 'certifications',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                     CERTIFICATIONS                             </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            ...portfolioData.certifications.map((cert, idx) => `<span style="color: #b5e853">${idx + 1}. ✓ ${cert}</span>`),
            '',
        ],
    }),

    achievements: (): CommandOutput => ({
        command: 'achievements',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                     ACHIEVEMENTS                               </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            ...portfolioData.achievements.map((ach, idx) => `<span style="color: #b5e853">${idx + 1}. 🏆 ${ach}</span>`),
            '',
        ],
    }),

    contact: (): CommandOutput => ({
        command: 'contact',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                    CONTACT INFORMATION                         </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            `<span style="color: #eaeaea">Email:</span> <span style="color: #b5e853">${portfolioData.contact.email}</span>`,
            `<span style="color: #eaeaea">LinkedIn:</span> <span style="color: #b5e853">${portfolioData.contact.linkedin}</span>`,
            `<span style="color: #eaeaea">GitHub:</span> <span style="color: #b5e853">${portfolioData.contact.github}</span>`,
            `<span style="color: #eaeaea">Portfolio:</span> <span style="color: #b5e853">${portfolioData.contact.portfolio}</span>`,
            '',
        ],
    }),

    social: (): CommandOutput => ({
        command: 'social',
        output: [
            '',
            '╔════════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                     SOCIAL LINKS                               </span>║',
            '╚════════════════════════════════════════════════════════════════╝',
            '',
            `<span style="color: #eaeaea">LinkedIn:</span> <span style="color: #b5e853">${portfolioData.social.linkedin}</span>`,
            `<span style="color: #eaeaea">GitHub:</span>   <span style="color: #b5e853">${portfolioData.social.github}</span>`,
            `<span style="color: #eaeaea">Email:</span>    <span style="color: #b5e853">${portfolioData.social.email}</span>`,
            '',
        ],
    }),

    banner: (): CommandOutput => ({
        command: 'banner',
        output: [
            '',
            '██████╗ ██████╗  █████╗      ██╗███████╗███████╗██╗  ██╗',
            '██╔══██╗██╔══██╗██╔══██╗     ██║██╔════╝██╔════╝██║  ██║',
            '██████╔╝██████╔╝███████║     ██║█████╗  ███████╗███████║',
            '██╔═══╝ ██╔══██╗██╔══██║██   ██║██╔══╝  ╚════██║██╔══██║',
            '██║     ██║  ██║██║  ██║╚█████╔╝███████╗███████║██║  ██║',
            '╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝ ╚════╝ ╚══════╝╚══════╝╚═╝  ╚═╝',
            '',
            `<span style="color: #eaeaea">Welcome to ${portfolioData.name}'s Portfolio Terminal v2.0</span>`,
            `<span style="color: #b5e853">${portfolioData.title}</span>`,
            '',
            '╔═══════════════════════════════════════════════════════════════╗',
            '║  <span style="color: #eaeaea">Linux Terminal Portfolio - Fully Interactive CLI</span>            ║',
            '║  <span style="color: #666">Type "intro" to see a quick start guide</span>                     ║',
            '║  <span style="color: #666">Type "help" or "commands" to list all available commands</span>    ║',
            '║  <span style="color: #666">Use Ctrl+MouseWheel to zoom in/out</span>                          ║',
            '╚═══════════════════════════════════════════════════════════════╝',
            '',
        ],
    }),

    intro: (): CommandOutput => ({
        command: 'intro',
        output: [
            '',
            './ hello world; echo from Prajesh!',
            '',
            '╔═══════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                    WELCOME TO MY PORTFOLIO!                   </span>║',
            '╚═══════════════════════════════════════════════════════════════╝',
            '',
            '<span style="color: #eaeaea">COMMANDS</span>',
            '   <span style="color: #b5e853">help/commands</span> <span style="color: #666">- See all available commands</span>',
            '   <span style="color: #b5e853">about</span>         <span style="color: #666">- Learn about me</span>',
            '   <span style="color: #b5e853">skills</span>        <span style="color: #666">- View my technical skills</span>',
            '   <span style="color: #b5e853">projects</span>      <span style="color: #666">- Explore my projects</span>',
            '   <span style="color: #b5e853">contact</span>       <span style="color: #666">- Get my contact info</span>',
            '',
            '<span style="color: #eaeaea">NAVIGATE</span>',
            '   <span style="color: #eaeaea">ls, cd, pwd, cat</span>',
            '',
            '<span style="color: #eaeaea">SYSTEM INFO</span>',
            '   <span style="color: #eaeaea">date, whoami, ifconfig, hostname</span>',
            '',
            '<span style="color: #eaeaea">CUSTOMIZE</span>',
            '   <span style="color: #eaeaea">theme <color>, setcolor <fg/bg> <color></span>',
            '',
            '<span style="color: #666">Try </span><span style="color: #eaeaea">"ls"</span><span style="color: #666"> to see files, or </span><span style="color: #eaeaea">"cd Documents"</span><span style="color: #666"> to explore!</span>',
            '',
        ],
    }),

    commands: (): CommandOutput => {
        const linuxCmds = ['ls', 'cd', 'pwd', 'cat', 'mkdir', 'touch', 'whoami', 'date', 'uptime', 'uname', 'hostname', 'ifconfig', 'echo', 'clear'];
        const portfolioCmds = ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'achievements', 'contact', 'social'];
        const customizeCmds = ['theme', 'setcolor', 'colors'];
        const systemCmds = ['help', 'intro', 'banner', 'commands'];

        return {
            command: 'commands',
            output: [
                '',
                '╔═══════════════════════════════════════════════════════════════╗',
                '║<span style="color: #eaeaea">                    ALL AVAILABLE COMMANDS                     </span>║',
                '╚═══════════════════════════════════════════════════════════════╝',
                '',
                '<span style="color: #eaeaea">LINUX COMMANDS:</span>',
                `   <span style="color: #b5e853">${linuxCmds.join(', ')}</span>`,
                '',
                '<span style="color: #eaeaea">PORTFOLIO COMMANDS:</span>',
                `   <span style="color: #b5e853">${portfolioCmds.join(', ')}</span>`,
                '',
                '<span style="color: #eaeaea">CUSTOMIZATION COMMANDS:</span>',
                `   <span style="color: #b5e853">${customizeCmds.join(', ')}</span>`,
                '',
                '<span style="color: #eaeaea">SYSTEM COMMANDS:</span>',
                `   <span style="color: #b5e853">${systemCmds.join(', ')}</span>`,
                '',
                '<span style="color: #666">Type "help" for detailed information about each command.</span>',
                '<span style="color: #666">Type "intro" for a quick start guide.</span>',
                '',
            ],
        };
    },

    colors: (): CommandOutput => ({
        command: 'colors',
        output: [
            '',
            '╔═══════════════════════════════════════════════════════════════╗',
            '║<span style="color: #eaeaea">                    AVAILABLE COLORS                            </span>║',
            '╚═══════════════════════════════════════════════════════════════╝',
            '',
            '<span style="color: #eaeaea">Terminal Themes (use: theme <name>):</span>',
            '   <span style="color: #b5e853">• green  - Classic terminal green (default)</span>',
            '   <span style="color: #b5e853">• amber  - Vintage amber CRT</span>',
            '   <span style="color: #b5e853">• blue   - Cool cyan blue</span>',
            '   <span style="color: #b5e853">• red    - Matrix red</span>',
            '   <span style="color: #b5e853">• purple - Cyberpunk purple</span>',
            '',
            '<span style="color: #eaeaea">Custom Colors (use: setcolor <fg/bg> <color>):</span>',
            '   <span style="color: #666">Foreground: setcolor fg <#hex or color name></span>',
            '   <span style="color: #666">Background: setcolor bg <#hex or color name></span>',
            '',
            '   <span style="color: #eaeaea">Examples:</span>',
            '   <span style="color: #b5e853">• setcolor fg #00ff00</span>',
            '   <span style="color: #b5e853">• setcolor bg #000000</span>',
            '   <span style="color: #b5e853">• setcolor fg white</span>',
            '   <span style="color: #b5e853">• setcolor bg black</span>',
            '',
            '<span style="color: #666">Reset to theme defaults: theme green</span>',
            '',
        ],
    }),

    setcolor: (args: string[]): CommandOutput => {
        if (args.length < 2) {
            return {
                command: 'setcolor',
                output: [
                    '',
                    'Usage: setcolor <fg|bg> <color>',
                    '',
                    'Examples:',
                    '  setcolor fg #00ff00  - Set foreground to green',
                    '  setcolor bg #000000  - Set background to black',
                    '  setcolor fg white    - Set foreground to white',
                    '',
                    'Type "colors" to see all available options.',
                    '',
                ],
                isError: true,
            };
        }

        const target = args[0].toLowerCase();
        const color = args[1];

        if (target !== 'fg' && target !== 'bg') {
            return {
                command: 'setcolor',
                output: ['', 'Error: Target must be "fg" (foreground) or "bg" (background)', ''],
                isError: true,
            };
        }

        // Validate color (basic validation)
        const isValidColor = /^#[0-9A-Fa-f]{6}$/.test(color) || /^[a-z]+$/i.test(color);
        if (!isValidColor) {
            return {
                command: 'setcolor',
                output: ['', 'Error: Invalid color format. Use #hex or color name', ''],
                isError: true,
            };
        }

        return {
            command: 'setcolor',
            output: [
                '',
                `${target === 'fg' ? 'Foreground' : 'Background'} color set to: ${color}`,
                'Refresh the page if colors don\'t update immediately.',
                '',
            ],
        };
    },

    // Linux Commands
    ls: (args: string[]): CommandOutput => {
        const targetPath = args[0] ? (args[0].startsWith('/') ? args[0] : `${currentPath}/${args[0]}`.replace(/\/+/g, '/')) : currentPath;
        const contents = getDirectoryContents(targetPath);

        if (contents.length === 0) {
            return {
                command: 'ls',
                output: [`ls: cannot access '${targetPath}': No such file or directory`],
                isError: true,
            };
        }

        const dirs = contents.filter(n => n.type === 'directory').map(n => `📁 ${n.name}`);
        const files = contents.filter(n => n.type === 'file').map(n => `📄 ${n.name}`);

        return {
            command: 'ls',
            output: ['', ...dirs, ...files, ''],
        };
    },

    cd: (args: string[]): CommandOutput => {
        if (!args[0]) {
            currentPath = '/home/prajesh';
            return { command: 'cd', output: [] };
        }

        let newPath = args[0];
        if (newPath === '..') {
            const parts = currentPath.split('/').filter(p => p);
            parts.pop();
            newPath = '/' + parts.join('/');
        } else if (newPath === '~') {
            newPath = '/home/prajesh';
        } else if (!newPath.startsWith('/')) {
            newPath = `${currentPath}/${newPath}`.replace(/\/+/g, '/');
        }

        const node = getNodeAtPath(newPath);
        if (!node) {
            return {
                command: 'cd',
                output: [`cd: ${args[0]}: No such file or directory`],
                isError: true,
            };
        }

        if (node.type !== 'directory') {
            return {
                command: 'cd',
                output: [`cd: ${args[0]}: Not a directory`],
                isError: true,
            };
        }

        currentPath = newPath;
        return { command: 'cd', output: [] };
    },

    pwd: (): CommandOutput => ({
        command: 'pwd',
        output: [currentPath],
    }),

    cat: (args: string[]): CommandOutput => {
        if (!args[0]) {
            return {
                command: 'cat',
                output: ['cat: missing file operand'],
                isError: true,
            };
        }

        const filePath = args[0].startsWith('/') ? args[0] : `${currentPath}/${args[0]}`.replace(/\/+/g, '/');
        const node = getNodeAtPath(filePath);

        if (!node) {
            return {
                command: 'cat',
                output: [`cat: ${args[0]}: No such file or directory`],
                isError: true,
            };
        }

        if (node.type !== 'file') {
            return {
                command: 'cat',
                output: [`cat: ${args[0]}: Is a directory`],
                isError: true,
            };
        }

        // Format content with colors, bold headings, and proper margins
        const formatContent = (content: string): string[] => {
            const lines = content.split('\n');
            const formatted: string[] = [''];
            
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                
                // Main title (first line or lines ending with "Platform", "Dashboard", etc.)
                if (i === 0 || line.match(/Platform$|Dashboard$|System$/)) {
                    formatted.push(`<span style="color: #b5e853; font-weight: bold; font-size: 1.1em;">${line}</span>`);
                }
                // Section headers (Tech Stack, Highlights, Education, Contact, etc.)
                else if (line.match(/^(Tech Stack|Highlights|Education|Location|Contact|Email|GitHub|LinkedIn):/)) {
                    formatted.push('');
                    formatted.push(`<span style="color: #ffa500; font-weight: bold;">${line}</span>`);
                }
                // Bullet points
                else if (line.startsWith('•') || line.startsWith('- ')) {
                    formatted.push(`   <span style="color: #b5e853;">${line}</span>`);
                }
                // Empty lines
                else if (line.trim() === '') {
                    formatted.push('');
                }
                // Regular content with proper indentation
                else {
                    formatted.push(`<span style="color: #eaeaea;">${line}</span>`);
                }
            }
            
            formatted.push('');
            return formatted;
        };

        return {
            command: 'cat',
            output: formatContent(node.content || ''),
        };
    },

    mkdir: (args: string[]): CommandOutput => {
        if (!args[0]) {
            return {
                command: 'mkdir',
                output: ['mkdir: missing operand'],
                isError: true,
            };
        }
        return {
            command: 'mkdir',
            output: [`mkdir: created directory '${args[0]}' (simulated)`],
        };
    },

    touch: (args: string[]): CommandOutput => {
        if (!args[0]) {
            return {
                command: 'touch',
                output: ['touch: missing file operand'],
                isError: true,
            };
        }
        return {
            command: 'touch',
            output: [`touch: created file '${args[0]}' (simulated)`],
        };
    },

    whoami: (): CommandOutput => ({
        command: 'whoami',
        output: [portfolioData.username],
    }),

    date: (): CommandOutput => {
        const now = new Date();
        return {
            command: 'date',
            output: [now.toString()],
        };
    },

    uptime: (): CommandOutput => {
        const uptime = Math.floor(performance.now() / 1000);
        const hours = Math.floor(uptime / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        return {
            command: 'uptime',
            output: [`up ${hours} hours, ${minutes} minutes`],
        };
    },

    uname: (): CommandOutput => ({
        command: 'uname',
        output: ['Portfolio-OS 5.15.0-portfolio x86_64 GNU/Linux'],
    }),

    hostname: (): CommandOutput => ({
        command: 'hostname',
        output: ['prajes.me'],
    }),

    ifconfig: (): CommandOutput => ({
        command: 'ifconfig',
        output: [
            '',
            'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500',
            '        inet 192.168.1.42  netmask 255.255.255.0  broadcast 192.168.1.255',
            '        inet6 fe80::a1b2:c3d4:e5f6:7890  prefixlen 64  scopeid 0x20<link>',
            '        ether 02:42:ac:11:00:02  txqueuelen 0  (Ethernet)',
            '        RX packets 1337  bytes 420000 (420.0 KB)',
            '        TX packets 2048  bytes 1024000 (1.0 MB)',
            '',
            'lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536',
            '        inet 127.0.0.1  netmask 255.0.0.0',
            '        inet6 ::1  prefixlen 128  scopeid 0x10<host>',
            '        loop  txqueuelen 1000  (Local Loopback)',
            '',
        ],
    }),

    echo: (args: string[]): CommandOutput => ({
        command: 'echo',
        output: [args.join(' ')],
    }),
};

export const availableCommands = [...Object.keys(commands), 'clear', 'theme', 'setcolor'];

// Get file/directory matches for tab autocompletion
export const getFileMatches = (input: string, currentPath: string): string[] => {
    const contents = getDirectoryContents(currentPath);
    
    if (!input || input === '') {
        // Return all items if no input
        return contents.map(n => n.name);
    }
    
    // Filter items that start with the input
    const matches = contents
        .filter(n => n.name.toLowerCase().startsWith(input.toLowerCase()))
        .map(n => n.name);
    
    return matches;
};

export const executeCommand = (input: string): CommandOutput => {
    const trimmed = input.trim();
    const [cmd, ...args] = trimmed.split(' ');
    const cmdLower = cmd.toLowerCase();

    if (cmdLower === 'clear') {
        return { command: 'clear', output: [] };
    }

    if (cmdLower === 'theme') {
        const theme = args[0];
        if (['green', 'amber', 'blue', 'red', 'purple'].includes(theme)) {
            return {
                command: 'theme',
                output: [`Theme changed to ${theme}`],
            };
        }
        return {
            command: 'theme',
            output: ['Usage: theme <green|amber|blue|red|purple>'],
            isError: true,
        };
    }

    if (cmdLower in commands) {
        const commandFn = commands[cmdLower as keyof typeof commands];
        if (typeof commandFn === 'function') {
            return commandFn(args);
        }
    }

    if (cmdLower === '') {
        return { command: '', output: [] };
    }

    return {
        command: input,
        output: [
            '',
            `bash: ${cmd}: command not found`,
            'Type "commands" to see all available commands.',
            'Type "intro" for a quick start guide.',
            '',
        ],
        isError: true,
    };
};
