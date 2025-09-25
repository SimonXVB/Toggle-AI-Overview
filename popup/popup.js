const label = document.getElementById("label");
const currentStatus = document.getElementById("status");
const toggleContainer = document.getElementById("toggle");
const checkBox = document.getElementById("check");

async function setInitial() {
    try {
        const { isEnabled } = await browser.storage.local.get("isEnabled");

        if(isEnabled === undefined) {
            await browser.storage.local.set({"isEnabled": true});
        };
    } catch {
        browser.storage.local.set({"isEnabled": true});
    };
};
setInitial();

async function setStyles() {
    const { isEnabled } = await browser.storage.local.get("isEnabled");

    if(isEnabled === true || isEnabled === undefined) {
        currentStatus.innerText = "Hidden";
        currentStatus.style.color = "#7ccf00";

        toggleContainer.style.backgroundColor = "#7ccf00";
    } else {
        checkBox.checked = true;

        currentStatus.innerText = "Visible";
        currentStatus.style.color = "#fb2c36";

        toggleContainer.style.backgroundColor = "#fb2c36";
    };
};
setStyles();

label.addEventListener("click", async () => {
    const { isEnabled } = await browser.storage.local.get("isEnabled");

    await browser.storage.local.set({"isEnabled": !isEnabled});

    await setStyles();

    const tabs = await browser.tabs.query({ active: true, currentWindow: true });
    browser.tabs.sendMessage(tabs[0].id, "");
});