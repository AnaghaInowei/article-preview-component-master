(function(){
    const btn = document.querySelector('.share-button');
    const box = document.querySelector('.share-box');
    if (!btn || !box) return;

    // initialize aria-expanded
    btn.setAttribute('aria-expanded', 'false');

    function openBox(){
      box.classList.add('visible');
      box.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
    }

    function closeBox(){
      box.classList.remove('visible');
      box.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
    }

    function toggleBox(e){
      e.stopPropagation();
      if (box.classList.contains('visible')) closeBox(); else openBox();
    }

    btn.addEventListener('click', toggleBox);

    // close when clicking outside
    document.addEventListener('click', function(e){
      if (!box.contains(e.target) && !btn.contains(e.target) && box.classList.contains('visible')){
        closeBox();
      }
    });

    // keyboard support: Esc to close
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && box.classList.contains('visible')){
        closeBox();
        btn.focus();
      }
    });
  })();