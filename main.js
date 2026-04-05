function debounce(func, delay) {
  let timeout;

  return function () {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func();
    }, delay);
  };
}
const input = document.getElementById("search");
const suggestion = document.getElementById("suggestions");
const repoList = document.getElementById("repo-list");

async function searchRepo(query) {
  const response = await fetch(
    `https://api.github.com/search/repositories?q=${query}`,
  );
  const data = await response.json();
  return data.items;
}

function renderSuggestions(repos) {
  console.log(repos);
  suggestion.innerHTML = "";

  repos.slice(0, 5).forEach((repo) => {
    const li = document.createElement("li");
    li.textContent = repo.full_name;

    li.addEventListener("click", () => {
      addRepoToList(repo);
      suggestion.innerHTML = "";
      input.value = "";
    });
    suggestion.appendChild(li);
  });
}

function addRepoToList(repo) {
  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.justifyContent = "space-between";
  li.style.alignItems = "center";

  li.innerHTML = `Name: ${repo.name} <br> 
    Owner: ${repo.owner.login} <br>
    Stars: ${repo.stargazers_count}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(deleteBtn);
  repoList.appendChild(li);
}

async  function handleInput()  {
  const query = input.value.trim();

  if (query === "") {
    suggestion.innerHTML = "";
    return;
  }
  const repos = await searchRepo(query);
  renderSuggestions(repos);
};

const debounceSearch = debounce(handleInput,500);
input.addEventListener("input", debounceSearch);


