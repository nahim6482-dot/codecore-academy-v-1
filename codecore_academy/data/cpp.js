window.COURSE_DATA = {
  "id": "cpp",
  "name": "C++",
  "labType": "quiz",
  "lessons": [
    {
      "id": "cpp-1",
      "level": "Beginner",
      "title": "Compilation & main()",
      "mentalModel": "C++ is compiled directly to native machine instructions. Every executable starts running at the function named `main()`.",
      "lines": [
        {
          "code": "#include <iostream>",
          "note": "Imports console input/output tools like std::cout."
        },
        {
          "code": "int main() {",
          "note": "Mandatory entry point; returns an int exit status."
        },
        {
          "code": "    std::cout << \"Hi\\n\";",
          "note": "Sends text to standard output."
        },
        {
          "code": "    return 0; }",
          "note": "0 signals the program finished without errors."
        }
      ],
      "misconceptionTitle": "What does return 0 mean?",
      "misconception": "0 means SUCCESS to the operating system; non-zero values indicate an error code.",
      "quiz": {
        "question": "What exit code tells the OS that a C++ program succeeded?",
        "options": [
          "1",
          "0",
          "-1"
        ],
        "answer": 1,
        "explain": "By convention on every major OS, exit code 0 means success."
      }
    },
    {
      "id": "cpp-2",
      "level": "Beginner",
      "title": "Value vs Reference (&)",
      "mentalModel": "Passing by value copies the data. Passing by reference (`&`) gives the function an alias to the original variable\u2014zero copy cost!",
      "lines": [
        {
          "code": "void bump(int& x) { x += 1; }",
          "note": "& means x IS the caller's variable, not a copy."
        },
        {
          "code": "int n = 5; bump(n);",
          "note": "n itself becomes 6."
        }
      ],
      "misconceptionTitle": "Is a reference the same as a pointer?",
      "misconception": "A reference cannot be null and cannot be reseated to another variable, making it safer than a raw pointer.",
      "quiz": {
        "question": "After `int n = 5; bump(n);` where `void bump(int& x) { x += 1; }`, what is `n`?",
        "options": [
          "5",
          "6",
          "Compile error"
        ],
        "answer": 1,
        "explain": "Because `x` is passed by reference (`int&`), modifying `x` modifies `n` directly."
      }
    },
    {
      "id": "cpp-3",
      "level": "Intermediate",
      "title": "Pointers & Memory Addresses",
      "mentalModel": "RAM is a giant street of numbered mailboxes. A pointer is simply a variable that stores another variable's mailbox address.",
      "lines": [
        {
          "code": "int v = 42;",
          "note": "Stores 42 in a mailbox."
        },
        {
          "code": "int* p = &v;",
          "note": "&v gets the address; p holds that address."
        },
        {
          "code": "int copy = *p;",
          "note": "*p dereferences the pointer to read 42."
        }
      ],
      "misconceptionTitle": "What happens if you dereference a nullptr?",
      "misconception": "Undefined behavior\u2014usually an immediate segmentation fault (crash).",
      "quiz": {
        "question": "If `int v = 10; int* p = &v;`, what does `*p` evaluate to?",
        "options": [
          "The memory address of v",
          "10",
          "0"
        ],
        "answer": 1,
        "explain": "The `*` operator dereferences the pointer to retrieve the value stored at that address."
      }
    },
    {
      "id": "cpp-4",
      "level": "Pro",
      "title": "RAII & Smart Pointers",
      "mentalModel": "Manual `new`/`delete` invites memory leaks. Modern C++ binds resource lifetime to scope using `std::unique_ptr`, which frees memory automatically when leaving the block.",
      "lines": [
        {
          "code": "#include <memory>",
          "note": "Brings in smart pointers."
        },
        {
          "code": "auto ptr = std::make_unique<int>(99);",
          "note": "Allocates 99 on the heap; automatically freed when ptr goes out of scope."
        }
      ],
      "misconceptionTitle": "Should beginners use raw new and delete?",
      "misconception": "Modern C++ recommends `std::make_unique` or standard containers like `std::vector` so memory frees itself safely.",
      "quiz": {
        "question": "When is memory owned by a `std::unique_ptr` freed?",
        "options": [
          "When the unique_ptr leaves scope",
          "Only when the PC reboots",
          "You must call free() manually"
        ],
        "answer": 0,
        "explain": "RAII automatically invokes the destructor to free memory when the smart pointer leaves scope."
      }
    }
  ]
};
