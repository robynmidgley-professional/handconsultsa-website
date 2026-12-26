/* Robyn's fees go up on 12 January 2027 (26 Dec 2026). Any element with
   data-new-fee shows that text from that day, by South African time.
   Remove this file and the attributes once the old fees are long gone. */
(function () {
  var today = new Date(Date.now() + 2 * 3600 * 1000).toISOString().slice(0, 10);
  if (today < '2027-01-12') return;
  var els = document.querySelectorAll('[data-new-fee]');
  for (var i = 0; i < els.length; i++) els[i].textContent = els[i].getAttribute('data-new-fee');
})();
