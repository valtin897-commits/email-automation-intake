(function () {
  var EX = [
    ['A new enquiry arrives from your contact form', 'Is it in opening hours? Who handles this type of enquiry?', 'A friendly reply goes out and the right person is told'],
    ['A customer signs up or accepts a quote', 'Which welcome steps apply to this kind of customer?', 'They get a welcome message and your team gets a checklist'],
    ['An appointment is booked in your calendar', 'How long before should we remind them?', 'A reminder goes out, with a way to reschedule'],
    ['An order status changes in your system', 'Is this a change the customer should hear about?', 'The customer gets a short update'],
    ['Something needs attention, such as an unanswered request', 'Who is on duty and how urgent is it?', 'The right person gets a message'],
    ['It is the end of the week or month', 'Which figures do you want, from which tools?', 'A tidy summary arrives in your inbox']
  ];
  var stage = document.getElementById('stage');
  var tabs = document.querySelectorAll('.tab');
  function show(i) {
    document.getElementById('t-trigger').textContent = EX[i][0];
    document.getElementById('t-rule').textContent = EX[i][1];
    document.getElementById('t-out').textContent = EX[i][2];
    tabs.forEach(function (t, k) { t.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    stage.classList.remove('run');
    void stage.getBoundingClientRect();
    stage.classList.add('run');
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { show(Number(t.dataset.i)); }); });
  show(0);
})();
