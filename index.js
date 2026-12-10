const cardObjectDefs = [
    {id:1, imagePath:'/images/card-KingHearts.png'},
    {id:2, imagePath:'/images/card-JackClubs.png'},
    {id:3, imagePath:'/images/card-QueenDiamonds.png'},
    {id:4, imagePath:'/images/card-AceSpades.png'}
]

const cardBackImgPath = '/images/card-back-Blue.png'

const cardContainerElem = document.querySelector('.card-container')

{/* write the card div code from the html in JS
<div class="card">
    <div class="card">
        <div class="card-inner">
            <div class="card-front">
                <img src="/images/card-JackClubs.png" alt="" class="card-img">
            </div>
            <div class="card-back">
                <img src="/images/card-back-Blue.png" alt="" class="card-img">
            </div>
        </div>
    </div>    
</div>
*/}

function createCard(cardItem){
    // create card div elements
    const cardElem = createElement('div')
    const cardInnerElem = createElement('div')
    const cardFrontElem = createElement('div')
    const cardBackElem = createElement('div')

    // create front and back card image
    const cardFrontImg = createElement('div')
    const cardBackImg = createElement('div')

    // add class and id to card
    addClassToElement(cardElem, 'card')
    addIDToElement(cardElem, cardItem.id)

    // add class to innner card element
    addClassToElement(cardInnerElem, 'card-inner')

    // <div class='card-front'>
    addClassToElement(cardFrontElem, 'card-front')       // add class to front card element
    addSrcToImageElem(cardFrontElem, cardItem.imagePath) // add src and img path to front of card
    addClassToElement(cardFrontElem, 'card-img')         // add class to front image
    addChildElement(cardFrontElem, cardFrontImg)         // image is element of back of card
    addChildElement(cardInnerElem, cardFrontElem)        // add front card as a child to the inner card element

    // <div class='card-back'>
    addClassToElement(cardBackElem, 'card-back')     // add class to back card element
    addSrcToImageElem(cardBackElem, cardBackImgPath) // add src and img path to back of card
    addClassToElement(cardBackElem, 'card-img')      // add class to back image
    addChildElement(cardBackElem, cardBackImg)       // image is element of back of card
    addChildElement(cardInnerElem, cardBackElem)     // add back card as a child to the inner card element

    // add inner card as child to card
    addChildElement(cardElem, cardInnerElem)

    
}
function createElement(elemType){
    return document.createElement(elemType)
}
function addClassToElement(elem, className){
    elem.classList.add(className)
}
function addIDToElement(elem, id){
    elem.id = id
}
function addSrcToImageElem(imgElem, src){
    imgElem.src = src
}
function addChildElement(parentElem, childElem){
    parentElem.appendChild(childElem)
}