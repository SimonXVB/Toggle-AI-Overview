const elements = document.querySelectorAll("*");

async function toggleAiOverview() {
    const { isEnabled } = await browser.storage.local.get("isEnabled");

    const aiOverviewElements = Array.from(elements)
                                    .filter(el => el.innerHTML === "AI overview")
                                    .map(el => el.parentElement);

    aiOverviewElements.forEach(el => {
        if(isEnabled === true || isEnabled === undefined) {
            el.classList.add("hidden");
        } else {
            el.classList.remove("hidden");
        };
    });
};
toggleAiOverview();

browser.runtime.onMessage.addListener(() => {
    toggleAiOverview();
});