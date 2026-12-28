// Sample vote, sample settle-up, theme picker, and the Open app button.
{
  const $ = (id) => document.getElementById(id);

  const vote = (yes) => {
    $('v-seat').className = yes ? 'y' : 'n';
    $('v-btns').hidden = true;
    $('v-btns').style.display = 'none';
    $('v-res').hidden = false;
    $('v-stamp').textContent = yes ? 'Approved' : 'Still open';
    $('v-stamp').className = yes ? 'tag t big land' : 'tag big land';
    $('v-tally').textContent = yes ? '2 yes, approved' : '1 yes, 1 no';
    $('v-count').textContent = yes ? 'All votes decided' : '1 open vote';
    $('v-note').textContent = yes
      ? 'Added to Sunday at 10:00 AM, on everyone’s phone.'
      : 'Sam and Priya can still decide it before Sunday.';
    $('v-again').focus({ preventScroll: true });
  };
  $('v-yes').addEventListener('click', () => vote(true));
  $('v-no').addEventListener('click', () => vote(false));
  $('v-again').addEventListener('click', () => {
    $('v-seat').className = '';
    $('v-res').hidden = true;
    $('v-btns').hidden = false;
    $('v-btns').style.display = '';
    $('v-tally').textContent = '1 yes, 1 more to approve';
    $('v-count').textContent = '1 open vote';
    $('v-note').textContent = 'Mia’s own yes counts. Yours decides it.';
    $('v-yes').focus({ preventScroll: true });
  });

  $('m-list').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const done = b.parentElement.classList.toggle('ok');
    b.textContent = done ? 'Undo' : 'Settle';
    $('m-n').textContent = document.querySelectorAll('.pay:not(.ok)').length;
    if (b.dataset.me) {
      $('m-l').textContent = done ? 'You’re all square' : 'You’ll receive';
      $('m-bal').textContent = done ? 'S$0' : `+S$${b.dataset.me}`;
    }
  });

  // The web app lives at /app/ once this address is served from Cloudflare (travelapp docs/web.md,
  // Setup step 4). Until then /app/ is a 404, so the button stays hidden instead of leading nowhere.
  // After the move, drop this check and the "For iPhone" pill, and show the button in the HTML.
  fetch('/app/', { method: 'HEAD', signal: AbortSignal.timeout(5000) }).then((r) => {
    $('open-app').hidden = !r.ok;
    $('for-iphone').hidden = r.ok;
  }).catch(() => {});

  const themes = ['aqua', 'peri', 'gray', 'blue'];
  const setTheme = (t) => {
    if (!themes.includes(t)) t = 'aqua';
    if (t === 'aqua') delete document.documentElement.dataset.palette;
    else document.documentElement.dataset.palette = t;
    document.querySelectorAll('[data-icon]').forEach((i) => { i.src = `assets/img/icon-${t}.webp`; });
    document.querySelectorAll('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === t)));
  };
  document.querySelectorAll('[data-set]').forEach((b) => b.addEventListener('click', () => setTheme(b.dataset.set)));
}
