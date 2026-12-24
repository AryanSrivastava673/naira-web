/* Demo-request forms: contact page, and the "request a demo call" form on the older pages. */
(function () {
  var FORMS = {
    contact: { event: 'contact_sales_submitted', props: function (d) { return { restaurantName: d.restaurantName, interest: d.interest } }, title: 'Message sent!', text: "We'll reach out shortly to schedule your demo." },
    demo: { event: 'demo_request_submitted', props: function (d) { return { name: d.name } }, title: 'Demo request submitted!', text: "We'll call you shortly to schedule your demo." }
  }
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    var cfg = FORMS[form.dataset.demo], out = form.querySelector('output'), btn = form.querySelector('button'), label = btn.textContent
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      if (btn.disabled) return
      var data = {}
      new FormData(form).forEach(function (v, k) { data[k] = v })
      btn.disabled = true; btn.textContent = 'Sending…'; out.textContent = ''
      fetch('/api/demo-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) {
          if (!r.ok) throw new Error()
          if (window.posthog && posthog.capture) posthog.capture(cfg.event, cfg.props(data))
          var done = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p')
          done.setAttribute('role', 'status'); done.tabIndex = -1; h.textContent = cfg.title; p.textContent = cfg.text
          done.append(h, p); form.replaceChildren(done); done.focus()
        })
        .catch(function () { btn.disabled = false; btn.textContent = label; out.textContent = 'Something went wrong. Please try again.' })
    })
  })
})()
