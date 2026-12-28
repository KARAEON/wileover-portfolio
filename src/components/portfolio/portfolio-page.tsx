"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, Mail, MapPin, Quote, Trophy } from "lucide-react";
import { useTheme } from "next-themes";
import lightModePortrait from "@/lightmode.jpg";
import darkModePortrait from "@/darkmode.jpg";
import { ContactModal } from "@/components/portfolio/contact-modal";
import { GameThemeToggle } from "@/components/shared/game-theme-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  portfolioContent,
  type ExperienceItem,
  type GalleryItem,
  type HeaderAction,
  type Project,
  type UtilityCard as UtilityCardData,
  type UtilityItem,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";

const DEFAULT_PROFILE_IMAGE = lightModePortrait; // Replace this file with your default portrait (no shades).
const HOVER_PROFILE_IMAGE = darkModePortrait; // Replace this file with your hover portrait (with shades/glasses).
const RECOMMENDATION_INTERVAL_MS = 6400;

type ModuleShellProps = {
  title: string;
  actionLabel?: string;
  actionHref?: string;
  children: ReactNode;
  className?: string;
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

function useCanHover() {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return canHover;
}

function Reveal({ children, className, delay = 0, amount = 0.18 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: shouldReduceMotion ? 0.18 : 0.54,
        ease: [0.22, 1, 0.36, 1],
        delay: shouldReduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

type LumiQuestion = { prompt: string; options: [string, string, string]; answer: number };

const LUMI_QUESTION_BANK: LumiQuestion[] = [
  { prompt: "What does API stand for?", options: ["App Program Interface", "Application Programming Interface", "Applied Protocol Internet"], answer: 1 },
  { prompt: "Which SQL command reads records?", options: ["INSERT", "SELECT", "UPDATE"], answer: 1 },
  { prompt: "Which tool runs JavaScript on a server?", options: ["Node.js", "HTML", "CSS"], answer: 0 },
  { prompt: "Which HTTP status means Not Found?", options: ["200", "404", "500"], answer: 1 },
  { prompt: "Which HTML tag creates a link?", options: ["<img>", "<a>", "<p>"], answer: 1 },
  { prompt: "Which CSS property changes text color?", options: ["font-size", "background", "color"], answer: 2 },
  { prompt: "Which keyword declares a constant in JavaScript?", options: ["const", "loop", "fixed"], answer: 0 },
  { prompt: "What is the first array index in JavaScript?", options: ["1", "-1", "0"], answer: 2 },
  { prompt: "Which Python function displays text?", options: ["show()", "print()", "writeLine()"], answer: 1 },
  { prompt: "Which Git command saves a snapshot?", options: ["git push", "git commit", "git pull"], answer: 1 },
  { prompt: "Which HTTP method usually reads data?", options: ["GET", "DELETE", "PATCH"], answer: 0 },
  { prompt: "Which HTTP method commonly sends new data?", options: ["GET", "POST", "HEAD"], answer: 1 },
  { prompt: "What identifies a row uniquely in a table?", options: ["Primary key", "Table label", "Column type"], answer: 0 },
  { prompt: "What does DBMS stand for?", options: ["Data Backup Main Service", "Database Management System", "Digital Base Mapping System"], answer: 1 },
  { prompt: "Which format stores data as key-value pairs?", options: ["JSON", "JPEG", "MP3"], answer: 0 },
  { prompt: "What does DNS translate?", options: ["Domain names to IP addresses", "Passwords to usernames", "Files to folders"], answer: 0 },
  { prompt: "What does HTTPS add to HTTP?", options: ["Image compression", "Encrypted communication", "Faster typing"], answer: 1 },
  { prompt: "What stores a value in a program?", options: ["Variable", "Comment", "Semicolon"], answer: 0 },
  { prompt: "Which value type is either true or false?", options: ["String", "Boolean", "Array"], answer: 1 },
  { prompt: "What repeats instructions in a program?", options: ["Loop", "Link", "Style"], answer: 0 },
  { prompt: "What is a reusable block of code called?", options: ["Function", "Folder", "Pixel"], answer: 0 },
  { prompt: "Which CSS layout is useful for one-dimensional alignment?", options: ["Flexbox", "Canvas", "SQL"], answer: 0 },
  { prompt: "Which SQL clause filters rows?", options: ["WHERE", "ORDER BY", "CREATE"], answer: 0 },
  { prompt: "Which SQL keyword removes duplicate results?", options: ["UNIQUE", "DISTINCT", "SINGLE"], answer: 1 },
  { prompt: "Can a primary key contain duplicate values?", options: ["Yes, always", "Only in text columns", "No"], answer: 2 },
  { prompt: "What does a foreign key reference?", options: ["A row in another related table", "A CSS class", "A file path"], answer: 0 },
  { prompt: "What is a REST API commonly organized around?", options: ["Resources and HTTP methods", "Screen brightness", "File compression"], answer: 0 },
  { prompt: "In JSON, what must an object key use?", options: ["Single quotes", "Double quotes", "Backticks"], answer: 1 },
  { prompt: "Where is a browser session commonly identified?", options: ["Session cookie", "CSS selector", "Image alt text"], answer: 0 },
  { prompt: "What helps a website fit different screen sizes?", options: ["Responsive design", "Fixed-width design", "A larger logo"], answer: 0 },
  { prompt: "Which tag helps set a page viewport on mobile?", options: ["<meta name=\"viewport\">", "<footer>", "<strong>"], answer: 0 },
  { prompt: "Which HTML element represents the main page content?", options: ["<main>", "<small>", "<i>"], answer: 0 },
  { prompt: "What should meaningful image alt text describe?", options: ["The image content or purpose", "The image file size", "The page font"], answer: 0 },
  { prompt: "What improves readability for users with low vision?", options: ["Strong text contrast", "Tiny text", "More animation"], answer: 0 },
  { prompt: "Which command installs JavaScript packages?", options: ["npm install", "git merge", "node remove"], answer: 0 },
  { prompt: "Where are many npm project settings stored?", options: ["package.json", "index.css", "README.png"], answer: 0 },
  { prompt: "What does a Git branch let you do?", options: ["Work on changes separately", "Encrypt a database", "Resize an image"], answer: 0 },
  { prompt: "What does merging a branch do?", options: ["Combines its changes into another branch", "Deletes every repository", "Creates a password"], answer: 0 },
  { prompt: "What does localhost usually refer to?", options: ["The current computer", "A public search engine", "A database column"], answer: 0 },
  { prompt: "Which IPv4 address commonly points to localhost?", options: ["8.8.8.8", "127.0.0.1", "255.255.255.0"], answer: 1 },
  { prompt: "Which PHP statement can output text?", options: ["echo", "displayText", "console"], answer: 0 },
  { prompt: "How do PHP variables begin?", options: ["$", "#", "@@"], answer: 0 },
  { prompt: "What is MySQL?", options: ["A relational database system", "A web browser", "A programming font"], answer: 0 },
  { prompt: "What can a database index help speed up?", options: ["Data lookups", "Monitor brightness", "Password typing"], answer: 0 },
  { prompt: "What is a database transaction?", options: ["A group of operations handled as one unit", "A CSS animation", "A browser bookmark"], answer: 0 },
  { prompt: "What does atomicity mean in ACID?", options: ["All transaction steps succeed or none do", "Data is always public", "Queries run alphabetically"], answer: 0 },
  { prompt: "What is an API endpoint?", options: ["A URL where an API resource or action is available", "A keyboard shortcut", "A database backup"], answer: 0 },
  { prompt: "Which HTTP status often means Created?", options: ["201", "301", "503"], answer: 0 },
  { prompt: "Which HTTP status means authentication is required or invalid?", options: ["401", "204", "302"], answer: 0 },
  { prompt: "Which HTTP status means access is forbidden?", options: ["403", "200", "201"], answer: 0 },
  { prompt: "Which status code class signals a server error?", options: ["2xx", "4xx", "5xx"], answer: 2 },
  { prompt: "What does CORS control?", options: ["Cross-origin browser requests", "Database table names", "Image dimensions"], answer: 0 },
  { prompt: "What is a JWT commonly used for?", options: ["Carrying signed claims between systems", "Styling a button", "Compressing a video"], answer: 0 },
  { prompt: "How should passwords be stored?", options: ["As salted password hashes", "As plain text", "Inside image metadata"], answer: 0 },
  { prompt: "What helps prevent SQL injection?", options: ["Parameterized queries", "String concatenation", "Hiding the submit button"], answer: 0 },
  { prompt: "What can help prevent cross-site scripting?", options: ["Escape untrusted output", "Disable all links", "Use larger images"], answer: 0 },
  { prompt: "What can help protect a form from CSRF?", options: ["A CSRF token", "A larger font", "A new file extension"], answer: 0 },
  { prompt: "Where should private API keys be kept?", options: ["Environment variables or a secret store", "Public source code", "A page title"], answer: 0 },
  { prompt: "What does TLS provide for HTTPS?", options: ["Encrypted connections", "Automatic backups", "Image editing"], answer: 0 },
  { prompt: "What is the operating system kernel responsible for?", options: ["Core system and hardware resource management", "Writing page headings", "Choosing CSS colors"], answer: 0 },
  { prompt: "Which kind of memory loses its contents when power is off?", options: ["RAM", "SSD", "ROM"], answer: 0 },
  { prompt: "What is a CPU mainly responsible for?", options: ["Executing program instructions", "Storing website photos permanently", "Resolving domain names"], answer: 0 },
  { prompt: "How many bits are in one byte?", options: ["4", "8", "16"], answer: 1 },
  { prompt: "How long is an IPv4 address?", options: ["32 bits", "64 bits", "128 bits"], answer: 0 },
  { prompt: "What does a LAN connect?", options: ["Devices in a local area", "Every website on the internet", "Only cloud databases"], answer: 0 },
  { prompt: "What does a router commonly do?", options: ["Forwards traffic between networks", "Edits HTML", "Stores passwords as text"], answer: 0 },
  { prompt: "What does DHCP commonly assign to devices?", options: ["IP configuration", "CSS styles", "Database schemas"], answer: 0 },
  { prompt: "What is cloud hosting?", options: ["Running services on remote internet-connected infrastructure", "Saving a file only on paper", "A type of keyboard"], answer: 0 },
  { prompt: "Why use a CDN?", options: ["Serve cached content from locations near users", "Rename database columns", "Replace source control"], answer: 0 },
  { prompt: "What does a load balancer do?", options: ["Distributes requests across servers", "Writes application tests", "Compresses image files"], answer: 0 },
  { prompt: "What is caching used for?", options: ["Keeping reusable data for faster access", "Deleting every old request", "Changing a domain name"], answer: 0 },
  { prompt: "What is a Docker container?", options: ["An isolated package for running an application", "A database query", "An HTML heading"], answer: 0 },
  { prompt: "What does CI commonly automate?", options: ["Building and checking code changes", "Writing all product requirements", "Creating user passwords"], answer: 0 },
  { prompt: "What does CD commonly help automate?", options: ["Releasing software changes", "Designing database tables", "Compressing source code"], answer: 0 },
  { prompt: "What does a unit test usually check?", options: ["A small piece of code in isolation", "An entire organization", "A network cable"], answer: 0 },
  { prompt: "What does an integration test check?", options: ["How multiple parts work together", "One color in a logo", "A keyboard layout"], answer: 0 },
  { prompt: "What does an API test exercise?", options: ["An API request and its response", "A CSS hover color only", "A computer monitor"], answer: 0 },
  { prompt: "What is a React component?", options: ["A reusable piece of user interface", "A database password", "A network protocol"], answer: 0 },
  { prompt: "What is JSX?", options: ["A syntax for describing UI in JavaScript", "A SQL database", "A Git hosting service"], answer: 0 },
  { prompt: "What is React state?", options: ["Data that can change and update the UI", "A fixed image format", "A web address"], answer: 0 },
  { prompt: "What are React props?", options: ["Inputs passed to a component", "Rows stored in a database", "Operating system files"], answer: 0 },
  { prompt: "What is a React Hook?", options: ["A function for using React features in components", "A database index", "A type of HTML link"], answer: 0 },
  { prompt: "When does useEffect run?", options: ["To synchronize with external systems after rendering", "Only when a CSS file is saved", "Before JavaScript loads"], answer: 0 },
  { prompt: "What does TypeScript add to JavaScript?", options: ["Static type checking", "A database server", "A browser engine"], answer: 0 },
  { prompt: "What is a Python list?", options: ["An ordered collection of values", "A network address", "A CSS rule"], answer: 0 },
  { prompt: "What does a Python dictionary store?", options: ["Key-value pairs", "Only image pixels", "Rows without labels"], answer: 0 },
  { prompt: "Which SQL command adds new rows?", options: ["INSERT", "SELECT", "DROP"], answer: 0 },
  { prompt: "Which SQL command changes existing rows?", options: ["UPDATE", "CREATE", "SHOW"], answer: 0 },
  { prompt: "Which SQL command removes rows?", options: ["DELETE", "SELECT", "ALTER"], answer: 0 },
  { prompt: "Which SQL clause sorts query results?", options: ["ORDER BY", "WHERE", "VALUES"], answer: 0 },
  { prompt: "What does a SQL JOIN do?", options: ["Combines related rows from tables", "Changes a web page theme", "Creates a network route"], answer: 0 },
  { prompt: "Which SQL function counts rows?", options: ["COUNT()", "ROUND()", "LOWER()"], answer: 0 },
  { prompt: "What does GROUP BY do?", options: ["Groups rows for aggregate calculations", "Renames a database", "Encrypts a password"], answer: 0 },
  { prompt: "Why normalize a relational database?", options: ["Reduce unnecessary duplication and update problems", "Make all tables images", "Remove every relationship"], answer: 0 },
  { prompt: "What does NoSQL commonly describe?", options: ["Non-relational database systems", "A type of HTML tag", "A programming loop"], answer: 0 },
  { prompt: "What does MongoDB primarily store?", options: ["Documents", "CSS selectors", "Network packets only"], answer: 0 },
  { prompt: "What does a file extension usually indicate?", options: ["The file type or format", "The file owner password", "The monitor size"], answer: 0 },
  { prompt: "What is UTF-8?", options: ["A character encoding", "A database query", "A JavaScript framework"], answer: 0 },
  { prompt: "Why use semantic HTML elements?", options: ["They describe the meaning of page content", "They automatically host a site", "They encrypt all traffic"], answer: 0 },
  { prompt: "What does a 301 HTTP status indicate?", options: ["A permanent redirect", "A successful creation", "A server crash"], answer: 0 },
];

const LUMI_QUESTIONS: LumiQuestion[] = LUMI_QUESTION_BANK.map((question, index) => {
  const correctAnswer = index % 3;
  const rotation = (correctAnswer - question.answer + 3) % 3;
  const options = question.options.map((_, optionIndex) => question.options[(optionIndex - rotation + 3) % 3]!) as [string, string, string];
  return { ...question, options, answer: correctAnswer };
});

function GameCursorCompanion() {
  const companionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const companion = companionRef.current;
    if (!companion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const bounds = companion.getBoundingClientRect();
      const horizontal = Math.max(-1, Math.min(1, (event.clientX - (bounds.left + bounds.width / 2)) / (window.innerWidth / 2)));
      const vertical = Math.max(-1, Math.min(1, (event.clientY - (bounds.top + bounds.height / 2)) / (window.innerHeight / 2)));
      companion.style.setProperty('--head-x', `${horizontal * 4}px`);
      companion.style.setProperty('--head-y', `${vertical * 3}px`);
      companion.style.setProperty('--head-yaw', `${horizontal * 17}deg`);
      companion.style.setProperty('--head-pitch', `${-vertical * 11}deg`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div ref={companionRef} className="game-cursor-companion" aria-hidden="true">
      <span className="game-cursor-companion__aura" />
      <svg className="game-cursor-companion__sprite" viewBox="0 0 64 80" shapeRendering="crispEdges">
        <ellipse cx="32" cy="74" rx="17" ry="4" fill="rgba(0,0,0,.36)" />
        <path d="M12 38h11v19H12zm29 0h11v19H41z" fill="#167c91" />
        <path d="M15 38h7v15h-7zm29 0h7v15h-7z" fill="#58d5e5" />
        <path d="M19 49h12v17H19zm14 0h12v17H33z" fill="#15314a" />
        <path d="M17 62h14v8H14v-4zm16 0h14l3 4v4H33z" fill="#102132" />
        <path d="M11 31h10v17H11zm32 0h10v17H43z" fill="#edb88b" />
        <path d="M17 29h30v24H17z" fill="#1c8c9d" />
        <path d="M21 32h22v18H21z" fill="#246c83" />
        <path d="M26 34h12v8H26z" fill="#ffd166" />
        <g className="game-cursor-companion__head">
          <path d="M22 13h4V9h5V6h12v3h5v5h3v10h-5v-5h-4v-3h-4v4H28v-3h-4v8h-4v-9h2z" fill="#171d2a" />
          <path d="M20 19h4v-4h4v5h5v-3h8v4h4v-3h4v15h-4v5H23v-5h-3z" fill="#d99d75" />
          <path d="M17 21h4v11h-4zm30 0h4v11h-4z" fill="#c88764" />
          <path d="M23 22h7v2h-7zm12 0h7v2h-7z" fill="#392a2b" />
          <path d="M24 25h5v3h-5zm13 0h5v3h-5z" fill="#f0d4b5" />
          <path d="M26 26h3v3h-3zm13 0h3v3h-3z" fill="#182638" />
          <path d="M31 29h4v4h-4z" fill="#c88764" />
          <path d="M28 33h4v-2h4v2h4v3h-4v2h-8v-2h-4v-3z" fill="#38272a" />
          <path d="M30 38h6v2h-6z" fill="#9a514d" />
        </g>
        <path d="M8 39h5v4H8zm43 1h7v4h-7z" fill="#ffd166" />
        <path d="M9 40h3v12H9zm45-2h3v12h-3z" fill="#e5eff4" />
      </svg>
      <span className="game-cursor-companion__spark">+</span>
    </div>
  );
}
function GameThemeDecorations() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completed, setCompleted] = useState(0);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const question = LUMI_QUESTIONS[questionIndex];
  const isCorrect = selected === question.answer;

  const tiltCard = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--card-tilt-x', `${-y * 12}deg`);
    event.currentTarget.style.setProperty('--card-tilt-y', `${x * 14}deg`);
    event.currentTarget.style.setProperty('--card-glow-x', `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty('--card-glow-y', `${(y + 0.5) * 100}%`);
  };

  const resetCardTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--card-tilt-x', '0deg');
    event.currentTarget.style.setProperty('--card-tilt-y', '0deg');
    event.currentTarget.style.setProperty('--card-glow-x', '50%');
    event.currentTarget.style.setProperty('--card-glow-y', '50%');
  };

  const answerQuestion = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    setCompleted((current) => current + 1);
    if (optionIndex === question.answer) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setXp((current) => current + (nextStreak % 5 === 0 ? 50 : 25));
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    setQuestionIndex((current) => (current + 1) % LUMI_QUESTIONS.length);
    setSelected(null);
    requestAnimationFrame(() => leftCardRef.current?.focus());
  };

  return (
    <div className="game-theme-decorations" role="group" aria-label="Lumi Adventures learning quest">
      <div ref={leftCardRef} tabIndex={-1} className="game-sidekick game-sidekick--left" onPointerMove={tiltCard} onPointerLeave={resetCardTilt}>
        <div className="game-sidekick__readout"><span className="game-sidekick__led" /> LEARNING QUEST <span>{xp} XP</span></div>
        <div
          className="lumi-quest__progress"
          role="progressbar"
          aria-label="Lesson question progress"
          aria-valuemin={0}
          aria-valuemax={LUMI_QUESTIONS.length}
          aria-valuenow={questionIndex + (selected === null ? 0 : 1)}
        >
          <span style={{ width: `${((questionIndex + (selected === null ? 0 : 1)) / LUMI_QUESTIONS.length) * 100}%` }} />
        </div>
        <div className="lumi-quest__counter">CHALLENGE {String(questionIndex + 1).padStart(2, '0')} / {String(LUMI_QUESTIONS.length).padStart(2, '0')}</div>
        <h2 className="lumi-quest__question">{question.prompt}</h2>
        <div className="lumi-quest__answers" role="group" aria-label="Choose your answer">
          {question.options.map((option, optionIndex) => {
            const isAnswer = selected !== null && optionIndex === question.answer;
            const isWrongChoice = selected === optionIndex && !isCorrect;
            return (
              <button
                key={option}
                type="button"
                className={`lumi-quest__answer${isAnswer ? ' is-correct' : ''}${isWrongChoice ? ' is-wrong' : ''}`}
                onClick={() => answerQuestion(optionIndex)}
                disabled={selected !== null}
              >
                <span>{String.fromCharCode(65 + optionIndex)}</span>{option}
              </button>
            );
          })}
        </div>
        {selected === null ? (
          <div className="lumi-quest__hint">PICK AN ANSWER TO EARN XP</div>
        ) : (
          <div className={`lumi-quest__feedback${isCorrect ? ' is-correct' : ' is-wrong'}`} aria-live="polite">
            <span>{isCorrect ? streak % 5 === 0 ? 'LEVEL UP! +50 XP' : 'NICE! +25 XP' : 'NOT QUITE - KEEP LEARNING'}</span>
            <button type="button" onClick={nextQuestion}>NEXT</button>
          </div>
        )}
      </div>

      <div ref={rightCardRef} className="game-sidekick game-sidekick--right" onPointerMove={tiltCard} onPointerLeave={resetCardTilt}>
        <div className="game-sidekick__readout">LUMI ADVENTURES <span className="game-sidekick__level">LV. {String(8 + Math.floor(xp / 150)).padStart(2, '0')}</span></div>
        <div className="game-sidekick__scene game-sidekick__scene--coin lumi-quest__mascot">
          <span className="game-sidekick__orbit" />
          <span className="game-sidekick__spark game-sidekick__spark--three">*</span>
          <span className="game-sidekick__spark game-sidekick__spark--four">+</span>
          <svg className="game-pixel-coin" viewBox="0 0 64 64" shapeRendering="crispEdges" aria-hidden="true">
            <path d="M25 4h14v5h8v7h6v8h5v16h-5v8h-6v7h-8v5H25v-5h-8v-7h-7v-8H5V24h5v-8h7V9h8z" fill="#102638" />
            <path d="M26 8h12v5h8v7h5v7h4v12h-4v8h-6v6h-8v4H27v-4h-8v-6h-6v-8h-4V27h4v-7h7v-7h6z" fill="#ffd166" />
            <path d="M28 14h8v4h6v7h4v14h-4v7h-6v4h-8v-4h-6v-7h-4V25h4v-7h6z" fill="#f1ad35" />
            <path d="M28 20h8v4h4v4h-4v-3h-8v3h-4v-5h4zm-4 20h4v4h8v-4h4v6h-6v4h-8v-4h-2z" fill="#fff0b7" />
            <path d="M30 27h5v13h-5zm-4 3h13v4H26z" fill="#9a6425" />
          </svg>
        </div>
        <div className="lumi-quest__stats">
          <div><span>XP EARNED</span><strong>{String(xp).padStart(3, '0')}</strong></div>
          <div><span>BEST STREAK</span><strong>{String(streak).padStart(2, '0')} <i>IN A ROW</i></strong></div>
        </div>
        <div
          className="lumi-quest__progress lumi-quest__progress--wide"
          role="progressbar"
          aria-label="Challenges completed"
          aria-valuemin={0}
          aria-valuemax={LUMI_QUESTIONS.length}
          aria-valuenow={Math.min(completed, LUMI_QUESTIONS.length)}
        >
          <span style={{ width: `${Math.min((completed / LUMI_QUESTIONS.length) * 100, 100)}%` }} />
        </div>
        <div className="game-sidekick__caption">LESSON PROGRESS <span>{Math.min(completed, LUMI_QUESTIONS.length)} / {LUMI_QUESTIONS.length}</span></div>
      </div>
    </div>
  );
}
function ModuleShell({
  title,
  actionLabel,
  actionHref,
  children,
  className,
}: ModuleShellProps) {
  return (
    <section className={cn("border-t border-border/70 pt-5", className)}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-[2rem] font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        {actionLabel && actionHref ? (
          <a
            href={actionHref}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
          >
            {actionLabel}
            <ChevronRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function TechStackSection() {
  return (
    <section className="border-t border-border/70 pt-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-sans text-[2.05rem] font-bold tracking-[-0.03em] text-foreground">
          Tech Stack
        </h2>
      </div>

      <div className="mt-7 space-y-7">
        {portfolioContent.techStack.map((group) => (
          <div key={group.title}>
            <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-foreground">
              {group.title}
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-x-9 gap-y-3 text-[1.02rem] font-medium leading-7 text-foreground">
              {group.items.map((item) => (
                <span key={`${group.title}-${item}`}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HeaderActionTile({
  action,
  onContactClick,
}: {
  action: HeaderAction;
  onContactClick: () => void;
}) {
  const Icon = action.icon;
  const baseClassName =
    "interactive-lift group inline-flex min-h-12 items-center gap-3 rounded-md border px-4 text-sm font-semibold shadow-[0_10px_24px_rgba(15,23,42,0.04)] hover:shadow-[var(--shadow-soft)]";

  if (action.action === "contact") {
    return (
      <button
        type="button"
        className={cn(
          baseClassName,
          "border-border bg-card text-foreground hover:border-foreground/10 hover:bg-muted/80",
        )}
        onClick={onContactClick}
      >
        <Icon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        <span>{action.label}</span>
      </button>
    );
  }

  return (
    <a
      href={action.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        baseClassName,
        action.variant === "primary"
          ? "border-black bg-black text-white hover:bg-black/92 dark:border-white dark:bg-white dark:text-black dark:hover:bg-white/92"
          : "border-border bg-card text-foreground hover:border-foreground/10 hover:bg-muted/80",
      )}
    >
      <Icon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span>{action.label}</span>
      {action.variant === "secondary" ? (
        <ChevronRight className="ml-1 size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </a>
  );
}

function ThemedProfileImage() {
  const { resolvedTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const canHover = useCanHover();
  const [isHovering, setIsHovering] = useState(false);
  const isDarkMode = resolvedTheme === "dark";
  const showHoverImage = isHovering;

  if (isDarkMode) {
    return (
      <motion.div
        className="interactive-lift relative h-[160px] w-[160px] overflow-hidden rounded-[18px] border border-border/70 bg-muted shadow-[var(--shadow-soft)] sm:h-[176px] sm:w-[176px]"
        animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.01 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.18 : 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={HOVER_PROFILE_IMAGE}
            alt={`${portfolioContent.name} portrait with shades`}
            fill
            priority
            className="object-cover"
            style={{ objectPosition: "center 12%" }}
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/8 via-transparent to-black/22" />
      </motion.div>
    );
  }

  return (
    <motion.button
      type="button"
      aria-label="Preview alternate portrait"
      aria-pressed={showHoverImage}
      className="interactive-lift relative h-[160px] w-[160px] overflow-hidden rounded-[18px] border border-border/70 bg-muted shadow-[var(--shadow-soft)] sm:h-[176px] sm:w-[176px]"
      onHoverStart={() => canHover && setIsHovering(true)}
      onHoverEnd={() => canHover && setIsHovering(false)}
      onFocus={() => setIsHovering(true)}
      onBlur={() => setIsHovering(false)}
      onClick={() => {
        if (!canHover) {
          setIsHovering((current) => !current);
        }
      }}
      animate={shouldReduceMotion ? { scale: 1 } : { scale: showHoverImage ? 1.02 : 1 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        animate={
          shouldReduceMotion
            ? { scale: 1, filter: "brightness(1)" }
            : {
                scale: showHoverImage ? 1.025 : 1,
                filter: showHoverImage ? "brightness(0.88) saturate(0.96)" : "brightness(1)",
              }
        }
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={DEFAULT_PROFILE_IMAGE}
          alt={`${portfolioContent.name} portrait`}
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "center 12%" }}
        />
      </motion.div>

      <AnimatePresence initial={false}>
        {showHoverImage ? (
        <motion.div
          key="hover-portrait"
          className="absolute inset-0"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02, y: -4 }}
          transition={{ duration: shouldReduceMotion ? 0.16 : 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={HOVER_PROFILE_IMAGE}
            alt={`${portfolioContent.name} portrait with shades`}
            fill
            priority
            className="object-cover"
            style={{ objectPosition: "center 12%" }}
          />
        </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: showHoverImage ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.16 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(4,12,24,0.08) 38%, rgba(4,12,24,0.26) 100%)",
        }}
      />

      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: showHoverImage ? 0.82 : 0.45 }}
        transition={{ duration: shouldReduceMotion ? 0.16 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/18 via-transparent to-black/8 dark:from-white/10 dark:to-black/24" />
      </motion.div>
    </motion.button>
  );
}

function UtilityItemRow({
  item,
  variant,
  onContactClick,
}: {
  item: UtilityItem;
  variant: UtilityCardData["variant"];
  onContactClick: () => void;
}) {
  const Icon = item.icon;
  const shouldShowValue = item.showValue !== false && Boolean(item.value);
  const shouldShowContactArrow =
    item.action === "contact" || Boolean(item.href && !item.href.startsWith("mailto:"));

  const renderWrapper = (className: string, content: ReactNode) => {
    if (item.action === "contact") {
      return (
        <button type="button" className={className} onClick={onContactClick}>
          {content}
        </button>
      );
    }

    if (item.href) {
      return (
        <a
          href={item.href}
          target={item.external || item.href.startsWith("http") ? "_blank" : undefined}
          rel={item.external || item.href.startsWith("http") ? "noreferrer" : undefined}
          className={className}
        >
          {content}
        </a>
      );
    }

    return <div className={className}>{content}</div>;
  };

  if (variant === "social-list") {
    return renderWrapper(
      "group flex min-h-[46px] w-full items-center gap-3 border border-border/45 bg-card px-4 py-3 text-left transition-colors duration-150 hover:bg-black/[0.015] dark:hover:bg-white/[0.03]",
      <>
        {Icon ? (
          <span className="flex size-5 shrink-0 items-center justify-center text-foreground/82">
            <Icon className="size-[1.05rem]" />
          </span>
        ) : null}
        <div className="min-w-0">
          <p className="truncate text-[0.95rem] font-semibold text-foreground">{item.label}</p>
        </div>
      </>,
    );
  }

  if (variant === "contact-list") {
    return renderWrapper(
      "group flex min-h-[68px] w-full items-start justify-between gap-3 border border-border/45 bg-card px-4 py-3 text-left transition-colors duration-150 hover:bg-black/[0.015] dark:hover:bg-white/[0.03]",
      <>
        <div className="flex min-w-0 flex-1 gap-3">
          {Icon ? (
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-foreground/78">
              <Icon className="size-[0.95rem]" />
            </span>
          ) : null}
          <div className="min-w-0">
            <p className="text-[0.78rem] font-medium text-foreground/78">
              {item.label}
            </p>
            {item.value ? (
              <p
                className={cn(
                  "mt-1 truncate text-[0.93rem] font-semibold leading-5",
                  item.valueEmphasis === "value" ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.value}
              </p>
            ) : null}
          </div>
        </div>
        {shouldShowContactArrow ? (
          <ChevronRight className="mt-2 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5" />
        ) : null}
      </>,
    );
  }

  return renderWrapper(
    "group flex w-full items-center justify-between gap-3 border border-border/45 bg-card px-4 py-4 text-left transition-colors duration-150 hover:bg-black/[0.015] dark:hover:bg-white/[0.03]",
    <>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {Icon ? (
          <span className="flex size-4 shrink-0 items-center justify-center text-foreground/78">
            <Icon className="size-4" />
          </span>
        ) : null}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground">{item.label}</p>
          {shouldShowValue ? <p className="mt-1 text-sm text-muted-foreground">{item.value}</p> : null}
        </div>
      </div>
      {item.action || item.href ? (
        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </>,
  );
}

function UtilityCardPanel({
  card,
  onContactClick,
}: {
  card: UtilityCardData;
  onContactClick: () => void;
}) {
  if (card.variant === "speaking-panel") {
    return (
      <section className="flex h-full flex-col">
        <div className="px-2 py-1">
          <h3 className="text-[0.98rem] font-semibold text-foreground">{card.title}</h3>
        </div>

        {card.description ? (
          <div className="mt-3 flex-1 border border-border/45 bg-card px-4 py-4 text-[0.93rem] leading-6 text-foreground/82">
            {card.description}
          </div>
        ) : null}

        {card.footerItem ? (
          <div className="mt-auto">
            {renderUtilityFooterRow(card.footerItem, onContactClick)}
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section className="flex h-full flex-col">
      <div className="px-2 py-1">
        <h3 className="text-[0.98rem] font-semibold text-foreground">{card.title}</h3>
      </div>

      {card.description ? (
        <div className="px-2 py-5 text-[0.93rem] leading-6 text-foreground/82">{card.description}</div>
      ) : null}

      {card.items?.length ? (
        <div className="mt-3 space-y-0">
          {card.items.map((item) => (
            <div key={`${card.title}-${item.label}`} className="-mt-px first:mt-0">
              <UtilityItemRow item={item} variant={card.variant} onContactClick={onContactClick} />
            </div>
          ))}
        </div>
      ) : null}

      {card.footerItem ? (
        <div className="mt-3">
          <UtilityItemRow item={card.footerItem} variant={card.variant} onContactClick={onContactClick} />
        </div>
      ) : null}
    </section>
  );
}

function renderUtilityFooterRow(item: UtilityItem, onContactClick: () => void) {
  const content = (
    <>
      <span className="text-sm font-medium text-foreground">{item.label}</span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  );

  if (item.action === "contact") {
    return (
      <button
        type="button"
        className="group flex min-h-[46px] w-full items-center justify-between gap-3 border border-border/45 bg-card px-4 py-3 text-left transition-colors duration-150 hover:bg-black/[0.015] dark:hover:bg-white/[0.03]"
        onClick={onContactClick}
      >
        {content}
      </button>
    );
  }

  if (item.href) {
    return (
      <a
        href={item.href}
        target={item.external || item.href.startsWith("http") ? "_blank" : undefined}
        rel={item.external || item.href.startsWith("http") ? "noreferrer" : undefined}
        className="group flex min-h-[46px] w-full items-center justify-between gap-3 border border-border/45 bg-card px-4 py-3 text-left transition-colors duration-150 hover:bg-black/[0.015] dark:hover:bg-white/[0.03]"
      >
        {content}
      </a>
    );
  }

  return <div className="flex min-h-[46px] items-center justify-between gap-3 border border-border/45 bg-card px-4 py-3">{content}</div>;
}

function AccessCardPanel() {
  const content = portfolioContent.accessCard;
  const canHover = useCanHover();
  const shouldReduceMotion = useReducedMotion();
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });

  const allowMotion = canHover && !shouldReduceMotion;

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!allowMotion || event.pointerType === "touch") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left;
    const offsetY = event.clientY - bounds.top;
    const percentX = offsetX / bounds.width;
    const percentY = offsetY / bounds.height;

    setRotation({
      x: (0.5 - percentY) * 8,
      y: (percentX - 0.5) * 10,
    });
    setGlowPosition({ x: percentX * 100, y: percentY * 100 });
    setIsHovering(true);
  };

  const resetCard = () => {
    setRotation({ x: 0, y: 0 });
    setGlowPosition({ x: 50, y: 50 });
    setIsHovering(false);
  };

  return (
    <div className="space-y-3">
      <motion.div
        className="card-hover-shimmer-parent"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetCard}
        onPointerEnter={() => allowMotion && setIsHovering(true)}
        animate={
          allowMotion
            ? {
                rotateX: rotation.x,
                rotateY: rotation.y,
                y: isHovering ? -4 : 0,
              }
            : { rotateX: 0, rotateY: 0, y: 0 }
        }
        transition={{ type: "spring", stiffness: 170, damping: 18, mass: 0.7 }}
        style={{ transformPerspective: 920, transformStyle: "preserve-3d" }}
      >
        <div className="card-border-shimmer rounded-[22px] bg-transparent p-px">
          <div className="relative overflow-hidden rounded-[21px] bg-[#1d1d1f] p-5 text-white shadow-[0_20px_48px_rgba(0,0,0,0.18)] dark:border dark:border-white/10">
            <motion.div
              className="pointer-events-none absolute inset-[-40%] blur-3xl"
              animate={
                allowMotion
                  ? {
                      opacity: isHovering ? 0.44 : 0,
                      x: `${glowPosition.x - 50}%`,
                      y: `${glowPosition.y - 50}%`,
                    }
                  : { opacity: 0, x: "0%", y: "0%" }
              }
              transition={{ duration: 0.28, ease: "easeOut" }}
              style={{
                background:
                  "radial-gradient(circle at center, rgba(124, 164, 255, 0.42), rgba(124, 164, 255, 0.08) 28%, transparent 62%)",
              }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex size-11 items-center justify-center rounded-md border border-white/12 bg-white/6">
                  <span className="font-mono text-2xl font-semibold">&gt;_</span>
                </div>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-white/45 uppercase">
                    {content.eyebrow}
                  </p>
                  <p className="mt-2 font-display text-[1.65rem] font-semibold leading-tight">
                    {content.title}
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-xs text-white/55">
                {content.qrLabel}
              </span>
            </div>

            <div className="relative mt-10 space-y-4">
              <div>
                <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-white/38 uppercase">
                  {content.memberLabel}
                </p>
                <p className="mt-2 text-sm leading-6 text-white/84">{content.memberValue}</p>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-end gap-4">
                <div>
                  <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-white/38 uppercase">
                    {content.footerLabel}
                  </p>
                  <p className="mt-2 text-sm text-white/84">{portfolioContent.name}</p>
                </div>

                <div className="grid size-12 grid-cols-4 gap-[2px] rounded-sm bg-white/8 p-1">
                  {Array.from({ length: 16 }).map((_, index) => (
                    <span
                      key={index}
                      className={cn(
                        "rounded-[1px] bg-white/18",
                        index % 3 === 0 && "bg-white/55",
                        index === 5 && "bg-white/72",
                        index === 10 && "bg-white/84",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="interactive-lift overflow-hidden rounded-md bg-gradient-to-r from-[#7c3aed] via-[#6d28d9] to-[#4f46e5] px-4 py-3 text-white shadow-[var(--shadow-soft)] hover:shadow-[0_20px_36px_rgba(79,70,229,0.26)]">
        <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-white/80 uppercase">
          {content.bannerTag}
        </p>
        <p className="mt-1 text-sm leading-6 text-white/95">{content.bannerText}</p>
      </div>
    </div>
  );
}

function RecommendationPanel() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const activeRecommendation = portfolioContent.recommendations[activeIndex];

  useEffect(() => {
    if (shouldReduceMotion || isPaused || portfolioContent.recommendations.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => {
        const nextIndex = (currentIndex + 1) % portfolioContent.recommendations.length;
        return nextIndex;
      });
      setProgressKey((current) => current + 1);
    }, RECOMMENDATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    setProgressKey((current) => current + 1);
  };

  const handleFocusChange = (event: ReactFocusEvent<HTMLDivElement>) => {
    if (event.type === "focus") {
      setIsPaused(true);
      return;
    }

    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  return (
    <ModuleShell title="Recommendations">
      <div
        className="space-y-5"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={handleFocusChange}
        onBlurCapture={handleFocusChange}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeIndex}-${progressKey}`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: shouldReduceMotion ? 0.16 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <div className="flex items-start gap-3 text-sm leading-8 text-foreground">
              <Quote className="mt-1 size-5 shrink-0 text-muted-foreground" />
              <p>{activeRecommendation.quote}</p>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-base font-semibold text-foreground">{activeRecommendation.name}</p>
              <p className="text-sm text-muted-foreground">{activeRecommendation.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2">
          {portfolioContent.recommendations.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${item.name}-${index}`}
                type="button"
                aria-label={`Show recommendation from ${item.name}`}
                aria-pressed={isActive}
                className={cn(
                  "relative h-2.5 overflow-hidden rounded-full bg-muted-foreground/16 transition-all duration-300",
                  isActive ? "w-14 bg-muted" : "w-7 hover:bg-muted-foreground/24",
                )}
                onClick={() => handleDotClick(index)}
              >
                <span
                  className={cn(
                    "absolute inset-0 rounded-full transition-colors duration-300",
                    isActive ? "bg-foreground/14" : "bg-transparent",
                  )}
                />
                {isActive ? (
                  <span
                    key={`${activeIndex}-${progressKey}`}
                    className="recommendation-progress absolute inset-0 rounded-full bg-foreground"
                    style={
                      {
                        "--progress-duration": `${RECOMMENDATION_INTERVAL_MS}ms`,
                        "--progress-play-state": isPaused ? "paused" : "running",
                      } as CSSProperties
                    }
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </ModuleShell>
  );
}

function GalleryCard({
  item,
  onClick,
  className,
  preload = false,
}: {
  item: GalleryItem;
  onClick: () => void;
  className?: string;
  preload?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative shrink-0 overflow-hidden rounded-[2px] border border-border/70 bg-card shadow-[0_10px_22px_rgba(15,23,42,0.03)]",
        className,
      )}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`View ${item.title} larger`}
        className="block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className="relative aspect-[1/1.03] overflow-hidden bg-muted">
          <Image
            src={item.imageSrc}
            alt={item.title}
            fill
            preload={preload}
            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 38vw, 172px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <span className="sr-only">{item.subtitle}</span>
      </button>
    </article>
  );
}

function GalleryPanel() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const node = trackRef.current;

    if (!node) {
      return;
    }

    const syncScrollState = () => {
      const maxScrollLeft = node.scrollWidth - node.clientWidth;

      setCanScrollPrev(node.scrollLeft > 4);
      setCanScrollNext(node.scrollLeft < maxScrollLeft - 4);
    };

    syncScrollState();

    const observer = new ResizeObserver(syncScrollState);
    observer.observe(node);
    node.addEventListener("scroll", syncScrollState, { passive: true });

    return () => {
      observer.disconnect();
      node.removeEventListener("scroll", syncScrollState);
    };
  }, []);

  const scrollGallery = (direction: "prev" | "next") => {
    const node = trackRef.current;

    if (!node) {
      return;
    }

    const distance = Math.max(node.clientWidth * 0.76, 220);

    node.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="awards-gallery">
      <Dialog open={selectedImage !== null} onOpenChange={(open) => !open && setSelectedImage(null)}>
        {selectedImage ? (
          <DialogContent className="max-h-[95vh] max-w-5xl overflow-y-auto p-4 sm:p-6">
            <div className="relative h-[min(70vh,700px)] w-full bg-muted/50">
              <Image
                src={selectedImage.imageSrc}
                alt={selectedImage.title}
                fill
                sizes="(max-width: 1024px) 90vw, 960px"
                className="object-contain"
              />
            </div>
            <DialogTitle className="mt-4 pr-8">{selectedImage.title}</DialogTitle>
            <DialogDescription>{selectedImage.subtitle}</DialogDescription>
          </DialogContent>
        ) : null}
      </Dialog>
      <ModuleShell title="Gallery" className="mt-7">
        <div className="relative border border-border/70 bg-card px-4 py-4 shadow-[0_10px_28px_rgba(15,23,42,0.035)] sm:px-5">
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden items-center sm:flex">
            <button
              type="button"
              aria-label="Scroll gallery left"
              className="pointer-events-auto inline-flex size-11 -translate-x-1/2 items-center justify-center border border-border/70 bg-card text-foreground shadow-[0_10px_24px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-foreground/14 hover:bg-muted disabled:cursor-not-allowed disabled:opacity-45"
              onClick={() => scrollGallery("prev")}
              disabled={!canScrollPrev}
            >
              <ChevronLeft className="size-5" />
            </button>
          </div>

          <div className="pointer-events-none absolute inset-y-0 right-0 hidden items-center sm:flex">
            <button
              type="button"
              aria-label="Scroll gallery right"
              className="pointer-events-auto inline-flex size-11 translate-x-1/2 items-center justify-center border border-border/70 bg-card text-foreground shadow-[0_10px_24px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-foreground/14 hover:bg-muted disabled:cursor-not-allowed disabled:opacity-45"
              onClick={() => scrollGallery("next")}
              disabled={!canScrollNext}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div
            ref={trackRef}
            className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth"
          >
            {portfolioContent.gallery.map((item, index) => (
              <GalleryCard
                key={item.title}
                item={item}
                onClick={() => setSelectedImage(item)}
                preload={index < 2}
                className="w-[78vw] min-w-0 snap-start sm:w-[40vw] lg:w-[172px] lg:min-w-[172px]"
              />
            ))}
          </div>
        </div>
      </ModuleShell>
    </section>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  if (!project.previewImage) return null;

  const image = (
    <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border/70 bg-background">
      <Image
        src={project.previewImage}
        alt={`${project.title} project preview`}
        fill
        sizes="(max-width: 1024px) 90vw, 600px"
        className="object-cover object-top transition-transform duration-300 group-hover/preview:scale-[1.015]"
      />
    </div>
  );

  return project.previewUrl ? (
    <a
      href={project.previewUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} live app`}
      className="group/preview block border-b border-border bg-muted/40 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
    >
      {image}
      <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-foreground group-hover/preview:text-primary">
        View live app <ChevronRight className="size-4" />
      </span>
    </a>
  ) : (
    <div className="group/preview border-b border-border bg-muted/40 p-3">{image}</div>
  );
}

function ProjectAccordionCard({
  project,
  isOpen,
  onToggle,
  alignHeight = false,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
  alignHeight?: boolean;
}) {
  const panelId = `project-panel-${project.title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <section className={cn(
      "interactive-lift overflow-hidden border border-border bg-card shadow-[0_10px_24px_rgba(15,23,42,0.03)] transition-colors duration-200 hover:border-foreground/10 hover:bg-muted/45 hover:shadow-[var(--shadow-soft)]",
      alignHeight && "flex h-full flex-col",
    )}>
      <ProjectPreview project={project} />
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={cn(
          "group flex w-full flex-col px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          alignHeight && "flex-1",
        )}
        onClick={onToggle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className={cn(
            "flex min-w-0 items-start",
            alignHeight ? "flex-col gap-1" : "justify-between gap-3",
          )}>
            <h3 className="font-display text-[1.55rem] font-semibold leading-tight tracking-tight text-foreground">
              {project.title}
            </h3>
            {project.lastUpdated ? (
              <span
                aria-label={`Last updated ${project.lastUpdated}`}
                className="mt-1 shrink-0 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                Updated {project.lastUpdated}
              </span>
            ) : null}
          </div>
          <ChevronDown
            className={cn(
              "mt-1 size-4 text-muted-foreground transition-transform duration-300 group-hover:text-foreground",
              alignHeight && "shrink-0",
              isOpen && "rotate-180 text-foreground",
            )}
          />
        </div>
        <p className={cn("mt-3 text-sm leading-7 text-foreground/85", alignHeight && "mb-auto")}>
          {project.description}
        </p>
        <span className="mt-4 inline-flex w-fit rounded-sm bg-muted px-3 py-1 font-mono text-sm text-foreground/88 transition-colors duration-200 group-hover:bg-background dark:group-hover:bg-background/80">
          {project.badge}
        </span>
        {project.publicAccess || project.demoAccounts?.length ? (
          <span className="mt-3 text-sm font-medium text-primary">
            {project.demoAccounts?.length ? "Open for vendor demo sign-in details" : "Open for teacher and student sign-in details"}
          </span>
        ) : null}
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border"
          >
            <div className="space-y-4 px-5 py-5">
              <div className="space-y-3 text-sm leading-7 text-foreground/82">
                {project.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </div>

              {project.demoAccounts?.length ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.demoAccounts.map((account) => (
                    <div key={account.label} className="rounded-md border border-border bg-muted/35 p-4 text-sm">
                      <a href={account.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-primary">
                        {account.label} <ChevronRight className="size-4" />
                      </a>
                      <p className="mt-3 text-muted-foreground">Email</p>
                      <p className="break-all font-mono text-foreground">{account.email}</p>
                      <p className="mt-2 text-muted-foreground">Password</p>
                      <p className="break-all font-mono text-foreground">{account.password}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {project.previewUrl && !project.previewImage ? (
                <a
                  href={project.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary"
                >
                  Open live project <ChevronRight className="size-4" />
                </a>
              ) : null}

              {project.publicAccess ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-border bg-muted/35 p-4 text-sm">
                    <a href={project.publicAccess.teacher.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-primary">
                      Teacher sign in <ChevronRight className="size-4" />
                    </a>
                    <p className="mt-3 text-muted-foreground">Email</p>
                    <p className="break-all font-mono text-foreground">{project.publicAccess.teacher.email}</p>
                    <p className="mt-2 text-muted-foreground">Password</p>
                    <p className="break-all font-mono text-foreground">{project.publicAccess.teacher.password}</p>
                  </div>
                  <div className="rounded-md border border-border bg-muted/35 p-4 text-sm">
                    <a href={project.publicAccess.student.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-primary">
                      Student sign in <ChevronRight className="size-4" />
                    </a>
                    <p className="mt-3 text-muted-foreground">Section code</p>
                    <p className="break-all font-mono text-foreground">{project.publicAccess.student.sectionCode}</p>
                    <p className="mt-2 text-muted-foreground">First name / Middle name / Last name</p>
                    <p className="font-mono text-foreground">{project.publicAccess.student.firstName} / {project.publicAccess.student.middleName} / {project.publicAccess.student.lastName}</p>
                  </div>
                </div>
              ) : null}

              {project.action ? (
                <Button asChild variant="secondary" className="min-w-[10rem]">
                  <a href={project.action.href} download>
                    {project.action.label}
                  </a>
                </Button>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function RecentProjectsSection({
  title = "Recent Projects",
  projects = portfolioContent.projects,
  widePreviews = true,
}: {
  title?: string;
  projects?: readonly Project[];
  widePreviews?: boolean;
}) {
  const [openProjectTitle, setOpenProjectTitle] = useState<string | null>(null);

  return (
    <ModuleShell title={title}>
      <div className={cn("grid gap-4 md:grid-cols-2", !widePreviews && openProjectTitle && "items-start")}>
        {projects.map((project, index) => {
          const isOpen = openProjectTitle === project.title;

          return (
            <Reveal key={project.title} delay={0.03 * index} className={widePreviews && project.previewImage ? "md:col-span-2" : undefined}>
              <ProjectAccordionCard
                project={project}
                isOpen={isOpen}
                alignHeight={!widePreviews}
                onToggle={() =>
                  setOpenProjectTitle((currentTitle) =>
                    currentTitle === project.title ? null : project.title,
                  )
                }
              />
            </Reveal>
          );
        })}
      </div>
    </ModuleShell>
  );
}

function RecentAchievementsSection() {
  const achievements: ExperienceItem[] = portfolioContent.experience.filter((item) => item.highlight);

  return (
    <ModuleShell title="Recent Achievements">
      <div className="space-y-2.5">
        {achievements.map((achievement, index) => (
          <Reveal key={`${achievement.title}-${achievement.year}`} delay={0.03 * index}>
            <div className="interactive-lift flex items-start justify-between gap-4 bg-secondary px-4 py-3 shadow-[0_8px_20px_rgba(15,23,42,0.02)] hover:bg-muted hover:shadow-[var(--shadow-soft)]">
              <div>
                <p className="text-base font-semibold text-foreground">{achievement.title}</p>
                <p className="text-sm text-muted-foreground">{achievement.organization}</p>
                {achievement.announcementUrl && (
                  <a
                    href={achievement.announcementUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Facebook announcement for ${achievement.title}`}
                    className="mt-2 inline-block text-sm font-medium text-foreground underline underline-offset-4"
                  >
                    View announcement on Facebook
                  </a>
                )}
              </div>
              <span className="pt-1 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                {achievement.year}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </ModuleShell>
  );
}

export function PortfolioPage() {
  const [contactOpen, setContactOpen] = useState(false);
  const badgeHrefIsExternal = portfolioContent.header.badge.href.startsWith("http");

  return (
    <div className="min-h-screen bg-background">
      <GameCursorCompanion />
      <GameThemeDecorations />
      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />

      <main className="mx-auto max-w-[980px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="relative">
          <div className="absolute top-0 right-0 flex items-center gap-2">
            <GameThemeToggle />
            <ThemeToggle className="border-border" />
          </div>

          <Reveal delay={0.04}>
            <header className="pt-14 pb-8 sm:pt-0 sm:pr-52">
              <div className="flex flex-col gap-6 border-b border-border/70 pb-8 sm:flex-row sm:items-start">
                <ThemedProfileImage />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h1 className="font-display text-[2.15rem] font-semibold tracking-tight text-foreground">
                        {portfolioContent.name}
                      </h1>
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary/12 text-primary">
                        <Trophy className="size-3.5" />
                      </span>
                    </div>

                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4" />
                      {portfolioContent.location}
                    </p>

                    <p className="pt-2 text-[1.15rem] text-foreground">
                      {portfolioContent.role}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {portfolioContent.header.actions.map((action) => (
                      <HeaderActionTile
                        key={action.label}
                        action={action}
                        onContactClick={() => setContactOpen(true)}
                      />
                    ))}

                    <a
                      href={portfolioContent.header.badge.href}
                      target={badgeHrefIsExternal ? "_blank" : undefined}
                      rel={badgeHrefIsExternal ? "noreferrer" : undefined}
                      className="interactive-lift group inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_14px_28px_rgba(37,99,235,0.2)] hover:bg-primary/92 hover:shadow-[0_18px_34px_rgba(37,99,235,0.24)] sm:ml-auto"
                    >
                      <Trophy className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      {portfolioContent.header.badge.label}
                    </a>
                  </div>
                </div>
              </div>
            </header>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px]">
            <div className="space-y-7">
              <Reveal delay={0.1}>
                <ModuleShell title="About">
                  <div className="space-y-7 text-[1.05rem] leading-9 text-foreground/92">
                    {portfolioContent.about.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </ModuleShell>
              </Reveal>

              <Reveal delay={0.16}>
                <TechStackSection />
              </Reveal>

              <Reveal delay={0.22}>
                <RecentProjectsSection />
                <RecentProjectsSection title="Commissions" projects={portfolioContent.commissionProjects} widePreviews={false} />
              </Reveal>

              <Reveal delay={0.28}>
                <RecentAchievementsSection />
              </Reveal>
            </div>

            <div className="space-y-7">
              <Reveal delay={0.18}>
                <AccessCardPanel />
              </Reveal>

              <Reveal delay={0.24}>
                <ModuleShell title="Experience">
                  <div className="relative ml-2 border-l border-border pl-5">
                    {portfolioContent.experience.map((item, index) => (
                      <Reveal key={`${item.title}-${item.year}`} delay={0.04 * index}>
                        <div className="relative pb-6 last:pb-0">
                          <span
                            className={cn(
                              "absolute top-1.5 -left-[1.7rem] size-3 rounded-none border border-border bg-background transition-colors duration-200",
                              item.active && "border-foreground bg-foreground",
                            )}
                          />
                          <div className="rounded-md px-1 py-1 transition-colors duration-200 hover:bg-muted/35">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="text-[1.05rem] font-semibold text-foreground">
                                  {item.title}
                                </p>
                                <p className="text-sm text-muted-foreground">{item.organization}</p>
                              </div>
                              <span className="pt-1 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                                {item.year}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </ModuleShell>
              </Reveal>

              <Reveal delay={0.3}>
                <RecommendationPanel />
              </Reveal>
            </div>
          </div>

          <div className="mt-7 grid gap-x-7 gap-y-6 border-t border-border/70 pt-7 md:grid-cols-2 xl:grid-cols-3">
            {portfolioContent.utilityCards.map((card, index) => (
              <Reveal key={card.title} delay={0.08 + index * 0.05}>
                <UtilityCardPanel card={card} onContactClick={() => setContactOpen(true)} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.16}>
            <GalleryPanel />
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-5 text-sm text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} {portfolioContent.name}</p>
              <button
                type="button"
                className="interactive-lift group inline-flex items-center gap-2 text-foreground hover:text-primary"
                onClick={() => setContactOpen(true)}
              >
                <Mail className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                Contact me
              </button>
            </div>
          </Reveal>
        </div>
      </main>
    </div>
  );
}
