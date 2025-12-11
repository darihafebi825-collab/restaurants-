window.onload = function() {

  // Select all images and thumbnails
  var images = document.querySelectorAll(".menu-image img");
  var thumbs = document.querySelectorAll(".thumb");
  var titleEl = document.getElementById("dish-title");
  var descEl = document.getElementById("dish-desc");
  var currentIndex = 0;

  // Show dish function
  function showDish(index) {
      // Remove active from all images
      for (var i = 0; i < images.length; i++) {
          images[i].classList.remove("active");
      }
      // Add active to selected image
      images[index].classList.add("active");

      // Update title and description
      titleEl.innerText = images[index].dataset.title;
      descEl.innerText = images[index].dataset.desc;

      currentIndex = index;
  }

  // Next dish using if / else if / else
  function nextDish() {
      if (currentIndex < images.length - 1) {
          showDish(currentIndex + 1);
      } else if (currentIndex == images.length - 1) {
          showDish(0);  // wrap around
      } else {
          showDish(0);  // fallback
      }
  }

  // Previous dish using if / else if / else
  function prevDish() {
      if (currentIndex > 0) {
          showDish(currentIndex - 1);
      } else if (currentIndex == 0) {
          showDish(images.length - 1); // wrap around
      } else {
          showDish(0); // fallback
      }
  }

  // Nav buttons
  document.querySelector(".nav-btn.left").onclick = prevDish;
  document.querySelector(".nav-btn.right").onclick = nextDish;

  // Thumbnail clicks
  for (var i = 0; i < thumbs.length; i++) {
      (function(index){
          thumbs[index].onclick = function(){
              showDish(index);
          }
      })(i);
  }

  // Initialize first image
  showDish(0);
}




// Button redirect logic
document.addEventListener("DOMContentLoaded", function() {
  const menuBtn = document.querySelector(".menu-btn");
  const reservationBtn = document.querySelector(".reservation-btn");

  // Redirect "Belly’s Choice" to Menu page
  menuBtn.addEventListener("click", function() {
    window.location.href = "menu.html";  // change path if needed
  });

  // Redirect "Hold My Seat" to Reserve Your Table page
  reservationBtn.addEventListener("click", function() {
    window.location.href = "reserve.html";  // change path if needed
  });
});






// Modal
const modal = document.getElementById("reservationModal");
const btn = document.getElementById("reserveBtn");
const close = document.getElementsByClassName("close")[0];

// Open modal
btn.onclick = function() {
  modal.style.display = "block";
}

// Close modal
close.onclick = function() {
  modal.style.display = "none";
}

// Close on outside click
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Table selection
let selectedTable = null;
const tableItems = document.querySelectorAll('.table-item');

tableItems.forEach(item => {
  item.addEventListener('click', () => {
    tableItems.forEach(i => i.style.background = '');
    item.style.background = '#ffe5e0';
    selectedTable = item.getAttribute('data-table');
  });
});

// Submit button
document.getElementById("submitBtn").addEventListener("click", () => {
  if (!selectedTable) {
    alert("Please select a table first!");
  } else {
    alert(`Lucky enough to get a chance! Table ${selectedTable} booked.`);
    modal.style.display = "none";
  }
});




document.addEventListener("DOMContentLoaded", function() {
  const searchInput = document.getElementById("menu-search");
  const menuImages = document.querySelectorAll(".menu-image img");
  const dishTitle = document.getElementById("dish-title");
  const dishDesc = document.getElementById("dish-desc");

  // Show first dish initially
  function showFirstDish() {
    menuImages.forEach((img, i) => {
      if (i === 0) {
        img.classList.add("active");
        dishTitle.textContent = img.dataset.title;
        dishDesc.textContent = img.dataset.desc;
      } else {
        img.classList.remove("active");
      }
    });
  }
  showFirstDish();

//  no need
  searchInput.addEventListener("input", function() {
    const query = this.value.toLowerCase();
    let found = false;

    menuImages.forEach(img => {
      if (img.dataset.title.toLowerCase().includes(query)) {
        img.classList.add("active");
        dishTitle.textContent = img.dataset.title;
        dishDesc.textContent = img.dataset.desc;
        found = true;
      } else {
        img.classList.remove("active");
      }
    });

    if (!found) {
      dishTitle.textContent = "No results found";
      dishDesc.textContent = "";
    }
  });
});

