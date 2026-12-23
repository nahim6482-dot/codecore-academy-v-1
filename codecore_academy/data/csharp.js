window.COURSE_DATA = {
  "id": "csharp",
  "name": "C#",
  "labType": "quiz",
  "lessons": [
    {
      "id": "cs-1",
      "level": "Beginner",
      "title": "Strong Static Types",
      "mentalModel": "In C#, every variable's box shape is checked BEFORE your program runs. The compiler catches type mistakes early so they don't blow up for users.",
      "lines": [
        {
          "code": "int hp = 100;",
          "note": "Whole number stored directly as a value type."
        },
        {
          "code": "string hero = \"Nova\";",
          "note": "Text enclosed in double quotes."
        },
        {
          "code": "var speed = 4.5;",
          "note": "var is still strictly typed\u2014the compiler infers double."
        }
      ],
      "misconceptionTitle": "Does var make C# dynamically typed like JS?",
      "misconception": "No! Once the compiler infers double for speed, you can never assign a string to it.",
      "quiz": {
        "question": "In `var count = 10;`, what happens if the next line is `count = \"ten\";`?",
        "options": [
          "count becomes a string",
          "Compile-time error",
          "count becomes 0"
        ],
        "answer": 1,
        "explain": "`var` locks the variable to `int` at compile time."
      }
    },
    {
      "id": "cs-2",
      "level": "Beginner",
      "title": "Classes & Properties",
      "mentalModel": "A class is a blueprint; an object is a real thing built from it. Properties (`{ get; set; }`) guard access to an object's internal data.",
      "lines": [
        {
          "code": "class Player {",
          "note": "Blueprint definition."
        },
        {
          "code": "    public string Name { get; set; }",
          "note": "Auto-property exposing read/write access safely."
        },
        {
          "code": "}",
          "note": "You can add validation inside get/set later without breaking callers."
        }
      ],
      "misconceptionTitle": "Why use properties instead of public fields?",
      "misconception": "Properties let you later add rules (like blocking negative health) without changing any code that uses the class.",
      "quiz": {
        "question": "What does `{ get; private set; }` mean on a property?",
        "options": [
          "Anyone can read it, only the class can modify it",
          "Nobody can read it",
          "It is deleted after reading"
        ],
        "answer": 0,
        "explain": "Public getter allows reading; private setter prevents outside code from overwriting it."
      }
    },
    {
      "id": "cs-3",
      "level": "Intermediate",
      "title": "LINQ Queries",
      "mentalModel": "LINQ brings SQL-like pipelines directly into C#. You chain Where (filter) and Select (transform) with full type checking.",
      "lines": [
        {
          "code": "var big = nums.Where(n => n > 5).ToList();",
          "note": "Filters items > 5 and materializes the result into a List."
        }
      ],
      "misconceptionTitle": "Does Where() run immediately?",
      "misconception": "No\u2014LINQ uses deferred execution. It only runs when you loop over it or call .ToList() / .ToArray().",
      "quiz": {
        "question": "Which method forces a LINQ query to execute and store results in a List?",
        "options": [
          ".Where()",
          ".ToList()",
          ".Select()"
        ],
        "answer": 1,
        "explain": "`.ToList()` materializes the lazy query immediately."
      }
    },
    {
      "id": "cs-4",
      "level": "Pro",
      "title": "async / await Without Blocking",
      "mentalModel": "async/await lets your app pause a slow I/O task (like a download) and free up the thread to keep the UI responsive until the result arrives.",
      "lines": [
        {
          "code": "async Task<string> FetchAsync() {",
          "note": "Returns a Task representing future string data."
        },
        {
          "code": "    return await client.GetStringAsync(url);",
          "note": "Yields control until the download finishes."
        }
      ],
      "misconceptionTitle": "Does async automatically create new CPU threads?",
      "misconception": "No\u2014for I/O operations it simply waits without tying up a thread at all.",
      "quiz": {
        "question": "What does `await` do when a network call isn't finished yet?",
        "options": [
          "Freezes the whole app",
          "Yields control so other work can run",
          "Cancels the request"
        ],
        "answer": 1,
        "explain": "`await` suspends only the current method while keeping the thread free."
      }
    }
  ]
};
