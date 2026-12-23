window.COURSE_DATA = {
  "id": "python",
  "name": "Python",
  "labType": "quiz",
  "lessons": [
    {
      "id": "py-1",
      "level": "Beginner",
      "title": "Indentation Is Structure",
      "mentalModel": "Python uses whitespace instead of curly braces {} to group code blocks. Whatever lines are indented under an if, for, or def belong to that block.",
      "lines": [
        {
          "code": "score = 80",
          "note": "No type keyword or semicolon needed\u2014Python infers int."
        },
        {
          "code": "if score >= 50:",
          "note": "The colon : signals an indented block starts next."
        },
        {
          "code": "    print(\"Pass\")",
          "note": "4 spaces put this line inside the if block."
        }
      ],
      "misconceptionTitle": "Why avoid mixing tabs and spaces?",
      "misconception": "Python 3 raises a TabError because tabs and spaces can look aligned while representing different indentation levels.",
      "quiz": {
        "question": "What does `score = 30; if score >= 50: print('Pass')` followed by unindented `print('Done')` print?",
        "options": [
          "Pass then Done",
          "Only Done",
          "Nothing"
        ],
        "answer": 1,
        "explain": "Because `print('Done')` is not indented, it runs regardless of the `if` condition."
      }
    },
    {
      "id": "py-2",
      "level": "Beginner",
      "title": "Lists & Dictionaries",
      "mentalModel": "Use a list [] when order matters (like a playlist). Use a dict {} when you want fast lookup by a meaningful key (like a phonebook).",
      "lines": [
        {
          "code": "scores = {\"html\": 90, \"py\": 95}",
          "note": "Dictionary maps unique keys to values."
        },
        {
          "code": "print(scores.get(\"css\", 0))",
          "note": ".get() safely returns 0 instead of crashing if \"css\" is missing."
        }
      ],
      "misconceptionTitle": "Why use .get(key) instead of dict[key]?",
      "misconception": "dict[key] raises a KeyError crash if the key doesn't exist; .get() lets you provide a safe fallback.",
      "quiz": {
        "question": "What does `{\"a\": 1}.get(\"b\", 99)` return?",
        "options": [
          "None",
          "KeyError",
          "99"
        ],
        "answer": 2,
        "explain": "The second argument to `.get()` is the fallback returned when the key is absent."
      }
    },
    {
      "id": "py-3",
      "level": "Intermediate",
      "title": "List Comprehensions",
      "mentalModel": "A list comprehension reads like a compact sentence: '[what you want] for [item] in [source] if [condition]'. It replaces 4 lines of loop boilerplate with 1 readable line.",
      "lines": [
        {
          "code": "nums = [1, 2, 3, 4]",
          "note": "Input list."
        },
        {
          "code": "evens = [n * 2 for n in nums if n % 2 == 0]",
          "note": "Filters even numbers and doubles each one into a new list."
        }
      ],
      "misconceptionTitle": "Should every loop become a comprehension?",
      "misconception": "No\u2014if the logic is complex or nested deeply, a normal for-loop is much easier for humans to read.",
      "quiz": {
        "question": "What is `[x + 1 for x in [10, 20, 30]]`?",
        "options": [
          "[11, 21, 31]",
          "[10, 20, 30, 1]",
          "60"
        ],
        "answer": 0,
        "explain": "Each item in the list is incremented by 1 and collected into a new list."
      }
    },
    {
      "id": "py-4",
      "level": "Pro",
      "title": "Context Managers (with open)",
      "mentalModel": "Files and network sockets are finite resources. The `with` statement guarantees cleanup (closing the file) automatically, even if an error crashes halfway through.",
      "lines": [
        {
          "code": "with open(\"notes.md\", \"r\", encoding=\"utf-8\") as f:",
          "note": "Opens the file safely with UTF-8 encoding."
        },
        {
          "code": "    text = f.read()",
          "note": "File closes automatically the moment this block exits."
        }
      ],
      "misconceptionTitle": "Why not just call f.close() at the end?",
      "misconception": "If an exception happens before f.close(), the file stays locked open until the program terminates.",
      "quiz": {
        "question": "When is `f` closed in a `with open(...) as f:` block?",
        "options": [
          "Only when the program exits",
          "Immediately when leaving the indented block",
          "Never automatically"
        ],
        "answer": 1,
        "explain": "Python calls the context manager's `__exit__` method as soon as the `with` block finishes\u2014even on errors."
      }
    }
  ]
};
