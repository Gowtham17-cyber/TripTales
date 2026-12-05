/* ==========================================================================
   TripTales – Interactive JavaScript
   Features: Sample stories, dynamic DOM card creation, form validation,
   story publishing, Read More modal, and smooth navigation.
   ========================================================================== */

// Default scenic travel image used when the user leaves Image URL empty
const DEFAULT_STORY_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80";

// Offline-safe SVG fallback in case an external image fails to load
const FALLBACK_SVG_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#1b4332"/><stop offset="100%" stop-color="#52b788"/>' +
      "</linearGradient></defs>" +
      '<rect width="800" height="500" fill="url(#g)"/>' +
      '<path d="M0 380 L220 210 L400 340 L580 180 L800 360 L800 500 L0 500 Z" fill="#143326" opacity="0.7"/>' +
      '<circle cx="640" cy="110" r="46" fill="#f4efe6" opacity="0.85"/>' +
      '<text x="400" y="455" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="30">TripTales Destination</text>' +
      "</svg>"
  );

// Preloaded sample travel stories (Ooty, Manali, Goa, Kerala, Munnar)
const stories = [
  {
    id: 1,
    title: "Misty Mornings on the Nilgiri Mountain Railway",
    location: "Ooty, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80",
    shortDescription:
      "Winding past eucalyptus forests, stone tunnels, and rolling green tea slopes aboard Ooty's iconic blue heritage toy train.",
    fullStory:
      "Winding past eucalyptus forests, stone tunnels, and rolling green tea slopes aboard Ooty's iconic blue heritage toy train felt like stepping back in time. As the cool Nilgiri mist drifted through the open windows, vendors at quiet hillside stations offered steaming masala chai.\n\nBy midday, we walked along the calm edge of Ooty Lake and climbed Doddabetta Peak to watch clouds roll across the Western Ghats. Every turn in the Queen of Hill Stations revealed another postcard view."
  },
  {
    id: 2,
    title: "Snowy Trails and Cedar Pines in Old Manali",
    location: "Manali, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=900&q=80",
    shortDescription:
      "Crisp Himalayan air, wooden cafes beside the Beas River, and snow-dusted mountain passes along the Solang Valley road.",
    fullStory:
      "Crisp Himalayan air, wooden cafes beside the Beas River, and snow-dusted mountain passes made Manali unforgettable from the very first morning. Walking beneath towering deodar pines in Old Manali, the sound of rushing glacial water followed us everywhere.\n\nA sunrise drive toward Solang Valley rewarded us with gleaming white ridges against a clear cobalt sky. Ending the evening around a warm bonfire with hot momos and mountain stories made the cold completely worth it."
  },
  {
    id: 3,
    title: "Golden Sunsets and Quiet Coves in South Goa",
    location: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    shortDescription:
      "Swaying coconut palms, pastel Portuguese lanes in Fontainhas, and amber skies melting into the Arabian Sea at Palolem.",
    fullStory:
      "Swaying coconut palms, pastel Portuguese lanes in Fontainhas, and amber skies melting into the Arabian Sea showed us Goa's slower, gentler rhythm. Mornings began with coastal walks along Palolem Beach while local fishermen pulled in their wooden boats.\n\nIn the afternoon, we rented bicycles to explore spice-scented village roads and historic whitewashed churches, before returning to the shore for a glowing sunset over the water."
  },
  {
    id: 4,
    title: "Drifting Through the Emerald Backwaters",
    location: "Alleppey, Kerala",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    shortDescription:
      "Gliding silently on a traditional wooden houseboat past palm-fringed canals, emerald paddy fields, and tranquil village life.",
    fullStory:
      "Gliding silently on a traditional wooden houseboat past palm-fringed canals, emerald paddy fields, and tranquil village life in Alleppey was pure serenity. Water lilies bloomed along the narrow waterways as kingfishers darted overhead.\n\nFrom the shaded deck, we watched children wave from canal bridges and enjoyed freshly cooked Kerala meals served on banana leaves as dusk painted the backwaters in soft gold."
  },
  {
    id: 5,
    title: "Walking Above the Clouds in Munnar Tea Gardens",
    location: "Munnar, Kerala",
    image:
      "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=900&q=80",
    shortDescription:
      "Endless terraced hills carpeted in vibrant tea leaves, crisp mountain breezes, and waterfalls hidden between valley bends.",
    fullStory:
      "Endless terraced hills carpeted in vibrant tea leaves, crisp mountain breezes, and waterfalls hidden between valley bends make Munnar look like a living green tapestry. We set out early toward Top Station just as sunlight broke over the valleys.\n\nAfter visiting a local tea museum to learn how fresh leaves are cured and brewed, we spent the afternoon watching clouds drift lazily below the hillside ridges."
  }
];

// Counter for generating unique IDs for new stories
let nextStoryId = stories.length + 1;

// ---------- DOM Element References ----------
const storiesGrid = document.getElementById("stories-grid");
const storyForm = document.getElementById("story-form");
const titleInput = document.getElementById("story-title");
const locationInput = document.getElementById("story-location");
const descriptionInput = document.getElementById("story-description");
const imageInput = document.getElementById("story-image");

const titleError = document.getElementById("title-error");
const locationError = document.getElementById("location-error");
const descriptionError = document.getElementById("description-error");
const imageError = document.getElementById("image-error");
const formAlert = document.getElementById("form-alert");
const publishBanner = document.getElementById("publish-banner");

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

const storyModal = document.getElementById("story-modal");
const modalClose = document.getElementById("modal-close");
const modalImage = document.getElementById("modal-image");
const modalLocation = document.getElementById("modal-location");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");

/* ---------- Helper Functions ---------- */

/**
 * Creates a shortened preview text for story cards if a story is long.
 */
function createExcerpt(text, maxLength = 135) {
  const cleaned = text.trim();
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return cleaned.slice(0, maxLength).trimEnd() + "...";
}

/**
 * Checks whether an optional image URL string is a valid HTTP/HTTPS URL.
 */
function isValidImageUrl(value) {
  if (!value) return true; // Optional field
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (error) {
    return false;
  }
}

/**
 * Builds a semantic <article> card element for a single travel story.
 */
function createStoryCard(story, isNewlyPublished = false) {
  const card = document.createElement("article");
  card.className = "story-card";

  // Card Image Container
  const imageWrap = document.createElement("div");
  imageWrap.className = "story-image-wrap";

  const img = document.createElement("img");
  img.className = "story-image";
  img.src = story.image || DEFAULT_STORY_IMAGE;
  img.alt = `${story.title} in ${story.location}`;
  img.loading = "lazy";
  img.addEventListener("error", function handleImageError() {
    img.src = FALLBACK_SVG_IMAGE;
  });

  imageWrap.appendChild(img);

  if (isNewlyPublished) {
    const newBadge = document.createElement("span");
    newBadge.className = "story-new-badge";
    newBadge.textContent = "Just Published";
    imageWrap.appendChild(newBadge);
  }

  // Card Text Content
  const content = document.createElement("div");
  content.className = "story-content";

  const locationBadge = document.createElement("span");
  locationBadge.className = "story-location-badge";
  locationBadge.textContent = story.location;

  const titleEl = document.createElement("h3");
  titleEl.className = "story-title";
  titleEl.textContent = story.title;

  const excerptEl = document.createElement("p");
  excerptEl.className = "story-excerpt";
  excerptEl.textContent = story.shortDescription || createExcerpt(story.fullStory);

  const readMoreBtn = document.createElement("button");
  readMoreBtn.type = "button";
  readMoreBtn.className = "btn-read-more";
  readMoreBtn.textContent = "Read More";
  readMoreBtn.addEventListener("click", function () {
    openStoryModal(story);
  });

  content.appendChild(locationBadge);
  content.appendChild(titleEl);
  content.appendChild(excerptEl);
  content.appendChild(readMoreBtn);

  card.appendChild(imageWrap);
  card.appendChild(content);

  return card;
}

/**
 * Renders all initial sample stories into the Explore Stories grid.
 */
function renderInitialStories() {
  storiesGrid.innerHTML = "";
  stories.forEach(function (story) {
    const card = createStoryCard(story, false);
    storiesGrid.appendChild(card);
  });
}

/* ---------- Read More Modal Functions ---------- */

function openStoryModal(story) {
  modalImage.src = story.image || DEFAULT_STORY_IMAGE;
  modalImage.alt = `${story.title} in ${story.location}`;
  modalImage.onerror = function () {
    modalImage.src = FALLBACK_SVG_IMAGE;
  };
  modalLocation.textContent = story.location;
  modalTitle.textContent = story.title;
  modalDescription.textContent = story.fullStory;

  storyModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeStoryModal() {
  storyModal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeStoryModal);

storyModal.addEventListener("click", function (event) {
  if (event.target === storyModal) {
    closeStoryModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !storyModal.hidden) {
    closeStoryModal();
  }
});

/* ---------- Form Validation & Story Publishing ---------- */

function setFieldError(inputEl, errorEl, message) {
  const group = inputEl.closest(".form-group");
  if (message) {
    group.classList.add("has-error");
    errorEl.textContent = message;
  } else {
    group.classList.remove("has-error");
    errorEl.textContent = "";
  }
}

function clearAllErrors() {
  setFieldError(titleInput, titleError, "");
  setFieldError(locationInput, locationError, "");
  setFieldError(descriptionInput, descriptionError, "");
  setFieldError(imageInput, imageError, "");
  formAlert.hidden = true;
  formAlert.textContent = "";
}

function validateStoryForm() {
  clearAllErrors();
  let isValid = true;

  const titleValue = titleInput.value.trim();
  const locationValue = locationInput.value.trim();
  const descriptionValue = descriptionInput.value.trim();
  const imageValue = imageInput.value.trim();

  if (!titleValue) {
    setFieldError(titleInput, titleError, "Please enter a story title.");
    isValid = false;
  }

  if (!locationValue) {
    setFieldError(locationInput, locationError, "Please enter the travel location.");
    isValid = false;
  }

  if (!descriptionValue) {
    setFieldError(
      descriptionInput,
      descriptionError,
      "Please write a description of your travel story."
    );
    isValid = false;
  }

  if (imageValue && !isValidImageUrl(imageValue)) {
    setFieldError(
      imageInput,
      imageError,
      "Please enter a valid URL starting with http:// or https://, or leave this field blank."
    );
    isValid = false;
  }

  if (!isValid) {
    formAlert.textContent = "Please fill in all required fields before publishing your story.";
    formAlert.hidden = false;
  }

  return isValid;
}

// Clear individual field errors as soon as the user starts editing
[
  [titleInput, titleError],
  [locationInput, locationError],
  [descriptionInput, descriptionError],
  [imageInput, imageError]
].forEach(function ([inputEl, errorEl]) {
  inputEl.addEventListener("input", function () {
    setFieldError(inputEl, errorEl, "");
    if (
      titleInput.value.trim() &&
      locationInput.value.trim() &&
      descriptionInput.value.trim()
    ) {
      formAlert.hidden = true;
    }
  });
});

// Handle Story Form Submission
storyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateStoryForm()) {
    return;
  }

  const title = titleInput.value.trim();
  const location = locationInput.value.trim();
  const fullStory = descriptionInput.value.trim();
  const imageUrl = imageInput.value.trim() || DEFAULT_STORY_IMAGE;

  const newStory = {
    id: nextStoryId++,
    title: title,
    location: location,
    image: imageUrl,
    shortDescription: createExcerpt(fullStory),
    fullStory: fullStory
  };

  // Save in stories array and add dynamically to the Explore Stories grid
  stories.unshift(newStory);
  const newCard = createStoryCard(newStory, true);
  storiesGrid.prepend(newCard);

  // Clear the form after successful submission
  storyForm.reset();
  clearAllErrors();

  // Display confirmation banner
  publishBanner.textContent = `Your story "${title}" has been published to Explore Stories!`;
  publishBanner.hidden = false;

  // Smoothly scroll to Explore Stories so the user sees their new story
  document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Navigation & Smooth Scrolling ---------- */

// Toggle mobile navigation menu
navToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Smooth scrolling for internal anchor links & closing mobile menu after click
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (event) {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      event.preventDefault();
      targetSection.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile menu when a link is selected
    if (navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// Highlight the active navigation link based on scroll position
function updateActiveNavOnScroll() {
  const scrollPosition = window.scrollY + 120;
  const sections = document.querySelectorAll("main section[id]");
  const atPageBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;

  if (atPageBottom && sections.length > 0) {
    const lastId = sections[sections.length - 1].getAttribute("id");
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === `#${lastId}`);
    });
    return;
  }

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
      });
    }
  });
}

window.addEventListener("scroll", updateActiveNavOnScroll);

/* ---------- Initialize App on Page Load ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderInitialStories();
  updateActiveNavOnScroll();

  const aboutImg = document.querySelector(".about-image");
  if (aboutImg) {
    aboutImg.addEventListener("error", function () {
      aboutImg.src = FALLBACK_SVG_IMAGE;
    });
  }
});
