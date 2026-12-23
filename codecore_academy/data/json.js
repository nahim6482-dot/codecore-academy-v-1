window.COURSE_DATA = {
  "id": "json",
  "name": "JSON",
  "labType": "json",
  "lessons": [
    {
      "id": "json-1",
      "level": "Beginner",
      "title": "JSON Is Data, Not Code",
      "mentalModel": "JSON is a universal shipping box for data. It only supports 6 types: strings, numbers, booleans, null, arrays [], and objects {}. No functions or comments.",
      "lines": [
        {
          "code": "{",
          "note": "Objects wrap key/value pairs in curly braces."
        },
        {
          "code": "  \"name\": \"CodeCore\",",
          "note": "Keys MUST be wrapped in double quotes."
        },
        {
          "code": "  \"lessons\": 28,",
          "note": "Numbers are written bare without quotes."
        },
        {
          "code": "  \"offline\": true",
          "note": "Booleans are lowercase true or false."
        }
      ],
      "misconceptionTitle": "Why do single quotes break JSON?",
      "misconception": "JavaScript allows single quotes, but the strict JSON spec only allows double quotes so every language parses it identically.",
      "starterCode": "{\n  \"name\": \"CodeCore\",\n  \"lessons\": 28,\n  \"offline\": true\n}"
    },
    {
      "id": "json-2",
      "level": "Beginner",
      "title": "Nested Objects & Arrays",
      "mentalModel": "Real apps represent trees of data by placing arrays inside objects and objects inside arrays.",
      "lines": [
        {
          "code": "\"tracks\": [",
          "note": "Array holds an ordered list of items."
        },
        {
          "code": "  { \"id\": \"html\", \"done\": true },",
          "note": "Comma separates items."
        },
        {
          "code": "  { \"id\": \"python\", \"done\": false }",
          "note": "NO trailing comma on the last item!"
        }
      ],
      "misconceptionTitle": "What is the #1 JSON syntax error?",
      "misconception": "Trailing commas after the last item in an object or array\u2014JSON strictly forbids them.",
      "starterCode": "{\n  \"tracks\": [\n    { \"id\": \"html\", \"done\": true },\n    { \"id\": \"python\", \"done\": false }\n  ]\n}"
    },
    {
      "id": "json-3",
      "level": "Intermediate",
      "title": "Serialization & Parsing",
      "mentalModel": "Objects live in RAM; files and networks only carry text. stringify() flattens an object into JSON text; parse() rebuilds the object from text.",
      "lines": [
        {
          "code": "{\"savedAt\": \"2026-12-23\", \"score\": 95}",
          "note": "Dates become plain strings in JSON because JSON has no Date type."
        },
        {
          "code": "{\"empty\": null}",
          "note": "Use null to represent an intentionally empty value."
        }
      ],
      "misconceptionTitle": "Can JSON store undefined or functions?",
      "misconception": "No\u2014JSON.stringify silently drops functions and undefined object properties.",
      "starterCode": "{\n  \"savedAt\": \"2026-12-23\",\n  \"score\": 95,\n  \"empty\": null\n}"
    },
    {
      "id": "json-4",
      "level": "Pro",
      "title": "Designing Clean Schemas",
      "mentalModel": "Good JSON schemas use consistent naming (e.g. camelCase), predictable types (never mix number and string for the same field), and an explicit schema version.",
      "lines": [
        {
          "code": "\"version\": 2,",
          "note": "Lets your app upgrade old saved files cleanly."
        },
        {
          "code": "\"tags\": [\"beginner\", \"web\"]",
          "note": "Always keep the same type inside a list."
        }
      ],
      "misconceptionTitle": "Should IDs always be numbers?",
      "misconception": "If an ID has leading zeros (like \"007\") or UUIDs, store it as a string so math never corrupts it.",
      "starterCode": "{\n  \"version\": 2,\n  \"id\": \"007-alpha\",\n  \"tags\": [\"beginner\", \"web\"]\n}"
    }
  ]
};
