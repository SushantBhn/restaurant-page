function homeContent() {
    const contentDiv = document.querySelector("#content");
    //Reset the page
    contentDiv.textContent = "";

    //Heading
    let headingDiv = document.createElement("div");
    let heading = document.createElement("h1");
    heading.textContent = "Beary's Breakfast Bar";
    headingDiv.appendChild(heading);
    contentDiv.appendChild(headingDiv);

    //Introduction
    let intro = document.createElement("div");
    let introPara = document.createElement("p");
    introPara.textContent = "Beary's has the best porridge! The atmosphere and customer service make you feel like you are sitting in the middle of the woods, eating like a bear! This is exactly the kind of place that I like to return to again and again.";
    intro.appendChild(introPara);

    let introCredit = document.createElement("p");
    introCredit.textContent = "Goldilocks";
    intro.appendChild(introCredit);
    contentDiv.appendChild(intro);

    //Hours
    let hoursDiv = document.createElement("div");
    let hoursHeading = document.createElement("h3");
    hoursHeading.textContent = "Hours";
    hoursDiv.appendChild(hoursHeading);

    //Weekly Schedule
    const schedule = [
    "Sunday: 8am - 8pm",
    "Monday: 6am - 6pm",
    "Tuesday: 6am - 6pm ",
    "Wednesday: 6am - 6pm",
    "Thursday: 6am - 10pm ",
    "Friday: 6am - 10pm ",
    "Saturday: 8am - 10pm",
    ];

    //Add the schedule for each day
    schedule.forEach((time) => {
        let timeSlot = document.createElement("p");
        timeSlot.textContent = time;
        hoursDiv.appendChild(timeSlot);
    })

    contentDiv.appendChild(hoursDiv);

    //Location
    let locationDiv = document.createElement("div");
    let locationHeading = document.createElement("h3");
    locationHeading.textContent = "Location";
    locationDiv.appendChild(locationHeading);

    let locationString = document.createElement("p");
    locationString.textContent = "123 Forest Drive, Forestville, Maine";
    locationDiv.appendChild(locationString);

    contentDiv.appendChild(locationDiv);

}

export { homeContent };