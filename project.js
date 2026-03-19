const btn = document.getElementById("readMoreBtn");
const features = document.querySelector(".features");

btn.addEventListener("click", () => {
  if (features.style.display === "none" || features.style.display === "") {
    features.style.display = "block";
    btn.innerText = "Read Less";
  } else {
    features.style.display = "none";
    btn.innerText = "Read More";
  }
  
});
const infoCenter = document.querySelector(".info-center");
const aboutSection = document.getElementById("about-us");

infoCenter.addEventListener("click", () => {
    aboutSection.scrollIntoView({ behavior: "smooth" });
});
const reviews = [
  {
    text: "Thank you to Skywinks for a great flight experience!<br>Friendly service and on time flights made my trip very enjoyable.",
    name: "Kianna Curtis",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    text: "Skywinks made my international trip smooth and stress free.<br>The crew was professional and the seats were very comfortable.",
    name: "Daniel Moore",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    text: "Excellent service and affordable prices.<br>I highly recommend Skywinks to frequent travelers.",
    name: "Sophia Lee",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    text: "On-time flights and friendly staff.<br>My family had a wonderful journey.",
    name: "Rahul Sharma",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/men/75.jpg"
  },
  {
    text: "Booking was easy and travel experience was amazing.<br>Will definitely fly again!",
    name: "Emily Watson",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/women/12.jpg"
  },
  {
    text: "Great legroom and smooth takeoff.<br>Skywinks exceeded my expectations.",
    name: "Michael Brown",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/men/54.jpg"
  },
  {
    text: "Loved the in-flight service and cleanliness.<br>Very comfortable journey.",
    name: "Ananya Iyer",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/women/22.jpg"
  },
  {
    text: "Best airline experience so far.<br>Affordable and reliable.",
    name: "Chris Evans",
    role: "Passenger",
    img: "https://randomuser.me/api/portraits/men/19.jpg"
  }
];

let currentIndex = 0;

const reviewText = document.getElementById("reviewText");
const profileImg = document.getElementById("profileImg");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");
const countText = document.getElementById("countText");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateReview() {
  const review = reviews[currentIndex];
  reviewText.innerHTML = review.text;
  profileImg.src = review.img;
  profileName.innerText = review.name;
  profileRole.innerText = review.role;
  countText.innerText = `${currentIndex + 1} / ${reviews.length}`;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= reviews.length) {
    currentIndex = 0;
  }
  updateReview();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = reviews.length - 1;
  }
  updateReview();
});

updateReview();

const offerSection = document.querySelector(".offer-section");
const heading = document.querySelector(".content h1");
const subText = document.querySelector(".sub");
const offerText = document.querySelector(".offer");

const slides = [
  {
    image: "https://learn.zoner.com/wp-content/uploads/2013/12/5-tips-for-taking-pictures-from-a-plane.jpg",
    heading: "FIND SPECIAL PRICES<br>TO FAVORITE<br>DESTINATIONS",
    sub: "Special Offers",
    offer: "40% Off Prices"
  },
  {
    image: "https://www.travelandleisure.com/thmb/wsA6EXFuYkqtuJGLbQWw05-cwPs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/lake-como-MOSTBEAUTIFUL0921-cb08f3beff1041e4beefc67b5e956b23.jpg",
    heading: "EXPLORE THE WORLD<br>WITH AMAZING<br>DEALS",
    sub: "Limited Time Offer",
    offer: "Save up to 50%"
  },
  {
    image: "https://blogassets.airtel.in/wp-content/uploads/2024/07/Best-Places-To-Visit-In-December-South-India-2.jpg",
    heading: "TRAVEL MORE<br>PAY<br>LESS",
    sub: "Best Prices",
    offer: "Starting from ₹2999"
  },
  {
    image: "https://bafageh.com/_next/image?url=https%3A%2F%2Fcdn.bafageh.com%2Fblogs%2Fthumbnails%2F1738603604_island-sea-with-plane-wing_(2).jpg&w=3840&q=75",
    heading: "FLY SMART<br>FLY<br>SAFE",
    sub: "Trusted Flights",
    offer: "Worldwide Coverage"
  },
  {
    image: "https://media.gettyimages.com/id/1061553574/video/4k-footage-scene-of-looking-out-the-window-seeing-wonderful-view-mountain-and-see-from.jpg?s=640x640&k=20&c=cxxl6R7iDntjfiXYkXOFKE0VUGe3dooDpubTWZxmBkA=",
    heading: "YOUR JOURNEY<br>STARTS<br>HERE",
    sub: "Book Today",
    offer: "Exclusive Deals"
  }
];

let index = 0;

function changeSlide() {
  heading.classList.add("fade");
  subText.classList.add("fade");
  offerText.classList.add("fade");

  setTimeout(() => {
    offerSection.style.backgroundImage = `url('${slides[index].image}')`;
    heading.innerHTML = slides[index].heading;
    subText.innerText = slides[index].sub;
    offerText.innerText = slides[index].offer;

    // fade in
    heading.classList.remove("fade");
    subText.classList.remove("fade");
    offerText.classList.remove("fade");

    index = (index + 1) % slides.length;
  }, 500);
}

changeSlide();
setInterval(changeSlide, 5000);



