// ─────────────────────────────────────────
// Toast Notification
// ─────────────────────────────────────────
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
}

// ─────────────────────────────────────────
// Encrypt
// ─────────────────────────────────────────
function encryptText() {

    let plaintext = document.getElementById("plainText").value;
    let password  = document.getElementById("encryptPassword").value;

    plaintext = plaintext.toUpperCase().replace(/\s+/g, "");
    password  = password.toUpperCase();

    if (plaintext === "" || password === "") {
        showToast("⚠️ Please enter both a password and plaintext.");
        return;
    }

    let cipher     = "";
    let prevCipher = 0;

    for (let i = 0; i < plaintext.length; i++) {

        let plain = plaintext.charCodeAt(i) - 65;
        let key   = password.charCodeAt(i % password.length) - 65;

        let cipherValue;

        if (i === 0) {
            cipherValue = (plain + key) % 26;
        } else {
            cipherValue = (plain + key + prevCipher) % 26;
        }

        cipher += String.fromCharCode(cipherValue + 65);
        prevCipher = cipherValue;
    }

    document.getElementById("cipherOutput").value = cipher.toLowerCase();
    showToast("🔒 Message encrypted!");
}

// ─────────────────────────────────────────
// Decrypt
// ─────────────────────────────────────────
function decryptText() {

    let ciphertext = document.getElementById("cipherInput").value;
    let password   = document.getElementById("decryptPassword").value;

    ciphertext = ciphertext.toUpperCase().replace(/\s+/g, "");
    password   = password.toUpperCase();

    if (ciphertext === "" || password === "") {
        showToast("⚠️ Please enter both a password and ciphertext.");
        return;
    }

    let plaintext  = "";
    let prevCipher = 0;

    for (let i = 0; i < ciphertext.length; i++) {

        let cipher = ciphertext.charCodeAt(i) - 65;
        let key    = password.charCodeAt(i % password.length) - 65;

        let plainValue;

        if (i === 0) {
            plainValue = (cipher - key + 26) % 26;
        } else {
            plainValue = (cipher - key - prevCipher + 52) % 26;
        }

        plaintext += String.fromCharCode(plainValue + 65);
        prevCipher = cipher;
    }

    document.getElementById("plainOutput").value = plaintext.toLowerCase();
    showToast("🔓 Message decrypted!");
}

// ─────────────────────────────────────────
// Copy Ciphertext
// ─────────────────────────────────────────
function copyCipher() {

    const output = document.getElementById("cipherOutput");

    if (output.value === "") {
        showToast("⚠️ Nothing to copy — encrypt a message first.");
        return;
    }

    navigator.clipboard.writeText(output.value)
        .then(() => showToast("📋 Ciphertext copied!"))
        .catch(() => showToast("❌ Copy failed — try manually."));
}

// ─────────────────────────────────────────
// Copy Plaintext
// ─────────────────────────────────────────
function copyPlain() {

    const output = document.getElementById("plainOutput");

    if (output.value === "") {
        showToast("⚠️ Nothing to copy — decrypt a message first.");
        return;
    }

    navigator.clipboard.writeText(output.value)
        .then(() => showToast("📋 Plaintext copied!"))
        .catch(() => showToast("❌ Copy failed — try manually."));
}