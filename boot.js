/* when the app updates itself overnight, stay dark instead of lighting the room with the opening screen */
try{if(sessionStorage.getItem('our-home-quiet')){sessionStorage.removeItem('our-home-quiet');document.documentElement.classList.add('quiet')}}catch{}
