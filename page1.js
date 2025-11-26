let data = [];

fetch('data.json')
  .then(response => response.json())
  .then(jsonData => {
    data = jsonData;
    populateCategoryFilter(data);
    renderTable(data);
  })
  .catch(error => console.error('Error fetching data:', error));

function populateCategoryFilter(data) {
  const categoryFilter = document.querySelector('#categoryFilter');
  const categories = [...new Set(data.map(item => item.category))];

  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  categoryFilter.addEventListener('change', () => {
    const selectedCategory = categoryFilter.value;
    const filteredData = selectedCategory
      ? data.filter(item => item.category === selectedCategory)
      : data;
    renderTable(filteredData);
  });
}

function renderTable(data) {
  const tableBody = document.querySelector('#inventoryTable tbody');
  tableBody.innerHTML = ''; // Clear the table

  data.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>₹${item.price}</td>
      <td>${item.unit}</td>
      <td>${item.description}</td>
      <td>${item.quantity}</td>
    `;
    tableBody.appendChild(row);
  });
}

const sortButton = document.querySelector('#sortButton');
sortButton.addEventListener('click', () => {
  const sortedData = [...data].sort((a, b) => a.price - b.price);
  renderTable(sortedData);
});