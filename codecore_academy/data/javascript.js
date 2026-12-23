window.COURSE_DATA = {
  "id": "javascript",
  "name": "JavaScript",
  "labType": "js",
  "lessons": [
    {
      "id": "js-1",
      "level": "Beginner",
      "title": "Variables & References (const vs let)",
      "mentalModel": "Variables are labels attached to values in memory. const means the label cannot be reassigned to a new box; let allows reassignment.",
      "lines": [
        {
          "code": "const name = \"Rafi\";",
          "note": "Cannot reassign name = \"Other\" later."
        },
        {
          "code": "let score = 10;",
          "note": "Use let when a value needs to change over time."
        },
        {
          "code": "score += 5;",
          "note": "Reassigns score to 15."
        }
      ],
      "misconceptionTitle": "Does const freeze objects and arrays?",
      "misconception": "No. const only locks the variable label\u2014you can still push items into a const array or edit properties of a const object.",
      "starterCode": "const user = { name: 'Rafi' };\nuser.name = 'Amina';\nconsole.log('User:', user.name);\n\nlet score = 10;\nscore += 5;\nconsole.log('Score:', score);"
    },
    {
      "id": "js-2",
      "level": "Beginner",
      "title": "Functions & Scope",
      "mentalModel": "A function is a reusable machine: inputs go in (parameters), work happens in its private room (local scope), and a result comes out (return).",
      "lines": [
        {
          "code": "function add(a, b) {",
          "note": "Defines a machine that expects two inputs."
        },
        {
          "code": "  return a + b;",
          "note": "Hands the computed value back to the caller."
        },
        {
          "code": "}",
          "note": "Local variables inside stop existing when the function finishes."
        }
      ],
      "misconceptionTitle": "Is console.log the same as return?",
      "misconception": "No! console.log prints text for humans. return actually gives data back so other code can use it.",
      "starterCode": "function double(n) {\n  return n * 2;\n}\nconst result = double(7);\nconsole.log('Result:', result);"
    },
    {
      "id": "js-3",
      "level": "Intermediate",
      "title": "Arrays: map & filter",
      "mentalModel": "Instead of writing manual loops every time, think in pipelines: filter keeps items that pass a test; map transforms every item into a new shape.",
      "lines": [
        {
          "code": "const nums = [1, 2, 3, 4];",
          "note": "Original array stays untouched (immutable style)."
        },
        {
          "code": "const evens = nums.filter(n => n % 2 === 0);",
          "note": "Keeps only items where the test returns true."
        },
        {
          "code": "const doubled = evens.map(n => n * 2);",
          "note": "Produces [4, 8] without mutating nums."
        }
      ],
      "misconceptionTitle": "Do map() and filter() modify the original array?",
      "misconception": "No\u2014they always return a brand-new array, which helps avoid subtle side-effect bugs.",
      "starterCode": "const nums = [1, 2, 3, 4, 5, 6];\nconst result = nums.filter(n => n % 2 === 0).map(n => n * 10);\nconsole.log('Original:', nums);\nconsole.log('Pipeline:', result);"
    },
    {
      "id": "js-4",
      "level": "Pro",
      "title": "Closures & Asynchronous Thinking",
      "mentalModel": "A closure happens when an inner function remembers the variables from the outer function that created it, even after the outer function has finished running.",
      "lines": [
        {
          "code": "function makeCounter() {",
          "note": "Creates a private scope holding count."
        },
        {
          "code": "  let count = 0;",
          "note": "Cannot be touched directly from outside."
        },
        {
          "code": "  return () => ++count;",
          "note": "Carries a live backpack referencing count."
        }
      ],
      "misconceptionTitle": "Does a closure copy the variable value?",
      "misconception": "No\u2014it keeps a live reference to the variable itself, so each call updates the same private counter.",
      "starterCode": "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nconsole.log(next(), next(), next());"
    }
  ]
};
