// ===== EDIT YOUR DETAILS =====
const PHONE = "2348101636601";            // WhatsApp number, country code, no +
const EMAIL = "contactfadjayz@gmail.com";

// ===== REVIEWS: replace with genuine ones (with client permission), then set sample:false
// photo: "images/client1.jpg" (leave "" to show initials)
const REVIEWS = [
  {name:"Ademola Prince", service:"Travel and tours", stars:5, photo:"images/m2.jpeg", text:"The team planned our family holiday around our budget. Flights and hotel details were explained clearly, and we knew what to expect before we travelled.", sample:true},
  {name:"James Duke", service:"Real estate", stars:5, photo:"images/m1.jpeg", text:"I inspected the property before making any decision. My questions about the documents were answered patiently, with no pressure to pay quickly.", sample:true},
  {name:"Rachael Dickson", service:"Visa processing", stars:4, photo:"images/m3.jpeg", text:"The checklist made my application much easier to organise. I would have liked more frequent updates, but the guidance was thorough.", sample:true}
];
const FAQ = [
  ["Can you guarantee my visa?", "No. Embassies and immigration authorities make every decision. We help you prepare a complete and accurate application."],
  ["What documents do I need for a visa?", "It depends on the country and visa type. A valid passport is the starting point, and we give you a checklist after your consultation."],
  ["How far ahead should I book a trip?", "As early as you can, especially for holidays and trips that need a visa."],
  ["Can I inspect a property before paying?", "Yes. Arrange an inspection and verify the documents before making any payment."],
  ["How much are your fees?", "Fees depend on the service. Send us your details and ask for a written quote."]
];

const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

$("reviewList").innerHTML = REVIEWS.map(r => `<div class="col-md-4"><div class="review">
  <div class="d-flex gap-3 align-items-center">${r.photo ? `<img src="${esc(r.photo)}" alt="${esc(r.name)}" class="review-photo">` : `<div class="initial">${esc(r.name[0])}</div>`}
  <div><strong>${esc(r.name)}</strong><br><small>${esc(r.service)}</small></div></div>
  <div class="stars" role="img" aria-label="${r.stars} out of 5">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</div>
  <p>${esc(r.text)}</p>${r.sample ? '<span class="badge text-bg-warning">Happy Client</span>' : ""}</div></div>`).join("");

$("faqList").innerHTML = FAQ.map(([q,a],i) => `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q${i}">${q}</button></h3><div id="q${i}" class="accordion-collapse collapse" data-bs-parent="#faqList"><div class="accordion-body">${a}</div></div></div>`).join("");

document.querySelectorAll(".wa").forEach(a => { a.href = wa(a.dataset.t || "Hello Fadjayz Integrated, I have an enquiry."); a.target = "_blank"; a.rel = "noopener"; });
document.querySelectorAll(".pick").forEach(a => a.onclick = () => $("service").value = a.dataset.s);
document.querySelectorAll(".photo img").forEach(i => i.onerror = () => i.remove());
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => bootstrap.Collapse.getInstance($("menu"))?.hide()));
$("enquire").onsubmit = e => { e.preventDefault(); window.open(wa(`Hello, I am ${$("name").value}. Service: ${$("service").value}. ${$("msg").value}`), "_blank"); };
$("tel").href = `tel:+${PHONE}`; $("tel").textContent = `+${PHONE}`;
$("mail").href = `mailto:${EMAIL}`; $("mail").textContent = EMAIL;
$("year").textContent = new Date().getFullYear();
