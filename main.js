$(document).ready(function() {
const task = $('#task-list')
const input = $('#task-input')  

    $('#form').submit(function(event) {
    

        event.preventDefault();
        task.append('<li>' + input.val() + '</li>');
        input.val('');
    });

// this seleciona apenas o li que foi clicado

    task.on('click', 'li', function() {
        $(this).css('text-decoration', 'line-through');
    });
});