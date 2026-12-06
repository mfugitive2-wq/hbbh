const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const frame = document.getElementById("browserFrame");
const message = document.getElementById("message");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const query = input.value.trim();
  if (!query) return;

  if (query.includes(".") && !query.includes(" ")) {
    let address = query;

    if (!address.startsWith("http://") &&
        !address.startsWith("https://")) {
      address = "https://" + address;
    }

    frame.src = address;
    message.textContent = "Opening " + address;
    return;
  }

  message.textContent = "Searching Wikipedia...";

  try {
    const response = await fetch(
      "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" +
      encodeURIComponent(query) +
      "&format=json&origin=*&srlimit=10"
    );

    const data = await response.json();
    const results = data.query.search;

    message.innerHTML = "";

    if (results.length === 0) {
      message.textContent = "No results found.";
      return;
    }

    results.forEach(result => {
      const item = document.createElement("div");
      const link = document.createElement("a");
      const description = document.createElement("p");

      link.textContent = result.title;
      link.href = "#";
      link.addEventListener("click", function(event) {
        event.preventDefault();
        frame.src = "https://en.wikipedia.org/wiki/" +
          encodeURIComponent(result.title.replace(/ /g, "_"));
      });

      description.textContent = result.snippet.replace(/<[^>]*>/g, "");

      item.appendChild(link);
      item.appendChild(description);
      message.appendChild(item);
    });

  } catch (error) {
    message.textContent = "Search failed. Please try again.";
  }
});
