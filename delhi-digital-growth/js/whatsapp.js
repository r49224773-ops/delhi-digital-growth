// WhatsApp Floating Button
(function() {
  // Change this number to your real WhatsApp number (with country code, no + or spaces)
  const phoneNumber = "919876543210";  // ← REPLACE WITH YOUR NUMBER
  const message = "Hi, I want to know more about digital marketing services.";

  const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const btn = document.createElement("a");
  btn.href = link;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.setAttribute("aria-label", "Chat on WhatsApp");
  btn.innerHTML = `
    <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
      <path d="M16.004 0C7.18 0 .004 7.176.004 16c0 2.82.736 5.56 2.132 7.976L.004 32l8.22-2.156A15.93 15.93 0 0016.004 32C24.828 32 32 24.824 32 16S24.828 0 16.004 0zm0 29.2a13.15 13.15 0 01-6.7-1.828l-.48-.284-4.968 1.304 1.324-4.844-.312-.496A13.14 13.14 0 012.8 16c0-7.28 5.924-13.2 13.204-13.2 7.28 0 13.2 5.92 13.2 13.2 0 7.28-5.92 13.2-13.2 13.2zm7.252-9.88c-.4-.2-2.368-1.168-2.736-1.3-.368-.136-.636-.2-.904.2-.268.4-1.036 1.3-1.27 1.568-.232.268-.468.3-.868.1-.4-.2-1.688-.62-3.216-1.98-1.188-1.06-1.99-2.37-2.224-2.77-.232-.4-.024-.616.176-.816.18-.18.4-.468.6-.7.2-.232.268-.4.4-.668.132-.268.068-.5-.032-.7-.1-.2-.904-2.18-1.24-2.984-.324-.78-.66-.676-.904-.688-.232-.012-.5-.012-.768-.012s-.7.1-1.068.5c-.368.4-1.404 1.372-1.404 3.344 0 1.972 1.436 3.88 1.636 4.148.2.268 2.824 4.312 6.84 6.048 2.54 1.096 3.536.88 4.176.824.64-.056 2.368-.968 2.704-1.904.336-.936.336-1.74.236-1.904-.1-.168-.368-.268-.768-.468z"/>
    </svg>
  `;

  // Styles
  Object.assign(btn.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "56px",
    height: "56px",
    backgroundColor: "#25D366",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    zIndex: "9999",
    transition: "transform 0.2s, box-shadow 0.2s",
    textDecoration: "none"
  });

  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.1)";
    btn.style.boxShadow = "0 6px 16px rgba(0,0,0,0.3)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
    btn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.25)";
  });

  document.body.appendChild(btn);
})();
