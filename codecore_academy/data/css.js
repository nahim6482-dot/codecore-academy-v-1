window.COURSE_DATA = {
  "id": "css",
  "name": "CSS",
  "labType": "css",
  "lessons": [
    {
      "id": "css-1",
      "level": "Beginner",
      "title": "The Box Model",
      "mentalModel": "Every HTML element is a nested rectangle: content in the center, padding around it, a border around the padding, and margin pushing other elements away.",
      "lines": [
        {
          "code": "* { box-sizing: border-box; }",
          "note": "Makes width include padding and border so sizes behave predictably."
        },
        {
          "code": ".card { width: 220px; padding: 16px; }",
          "note": "Total rendered width stays 220px thanks to border-box."
        },
        {
          "code": ".card { border: 2px solid #2563eb; margin: 12px; }",
          "note": "Border draws the frame; margin creates outer breathing room."
        }
      ],
      "misconceptionTitle": "Why did my 200px box become 240px wide?",
      "misconception": "In default content-box mode, padding and borders are added ON TOP of the declared width.",
      "starterCode": "<style>\n* { box-sizing: border-box; }\n.box { width: 220px; padding: 16px; border: 3px solid #2563eb; background: #eff6ff; font-family: sans-serif; }\n</style>\n<div class=\"box\">I stay exactly 220px wide!</div>"
    },
    {
      "id": "css-2",
      "level": "Beginner",
      "title": "Flexbox One-Axis Layout",
      "mentalModel": "Flexbox aligns items along ONE direction at a time (a row or a column). justify-content moves items along the main axis; align-items moves them across the cross axis.",
      "lines": [
        {
          "code": ".row { display: flex; gap: 10px; }",
          "note": "Turns children into flex items placed side-by-side with consistent spacing."
        },
        {
          "code": ".row { justify-content: space-between; }",
          "note": "Pushes first and last items to the edges with equal gaps between."
        },
        {
          "code": ".row { align-items: center; }",
          "note": "Vertically centers items inside the row."
        }
      ],
      "misconceptionTitle": "Why use gap instead of margins on every child?",
      "misconception": "gap only adds space BETWEEN items, never leaving extra awkward margin on the outer edges.",
      "starterCode": "<style>\n.bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: #1e293b; color: #fff; padding: 12px; border-radius: 8px; font-family: sans-serif; }\n</style>\n<div class=\"bar\"><strong>Logo</strong><span>Home</span><span>Docs</span></div>"
    },
    {
      "id": "css-3",
      "level": "Intermediate",
      "title": "CSS Grid Two-Axis Layout",
      "mentalModel": "When you need both rows AND columns to align together (like cards or dashboards), use Grid. You define the tracks on the parent and items snap into them.",
      "lines": [
        {
          "code": ".grid { display: grid; gap: 12px; }",
          "note": "Activates a two-dimensional grid container."
        },
        {
          "code": "grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));",
          "note": "Automatically wraps cards into as many columns as fit cleanly without media queries."
        }
      ],
      "misconceptionTitle": "Does Grid replace Flexbox?",
      "misconception": "No\u2014use Grid for the outer page/card layout and Flexbox inside individual bars, buttons, and items.",
      "starterCode": "<style>\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 8px; font-family: sans-serif; }\n.tile { background: #2563eb; color: white; padding: 16px; border-radius: 8px; text-align: center; }\n</style>\n<div class=\"grid\"><div class=\"tile\">1</div><div class=\"tile\">2</div><div class=\"tile\">3</div><div class=\"tile\">4</div></div>"
    },
    {
      "id": "css-4",
      "level": "Pro",
      "title": "Custom Properties (Variables)",
      "mentalModel": "CSS variables let you name your design tokens once on :root and reuse them everywhere. Updating a single variable instantly re-themes the entire app.",
      "lines": [
        {
          "code": ":root { --accent: #2563eb; }",
          "note": "Defines a global CSS custom property available to the whole page."
        },
        {
          "code": ".btn { background: var(--accent); }",
          "note": "Reads the variable dynamically at runtime."
        }
      ],
      "misconceptionTitle": "Are CSS variables the same as Sass variables?",
      "misconception": "No\u2014CSS variables live in the browser at runtime, so JavaScript or dark-mode classes can swap them instantaneously.",
      "starterCode": "<style>\n:root { --accent: #10b981; }\n.pill { display:inline-block; background: var(--accent); color: white; padding: 8px 16px; border-radius: 99px; font-family: sans-serif; }\n</style>\n<span class=\"pill\">Theme Token Active</span>"
    }
  ]
};
