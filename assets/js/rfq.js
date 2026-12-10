/* Request for quote builder.
   Builds the enquiry text from the form and hands it to the clipboard or email.
   Nothing is stored, nothing is sent until the visitor taps a button. */

(function () {
    var form = document.getElementById('rfq-form');
    if (!form) return;

    var preview = document.getElementById('rfq-preview');
    var countEl = document.getElementById('rfq-count');
    var copyBtn = document.getElementById('rfq-copy');
    var mailBtn = document.getElementById('rfq-mail');

    var EMAIL = 'hello@adeptengineering.ng';
    var COPY_LABEL = 'Copy enquiry';

    function scopes() {
        return Array.prototype.slice
            .call(form.querySelectorAll('input[name="scope"]:checked'))
            .map(function (el) { return el.value; });
    }

    function val(name) {
        var el = form.elements[name];
        if (!el) return '';
        return (el.value || '').trim();
    }

    function projectType() {
        var el = form.querySelector('input[name="project"]:checked');
        return el ? el.value : '';
    }

    function buildMessage() {
        var picked = scopes();
        var lines = ['New MEP enquiry from the website'];

        var company = val('company');
        if (company) lines.push('Company: ' + company);

        if (picked.length) lines.push('Scope: ' + picked.join(', '));

        var type = projectType();
        if (type) lines.push('Project type: ' + type);

        var location = val('location');
        if (location) lines.push('Location: ' + location);

        var timeline = val('timeline');
        if (timeline) lines.push('Timeline: ' + timeline);

        var contact = val('contact');
        if (contact) lines.push('Contact: ' + contact);

        var notes = val('notes');
        if (notes) lines.push('Notes: ' + notes);

        return lines.join('\n');
    }

    function disable(el) {
        el.setAttribute('aria-disabled', 'true');
        if (el.tagName === 'BUTTON') el.setAttribute('disabled', '');
        else el.setAttribute('href', '#');
    }

    function enable(el) {
        el.removeAttribute('aria-disabled');
        if (el.tagName === 'BUTTON') el.removeAttribute('disabled');
    }

    function render() {
        var picked = scopes();
        var ready = picked.length > 0;

        countEl.textContent = picked.length + (picked.length === 1 ? ' item' : ' items');

        if (!ready) {
            preview.textContent = 'Nothing selected yet. Tick a system on the left and the message appears here.';
            disable(copyBtn);
            disable(mailBtn);
            return;
        }

        var message = buildMessage();
        preview.textContent = message;

        var subject = 'MEP enquiry'
            + (val('company') ? ' - ' + val('company') : '')
            + (val('location') ? ', ' + val('location') : '');

        enable(copyBtn);
        enable(mailBtn);

        mailBtn.setAttribute('href', 'mailto:' + EMAIL
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(message));
    }

    function flash(text) {
        copyBtn.textContent = text;
        window.setTimeout(function () { copyBtn.textContent = COPY_LABEL; }, 1800);
    }

    function fallbackCopy(text) {
        var box = document.createElement('textarea');
        box.value = text;
        box.setAttribute('readonly', '');
        box.style.position = 'fixed';
        box.style.top = '-1000px';
        document.body.appendChild(box);
        box.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(box);
        flash(ok ? 'Copied' : 'Select the text above');
    }

    copyBtn.addEventListener('click', function () {
        var text = preview.textContent;
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                flash('Copied');
            }, function () {
                fallbackCopy(text);
            });
        } else {
            fallbackCopy(text);
        }
    });

    form.addEventListener('input', render);
    form.addEventListener('change', render);
    render();
})();
