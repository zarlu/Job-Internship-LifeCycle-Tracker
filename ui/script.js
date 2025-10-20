// ui/script.js
    let jobs = [];

    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const form = document.getElementById('add-job-form');
    const tbody = document.getElementById('jobs-tbody');
    const table = document.getElementById('jobs-table');
    const emptyState = document.getElementById('empty-state');
    const successMessage = document.getElementById('success-message');

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetPage = item.dataset.page;
        
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(targetPage).classList.add('active');
        
        
        if (targetPage === 'view-jobs') {
          renderJobs();
        }
      });
    });

    function renderJobs() {
      if (jobs.length === 0) {
        table.style.display = 'none';
        emptyState.style.display = 'block';
        return;
      }

      table.style.display = 'table';
      emptyState.style.display = 'none';

      tbody.innerHTML = jobs.map((job, index) => `
        <tr>
          <td><strong>${job.company}</strong></td>
          <td>${job.position}</td>
          <td><span class="status-badge status-${job.status}">${job.status}</span></td>
          <td>${job.dateAdded}</td>
          <td>
            <button class="btn-delete" onclick="deleteJob(${index})">Delete</button>
          </td>
        </tr>
      `).join('');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const newJob = {
        company: formData.get('company'),
        position: formData.get('position'),
        status: formData.get('status'),
        dateAdded: new Date().toLocaleDateString()
      };

      jobs.push(newJob);
      form.reset();
      
      // Show success message
      successMessage.classList.add('show');
      setTimeout(() => {
        successMessage.classList.remove('show');
      }, 3000);
    });

    // Delete job
    function deleteJob(index) {
      if (confirm('Are you sure you want to delete this job?')) {
        jobs.splice(index, 1);
        renderJobs();
      }
    }

    // Initialize
    renderJobs();