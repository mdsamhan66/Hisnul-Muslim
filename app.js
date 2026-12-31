
const duaList = document.getElementById("duaList");
const searchInput = document.getElementById("searchInput");

let allDuas = [];
let favouriteDuas = JSON.parse(
    localStorage.getItem("hisnulMuslimFavourites") || "[]"
);

async function loadDuas() {
    try {
        const response = await fetch("data/duas.json");

        if (!response.ok) {
            throw new Error("Unable to load dua data");
        }

        allDuas = await response.json();
        displayDuas(allDuas);

    } catch (error) {
        duaList.innerHTML =
            "<p>Unable to load duas. Please check the app files.</p>";
    }
}

function displayDuas(duas) {
    duaList.innerHTML = "";

    if (duas.length === 0) {
        duaList.innerHTML = "<p>No duas found.</p>";
        return;
    }

    duas.forEach(function(dua) {
        const card = document.createElement("div");
        card.className = "dua-card";

        const title = document.createElement("h3");
        title.textContent = dua.title;


        const shareButton = document.createElement("button");
        shareButton.className = "share-button";
        shareButton.textContent = "↗ Share Dua";

        shareButton.addEventListener("click", async function() {

            const shareText =
                dua.title + "\n\n" +
                "Arabic:\n" + dua.arabic + "\n\n" +
                "Roman Arabic:\n" + dua.roman_arabic + "\n\n" +
                "Urdu:\n" + dua.urdu + "\n\n" +
                "Roman Urdu:\n" + dua.roman_urdu + "\n\n" +
                "English:\n" + dua.english + "\n\n" +
                "Reference: " + dua.reference;

            if (navigator.share) {

                try {
                    await navigator.share({
                        title: dua.title,
                        text: shareText
                    });

                } catch (error) {
                    if (error.name !== "AbortError") {
                        alert("Unable to share this dua.");
                    }
                }

            } else {

                try {
                    await navigator.clipboard.writeText(shareText);
                    alert("Dua copied! You can now paste it into WhatsApp.");

                } catch (error) {
                    alert("Copy is unavailable in this browser.");
                }

            }

        });






        const favouriteButton = document.createElement("button");
        favouriteButton.className = "favourite-button";

        function updateFavouriteButton() {
            const isFavourite = favouriteDuas.includes(dua.id);

            favouriteButton.textContent = isFavourite
                ? "♥ Remove Favourite"
                : "♡ Add to Favourites";
        }

        updateFavouriteButton();

        favouriteButton.addEventListener("click", function() {
            if (favouriteDuas.includes(dua.id)) {
                favouriteDuas = favouriteDuas.filter(function(id) {
                    return id !== dua.id;
                });
            } else {
                favouriteDuas.push(dua.id);
            }

            localStorage.setItem(
                "hisnulMuslimFavourites",
                JSON.stringify(favouriteDuas)
            );

            updateFavouriteButton();
        });
        
          

        const categoryLabel = document.createElement("p");
        categoryLabel.className = "category-label";
        categoryLabel.textContent = "Category: " + dua.category;

        const arabic = document.createElement("p");
        arabic.className = "arabic";
        arabic.textContent = dua.arabic;

        const romanArabic = document.createElement("p");
        romanArabic.textContent = "Roman Arabic: " + dua.roman_arabic;
        romanArabic.className = "roman-arabic";

        const urdu = document.createElement("p");
        urdu.className = "urdu";
        urdu.textContent = "اردو: " + dua.urdu;

        const romanUrdu = document.createElement("p");
        romanUrdu.textContent = "Roman Urdu: " + dua.roman_urdu;
        romanUrdu.className = "roman-urdu";

        const english = document.createElement("p");
        english.textContent = "English: " + dua.english;

        const reference = document.createElement("p");
        reference.className = "reference";
        reference.textContent = "Reference: " + dua.reference;

        const grading = document.createElement("p");
        grading.className = "grading";
        grading.textContent = "Authenticity: " + dua.grading;


        const repetitionInfo = document.createElement("p");
        repetitionInfo.className = "repetition-info";

        repetitionInfo.textContent = "Prescribed repetitions: " +
            (dua.repetitions || "No specific number stated in the cited narration.");

        const counterBox = document.createElement("div");
        counterBox.className = "repetition-counter";

        let count = 0;

        const counterTitle = document.createElement("p");
        counterTitle.textContent = "Personal repetition counter (not a prescribed count)";

        const counterDisplay = document.createElement("span");
        counterDisplay.textContent = "0";

        const countButton = document.createElement("button");
        countButton.type = "button";
        countButton.textContent = "Count +1";

        countButton.addEventListener("click", function() {
            count++;
            counterDisplay.textContent = count;
        });

        const resetButton = document.createElement("button");
        resetButton.type = "button";
        resetButton.textContent = "Reset";

        resetButton.addEventListener("click", function() {
            count = 0;
            counterDisplay.textContent = count;
        });

        counterBox.appendChild(counterTitle);
        counterBox.appendChild(counterDisplay);
        counterBox.appendChild(countButton);
        counterBox.appendChild(resetButton);


        card.appendChild(title);
        card.appendChild(shareButton);
        card.appendChild(favouriteButton);
        card.appendChild(categoryLabel);
        card.appendChild(arabic);
        card.appendChild(romanArabic);
        card.appendChild(urdu);
        card.appendChild(romanUrdu);
        card.appendChild(english);

                // Audio Player
        const audioSection = document.createElement("div");
        audioSection.className = "audio-section";

        if (dua.audio) {

            const audioTitle = document.createElement("p");
            audioTitle.textContent = "🎧 Listen to Dua";
            audioTitle.className = "audio-title";

            const audioPlayer = document.createElement("audio");
            audioPlayer.controls = true;
            audioPlayer.preload = "none";
            audioPlayer.src = dua.audio;

            audioSection.appendChild(audioTitle);
            audioSection.appendChild(audioPlayer);

        } else {

            const audioMessage = document.createElement("p");
            audioMessage.textContent = "Audio recording not available yet.";
            audioMessage.className = "audio-unavailable";

            audioSection.appendChild(audioMessage);
        }

        card.appendChild(audioSection);



        card.appendChild(reference);
        card.appendChild(grading);
        card.appendChild(repetitionInfo);
        card.appendChild(counterBox);

        duaList.appendChild(card);
    });
}


function showCategory(category) {
    if (category === "all") {
        displayDuas(allDuas);
        return;
    }

    const filtered = allDuas.filter(function(dua) {
        return dua.category === category;
    });

    displayDuas(filtered);
}

searchInput.addEventListener("input", function() {
    const keyword = searchInput.value.toLowerCase();

    const filtered = allDuas.filter(function(dua) {
        return (
            dua.title.toLowerCase().includes(keyword) ||
            dua.arabic.includes(keyword) ||
            dua.roman_arabic.toLowerCase().includes(keyword) ||
            dua.urdu.includes(keyword) ||
            dua.roman_urdu.toLowerCase().includes(keyword) ||
            dua.english.toLowerCase().includes(keyword)
        );
    });

    displayDuas(filtered);
});

loadDuas();

function showFavourites() {
    const filtered = allDuas.filter(function(dua) {
        return favouriteDuas.includes(dua.id);
    });

    displayDuas(filtered);
}



// Register Service Worker for Offline Support

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function (registration) {
                console.log(
                    "Hisnul Muslim offline support enabled!",
                    registration
                );
            })

            .catch(function (error) {
                console.error(
                    "Service Worker registration failed:",
                    error
                );
            });

    });
}
