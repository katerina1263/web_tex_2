$(document).ready(function(){
    const $title = $('.section-title');

    $title.css({
        opacity: 0,
        transform: 'translateY(20px)'
    });

    setTimeout(function(){
        $title.css({
            opacity: 1,
            transform: 'translateY(0)'
        });
    }, 200);
});