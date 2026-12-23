window.COURSE_DATA = {
  "id": "html",
  "name": "HTML",
  "labType": "html",
  "lessons": [
    {
      "id": "html-1",
      "level": "Beginner",
      "title": "The Document Skeleton",
      "mentalModel": "Think of HTML as the frame and rooms of a house. The browser reads it top-to-bottom to build a tree of elements (the DOM). <head> holds instructions for the browser; <body> holds what the user sees.",
      "lines": [
        {
          "code": "<!DOCTYPE html>",
          "note": "Tells the browser to use modern standards mode instead of old quirks mode."
        },
        {
          "code": "<html lang=\"en\">",
          "note": "Root element wrapping the whole page. lang helps screen readers and search engines."
        },
        {
          "code": "<head><title>My Page</title></head>",
          "note": "Metadata zone: page title, character encoding, and stylesheets live here."
        },
        {
          "code": "<body><h1>Hello!</h1></body>",
          "note": "Everything visible on the screen goes inside <body>."
        }
      ],
      "misconceptionTitle": "Why not skip <!DOCTYPE html>?",
      "misconception": "Without it, browsers fall back to 1990s quirks mode where CSS box widths and layouts behave inconsistently.",
      "starterCode": "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello World</h1>\n  <p>Edit me and press Run Preview.</p>\n</body>\n</html>"
    },
    {
      "id": "html-2",
      "level": "Beginner",
      "title": "Semantic Tags vs Div Soup",
      "mentalModel": "A <div> only says 'here is a box'. Semantic tags like <header>, <nav>, <main>, and <footer> describe what the box means so browsers, search engines, and assistive tools understand your structure.",
      "lines": [
        {
          "code": "<header><h1>Notes App</h1></header>",
          "note": "Introductory bar or title area of a page or section."
        },
        {
          "code": "<main>",
          "note": "Marks the single primary content area of the document."
        },
        {
          "code": "  <article><h2>Day 1</h2><p>Learned semantics.</p></article>",
          "note": "Self-contained piece of content that makes sense on its own."
        },
        {
          "code": "</main>",
          "note": "Closes the main landmark cleanly."
        }
      ],
      "misconceptionTitle": "Do semantic tags change how the page looks?",
      "misconception": "Not by themselves\u2014they look like plain boxes. Their real power is meaning, accessibility, and cleaner CSS targeting.",
      "starterCode": "<header><h2>My Blog</h2></header>\n<main>\n  <article>\n    <h3>Why Semantics Matter</h3>\n    <p>Meaning beats generic div boxes.</p>\n  </article>\n</main>\n<footer><small>2026</small></footer>"
    },
    {
      "id": "html-3",
      "level": "Intermediate",
      "title": "Forms & Accessible Labels",
      "mentalModel": "Forms collect structured data using name/value pairs. Pairing <label for=\"id\"> with an <input id=\"id\"> binds the text to the control both visually and for keyboards/screen readers.",
      "lines": [
        {
          "code": "<form>",
          "note": "Groups inputs so they can be validated and submitted together."
        },
        {
          "code": "  <label for=\"user\">Username</label>",
          "note": "Clicking this label automatically focuses the matching input."
        },
        {
          "code": "  <input id=\"user\" name=\"user\" required>",
          "note": "name is the key sent on submit; required blocks empty submission."
        },
        {
          "code": "  <button type=\"submit\">Save</button></form>",
          "note": "Triggers form validation and submission."
        }
      ],
      "misconceptionTitle": "Why not just use placeholder instead of label?",
      "misconception": "Placeholders vanish the moment you start typing, forcing users to remember what the field asked for.",
      "starterCode": "<form onsubmit=\"event.preventDefault(); alert('Submitted!')\">\n  <label for=\"email\">Email: </label>\n  <input id=\"email\" type=\"email\" required placeholder=\"you@example.com\">\n  <button type=\"submit\">Join</button>\n</form>"
    },
    {
      "id": "html-4",
      "level": "Pro",
      "title": "Deferred Scripts & Responsive Images",
      "mentalModel": "Browsers parse HTML line by line. Loading heavy scripts or un-sized images carelessly stalls rendering or makes text jump around as the page loads.",
      "lines": [
        {
          "code": "<script src=\"app.js\" defer><\/script>",
          "note": "Downloads in parallel without blocking HTML parsing; runs in order after the DOM is ready."
        },
        {
          "code": "<img src=\"hero.jpg\" width=\"800\" height=\"450\"",
          "note": "Giving width and height lets the browser reserve the exact aspect ratio before the image arrives."
        },
        {
          "code": "     loading=\"lazy\" alt=\"Mountain sunrise\">",
          "note": "Defers off-screen downloads and describes the image if it fails to load."
        }
      ],
      "misconceptionTitle": "Why not put all scripts at the top of <head> without defer?",
      "misconception": "The browser pauses drawing the entire page until those scripts finish downloading and running, causing a blank screen.",
      "starterCode": "<h3>Reserved Image Space Demo</h3>\n<div style=\"width:220px;height:110px;background:#dce4f5;display:grid;place-items:center;border-radius:8px;\">800x450 aspect reserved</div>\n<p>No layout shift when content loads below it.</p>"
    }
  ]
};
