const questions = [
    // REACT - EASY
    {
        id: 1,
        category: "React",
        difficulty: "Easy",
        question: "What is React?",
        options: [
            "JavaScript Library",
            "Database",
            "Programming Language",
            "Operating System"
        ],
        answer: "JavaScript Library",
        explanation: "React is a JavaScript library used to build user interfaces."
    },
    {
        id: 2,
        category: "React",
        difficulty: "Easy",
        question: "Which company developed React?",
        options: [
            "Google",
            "Facebook (Meta)",
            "Microsoft",
            "Amazon"
        ],
        answer: "Facebook (Meta)",
        explanation: "React was originally developed at Facebook, which is now known as Meta."
    },

    // REACT - MEDIUM
    {
        id: 3,
        category: "React",
        difficulty: "Medium",
        question: "Which hook is used to manage state?",
        options: [
            "useEffect",
            "useState",
            "useRef",
            "useMemo"
        ],
        answer: "useState",
        explanation: "The useState hook adds state to functional components and provides a setter to update it."
    },
    {
        id: 4,
        category: "React",
        difficulty: "Medium",
        question: "What is used to pass data to child components?",
        options: [
            "Hooks",
            "Props",
            "Events",
            "Router"
        ],
        answer: "Props",
        explanation: "Props are read-only values passed from a parent component to a child component."
    },

    // REACT - HARD
    {
        id: 5,
        category: "React",
        difficulty: "Hard",
        question: "Which hook can cache a calculated value?",
        options: [
            "useState",
            "useEffect",
            "useMemo",
            "useContext"
        ],
        answer: "useMemo",
        explanation: "useMemo caches the result of a calculation and recomputes it when its dependencies change."
    },
    {
        id: 6,
        category: "React",
        difficulty: "Hard",
        question: "What does React use to efficiently update the UI?",
        options: [
            "Virtual DOM",
            "SQL",
            "Local Storage",
            "Browser API"
        ],
        answer: "Virtual DOM",
        explanation: "React uses the Virtual DOM to compare UI changes and update the necessary parts of the real DOM."
    },

    // REACT - EASY
    {
        id: 25,
        category: "React",
        difficulty: "Easy",
        question: "Which method is used to render a React component?",
        options: [
            "ReactDOM.createRoot()",
            "renderHTML()",
            "createComponent()",
            "display()"
        ],
        answer: "ReactDOM.createRoot()",
        explanation: "ReactDOM.createRoot() creates a React root attached to a DOM container so the app can be rendered there."
    },
    {
        id: 26,
        category: "React",
        difficulty: "Easy",
        question: "What is JSX?",
        options: [
            "JavaScript XML",
            "Java Syntax Extension",
            "JSON XML",
            "JavaScript Extra"
        ],
        answer: "JavaScript XML",
        explanation: "JSX is a syntax extension for JavaScript that lets developers write HTML-like markup in JavaScript."
    },
    {
        id: 27,
        category: "React",
        difficulty: "Easy",
        question: "Which hook is used to manage state in a functional component?",
        options: [
            "useEffect",
            "useState",
            "useRef",
            "useMemo"
        ],
        answer: "useState",
        explanation: "The useState hook lets a functional component store and update state."
    },
    {
        id: 28,
        category: "React",
        difficulty: "Easy",
        question: "What is the purpose of props in React?",
        options: [
            "To pass data between components",
            "To style components",
            "To create database tables",
            "To handle API requests only"
        ],
        answer: "To pass data between components",
        explanation: "Props allow a parent component to pass data and callbacks to a child component."
    },
    {
        id: 29,
        category: "React",
        difficulty: "Easy",
        question: "Which attribute is used to provide a unique identity to list items in React?",
        options: [
            "id",
            "key",
            "class",
            "index"
        ],
        answer: "key",
        explanation: "React uses the key prop to identify list items between renders and help reconcile changes efficiently."
    },

    // REACT - MEDIUM
    {
        id: 30,
        category: "React",
        difficulty: "Medium",
        question: "What is the purpose of useEffect?",
        options: [
            "To manage side effects",
            "To create components",
            "To style elements",
            "To define routes"
        ],
        answer: "To manage side effects",
        explanation: "useEffect is used to synchronize a component with external systems, such as subscriptions, timers, or browser APIs."
    },
    {
        id: 31,
        category: "React",
        difficulty: "Medium",
        question: "What does lifting state up mean in React?",
        options: [
            "Moving shared state to a common parent component",
            "Moving state into CSS",
            "Deleting component state",
            "Moving state to HTML"
        ],
        answer: "Moving shared state to a common parent component",
        explanation: "Lifting state up means moving shared state into the closest common parent so multiple child components can use it."
    },
    {
        id: 32,
        category: "React",
        difficulty: "Medium",
        question: "Which hook is used to access context values?",
        options: [
            "useState",
            "useContext",
            "useMemo",
            "useRef"
        ],
        answer: "useContext",
        explanation: "useContext reads and subscribes to a context value provided by a matching context provider."
    },
    {
        id: 33,
        category: "React",
        difficulty: "Medium",
        question: "What does the dependency array in useEffect control?",
        options: [
            "When the effect runs",
            "Component styling",
            "The number of props",
            "The component name"
        ],
        answer: "When the effect runs",
        explanation: "The dependency array determines when an effect is re-run: after every render if omitted, after mount when empty, or when listed dependencies change."
    },
    {
        id: 34,
        category: "React",
        difficulty: "Medium",
        question: "Which hook helps memoize a calculated value?",
        options: [
            "useEffect",
            "useMemo",
            "useContext",
            "useState"
        ],
        answer: "useMemo",
        explanation: "useMemo caches a calculated value between renders until one of its dependencies changes."
    },

    // REACT - HARD
    {
        id: 35,
        category: "React",
        difficulty: "Hard",
        question: "What is the purpose of React.memo?",
        options: [
            "To memoize a component and avoid unnecessary re-renders",
            "To manage global state",
            "To fetch API data",
            "To create routes"
        ],
        answer: "To memoize a component and avoid unnecessary re-renders",
        explanation: "React.memo can skip re-rendering a component when its props have not changed according to its comparison."
    },
    {
        id: 36,
        category: "React",
        difficulty: "Hard",
        question: "What is the main purpose of useCallback?",
        options: [
            "To memoize a function",
            "To update the DOM directly",
            "To create a context",
            "To fetch data automatically"
        ],
        answer: "To memoize a function",
        explanation: "useCallback caches a function reference between renders until its dependencies change."
    },
    {
        id: 37,
        category: "React",
        difficulty: "Hard",
        question: "What is a controlled component in React?",
        options: [
            "A form element whose value is controlled by React state",
            "A component without props",
            "A component styled with CSS",
            "A component that cannot re-render"
        ],
        answer: "A form element whose value is controlled by React state",
        explanation: "A controlled form component gets its current value from React state, and changes are handled through an event handler."
    },
    {
        id: 38,
        category: "React",
        difficulty: "Hard",
        question: "What happens when a state update is scheduled in React?",
        options: [
            "React schedules a re-render",
            "The browser automatically reloads",
            "The component is permanently deleted",
            "The CSS file is reloaded"
        ],
        answer: "React schedules a re-render",
        explanation: "When React processes a state update, it schedules a render so the UI can reflect the new state."
    },    // JAVASCRIPT - EASY
    {
        id: 7,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which keyword declares a variable?",
        options: ["let", "style", "html", "return"],
        answer: "let",
        explanation: "The let keyword declares a block-scoped variable whose value can be reassigned."
    },
    {
        id: 8,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "===",
        explanation: "The strict equality operator (===) compares values without performing type conversion."
    },

    // JAVASCRIPT - MEDIUM
    {
        id: 9,
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which method creates a new array?",
        options: ["forEach()", "map()", "push()", "pop()"],
        answer: "map()",
        explanation: "map() runs a callback for each array element and returns a new array containing the callback results."
    },
    {
        id: 10,
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which keyword handles asynchronous functions?",
        options: ["async", "static", "switch", "class"],
        answer: "async",
        explanation: "The async keyword declares an asynchronous function, which always returns a Promise."
    },

    // JAVASCRIPT - HARD
    {
        id: 11,
        category: "JavaScript",
        difficulty: "Hard",
        question: "What does Promise.all() return?",
        options: [
            "An array of resolved values",
            "A single number",
            "A string",
            "A boolean"
        ],
        answer: "An array of resolved values",
        explanation: "Promise.all() fulfills with an array of results when all input promises fulfill; it rejects if one rejects."
    },
    {
        id: 12,
        category: "JavaScript",
        difficulty: "Hard",
        question: "Which method creates a shallow copy of an array?",
        options: ["slice()", "pop()", "shift()", "reverse()"],
        answer: "slice()",
        explanation: "slice() returns a shallow copy of a selected portion of an array without changing the original array."
    },

    // JAVASCRIPT - EASY
    {
        id: 39,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: "const",
        explanation: "const declares a block-scoped binding that cannot be reassigned after initialization."
    },
    {
        id: 40,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which method converts a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()",
        explanation: "JSON.parse() converts a valid JSON string into the corresponding JavaScript value, such as an object or array."
    },
    {
        id: 41,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which operator is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "===",
        explanation: "The === operator checks strict equality, comparing both value and type without coercion."
    },
    {
        id: 42,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which array method creates a new array by transforming each element?",
        options: ["filter()", "map()", "find()", "push()"],
        answer: "map()",
        explanation: "map() transforms each array element through a callback and returns the results in a new array."
    },
    {
        id: 43,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which function is used to print output in the browser console?",
        options: ["print()", "console.log()", "document.write()", "output()"],
        answer: "console.log()",
        explanation: "console.log() writes a message or value to the browser's developer console."
    },

    // JAVASCRIPT - MEDIUM
    {
        id: 44,
        category: "JavaScript",
        difficulty: "Medium",
        question: "What does the filter() method return?",
        options: ["A new array", "A single number", "A string", "An object"],
        answer: "A new array",
        explanation: "filter() returns a new array containing only the elements that pass the callback's test."
    },
    {
        id: 45,
        category: "JavaScript",
        difficulty: "Medium",
        question: "What is a Promise in JavaScript?",
        options: [
            "An object representing the eventual result of an asynchronous operation",
            "A loop",
            "A CSS property",
            "A variable declaration"
        ],
        answer: "An object representing the eventual result of an asynchronous operation",
        explanation: "A Promise represents the eventual completion or failure of an asynchronous operation and its resulting value."
    },
    {
        id: 46,
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which keyword is used to handle errors in a try block?",
        options: ["catch", "throw", "finally", "return"],
        answer: "catch",
        explanation: "catch handles an error thrown in the associated try block or a rejected promise in a try/await flow."
    },
    {
        id: 47,
        category: "JavaScript",
        difficulty: "Medium",
        question: "What does async make a function return?",
        options: ["A Promise", "An Array", "A String", "A Boolean"],
        answer: "A Promise",
        explanation: "An async function always returns a Promise, even when it returns a non-Promise value."
    },
    {
        id: 48,
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "shift()", "push()", "unshift()"],
        answer: "push()",
        explanation: "push() adds one or more elements to the end of an array and returns the array's new length."
    },

    // JAVASCRIPT - HARD
    {
        id: 49,
        category: "JavaScript",
        difficulty: "Hard",
        question: "What is a closure in JavaScript?",
        options: [
            "A function that remembers its lexical scope",
            "A method to close the browser",
            "A type of loop",
            "A CSS selector"
        ],
        answer: "A function that remembers its lexical scope",
        explanation: "A closure is a function together with access to variables from its surrounding lexical scope, even after that outer scope has finished."
    },
    {
        id: 50,
        category: "JavaScript",
        difficulty: "Hard",
        question: "What is the event loop responsible for?",
        options: [
            "Managing execution of asynchronous callbacks",
            "Creating HTML elements",
            "Styling web pages",
            "Declaring variables"
        ],
        answer: "Managing execution of asynchronous callbacks",
        explanation: "The event loop coordinates when queued callbacks and other asynchronous tasks can run after the current call stack is clear."
    },
    {
        id: 51,
        category: "JavaScript",
        difficulty: "Hard",
        question: "What is the result of typeof null in JavaScript?",
        options: ["null", "object", "undefined", "number"],
        answer: "object",
        explanation: "In JavaScript, typeof null returns the string 'object' due to a longstanding language quirk."
    },
    {
        id: 52,
        category: "JavaScript",
        difficulty: "Hard",
        question: "Which method creates a new array by flattening nested arrays?",
        options: ["flat()", "join()", "concat()", "slice()"],
        answer: "flat()",
        explanation: "flat() creates a new array with nested arrays flattened by the specified depth (one level by default)."
    },
    // HTML - EASY
    {
        id: 13,
        category: "HTML",
        difficulty: "Easy",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language",
        explanation: "HTML stands for Hyper Text Markup Language and is used to structure content on the web."
    },
    {
        id: 14,
        category: "HTML",
        difficulty: "Easy",
        question: "Which tag creates a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<span>"],
        answer: "<p>",
        explanation: "The p element represents a paragraph of text in HTML."
    },

    // HTML - MEDIUM
    {
        id: 15,
        category: "HTML",
        difficulty: "Medium",
        question: "Which attribute provides alternative text for an image?",
        options: ["src", "href", "alt", "title"],
        answer: "alt",
        explanation: "The alt attribute provides alternative text for an image, especially when the image cannot be displayed or for assistive technology."
    },
    {
        id: 16,
        category: "HTML",
        difficulty: "Medium",
        question: "Which tag is used to create a form?",
        options: ["<form>", "<input>", "<table>", "<section>"],
        answer: "<form>",
        explanation: "The form element groups controls used to collect and submit user input."
    },

    // HTML - HARD
    {
        id: 17,
        category: "HTML",
        difficulty: "Hard",
        question: "Which attribute connects a label to an input?",
        options: ["name", "for", "class", "value"],
        answer: "for",
        explanation: "The for attribute on a label matches the id of the form control it labels."
    },
    {
        id: 18,
        category: "HTML",
        difficulty: "Hard",
        question: "Which attribute can prevent form submission when invalid?",
        options: ["required", "placeholder", "target", "download"],
        answer: "required",
        explanation: "The required attribute makes a form control mandatory before the form can be submitted."
    },

    // HTML - EASY
    {
        id: 53,
        category: "HTML",
        difficulty: "Easy",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language",
        explanation: "HTML stands for Hyper Text Markup Language and provides the structure of web pages."
    },
    {
        id: 54,
        category: "HTML",
        difficulty: "Easy",
        question: "Which tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>",
        explanation: "The a (anchor) element creates a hyperlink, usually using its href attribute as the destination."
    },
    {
        id: 55,
        category: "HTML",
        difficulty: "Easy",
        question: "Which tag is used to display an image?",
        options: ["<image>", "<picture>", "<img>", "<src>"],
        answer: "<img>",
        explanation: "The img element embeds an image in an HTML document."
    },
    {
        id: 56,
        category: "HTML",
        difficulty: "Easy",
        question: "Which tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        answer: "<h1>",
        explanation: "The h1 element represents the highest-level heading in the usual HTML heading hierarchy."
    },
    {
        id: 57,
        category: "HTML",
        difficulty: "Easy",
        question: "Which attribute specifies an image source?",
        options: ["href", "src", "alt", "link"],
        answer: "src",
        explanation: "The src attribute specifies the URL or path of the image resource to display."
    },

    // HTML - MEDIUM
    {
        id: 58,
        category: "HTML",
        difficulty: "Medium",
        question: "Which HTML element is used to create a dropdown list?",
        options: ["<input>", "<select>", "<optionlist>", "<dropdown>"],
        answer: "<select>",
        explanation: "The select element creates a dropdown control, with option elements defining the available choices."
    },
    {
        id: 59,
        category: "HTML",
        difficulty: "Medium",
        question: "Which attribute provides alternative text for an image?",
        options: ["title", "src", "alt", "name"],
        answer: "alt",
        explanation: "The alt attribute supplies alternative text that describes an image's content or purpose."
    },
    {
        id: 60,
        category: "HTML",
        difficulty: "Medium",
        question: "Which semantic HTML element represents navigation links?",
        options: ["<section>", "<nav>", "<aside>", "<article>"],
        answer: "<nav>",
        explanation: "The nav element represents a section of a page containing navigation links."
    },
    {
        id: 61,
        category: "HTML",
        difficulty: "Medium",
        question: "Which input type is used to select an email address?",
        options: ["text", "mail", "email", "address"],
        answer: "email",
        explanation: "The email input type provides a field intended for an email address and enables relevant browser validation."
    },
    {
        id: 62,
        category: "HTML",
        difficulty: "Medium",
        question: "Which HTML element is used to play video?",
        options: ["<media>", "<movie>", "<video>", "<play>"],
        answer: "<video>",
        explanation: "The video element embeds video content and can provide playback controls with the controls attribute."
    },

    // HTML - HARD
    {
        id: 63,
        category: "HTML",
        difficulty: "Hard",
        question: "What is the purpose of the data-* attributes in HTML?",
        options: [
            "To store custom data on HTML elements",
            "To apply CSS styles",
            "To create database tables",
            "To import JavaScript files"
        ],
        answer: "To store custom data on HTML elements",
        explanation: "Custom data-* attributes store application-specific data on HTML elements and can be accessed through the DOM."
    },
    {
        id: 64,
        category: "HTML",
        difficulty: "Hard",
        question: "Which attribute helps prevent a form field from being submitted?",
        options: ["disabled", "required", "checked", "autofocus"],
        answer: "disabled",
        explanation: "A disabled form control is not interactive and is generally not submitted with the form."
    },
    {
        id: 65,
        category: "HTML",
        difficulty: "Hard",
        question: "Which element is used to provide a caption for a figure?",
        options: ["<caption>", "<figcaption>", "<legend>", "<label>"],
        answer: "<figcaption>",
        explanation: "The figcaption element provides a caption or description for the contents of its parent figure element."
    },
    {
        id: 66,
        category: "HTML",
        difficulty: "Hard",
        question: "Which attribute connects a label to a form input?",
        options: ["name", "for", "target", "value"],
        answer: "for",
        explanation: "The for attribute on a label associates it with the form control whose id matches the attribute value."
    },

    // CSS - EASY
    {
        id: 19,
        category: "CSS",
        difficulty: "Easy",
        question: "Which property changes text color?",
        options: ["background", "color", "font-size", "display"],
        answer: "color",
        explanation: "The color property sets the foreground color of an element's text."
    },
    {
        id: 20,
        category: "CSS",
        difficulty: "Easy",
        question: "Which property makes text bold?",
        options: [
            "font-weight",
            "font-style",
            "text-align",
            "line-height"
        ],
        answer: "font-weight",
        explanation: "The font-weight property controls how thick or bold text appears."
    },

    // CSS - MEDIUM
    {
        id: 21,
        category: "CSS",
        difficulty: "Medium",
        question: "Which layout system uses grid-template-columns?",
        options: ["Flexbox", "Grid", "Float", "Position"],
        answer: "Grid",
        explanation: "CSS Grid is a two-dimensional layout system that uses properties such as grid-template-columns to define columns."
    },
    {
        id: 22,
        category: "CSS",
        difficulty: "Medium",
        question: "Which property adds space inside an element?",
        options: ["margin", "padding", "border", "outline"],
        answer: "padding",
        explanation: "The padding property creates space between an element's content and its border."
    },

    // CSS - HARD
    {
        id: 23,
        category: "CSS",
        difficulty: "Hard",
        question: "Which CSS feature helps create responsive layouts?",
        options: [
            "Media Queries",
            "Text Decoration",
            "Box Shadow",
            "Font Family"
        ],
        answer: "Media Queries",
        explanation: "Media queries apply CSS rules conditionally based on viewport or device characteristics, helping create responsive layouts."
    },
    {
        id: 24,
        category: "CSS",
        difficulty: "Hard",
        question: "Which property controls stacking order?",
        options: ["display", "z-index", "overflow", "opacity"],
        answer: "z-index",
        explanation: "The z-index property controls the stacking order of positioned elements and certain flex or grid items."
    },
    // CSS - EASY
    {
        id: 67,
        category: "CSS",
        difficulty: "Easy",
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets",
        explanation: "CSS stands for Cascading Style Sheets and describes how HTML content should be presented."
    },
    {
        id: 68,
        category: "CSS",
        difficulty: "Easy",
        question: "Which property changes the text color?",
        options: ["background", "font-style", "color", "text-align"],
        answer: "color",
        explanation: "The color property sets the text's foreground color."
    },
    {
        id: 69,
        category: "CSS",
        difficulty: "Easy",
        question: "Which property changes the background color?",
        options: ["color", "background-color", "font-color", "bg"],
        answer: "background-color",
        explanation: "The background-color property sets the background color of an element."
    },
    {
        id: 70,
        category: "CSS",
        difficulty: "Easy",
        question: "Which symbol is used to select an element by ID?",
        options: [".", "#", "*", "&"],
        answer: "#",
        explanation: "The # symbol is used in a CSS selector to target an element by its id."
    },
    {
        id: 71,
        category: "CSS",
        difficulty: "Easy",
        question: "Which CSS property controls the size of text?",
        options: ["font-size", "text-size", "font-style", "size"],
        answer: "font-size",
        explanation: "The font-size property controls the size of text."
    },

    // CSS - MEDIUM
    {
        id: 72,
        category: "CSS",
        difficulty: "Medium",
        question: "Which CSS property creates space inside an element?",
        options: ["margin", "padding", "border", "gap"],
        answer: "padding",
        explanation: "Padding creates inner space between an element's content and its border."
    },
    {
        id: 73,
        category: "CSS",
        difficulty: "Medium",
        question: "Which CSS property creates space outside an element?",
        options: ["padding", "spacing", "margin", "outline"],
        answer: "margin",
        explanation: "Margin creates space outside an element's border, separating it from surrounding elements."
    },
    {
        id: 74,
        category: "CSS",
        difficulty: "Medium",
        question: "Which display property is used to create a flexible layout?",
        options: ["block", "inline", "flex", "none"],
        answer: "flex",
        explanation: "display: flex turns an element into a flex container and arranges its direct children using the Flexbox layout model."
    },
    {
        id: 75,
        category: "CSS",
        difficulty: "Medium",
        question: "Which property controls the stacking order of elements?",
        options: ["position", "z-index", "overflow", "display"],
        answer: "z-index",
        explanation: "The z-index property determines the stacking order of overlapping elements when stacking rules apply."
    },
    {
        id: 76,
        category: "CSS",
        difficulty: "Medium",
        question: "Which property rounds the corners of an element?",
        options: ["border-style", "border-radius", "border-width", "corner"],
        answer: "border-radius",
        explanation: "The border-radius property rounds the corners of an element's border box."
    },

    // CSS - HARD
    {
        id: 77,
        category: "CSS",
        difficulty: "Hard",
        question: "What is the purpose of CSS specificity?",
        options: [
            "To determine which CSS rule takes priority",
            "To control animation speed",
            "To create HTML elements",
            "To load external stylesheets"
        ],
        answer: "To determine which CSS rule takes priority",
        explanation: "CSS specificity is the weight of selectors used by the cascade to decide which competing rule takes priority."
    },
    {
        id: 78,
        category: "CSS",
        difficulty: "Hard",
        question: "Which CSS unit is relative to the root element's font size?",
        options: ["em", "rem", "px", "%"],
        answer: "rem",
        explanation: "The rem unit is relative to the font size of the root element, usually the html element."
    },
    {
        id: 79,
        category: "CSS",
        difficulty: "Hard",
        question: "Which CSS property defines the columns in a CSS Grid layout?",
        options: [
            "grid-template-columns",
            "grid-column",
            "grid-auto-flow",
            "column-count"
        ],
        answer: "grid-template-columns",
        explanation: "grid-template-columns defines the column tracks and their sizes in a CSS Grid container."
    },
    {
        id: 80,
        category: "CSS",
        difficulty: "Hard",
        question: "Which pseudo-class selects an element when the user hovers over it?",
        options: ["::before", ":active", ":hover", ":focus"],
        answer: ":hover",
        explanation: "The :hover pseudo-class matches an element while a pointing device is positioned over it."
    },
];


export default questions;
