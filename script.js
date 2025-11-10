const bookmarkNameInput = document.getElementById("bookmark-name");
const bookmarkUrlInput = document.getElementById("bookmark-url");
const bookmarkBtn = document.getElementById("bookmark-btn");
const bookmarkList = document.getElementById("bookmark-list");

document.addEventListener('DOMContentLoaded',loadBookmarkFromStorage)

bookmarkBtn.addEventListener("click", function () {
  const name = bookmarkNameInput.value.trim();
  const url = bookmarkUrlInput.value.trim();

  if (!name || !url) {
    alert("please enter both Name and Url");
  } else {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("please enter http:// or https:// before url");
    }
  }

  addBookmark(name, url);
  saveBookmark(name, url);
  bookmarkNameInput.value = '';
  bookmarkUrlInput.value = '';
});

function addBookmark(name, url) {
  const li = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  link.target = "_blank";
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");

  removeBtn.addEventListener("click", function () {
    bookmarkList.removeChild(li);
    removeBookmarkFromStorage(name, url);
  });

  li.appendChild(link);
  li.appendChild(removeBtn);

  bookmarkList.appendChild(li);
}

function getBookmarkFromStorage() {
  const bookmarks = localStorage.getItem("bookmarks");

  return bookmarks ? JSON.parse(bookmarks) : [];
}

function saveBookmark(name, url) {
  const bookmarks = getBookmarkFromStorage();

  bookmarks.push({ name, url });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function removeBookmarkFromStorage(name, url) {
  let bookmarks = getBookmarkFromStorage();

  bookmarks = bookmarks.filter(
    (bookmark) => bookmark.name !== name && bookmark.name !== url
  );

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}


function loadBookmarkFromStorage(){
    const bookmarks = getBookmarkFromStorage();

    bookmarks.forEach((bookmark) => addBookmark(bookmark.name,bookmark.url));

}

