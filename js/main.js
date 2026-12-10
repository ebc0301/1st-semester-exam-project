document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.querySelector('.hamburger-menu')
    const mobilemenu = document.querySelector('.mobile-menu')
    const closeButton = document.querySelector('.menu_close')

    // Åbner menuen og fortæller skærmlæsere, at den er åben
    function openMenu() {
        mobilemenu.classList.add('open')
        hamburgerMenu.setAttribute('aria-expanded', 'true')
        hamburgerMenu.setAttribute('aria-label', 'Luk menu')
    }

    // Lukker menuen igen
    function closeMenu() {
        mobilemenu.classList.remove('open')
        hamburgerMenu.setAttribute('aria-expanded', 'false')
        hamburgerMenu.setAttribute('aria-label', 'Åbn menu')
    }

    // Burgerknappen åbner og lukker menuen
    hamburgerMenu.addEventListener('click', function() {
        if (mobilemenu.classList.contains('open')) {
            closeMenu()
        } else {
            openMenu()
        }
    })

    // Krydset lukker menuen
    closeButton.addEventListener('click', function() {
        closeMenu()
        hamburgerMenu.focus()
    })

    // Klik uden for menuen lukker den
    document.addEventListener('click', function(event) {
        if (!mobilemenu.contains(event.target) && !hamburgerMenu.contains(event.target)) {
            closeMenu()
        }
    })

    // Escape-tasten lukker menuen
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && mobilemenu.classList.contains('open')) {
            closeMenu()
            hamburgerMenu.focus()
        }
    })
})
