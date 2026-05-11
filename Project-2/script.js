// Form - signin - potvrzení hesla
const password = document.getElementById("pass");
const passwordConfirm = document.getElementById("passwordConfirm");
const registration = document.getElementById("registration-form");

function validateMatch() {
  const isMatch = password.value === passwordConfirm.value;

  password.classList.remove("input-valid", "input-invalid");
  passwordConfirm.classList.remove("input-valid", "input-invalid");

  if (isMatch) {
    password.classList.add("input-valid");
    passwordConfirm.classList.add("input-valid");
  } else {
    password.classList.add("input-invalid");
    passwordConfirm.classList.add("input-invalid");
  }
}

// Napojení na události

if (registration) {
  password.addEventListener("input", validateMatch);
  passwordConfirm.addEventListener("input", validateMatch);
}

// Napojení API
const filter = document.getElementById("choose");
const searchResultTarget = document.getElementById("search-results");

if (filter) {
  filter.addEventListener("change", choose);
}

function choose() {
  const q = filter.value;
  const request = fetch("https://api.tvmaze.com/search/shows?q=" + q)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      const results = data;
      console.log(results);

      let resultHtml;

      searchResultTarget.innerHTML = "";

      results.forEach((movie) => {
        console.log(
          `Score is: ${movie.score} Name of movie: ${movie.show.name}`,
        );

        let imgPath = "IMG/img_notfound.jpeg";

        let img = movie.show.image;
        if (img) {
          imgPath = movie.show.image.medium;
        }

        searchResultTarget.innerHTML += `
        <div class="movie-item">
            <img src="${imgPath}" alt="${movie.show.name}" />
          </div>
          `;
      });
    });
  console.log(request);

  setTimeout(() => {
    console.log(request);
  }, 5000);
}

// Šipka homepage
document.addEventListener("DOMContentLoaded", () => {
  const backToTopBtn = document.querySelector(".back-to-top");
  // Zde doplňte selektor vaší hero sekce (např. id="hero" nebo class="hero-section")
  const heroSection = document.querySelector("#hero");

  // Zobrazení/skrytí šipky při scrollování
  window.addEventListener("scroll", () => {
    // Pokud nemáte specifickou hero sekci, můžete nahradit "heroHeight" fixním číslem (např. 600)
    const heroHeight = heroSection ? heroSection.offsetHeight : 300;

    if (window.scrollY > heroHeight) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  // Plynulé vyrolování nahoru po kliknutí
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
