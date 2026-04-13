window.addEventListener("load", function () {
    const USERNAME_TEXT = "Shajedul.alam";
    const PASSWORD_TEXT = "nazneen12";
    const STEP_DELAY_MS = 450;
    const LOGIN_WAIT_MS = 1000;
    const USER_INPUT_WAIT_MS = 10;

    function delay(ms) {
        return new Promise(function (resolve) {
            setTimeout(resolve, ms);
        });
    }

    async function tabTimes(doc, count, ms) {
        for (let i = 0; i < count; i++) {
            focusNextElement(doc);
            await delay(ms);
        }
    }

    function getFocusableElements(doc) {
        const selector = [
            "a[href]",
            "button:not([disabled])",
            "input:not([disabled]):not([type='hidden'])",
            "select:not([disabled])",
            "textarea:not([disabled])",
            "[tabindex]:not([tabindex='-1'])"
        ].join(",");

        return Array.from(doc.querySelectorAll(selector)).filter(function (el) {
            return el.offsetParent !== null;
        });
    }

    function focusNextElement(doc) {
        const focusable = getFocusableElements(doc);
        if (focusable.length === 0) {
            return false;
        }

        const active = doc.activeElement;
        const currentIndex = focusable.indexOf(active);
        const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % focusable.length : 0;
        focusable[nextIndex].focus();
        return true;
    }

    function setValueOnActiveElement(doc, text) {
        const active = doc.activeElement;
        if (!active) {
            return false;
        }

        const tag = active.tagName ? active.tagName.toLowerCase() : "";
        if (tag !== "input" && tag !== "textarea") {
            return false;
        }

        active.value = text;
        active.dispatchEvent(new Event("input", { bubbles: true }));
        active.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
    }

    function clickEnter(doc) {
        const preferred = doc.querySelector("button[type='submit'], input[type='submit']");
        if (preferred) {
            preferred.click();
            return true;
        }

        const active = doc.activeElement;
        if (active && active.form) {
            active.form.requestSubmit();
            return true;
        }

        return false;
    }

    (async function runSequence() {
        const doc = document;

        await tabTimes(doc, 3, STEP_DELAY_MS);

        setValueOnActiveElement(doc, USERNAME_TEXT);
        await delay(STEP_DELAY_MS);

        focusNextElement(doc);
        await delay(STEP_DELAY_MS);

        setValueOnActiveElement(doc, PASSWORD_TEXT);
        await delay(STEP_DELAY_MS);

        // Move to submit button.
        focusNextElement(doc);
        await delay(STEP_DELAY_MS);

        // Submit once.
        clickEnter(doc);

        // Wait for login transition.
        await delay(LOGIN_WAIT_MS);

        // 6 tabs then Enter.
        await tabTimes(doc, 6, STEP_DELAY_MS);
        clickEnter(doc);
        await delay(STEP_DELAY_MS);

        // 7 tabs, then wait for user typing.
        await tabTimes(doc, 7, STEP_DELAY_MS);
        await delay(USER_INPUT_WAIT_MS);

        // 1 tab then Enter.
        focusNextElement(doc);
        await delay(STEP_DELAY_MS);
        clickEnter(doc);
    })();
});