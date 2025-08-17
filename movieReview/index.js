import { reviewsData } from "./data.js";

let feed = document.getElementById("reviews-feed");
const movieReviewInput = document.getElementById("review-input");
const movieTitleInput = document.getElementById("movie-title-input");

let selectedRating = 0;

document.addEventListener("DOMContentLoaded", function () {
  const postReviewBtn = document.getElementById("submit-review");

  if (!postReviewBtn) {
    console.error("Element with id='submit-review' not found.");
    return;
  }

  // ⭐ Handle star clicks in form
  const formStars = document.querySelectorAll(".rating-form .rating-star");
  formStars.forEach((star) => {
    star.addEventListener("click", function () {
      selectedRating = parseInt(this.dataset.rating);
      updateFormStarColors(selectedRating, formStars);
    });
  });

  // 📝 Post review
  postReviewBtn.addEventListener("click", function () {
    if (!movieTitleInput.value || !movieReviewInput.value) return;

    const newReview = {
      id: Date.now().toString(),
      movieTitle: movieTitleInput.value,
      reviewerName: "Vani.L",
      reviewerAvatar: "/image.png",
      rating: selectedRating || 0,
      reviewText: movieReviewInput.value,
      likes: 0,
      helpful: 0,
      isLiked: false,
      isHelpful: false,
      comments: [],
    };

    reviewsData.unshift(newReview);
    movieTitleInput.value = "";
    movieReviewInput.value = "";
    selectedRating = 0;
    updateFormStarColors(0, formStars); // reset stars
    getfeed();
  });

  // Initial feed render
  getfeed();
});

// ⭐ Update star color in form
function updateFormStarColors(rating, stars) {
  stars.forEach((star) => {
    const starRating = parseInt(star.dataset.rating);
    if (starRating <= rating) {
      star.classList.add("selected-star");
    } else {
      star.classList.remove("selected-star");
    }
  });
}

// ⭐ Render reviews feed
function getfeed() {
  let reviewFeed = "";

  reviewsData.forEach(function (review) {
    let likeIcon = review.isLiked ? "liked" : "";
    let helpfulIcon = review.isHelpful ? "helpful" : "";

    let commentsHtml = "";
    if (review.comments.length > 0) {
      review.comments.forEach(function (comment) {
        commentsHtml += `
          <div class="comment">
            <div class="comment-author">${comment.author}</div>
            <div class="comment-text">${comment.text}</div>
          </div>`;
      });
    }

    // ⭐ Stars for display
    let starsHtml = "";
    for (let i = 1; i <= 5; i++) {
      starsHtml += `<i class="fas fa-star star ${i <= review.rating ? "selected-star" : ""}" data-rating="${i}"></i>`;
    }

    reviewFeed += `
      <div class="review-card">
        <div class="review-header">
          <img src="${review.reviewerAvatar}" class="reviewer-avatar" alt="${review.reviewerName}"/>
          <div class="reviewer-info">
            <h3>${review.reviewerName}</h3>
            <div class="movie-title">${review.movieTitle}</div>
          </div>
        </div>

        <div class="rating-display">${starsHtml}</div>

        <div class="review-text">${review.reviewText}</div>

        <div class="review-actions">
          <button class="action-btn" data-like="${review.id}">
            <i class="fa-solid fa-heart ${likeIcon}"></i> ${review.likes}
          </button>
          <button class="action-btn" data-helpful="${review.id}">
            <i class="fa-solid fa-thumbs-up ${helpfulIcon}"></i> ${review.helpful}
          </button>
          <button class="action-btn" data-comments="${review.id}">
            <i class="fa-solid fa-comment"></i> ${review.comments.length}
          </button>
        </div>

        <div class="comments-section hidden" id="comments-${review.id}">
          ${commentsHtml}
        </div>
      </div>`;
  });

  feed.innerHTML = reviewFeed;
}

// 📌 Event handling for like, helpful, comments
document.addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.like) {
    handleLike(btn.dataset.like);
  } else if (btn.dataset.helpful) {
    handleHelpful(btn.dataset.helpful);
  } else if (btn.dataset.comments) {
    handlefeedb(btn.dataset.comments);
  }
});

// 💬 Toggle comments
function handlefeedb(reviewId) {
  document.getElementById(`comments-${reviewId}`).classList.toggle("hidden");
}

// 👍 Helpful
function handleHelpful(reviewId) {
  const reviewObj = reviewsData.find((review) => review.id === reviewId);
  if (!reviewObj) return;

  reviewObj.isHelpful = !reviewObj.isHelpful;
  reviewObj.helpful += reviewObj.isHelpful ? 1 : -1;

  getfeed();
}

// ❤️ Like
function handleLike(reviewId) {
  const reviewObj = reviewsData.find((review) => review.id === reviewId);
  if (!reviewObj) return;

  reviewObj.isLiked = !reviewObj.isLiked;
  reviewObj.likes += reviewObj.isLiked ? 1 : -1;

  getfeed();
}
