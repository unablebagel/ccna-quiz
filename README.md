# CCNA Quiz Practice

A static quiz app for CCNA 2 (SRWE) and CCNA 3 (ENSA) practice questions. Open `index.html`, or use the GitHub Pages site.

To refresh the questions from the workbooks (needs `pip install openpyxl`):

    python tools/build_questions.py "<ENSA workbook>.xlsx" "<SRWE workbook>.xlsx" questions.js

Hand-added questions, such as the Redundant Networks Exam, live in `extra.js`, with their diagrams in `images/`. When you change a file, raise its `?v=` number in `index.html` so browsers fetch the new copy.
