const header = document.querySelector('#app')

const headerContainer = document.createElement('div')
headerContainer.className = 'header-container'

const headerLeft = document.createElement('div')
headerLeft.className = 'header-left'

const headerRight = document.createElement('div')
headerRight.className = 'header-right'

const headerLogo = document.createElement('img')
headerLogo.src = "/logo.png"

const headerTitle = document.createElement('h1')
headerTitle.textContent = "UnEarthed"

// appending logo and title to header-left container
headerLeft.appendChild(headerLogo)
headerLeft.appendChild(headerTitle)

const headerButton = document.createElement("Button")
headerButton.textContent = 'Home'
headerButton.addEventListener('click', function handleClick(Event) {
    window.location = '/'
})

headerRight.appendChild(headerButton)

headerContainer.appendChild(headerLeft)
headerContainer.appendChild(headerRight)

header.appendChild(headerContainer)
