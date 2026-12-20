function addMovie() {
    const titleElement = document.getElementById("inputTitle")
    const yearElement = document.getElementById("inputYear")
    const actorsElement = document.getElementById("inputActors")

    const movieTitle = titleElement.value;
    const movieYear = yearElement.value;
    const movieActors = actorsElement.value;

    var error = false
    var errorMessage = ""
    if (movieTitle === "") {
        error = true;
        errorMessage += "Missing movie title"
    }

    if (movieYear === "" || isNaN(movieYear)) {
        error = true;
        errorMessage += "\r\nYear should be number";
    }

    if (error) {
        alert(errorMessage)
        return
    }

    const tr = document.createElement("tr");
    tr.innerHTML = "<td><input type='checkbox'></td><td>" + movieTitle + ", " + movieYear + ", " + movieActors + "</td>";
    document.getElementById("moviesList").appendChild(tr);


    titleElement.value = "";
    yearElement.value = "";
    actorsElement.value = "";
    closeAddMovie();
}

function deleteSelected() {
    //var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    const checkedBoxes = document.querySelectorAll("#moviesList input[type='checkbox']:checked");
    for (let i = 0; i < checkedBoxes.length; i++) {
        const tr = checkedBoxes[i].closest("tr")
        tr.classList.add('hide');

        setTimeout(() => {
            tr.remove();
        }, 2000);

        // checkedBoxes[i].closest("tr").remove();
    }
}

function openAddMovie() {
    const modal = document.getElementById("movieModal");

    modal.style.display = "flex";

    requestAnimationFrame(() => {
        modal.classList.add("show");
    });

    document.getElementById("inputTitle").focus();
}

function closeAddMovie() {
    const modal = document.getElementById("movieModal");

    modal.classList.remove("show");

    setTimeout(() => {
        modal.style.display = "none";
    }, 250);
}

function closeModalOutside(event) {
    if (event.target.id === "movieModal") {
        closeAddMovie();
    }
}