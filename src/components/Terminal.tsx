import { useState, useRef, useEffect, type KeyboardEvent, type WheelEvent } from 'react';
import { executeCommand, availableCommands, getCurrentPath, getFileMatches, type CommandOutput } from '../utils/commands';
import { portfolioData } from '../data/portfolio';

const Terminal = () => {
    const [history, setHistory] = useState<CommandOutput[]>([]);
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [input, setInput] = useState('');
    const [theme, setTheme] = useState('green');
    const [fontSize, setFontSize] = useState(14);
    const [currentDir, setCurrentDir] = useState('/home/prajesh');
    const [currentTime, setCurrentTime] = useState(new Date());
    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);

    const themeColors = {
        green: '#b5e853',
        amber: '#ffb000',
        blue: '#00d9ff',
        red: '#ff0040',
        purple: '#b026ff',
    };

    useEffect(() => {
        // Show intro on load
        const intro = executeCommand('intro');
        setHistory([intro]);
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        // Scroll to bottom when history updates
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [history]);

    useEffect(() => {
        // Update CSS variable for theme
        document.documentElement.style.setProperty('--term-fg', themeColors[theme as keyof typeof themeColors]);
        document.documentElement.style.setProperty('--term-cursor', themeColors[theme as keyof typeof themeColors]);
    }, [theme]);

    useEffect(() => {
        // Update time every second
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleSubmit = () => {
        if (input.trim() === '') return;

        const result = executeCommand(input);

        if (result.command === 'clear') {
            setHistory([]);
            setInput('');
            return;
        }

        if (result.command === 'theme') {
            const newTheme = input.split(' ')[1];
            if (newTheme && themeColors[newTheme as keyof typeof themeColors]) {
                setTheme(newTheme);
            }
        }

        if (result.command === 'setcolor') {
            const parts = input.split(' ');
            if (parts.length >= 3) {
                const target = parts[1].toLowerCase();
                const color = parts[2];
                
                if (target === 'fg') {
                    document.documentElement.style.setProperty('--term-fg', color);
                    document.documentElement.style.setProperty('--term-cursor', color);
                } else if (target === 'bg') {
                    document.documentElement.style.setProperty('--term-bg', color);
                }
            }
        }

        // Update current directory after command execution
        setCurrentDir(getCurrentPath());

        setHistory([...history, { command: 'input', output: [`${getPrompt()}${input}`] }, result]);
        setCommandHistory([...commandHistory, input]);
        setHistoryIndex(-1);
        setInput('');
    };

    const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
        if (e.ctrlKey) {
            e.preventDefault();
            setFontSize(prev => {
                const delta = e.deltaY > 0 ? -1 : 1;
                const newSize = prev + delta;
                return Math.max(8, Math.min(32, newSize));
            });
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSubmit();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0) {
                const newIndex = historyIndex === -1
                    ? commandHistory.length - 1
                    : Math.max(0, historyIndex - 1);
                setHistoryIndex(newIndex);
                setInput(commandHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex !== -1) {
                const newIndex = historyIndex + 1;
                if (newIndex >= commandHistory.length) {
                    setHistoryIndex(-1);
                    setInput('');
                } else {
                    setHistoryIndex(newIndex);
                    setInput(commandHistory[newIndex]);
                }
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const parts = input.trim().split(' ');
            const lastPart = parts[parts.length - 1];
            
            // If it's the first word, autocomplete command
            if (parts.length === 1) {
                const matches = availableCommands.filter(cmd => cmd.startsWith(input.toLowerCase()));
                if (matches.length === 1) {
                    setInput(matches[0]);
                } else if (matches.length > 1) {
                    const output: CommandOutput = {
                        command: 'autocomplete',
                        output: ['', `Possible commands: ${matches.join(', ')}`, ''],
                    };
                    setHistory([...history, output]);
                }
            } else {
                // Otherwise, autocomplete file/directory names
                const cmd = parts[0].toLowerCase();
                if (['ls', 'cd', 'cat', 'mkdir', 'touch'].includes(cmd)) {
                    const matches = getFileMatches(lastPart, currentDir);
                    
                    if (matches.length === 1) {
                        // Single match, complete it
                        parts[parts.length - 1] = matches[0];
                        setInput(parts.join(' '));
                    } else if (matches.length > 1) {
                        // Multiple matches, show them
                        const output: CommandOutput = {
                            command: 'autocomplete',
                            output: ['', `Possible matches: ${matches.join('  ')}`, ''],
                        };
                        setHistory([...history, output]);
                    }
                }
            }
        }else if (e.key === 'l' && e.ctrlKey) {
            e.preventDefault();
            setHistory([]);
        }
    };

    const getPrompt = () => {
        const displayPath = currentDir.replace('/home/prajesh', '~');
        return `${portfolioData.username}@portfolio:${displayPath}$ `;
    };

    const focusInput = () => {
        inputRef.current?.focus();
    };

    return (
        <div
            className="h-screen w-full bg-[var(--term-bg)] text-[var(--term-fg)] font-mono overflow-hidden flex flex-col scanlines"
            onClick={focusInput}
            onWheel={handleWheel}
            style={{ fontSize: `${fontSize}px` }}
        >
            {/* Terminal output */}
            <div
                ref={terminalRef}
                className="flex-1 overflow-y-auto p-2 sm:p-4 md:p-6 cursor-text text-xs sm:text-sm md:text-base"
                style={{ scrollbarGutter: 'stable' }}
            >
                {history.map((item, idx) => (
                    <div key={idx} className="mb-1">
                        {item.output.map((line, lineIdx) => (
                            <div
                                key={lineIdx}
                                className={`whitespace-pre-wrap ${item.isError ? 'text-red-500' : ''} terminal-glow`}
                                dangerouslySetInnerHTML={{ __html: line }}
                            />
                        ))}
                    </div>
                ))}
            </div>

            {/* Input line */}
            <div className="px-2 sm:px-4 md:px-6 pb-2 sm:pb-4 flex items-center flex-wrap sm:flex-nowrap">
                <span className="terminal-glow select-none text-xs sm:text-sm md:text-base whitespace-nowrap">{getPrompt()}</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-[var(--term-fg)] terminal-glow ml-1 text-xs sm:text-sm md:text-base min-w-0"
                    spellCheck={false}
                    autoComplete="off"
                    autoFocus
                />
                <span className="cursor-blink terminal-glow hidden sm:inline">█</span>
            </div>

            {/* Status bar - Responsive */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-2 sm:px-4 py-2 bg-black/50 border-t border-[var(--term-fg)]/20 text-[9px] sm:text-[10px] backdrop-blur-sm select-none gap-1 sm:gap-0">
                <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                    <span style={{ color: '#eaeaea' }}>
                        <span className="text-[var(--term-fg)]">●</span> {portfolioData.username}@portfolio
                    </span>
                    <span className="hidden sm:inline text-[var(--term-fg)]/50">|</span>
                    <span style={{ color: '#eaeaea' }}>
                        📁 {currentDir.replace('/home/prajesh', '~')}
                    </span>
                    <span className="hidden md:inline text-[var(--term-fg)]/50">|</span>
                    <span className="hidden md:inline" style={{ color: '#eaeaea' }}>
                        🌐 192.168.1.42
                    </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                    <span style={{ color: '#eaeaea' }}>Zoom: {fontSize}px</span>
                    <span className="hidden sm:inline text-[var(--term-fg)]/50">|</span>
                    <span style={{ color: '#eaeaea' }}>Theme: {theme}</span>
                    <span className="hidden sm:inline text-[var(--term-fg)]/50">|</span>
                    <span style={{ color: '#eaeaea' }}>{currentTime.toLocaleTimeString()}</span>
                </div>
            </div>

            {/* Command hints (GUI) - Hidden on mobile */}
            <div className="hidden lg:block fixed bottom-16 right-4 bg-black/90 border border-[var(--term-fg)]/30 rounded p-3 text-xs backdrop-blur-sm z-50">
                <div className="mb-2 font-semibold" style={{ color: '#eaeaea' }}>⚡ Quick Commands:</div>
                <div className="space-y-1">
                    {['intro', 'commands', 'about', 'skills', 'projects', 'contact'].map(cmd => (
                        <button
                            key={cmd}
                            onClick={() => {
                                setInput(cmd);
                                setTimeout(() => handleSubmit(), 100);
                            }}
                            className="block w-full text-left hover:text-[var(--term-fg)] hover:bg-[var(--term-fg)]/10 px-2 py-1 rounded transition-colors"
                            style={{ color: '#eaeaea' }}
                        >
                            {cmd}
                        </button>
                    ))}
                </div>
                <div className="mt-3 pt-3 border-t border-[var(--term-fg)]/20 text-[10px]" style={{ color: '#eaeaea' }}>
                    <div>↑/↓ History</div>
                    <div>Tab Autocomplete</div>
                    <div>Ctrl+L Clear</div>
                    <div>Ctrl+Wheel Zoom</div>
                </div>
            </div>

            {/* Mobile quick access button */}
            <button
                onClick={() => setInput('commands')}
                className="lg:hidden fixed bottom-4 right-4 bg-[var(--term-fg)]/20 border border-[var(--term-fg)]/50 rounded-full w-12 h-12 flex items-center justify-center backdrop-blur-sm z-50 active:bg-[var(--term-fg)]/30"
            >
                <span className="text-[var(--term-fg)] text-xl">?</span>
            </button>
        </div>
    );
};

export default Terminal;
