// Menu data structure
var menuLinks = [
    { text: 'about', href: '/about' },
    {
        text: 'catalog', href: '#', subLinks: [
            { text: 'all', href: '/catalog/all' },
            { text: 'top selling', href: '/catalog/top' },
            { text: 'search', href: '/catalog/search' },
        ]
    },
    {
        text: 'orders', href: '#', subLinks: [
            { text: 'new', href: '/orders/new' },
            { text: 'pending', href: '/orders/pending' },
            { text: 'history', href: '/orders/history' },
        ]
    },
    {
        text: 'account', href: '#', subLinks: [
            { text: 'profile', href: '/account/profile' },
            { text: 'sign out', href: '/account/signout' },
        ]
    },
];

const mainEl = document.querySelector("main");
mainEl.style.backgroundColor = "var(--main-bg)";
const h1 = document.createElement("h1");
mainEl.appendChild(h1);

h1.textContent = "DOM Manipulation";
mainEl.classList.add("flex-ctr");

const topMenuEl = document.getElementById("top-menu");
topMenuEl.style.height = "100%";
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";
topMenuEl.classList.add("flex-around");

for (let i = 0; i < menuLinks.length; i++) {
    const a = document.createElement("a");
    a.textContent = menuLinks[i].text;
    a.href = menuLinks[i].href;

    topMenuEl.appendChild(a);
}

/*
    Part 3: 
*/
let subMenuEl = document.getElementById("sub-menu");
subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";
subMenuEl.classList.add("flex-around");
subMenuEl.style.position = "absolute";
subMenuEl.style.top = "0";

/*
    Part 4:
*/

//Select and cache the all of the <a> elements inside of 
// topMenuEl in a variable named topMenuLinks.
const topMenuLinks = topMenuEl.querySelectorAll("a");

//Attach a delegated 'click' event listener to topMenuEl.
topMenuEl.addEventListener("click", function (event) {
    //Use event.preventDefault() as specified.
    event.preventDefault();
    //If the clicked element is not an <a> element, return early from the event listener function.
    if (event.target.tagName !== "A") {
        return;
    }

    //remove the class active from the element that was clicked if active
    if (event.target.classList.contains("active")) {
        event.target.classList.remove("active");
        subMenuEl.style.top = "0";
    } else {
        event.target.classList.add("active");
        //If the clicked <a> element's "link" object within menuLinks has a subLinks property 
        //(all do, except for the "link" object for ABOUT), set the CSS top property of subMenuEl to 100%.
        const clickedLink = menuLinks.find(link => link.text === event.target.textContent);
        if (clickedLink.subLinks) {
            subMenuEl.style.top = "100%";
            buildSubMenu(clickedLink.subLinks);
        } else {
            //Otherwise, set the CSS top property of subMenuEl to 0.
            subMenuEl.style.top = "0";
            //needed to add this to account for clicking on ABOUT
            mainEl.textContent = "";
            const h1 = document.createElement("h1");
            h1.textContent = event.target.textContent;
            mainEl.appendChild(h1);
        }
    }

    //The event listener should remove the active class from each 
    //other <a> element in topMenuLinks - whether the active class exists or not.
    topMenuLinks.forEach(function (link) {
        if (link !== event.target) {
            link.classList.remove("active");
        }
    });

    function buildSubMenu(subLinks) {
        subMenuEl.textContent = "";
        for (let i = 0; i < subLinks.length; i++) {
            //create the <a> elements
            const a = document.createElement("a");
            //set the href and textContent properties
            a.href = subLinks[i].href;
            a.textContent = subLinks[i].text;
            //append the <a> elements to the subMenuEl
            subMenuEl.appendChild(a);
        }
    };

    console.log(event.target.textContent);
});

//Attach a delegated 'click' event listener to subMenuEl.
subMenuEl.addEventListener("click", function (event) {
    //Use event.preventDefault() as specified.
    event.preventDefault();
    //If the clicked element is not an <a> element, return early from the event listener function.
    if (event.target.tagName !== "A") {
        return;
    }
    //console.log the textContent of the clicked <a> element.
    console.log(event.target.textContent);
    //Set the CSS top property of subMenuEl to 0.
    subMenuEl.style.top = "0";
    //Remove the class active from all of the <a> elements in topMenuLinks.
    topMenuLinks.forEach(function (link) {
        link.classList.remove("active");
    });
    //Update the content of mainEl to be the textContent of the clicked <a> element.
    mainEl.textContent = "";
    const h1 = document.createElement("h1");
    h1.textContent = event.target.textContent;
    mainEl.appendChild(h1);
});
