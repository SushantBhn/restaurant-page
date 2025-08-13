function contactContent() {
    let contentDiv = document.querySelector("#content");
    //Reset the page
    contentDiv.textContent = "";

    //Heading
    let headingDiv = document.createElement("div");
    let heading = document.createElement("h1");
    heading.textContent = "Contact Us";
    headingDiv.appendChild(heading);
    contentDiv.appendChild(headingDiv);

    //Mama Bear
    let mamaBearDiv = document.createElement("div");
    let mamaBearHeading = document.createElement("h3");
    mamaBearHeading.textContent = "Mama Bear";
    mamaBearDiv.appendChild(mamaBearHeading);

    const mamaBearInfo = [
        "Chef",
        "555-555-5554",
        "totallyRealEmail@notFake.com",
    ];
    mamaBearInfo.forEach((item) => {
        let para = document.createElement("p");
        para.textContent = item;
        mamaBearDiv.appendChild(para);
    });
    contentDiv.appendChild(mamaBearDiv);

    //Papa Bear
    let papaBearDiv = document.createElement("div");
    let papaBearHeading = document.createElement("h3");
    papaBearHeading.textContent = "Papa Bear";
    papaBearDiv.appendChild(papaBearHeading);

    const papaBearInfo = [
        "Manager",
        "555-555-5555",
        "perfectlyRealEmail@notFake.com",
    ];
    papaBearInfo.forEach((item) => {
        let para = document.createElement("p");
        para.textContent = item;
        papaBearDiv.appendChild(para);
    });
    contentDiv.appendChild(papaBearDiv);

    //Baby Bear
    let babyBearDiv = document.createElement("div");
    let babyBearHeading = document.createElement("h3");
    babyBearHeading.textContent = "Baby Bear";
    babyBearDiv.appendChild(babyBearHeading);

    const babyBearInfo = [
        "Waiter",
        "555-555-5556",
        "totallyRealEmail@notFake.com",
    ];
    babyBearInfo.forEach((item) => {
        let para = document.createElement("p");
        para.textContent = item;
        babyBearDiv.appendChild(para);
    });
    contentDiv.appendChild(babyBearDiv);
}

export { contactContent };