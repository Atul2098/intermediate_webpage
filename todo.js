(function () {
  const form = document.getElementById('todoForm');
  const input = document.getElementById('task');
  const list = document.getElementById('list');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = text;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.textContent = 'Done';

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.textContent = 'Remove';

    li.append(span, toggleBtn, removeBtn);
    list.appendChild(li);

    input.value = '';
    input.focus();
  });

  list.addEventListener('click', (e) => {
    const target = e.target;
    if (target.tagName !== 'BUTTON') return;

    const li = target.closest('li');
    if (target.textContent === 'Remove') {
      li.remove();
    } else if (target.textContent === 'Done' || target.textContent === 'Undo') {
      li.classList.toggle('done');
      target.textContent = li.classList.contains('done') ? 'Undo' : 'Done';
    }
  });
})();
