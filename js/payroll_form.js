window.addEventListener('DOMContentLoaded', (event) => {
  // Name Validation listener
  const name = document.querySelector('#name');
  const textError = document.querySelector('.text-error');
  name.addEventListener('input', function() {
    if (name.value.length === 0) {
      textError.textContent = "";
      name.parentElement.classList.remove('invalid');
      return;
    }
    try {
      (new EmployeePayrollData()).name = name.value;
      textError.textContent = "";
      name.parentElement.classList.remove('invalid');
    } catch (e) {
      textError.textContent = e;
      name.parentElement.classList.add('invalid');
    }
  });

  // Salary Range display listener
  const salary = document.querySelector('#salary');
  const output = document.querySelector('.salary-output');
  output.textContent = salary.value;
  salary.addEventListener('input', function() {
    output.textContent = salary.value;
  });

  // Date Validation listener
  const day = document.querySelector('#day');
  const month = document.querySelector('#month');
  const year = document.querySelector('#year');
  const dateError = document.querySelector('.date-error');

  const handleDateChange = () => {
    // If any date fields are unselected, don't show validation errors yet
    if (!day.value || !month.value || !year.value) {
      return;
    }
    
    // Construct date string (e.g. "1 Jan 2026")
    const dateStr = `${day.value} ${month.value} ${year.value}`;
    const parsedDate = new Date(Date.parse(dateStr));
    const now = new Date();
    
    // Perform checking
    try {
      if (parsedDate > now) {
        throw 'Start Date cannot be a Future Date!';
      }
      const diffTime = Math.abs(now - parsedDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 30) {
        throw 'Start Date is beyond 30 Days!';
      }
      dateError.textContent = "";
      day.parentElement.classList.remove('invalid');
    } catch (e) {
      dateError.textContent = e;
      day.parentElement.classList.add('invalid');
    }
  };

  day.addEventListener('change', handleDateChange);
  month.addEventListener('change', handleDateChange);
  year.addEventListener('change', handleDateChange);
});
