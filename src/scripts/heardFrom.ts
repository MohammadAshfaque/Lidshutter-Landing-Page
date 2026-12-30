// "Where did you first hear about LidShutter?": a pop-up over the thanks page (components/HeardFrom.astro) that stays
// until the buyer picks an answer, then lets them through to their key. Asked once per purchase. If sending fails
// (offline, mail service down) they still get through: a buyer is never kept from their key.

/** `test` is the /thanks?test=1 page: it always asks, remembers nothing, and says whether the email went out. */
export function askWhereHeard(checkout: string, test = false) {
  const pop = document.querySelector<HTMLDialogElement>('[data-heard-pop]');
  if (!pop || typeof pop.showModal !== 'function') return;

  const store = `ls-heard-${checkout}`;
  try {
    if (!test && localStorage.getItem(store)) return;
  } catch {
    /* storage blocked: just ask */
  }

  const form = pop.querySelector<HTMLFormElement>('[data-heard]')!;
  const chips = [...form.querySelectorAll<HTMLButtonElement>('[data-source]')];
  const detail = form.querySelector<HTMLInputElement>('[data-heard-detail]')!;
  const label = form.querySelector<HTMLElement>('[data-heard-label]')!;
  const send = form.querySelector<HTMLButtonElement>('[data-heard-send]')!;
  const error = form.querySelector<HTMLElement>('[data-heard-error]')!;
  let picked = '';
  let answered = false;

  const showError = (message: string) => {
    error.textContent = message;
    error.hidden = !message;
  };

  // Esc must not skip the question. Browsers can ignore a cancelled 'cancel', so if it still closes, open it again.
  pop.addEventListener('cancel', (e) => e.preventDefault());
  pop.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') e.preventDefault();
  });
  pop.addEventListener('close', () => {
    if (!answered) pop.showModal();
  });

  const pick = (chip: HTMLButtonElement) => {
    picked = chip.dataset.source!;
    chips.forEach((c) => {
      c.setAttribute('aria-checked', String(c === chip));
      c.tabIndex = c === chip ? 0 : -1;
    });
    // Other needs a few words, so it gets a clear label and the box is required.
    const other = picked === 'Other';
    detail.placeholder = chip.dataset.ask!;
    detail.required = other;
    detail.disabled = false;
    label.hidden = !other;
    form.classList.add('picked');
    send.disabled = false;
    showError('');
    return other;
  };

  chips.forEach((chip, i) => {
    chip.tabIndex = i === 0 ? 0 : -1;
    chip.addEventListener('click', () => {
      if (pick(chip)) detail.focus();
    });
    // Arrow keys move between the answers, as in any group of radio buttons.
    chip.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = chips[(i + step + chips.length) % chips.length];
      pick(next);
      next.focus();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (answered) return;
    if (!picked) return showError('Pick one of the options first.');
    if (picked === 'Other' && detail.value.trim().length < 2) {
      detail.focus();
      return showError('Tell us where, in a few words.');
    }
    send.disabled = true;
    send.textContent = 'Sending…';
    showError('');
    try {
      const res = await fetch('/api/source', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          checkout,
          test,
          source: picked,
          detail: detail.value,
          website: form.querySelector<HTMLInputElement>('[data-heard-trap]')!.value,
        }),
      });
      if (test) console.info('Test answer:', res.status);
    } catch {
      /* they still get their key */
    }
    try {
      if (!test) localStorage.setItem(store, '1');
    } catch {
      /* storage blocked */
    }
    answered = true;
    form.classList.add('sent');
    setTimeout(() => pop.close(), 1100);
  });

  pop.showModal();
}
