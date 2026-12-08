document.addEventListener('DOMContentLoaded',function() {
    const hamburgerMenu = document.querySelector('.hamburger-menu')
    const mobilemenu = document.querySelector('.mobile-menu')

    // Åbn eller luk menuen og fortæl skærmlæsere om den er åben
    function setMenu(open) {
        mobilemenu.classList.toggle('open', open)
        hamburgerMenu.setAttribute('aria-expanded', open)
        hamburgerMenu.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu')
    }

    hamburgerMenu.addEventListener('click',function() {
        setMenu(!mobilemenu.classList.contains('open'))
    })

    // Krydset i menuen lukker den igen
    document.querySelector('.menu_close').addEventListener('click',function() {
        setMenu(false)
        hamburgerMenu.focus()
    })

    document.addEventListener('click',function(event){
        if (!mobilemenu.contains(event.target) && !hamburgerMenu.contains(event.target) ) {
            setMenu(false)
        }
    })

    // Escape lukker menuen
    document.addEventListener('keydown',function(event){
        if (event.key === 'Escape' && mobilemenu.classList.contains('open')) {
            setMenu(false)
            hamburgerMenu.focus()
        }
    })
})
