    const list = document.getElementById('list');
    const pagination = document.getElementById('pagination');
    const itemsPerPageSelect = document.getElementById('itemsPerPage');
    const overlay = document.getElementById('overlay');
    const userForm = document.getElementById('userForm');
    const formEmail = document.getElementById('formEmail');
    const formName = document.getElementById('formName');
    const formDate = document.getElementById('formDate');
    const formContact = document.getElementById('formContact');
    const closeBtn = document.getElementById('closeBtn');

    let itemsPerPage = parseInt(itemsPerPageSelect.value);
    let currentPage = 1;
    let data = [];

    // Fetch data
    Promise.all([
      fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json()),
      fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json()),
    ])
    .then(([posts, users]) => {
      const userMap = {};
      users.forEach(user => {
        userMap[user.id] = { username: user.username, email: user.email };
      });

      data = posts.map(post => ({
        username: userMap[post.userId]?.username || 'Unknown',
        email: userMap[post.userId]?.email || 'No Email',
      }));

      displayData();
      createPagination();
    })
    .catch(err => console.error('Error fetching data:', err));

    pagination.addEventListener('click', function (e) {
      if (e.target.tagName === 'SPAN') {
        const clickedPage = e.target.getAttribute('data-page');
        currentPage = parseInt(clickedPage);
        displayData();
        createPagination();
      }
    });

    itemsPerPageSelect.addEventListener('change', function (e) {
      itemsPerPage = parseInt(e.target.value);
      currentPage = 1;
      displayData();
      createPagination();
    });

    function displayData() {
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedData = data.slice(startIndex, endIndex);

      list.innerHTML = '';

      paginatedData.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
          ${item.username} - <span class="email" style="color:blue; cursor:pointer;">${item.email}</span>
        `;

        li.querySelector('.email').addEventListener('click', () => {
          formName.value = item.username;
          formEmail.value = item.email;
          formDate.value = '';
          formContact.value = '';
          overlay.style.display = 'block';
          userForm.style.display = 'block';
        });

        list.appendChild(li);

        setTimeout(() => {
          li.classList.add('fade-in');
        }, index * 100);
      });
    }

    function createPagination() {
      const totalPages = Math.ceil(data.length / itemsPerPage);
      pagination.innerHTML = '';

      for (let i = 1; i <= totalPages; i++) {
        const startIndex = (i - 1) * itemsPerPage;
        const firstUser = data[startIndex];
        const username = firstUser?.username || `User-${i}`;

        const pageLink = document.createElement('span');
        pageLink.textContent = username;
        pageLink.classList.add('pagination');
        pageLink.setAttribute('data-page', i);

        if (i === currentPage) {
          pageLink.classList.add('active');
        }

        pagination.appendChild(pageLink);
      }
    }

    closeBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
      userForm.style.display = 'none';
    });

    overlay.addEventListener('click', () => {
      overlay.style.display = 'none';
      userForm.style.display = 'none';
    });