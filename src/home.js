function homeContent() {
    const contentDiv = document.querySelector("#content");
    //Reset the page
    contentDiv.textContent = "";

    //Heading
    let heading = document.createElement("div");
    heading.textContent = "Beary's Breakfast Bar";
    contentDiv.appendChild(heading);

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
    let hours = document.createElement("div");
    let hoursHeading = document.createElement("p");
    hoursHeading.textContent = "Hours";
    hours.appendChild(hoursHeading);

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
        hours.appendChild(timeSlot);
    })

    contentDiv.appendChild(hours);

    //Location
    let location = document.createElement("div");
    let locationHeading = document.createElement("p");
    locationHeading.textContent = "Location";
    location.appendChild(locationHeading);

    let locationString = document.createElement("p");
    locationString.textContent = "123 Forest Drive, Forestville, Maine";
    location.appendChild(locationString);

    contentDiv.appendChild(location);

}

export { homeContent };