const share = document.querySelector('.share')
const shareLinks = document.querySelector('.share-links')
share.addEventListener('click', () => {
    shareLinks.classList.toggle('unvisible')
})