// Event Delegation => Handling the child elements by attaching a Single event listener to Parent element.

let formDiv = document.querySelector("#form");

formDiv.addEventListener("keyup", (e) => {
    // console.log(e.target.dataset.uppercase);
    if (e.target.dataset.uppercase !== undefined) {
        e.target.value = e.target.value.toUpperCase();
    }
})

/* Using Event delegation on the form container and a custom data-uppercase attribute to 
conditionally apply behavior. This avoids attaching multiple listeners and makes the solution scalable. */