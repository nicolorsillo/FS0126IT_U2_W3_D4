const loadImages = (url) => {
  fetch(`https://api.pexels.com/v1/search?query=${url}`, {
    headers: {
      Authorization: "********************************************************",
    },
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error(`Errore: ${response.status}`);
      }
    })
    .then((images) => {
      console.log(images.photos);
      const allImages = document.querySelectorAll("img");
      allImages.forEach((imgElement, index) => {
        if (images.photos[index]) {
          imgElement.src = images.photos[index].src.original;
          imgElement.alt = images.photos[index].alt;
          imgElement.height = 196;
          imgElement.classList.add("object-fit-cover");
        }
      });
      const allSmall = document.querySelectorAll("small");
      allSmall.forEach((smallElement, index) => {
        if (images.photos[index]) {
          smallElement.innerText = images.photos[index].id;
        }
      });
    })
    .catch((error) => {
      console.error("ERRORE NELLA FETCH:", error);
    });
};

const searchForm = document.getElementById("search-bar");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchInput = searchForm.querySelector("input");
  const query = searchInput.value.trim();

  if (query !== "") {
    loadImages(query);
  } else {
    alert("Per favore, inserisci una parola da cercare");
  }
});
