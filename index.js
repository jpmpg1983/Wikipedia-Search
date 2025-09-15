const searchBox = document.getElementById("search-box");
const resultsContainer = document.getElementById("results");
let debounceTimer;

searchBox.addEventListener("input", () => {
  const query = searchBox.value.trim();

  clearTimeout(debounceTimer);

  if (query === "") {
    resultsContainer.innerHTML = "";
    return;
  }

  debounceTimer = setTimeout(() => {
    fetch(
      `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(
        query
      )}&limit=10&namespace=0&format=json&origin=*`
    )
      .then((res) => res.json())
      .then((data) => {
        const [searchTerm, titles, descriptions, links] = data;
        resultsContainer.innerHTML = "";

        if (titles.length === 0) {
          resultsContainer.innerHTML = `<p>No results found for "${searchTerm}".</p>`;
          return;
        }

        for (let i = 0; i < titles.length; i++) {
          const result = document.createElement("div");
          result.className = "result";
          result.innerHTML = `
                <a href="${links[i]}" target="_blank" class="text-white text-decoration-none fw-semibold bg-black p-2 rounded-3">${titles[i]}</a>
                <p>${descriptions[i]}</p>
              `;
          resultsContainer.appendChild(result);
        }
      })
      .catch((err) => {
        resultsContainer.innerHTML =
          "<p>Something went wrong. Please try again later.</p>";
        console.error(err);
      });
  }, 300); // Debounce time in milliseconds
});
