// 10_js.js
console.log("JS connected ✅");

document.addEventListener("DOMContentLoaded", () => {
  const filterBtn = document.getElementById("filterButton");
  const addBtn = document.getElementById("addButton");
  const submitBtn = document.getElementById("submitNewArticle");

  const newForm = document.getElementById("newContent");
  const filterForm = document.getElementById("filterContent");

  const opinionCB = document.getElementById("opinionCheckbox");
  const recipeCB = document.getElementById("recipeCheckbox");
  const updateCB = document.getElementById("updateCheckbox");

  // Toggle filter menu
  filterBtn.addEventListener("click", () => {
    filterForm.style.display = (filterForm.style.display === "none") ? "block" : "none";
  });

  // Toggle add form
  addBtn.addEventListener("click", () => {
    if (newForm.style.display === "none" || newForm.style.display === "") {
      newForm.style.display = "flex";
    } else {
      newForm.style.display = "none";
    }
  });

  // Filter logic
  function filterArticles() {
    const showOpinion = opinionCB.checked;
    const showRecipe = recipeCB.checked;
    const showUpdate = updateCB.checked;

    document.querySelectorAll("#articleList article").forEach(article => {
      let show = true;
      if (article.classList.contains("opinion")) show = showOpinion;
      else if (article.classList.contains("recipe")) show = showRecipe;
      else if (article.classList.contains("update")) show = showUpdate;

      article.style.display = show ? "" : "none";
    });
  }

  opinionCB.addEventListener("change", filterArticles);
  recipeCB.addEventListener("change", filterArticles);
  updateCB.addEventListener("change", filterArticles);

  // Add new article
  submitBtn.addEventListener("click", () => {
    const title = document.getElementById("inputHeader").value.trim();
    const text = document.getElementById("inputArticle").value.trim();

    const opinionRadio = document.getElementById("opinionRadio");
    const recipeRadio = document.getElementById("recipeRadio");
    const lifeRadio = document.getElementById("lifeRadio");

    let typeClass = "";
    let markerText = "";

    if (opinionRadio.checked) { typeClass = "opinion"; markerText = "Opinion"; }
    else if (recipeRadio.checked) { typeClass = "recipe"; markerText = "Recipe"; }
    else if (lifeRadio.checked) { typeClass = "update"; markerText = "Update"; }

    if (!title || !text || !typeClass) {
      alert("Please enter a title, choose a type, and enter text.");
      return;
    }

    const list = document.getElementById("articleList");
    const newIdNumber = list.querySelectorAll("article").length + 1;

    const article = document.createElement("article");
    article.classList.add(typeClass);
    article.id = "a" + newIdNumber;

    article.innerHTML =
      '<span class="marker">' + markerText + '</span>' +
      '<h2>' + title + '</h2>' +
      '<p>' + text + '</p>' +
      '<p><a href="moreDetails.html">Read more...</a></p>';

    list.appendChild(article);

    // clear
    document.getElementById("inputHeader").value = "";
    document.getElementById("inputArticle").value = "";
    opinionRadio.checked = false;
    recipeRadio.checked = false;
    lifeRadio.checked = false;

    newForm.style.display = "none";
    filterArticles();
  });
});
