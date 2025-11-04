const API_URL = 'https://restcountries.com/v3.1/capital/';

const searchCountry = async () => {
  const capital = document.getElementById('capital-input').value.trim();
  const tableBody = document.getElementById('table-body');
  const message = document.getElementById('message');

  tableBody.innerHTML = '';
  message.textContent = '';

  if (capital === '') {
    message.textContent = 'Proszę wpisać nazwę stolicy.';
    return;
  }

  const url = `${API_URL}${capital}`

  try {

    const response = await fetch(url);
    const data = await response.json();

    
    if (!Array.isArray(data) || data.length === 0) {
      message.textContent = 'Nie znaleziono kraju o podanej stolicy.';
      return;
    }

    data.forEach(country => {
      
      const name = country.name.common || 'N/A';
      
      const capitalName = country.capital ? country.capital.join(', ') : 'N/A';
      const population = country.population ? country.population.toLocaleString() : 'N/A';
      const region = country.region || 'N/A';
      const subregion = country.subregion || 'N/A';

      const row = tableBody.insertRow();

      row.insertCell().textContent = name;
      row.insertCell().textContent = capitalName;
      row.insertCell().textContent = population;
      row.insertCell().textContent = region;
      row.insertCell().textContent = subregion;
    });

  } catch (e) {
    console.error(e);
    message.textContent = 'Wystąpił błąd podczas pobierania danych. Spróbuj ponownie później.';
  }
}

document.getElementById('search-button').addEventListener('click', searchCountry);
