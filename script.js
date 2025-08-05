let btn = document.querySelector(".btn");
let output = document.querySelector(".output");

btn.addEventListener("click", () => {
  output.innerHTML = "Loding...";

  async function fetchData() {
    try {
      let URL = "https://dummyjso.com/posts";
      let response = await fetch(URL);
      let data = await response.json();
      let posts = data.posts.slice(0, 5);

      output.innerHTML = posts.map(
        (e) => `ID:-${e.id} \n TITLE :- ${e.title} \n ${e.body} \n `
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
    } catch (error) {
    
    
      output.innerHTML = `<span class="error">Error:${error}</span>`;
    }
  }
  fetchData();
});


