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

// UC-3/UC-4 Save logic
const save = () => {
  try {
    let employeePayrollData = createEmployeePayroll();
    createAndUpdateStorage(employeePayrollData);
  } catch (e) {
    alert("Validation failed: " + e);
  }
}

function createAndUpdateStorage(employeePayrollData) {
  let employeePayrollList = JSON.parse(localStorage.getItem("EmployeePayrollList"));

  if (employeePayrollList !== null) {
    employeePayrollList.push(employeePayrollData);
  } else {
    employeePayrollList = [employeePayrollData];
  }

  alert("Saved to Local Storage successfully!\nTotal Employees in Storage: " + employeePayrollList.length + "\nList: " + JSON.stringify(employeePayrollList));
  localStorage.setItem("EmployeePayrollList", JSON.stringify(employeePayrollList));
}


const createEmployeePayroll = () => {
  let employeePayrollData = new EmployeePayrollData();
  employeePayrollData.id = new Date().getTime();

  try {
    employeePayrollData.name = getInputValueById('#name');
  } catch (e) {
    setTextValue('.text-error', e);
    throw e;
  }

  employeePayrollData.profilePic = getSelectedValues('[name=profile]').pop();
  employeePayrollData.gender = getSelectedValues('[name=gender]').pop();
  employeePayrollData.department = getSelectedValues('[name=department]');
  employeePayrollData.salary = getInputValueById('#salary');
  employeePayrollData.note = getInputValueById('#notes');

  let date = getInputValueById('#day') + " " + getInputValueById('#month') + " " + getInputValueById('#year');
  try {
    employeePayrollData.startDate = new Date(Date.parse(date));
    setTextValue('.date-error', "");
  } catch (e) {
    setTextValue('.date-error', e);
    throw e;
  }

  return employeePayrollData;
}

const getSelectedValues = (propertyValue) => {
  let allItems = document.querySelectorAll(propertyValue);
  let selItems = [];
  allItems.forEach(item => {
    if(item.checked) selItems.push(item.value);
  });
  return selItems;
}

const getInputValueById = (id) => {
  let value = document.querySelector(id).value;
  return value;
}

const setTextValue = (id, value) => {
  const element = document.querySelector(id);
  element.textContent = value;
}

// UC-5 Reset Form logic
const resetForm = () => {
  setValue('#name', '');
  unsetSelectedValues('[name=profile]');
  unsetSelectedValues('[name=gender]');
  unsetSelectedValues('[name=department]');
  setValue('#salary', '400000');
  setTextValue('.salary-output', '400000');
  setValue('#notes', '');
  setValue('#day', '');
  setValue('#month', '');
  setValue('#year', '');
  
  // Clear error messages
  setTextValue('.text-error', '');
  setTextValue('.date-error', '');
  
  // Clear validation styles
  const nameInput = document.querySelector('#name');
  if (nameInput) nameInput.parentElement.classList.remove('invalid');
  
  const dayInput = document.querySelector('#day');
  if (dayInput) dayInput.parentElement.classList.remove('invalid');
}

const unsetSelectedValues = (propertyValue) => {
  let allItems = document.querySelectorAll(propertyValue);
  allItems.forEach(item => {
    item.checked = false;
  });
}

const setValue = (id, value) => {
  const element = document.querySelector(id);
  if (element) element.value = value;
}


