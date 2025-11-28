!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Records Pagination</title>
  <style>
    body {
      font-family: sans-serif;
      margin: 30px;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      padding: 6px 0;
      border-bottom: 1px solid #ccc;
    }
    button {
      padding: 6px 12px;
      margin: 10px 5px 0 0;
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  </style>
</head>
<body>

  <h2>Student List</h2>

  <ul id="studentList"></ul>

  <button id="prevBtn">Previous</button>
  <button id="nextBtn">Next</button>

  <p>Page: <span id="pageNumber">1</span></p>

  <script>
    // Sample student records
    const students = [];
    for (let i = 1; i <= 95; i++) {
      students.push('Student ' + i);
    }

    const perPage = 10;
    let currentPage = 1;

    const listElement = document.getElementById('studentList');
    const pageElement = document.getElementById('pageNumber');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    function showPage(page) {
      // Clear current list
      listElement.innerHTML = '';

      // Calculate start and end index
      const start = (page - 1) * perPage;
      const end = start + perPage;

      // Display students for this page
      const pageStudents = students.slice(start, end);
      pageStudents.forEach(student => {
        const li = document.createElement('li');
        li.textContent = student;
        listElement.appendChild(li);
      });

      // Update page number
      pageElement.textContent = page;

      // Disable buttons if needed
      prevBtn.disabled = page === 1;
      nextBtn.disabled = end >= students.length;
    }

    // Button events
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentPage * perPage < students.length) {
        currentPage++;
        showPage(currentPage);
      }
    });

    // Show first page on load
    showPage(currentPage);
  </script>

</body>
</html>
