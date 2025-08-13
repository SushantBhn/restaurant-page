function menuContent() {
    let contentDiv = document.querySelector("#content");
    //Reset the page
    contentDiv.textContent = "";

    //Heading
    let headingDiv = document.createElement("div");
    let heading = document.createElement("h1");
    heading.textContent = "Menu";
    headingDiv.appendChild(heading);
    contentDiv.appendChild(headingDiv);

    //Subheading-1: Beverages
    let subheadingDiv1 = document.createElement("div");
    let beverages = document.createElement("h2");
    beverages.textContent = "Beverages";
    subheadingDiv1.appendChild(beverages);
    contentDiv.appendChild(subheadingDiv1);

    //Honey Tea
    let honeyTeaDiv = document.createElement("div");
    let honeyTeaHeading = document.createElement("h3");
    honeyTeaHeading.textContent = "Honey Tea";
    honeyTeaDiv.appendChild(honeyTeaHeading);

    let honeyTeaDescription = document.createElement("p");
    honeyTeaDescription.textContent = "A warm, sweet tea made with the highest quality honey and a bit of lemon to start your day off right!"
    honeyTeaDiv.appendChild(honeyTeaDescription);

    let honeyTeaPrice = document.createElement("span");
    honeyTeaPrice.textContent = "$2";
    honeyTeaDiv.appendChild(honeyTeaPrice);

    let honeyTeaImg = document.createElement("img");
    honeyTeaDiv.appendChild(honeyTeaImg);

    subheadingDiv1.appendChild(honeyTeaDiv);

      //Beary Tea
    let BearyTeaDiv = document.createElement("div");
    let BearyTeaHeading = document.createElement("h3");
    BearyTeaHeading.textContent = "Beary Tea";
    BearyTeaDiv.appendChild(BearyTeaHeading);

    let BearyTeaDescription = document.createElement("p");
    BearyTeaDescription.textContent = "A comforting, almost filling, tea that is infused with the flavors of several kinds of berries. Best served cold, but can be served hot on request."
    BearyTeaDiv.appendChild(BearyTeaDescription);

    let BearyTeaPrice = document.createElement("span");
    BearyTeaPrice.textContent = "$3";
    BearyTeaDiv.appendChild(BearyTeaPrice);

    let BearyTeaImg = document.createElement("img");
    BearyTeaDiv.appendChild(BearyTeaImg);

    subheadingDiv1.appendChild(BearyTeaDiv);

    //Subheading-2: Sides
    let subheadingDiv2 = document.createElement("div");
    let sides = document.createElement("h2");
    sides.textContent = "Sides";
    subheadingDiv2.appendChild(sides);
    contentDiv.appendChild(subheadingDiv2);

    //Toast and Jam
    let toastJamDiv = document.createElement("div");
    let toastJamHeading = document.createElement("h3");
    toastJamHeading.textContent = "Toast and Jam";
    toastJamDiv.appendChild(toastJamHeading);

    let toastJamDescription = document.createElement("p");
    toastJamDescription.textContent = "A slice of toast, your choice of bread, and our homemade blackberry or raspberry jam."
    toastJamDiv.appendChild(toastJamDescription);

    let toastJamPrice = document.createElement("span");
    toastJamPrice.textContent = "$1";
    toastJamDiv.appendChild(toastJamPrice);

    let toastJamImg = document.createElement("img");
    toastJamDiv.appendChild(toastJamImg);

    subheadingDiv2.appendChild(toastJamDiv);

    //Fresh Fruit
    let freshFruitDiv = document.createElement("div");
    let freshFruitHeading = document.createElement("h3");
    freshFruitHeading.textContent = "Fresh Fruit";
    freshFruitDiv.appendChild(freshFruitHeading);

    let freshFruitDescription = document.createElement("p");
    freshFruitDescription.textContent = "A small bowl of fresh fruit, whatever we find at the market for the day"
    freshFruitDiv.appendChild(freshFruitDescription);

    let freshFruitPrice = document.createElement("span");
    freshFruitPrice.textContent = "$3";
    freshFruitDiv.appendChild(freshFruitPrice);

    let freshFruitImg = document.createElement("img");
    freshFruitDiv.appendChild(freshFruitImg);

    subheadingDiv2.appendChild(freshFruitDiv);

    //Subheading-3: Main Dishes
    let subheadingDiv3 = document.createElement("div");
    let mainDishes = document.createElement("h2");
    mainDishes.textContent = "Main Dishes";
    subheadingDiv3.appendChild(mainDishes);
    contentDiv.appendChild(subheadingDiv3);

    //Pancakes
    let pancakesDiv = document.createElement("div");
    let pancakesHeading = document.createElement("h3");
    pancakesHeading.textContent = "Pancakes";
    pancakesDiv.appendChild(pancakesHeading);

    let pancakesDescription = document.createElement("p");
    pancakesDescription.textContent = "A stack of homemade buttermilk pancakes, served with our locally sourced maple syrup."
    pancakesDiv.appendChild(pancakesDescription);

    let pancakesPrice = document.createElement("span");
    pancakesPrice.textContent = "$4";
    pancakesDiv.appendChild(pancakesPrice);

    let pancakesImg = document.createElement("img");
    pancakesDiv.appendChild(pancakesImg);

    subheadingDiv3.appendChild(pancakesDiv);

    //French Toast
    let frenchToastDiv = document.createElement("div");
    let frenchToastHeading = document.createElement("h3");
    frenchToastHeading.textContent = "French Toast";
    frenchToastDiv.appendChild(frenchToastHeading);

    let frenchToastDescription = document.createElement("p");
    frenchToastDescription.textContent = "Two slices of the best french toast you will ever eat, served with our locally sourced maple syrup."
    frenchToastDiv.appendChild(frenchToastDescription);

    let frenchToastPrice = document.createElement("span");
    frenchToastPrice.textContent = "$5";
    frenchToastDiv.appendChild(frenchToastPrice);

    let frenchToastImg = document.createElement("img");
    frenchToastDiv.appendChild(frenchToastImg);

    subheadingDiv3.appendChild(frenchToastDiv);

    //Beary Veggie Sandwich
    let veggieSandwichDiv = document.createElement("div");
    let veggieSandwichHeading = document.createElement("h3");
    veggieSandwichHeading.textContent = "Beary Veggie Sandwich";
    veggieSandwichDiv.appendChild(veggieSandwichHeading);

    let veggieSandwichDescription = document.createElement("p");
    veggieSandwichDescription.textContent = "Do you like vegetables? Then this is the sandwich for you! Stuffed full of a variety of fresh produce, it will fill you up."
    veggieSandwichDiv.appendChild(veggieSandwichDescription);

    let veggieSandwichPrice = document.createElement("span");
    veggieSandwichPrice.textContent = "$8";
    veggieSandwichDiv.appendChild(veggieSandwichPrice);

    let veggieSandwichImg = document.createElement("img");
    veggieSandwichDiv.appendChild(veggieSandwichImg);

    subheadingDiv3.appendChild(veggieSandwichDiv);

    //BLT
    let BLTDiv = document.createElement("div");
    let BLTHeading = document.createElement("h3");
    BLTHeading.textContent = "BLT";
    BLTDiv.appendChild(BLTHeading);

    let BLTDescription = document.createElement("p");
    BLTDescription.textContent = "Interested in the Beary Veggie Sandwich but also love bacon? Say no more."
    BLTDiv.appendChild(BLTDescription);

    let BLTPrice = document.createElement("span");
    BLTPrice.textContent = "$6";
    BLTDiv.appendChild(BLTPrice);

    let BLTImg = document.createElement("img");
    BLTDiv.appendChild(BLTImg);

    subheadingDiv3.appendChild(BLTDiv);

    //Bagel and Lox
    let bagelLoxDiv = document.createElement("div");
    let bagelLoxHeading = document.createElement("h3");
    bagelLoxHeading.textContent = "Bagel and Lox";
    bagelLoxDiv.appendChild(bagelLoxHeading);

    let bagelLoxDescription = document.createElement("p");
    bagelLoxDescription.textContent = "Our house specialty, you can't go wrong with a hearty bagel topped with sustainably harvested salmon."
    bagelLoxDiv.appendChild(bagelLoxDescription);

    let bagelLoxPrice = document.createElement("span");
    bagelLoxPrice.textContent = "$8";
    bagelLoxDiv.appendChild(bagelLoxPrice);

    let bagelLoxImg = document.createElement("img");
    bagelLoxDiv.appendChild(bagelLoxImg);

    subheadingDiv3.appendChild(bagelLoxDiv);

    //Honeycomb
    let honeycombDiv = document.createElement("div");
    let honeycombHeading = document.createElement("h3");
    honeycombHeading.textContent = "Honeycomb";
    honeycombDiv.appendChild(honeycombHeading);

    let honeycombDescription = document.createElement("p");
    honeycombDescription.textContent = "Are you a bear like us? Then you will love our honeycomb. And, yes, humans, it is just a  piece of honeycomb, n ot the popular breakfast cereal."
    honeycombDiv.appendChild(honeycombDescription);

    let honeycombPrice = document.createElement("span");
    honeycombPrice.textContent = "$6";
    honeycombDiv.appendChild(honeycombPrice);

    let honeycombImg = document.createElement("img");
    honeycombDiv.appendChild(honeycombImg);

    subheadingDiv3.appendChild(honeycombDiv);

    //Beary Bowl
    let bearyBowlDiv = document.createElement("div");
    let bearyBowlHeading = document.createElement("h3");
    bearyBowlHeading.textContent = "Beary Bowl";
    bearyBowlDiv.appendChild(bearyBowlHeading);

    let bearyBowlDescription = document.createElement("p");
    bearyBowlDescription.textContent = "Get a big ole bowl of our berries! Side of honey is $1 extra."
    bearyBowlDiv.appendChild(bearyBowlDescription);

    let bearyBowlPrice = document.createElement("span");
    bearyBowlPrice.textContent = "$7";
    bearyBowlDiv.appendChild(bearyBowlPrice);

    let bearyBowlImg = document.createElement("img");
    bearyBowlDiv.appendChild(bearyBowlImg);

    subheadingDiv3.appendChild(bearyBowlDiv);

    //The Beary Best Porridge
    let porridgetDiv = document.createElement("div");
    let porridgetHeading = document.createElement("h3");
    porridgetHeading.textContent = "The Beary Best Porrridge";
    porridgetDiv.appendChild(porridgetHeading);

    let porridgetDescription = document.createElement("p");
    porridgetDescription.textContent = "Made by Baby Bear himself, this porridge is guaranteed to be just right, or your money back."
    porridgetDiv.appendChild(porridgetDescription);

    let porridgetPrice = document.createElement("span");
    porridgetPrice.textContent = "$5";
    porridgetDiv.appendChild(porridgetPrice);

    let porridgetImg = document.createElement("img");
    porridgetDiv.appendChild(porridgetImg);

    subheadingDiv3.appendChild(porridgetDiv);
}

export { menuContent };