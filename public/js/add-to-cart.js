(function () {
    const forms = document.querySelectorAll('.js-add-to-cart');
    if (!forms.length) return;

    const badge = document.querySelector('.cart-badge');

    const updateBadge = (count) => {
        if (!badge) return;
        badge.textContent = count;

        if (Number(count) > 0) badge.classList.remove('is-hidden');
        else badge.classList.add('is-hidden');
    };

    forms.forEach((form) => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            try {
                const res = await fetch(form.action, {
                    method: 'POST',
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest',
                        'Accept': 'application/json',
                    },
                    body: new FormData(form),
                });

                const data = await res.json().catch(() => null);

                if (!res.ok || !data || !data.ok) {
                    alert((data && data.message) ? data.message : 'Error adding to cart');
                    return;
                }

                updateBadge(data.cartCount);

            } catch (err) {
                form.submit();
            }
        });
    });
})();
