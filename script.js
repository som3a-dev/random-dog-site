initApp();

function initApp() 
{
    getRandomDogImg();

    const nextButton = document.getElementById("next-button");

    if (!nextButton || !nextButton instanceof HTMLButtonElement)
    {
        throw new Error("Invalid html element");
    }

    nextButton.addEventListener('click', getRandomDogImg);
}

async function getRandomDogImg()
{
    try
    {
        const dogImg = document.getElementById("dog-img");

        let response = await fetch("https://dog.ceo/api/breeds/image/random");
        if (!response.ok) {
            return;
        }
        
        let data = await response.json();
        let imgUrl = data["message"];
        if (!imgUrl) {
            throw new Error("Invalid json format");
            return;
        }

        if (!dogImg || !dogImg instanceof HTMLImageElement) {
            throw new Error("Invalid html element");
        }

        dogImg.src = imgUrl;
        dogImg.alt = "Random image of a dog";
    }
    catch (error)
    {
        if (error instanceof Response) {
            console.log("HTTP error:", error.status, error.statusText);
        }
        else {
            console.log("Error:", error);
        }
    }
}