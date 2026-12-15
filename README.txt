LIBRARY DESK — DATA STRUCTURES LAB PROJECT
==========================================

A web-based Library Management System made with HTML, CSS, and vanilla JavaScript.
No server or database installation is required for the demo version.

HOW TO RUN
----------
1. Extract the project folder if you downloaded the ZIP file.
2. Open the folder.
3. Double-click index.html, or open index.html in Chrome, Edge, Firefox, or another modern browser.
4. The application saves records in the browser's localStorage.

FEATURES
--------
- Add and delete book records.
- Display all books and available copies.
- Search by book ID, title, or author.
- Sort the linked-list catalog by book ID or title.
- Issue books to students.
- Return books.
- Automatically give a returned copy to the next waiting student.
- Add students to a book's waiting queue when no copy is available.
- Undo the latest data changes.
- Automatically save data in the current browser.

DATA STRUCTURES USED
--------------------
1. Singly Linked List (BookLinkedList)
   Stores book records. Each node contains a book and a pointer to the next node.
   The program traverses the list to display, search, sort, and delete books.

2. Queue (Queue)
   Every book has its own waiting queue. enqueue() adds a student at the rear and
   dequeue() removes the student from the front. This follows FIFO:
   First In, First Out.

3. Stack (ActionStack)
   Stores a snapshot before each data-changing operation. Undo pops the most recent
   snapshot and restores it. This follows LIFO: Last In, First Out.

4. Linear Search
   The search() function traverses linked-list nodes one by one and compares the
   search text with each book's ID, title, and author.

5. Bubble Sort on Linked List
   sortBy() traverses the linked list and swaps node data to sort by ID or title.
   The node links themselves remain a linked list.

IMPORTANT NOTES FOR YOUR LAB DEMONSTRATION
------------------------------------------
- Demo starter records are included on first launch. You can delete them or add your own.
- To demonstrate QUEUE: choose "Introduction to Algorithms" (BK-104), which starts
  with zero available copies, and issue it to two different student names. Both names
  should appear in the waiting queue in the order they were entered.
- To demonstrate FIFO end-to-end: choose "Clean Code" (BK-103), which starts with one
  available copy. Issue it to Student A, then issue it to Students B and C. B and C
  enter the queue. Return Student A's loan; Student B should automatically receive
  the returned copy, while Student C remains at the front of the queue.
- To demonstrate STACK: add, issue, return, or delete a record, then click
  "Undo latest change". The newest change is undone first.
- To demonstrate LINKED LIST SEARCH: search for a book using its title, author,
  or ID, then explain that the code walks through each node.
- To demonstrate SORTING: change the "Sort by" selection between Book ID and Title.

LIMITATION
----------
This is a front-end academic demo. Data is stored only in the browser profile that
opened the app. It is not a multi-user online system and has no server-side login,
shared database, or remote synchronization. For deployment across several computers,
a backend and database would be needed.
