// Get current page URL
const pageUrl = encodeURIComponent(window.location.href);
const pageTitle = encodeURIComponent(document.title);

// WhatsApp share
const wa = document.querySelector(".floating-social .wa");
if (wa) {
    wa.href = `https://api.whatsapp.com/send?text=${pageTitle}%20${pageUrl}`;
}

// Facebook share
const fb = document.querySelector(".floating-social .fb");
if (fb) {
    fb.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
}

// Twitter/X share
const tw = document.querySelector(".floating-social .tw");
if (tw) {
    tw.href = `https://twitter.com/intent/tweet?text=${pageTitle}&url=${pageUrl}`;
}

// LinkedIn share
const li = document.querySelector(".floating-social .li");
if (li) {
    li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
}
