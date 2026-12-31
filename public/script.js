
// Global Function - Direct Onclick Trigger (Lenis-aware)
function scrollToTop() {
  if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
    window.__lenis.scrollTo(0, { duration: 1.0 });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.scrollTo({ top: 0, behavior: 'smooth' });
}

// Scroll detection logic (works with both Lenis window scroll & native scroll)
function updateScrollToTopBtn() {
  const btn = document.getElementById('scrollToTopBtn');
  if (!btn) return;
  const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  if (y > 300) {
    btn.classList.add('show');
  } else {
    btn.classList.remove('show');
  }
}
window.addEventListener('scroll', updateScrollToTopBtn, { passive: true });
document.body.addEventListener('scroll', updateScrollToTopBtn, { passive: true });
updateScrollToTopBtn();

// attach file function to display name
document.addEventListener('DOMContentLoaded', () => {
  const fileInput = document.getElementById('fileInput');
  const fileNameDisplay = document.getElementById('fileNameDisplay');

  if (fileInput && fileNameDisplay) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        // fetch selected file name
        const fileName = e.target.files[0].name;
        fileNameDisplay.innerText = fileName; // Display text update
      } else {
        fileNameDisplay.innerText = "Attach file"; // Reset if no file
      }
    });
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const whatsappForm = document.getElementById("whatsappForm");

  // Agar iss page par whatsappForm exist karta hai tabhi listener chalega
  if (whatsappForm) {
    let selectedBudget = "Not Selected";

    // Budget buttons selection logic
    const budgetOptions = whatsappForm.querySelectorAll(".budget-option");
    budgetOptions.forEach((option) => {
      option.addEventListener("click", () => {
        budgetOptions.forEach((btn) => btn.classList.remove("active"));
        option.classList.add("active");
        selectedBudget = option.textContent.trim();
      });
    });

    // File Input Name Display Logic
    const fileInput = document.getElementById("fileInput");
    const fileNameDisplay = document.getElementById("fileNameDisplay");

    if (fileInput && fileNameDisplay) {
      fileInput.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
          fileNameDisplay.textContent = e.target.files[0].name;
        } else {
          fileNameDisplay.textContent = "Attach file";
        }
      });
    }

    // Form Submit Listener (Web3Forms email + Supabase lead save)
    whatsappForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const userName = whatsappForm.querySelector("#userName")?.value.trim() || "";
      const userEmail = whatsappForm.querySelector("#userEmail")?.value.trim() || "";
      const userMessage = whatsappForm.querySelector("#userMessage")?.value.trim() || "";
      const file = fileInput?.files?.[0] || null;

      const submitBtn = whatsappForm.querySelector('button[type="submit"]');
      const btnLabel = submitBtn?.querySelector("p");
      const originalLabel = btnLabel ? btnLabel.textContent : "";

      let statusEl = whatsappForm.querySelector(".form-status-msg");
      if (!statusEl) {
        statusEl = document.createElement("p");
        statusEl.className = "form-status-msg";
        statusEl.setAttribute("role", "status");
        statusEl.style.marginTop = "12px";
        statusEl.style.fontSize = "14px";
        statusEl.style.fontWeight = "500";
        whatsappForm.appendChild(statusEl);
      }

      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = "Sending...";
      statusEl.textContent = "";

      // Save lead to Supabase (non-blocking)
      if (userName && userEmail && window.submitInquiry) {
        window.submitInquiry({
          name: userName,
          email: userEmail,
          budget: selectedBudget,
          message: userMessage,
          source: window.location.pathname,
        }).catch(() => {});
      }

      try {
        if (!window.sendInquiryEmail) {
          throw new Error("Email service is unavailable. Please try again later.");
        }
        await window.sendInquiryEmail({
          name: userName,
          email: userEmail,
          budget: selectedBudget,
          message: userMessage,
          source: window.location.pathname,
          file,
        });

        statusEl.style.color = "#4ade80";
        statusEl.textContent = "Thank you! Your inquiry has been sent. We'll get back to you soon.";
        whatsappForm.reset();
        budgetOptions.forEach((btn) => btn.classList.remove("active"));
        selectedBudget = "Not Selected";
        if (fileNameDisplay) fileNameDisplay.textContent = "Attach file";
      } catch (err) {
        statusEl.style.color = "#f87171";
        statusEl.textContent = err?.message || "Something went wrong. Please try again.";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = originalLabel;
      }
    });
  }
});


if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/*
=========================================
            heading 
=========================================
 */
document.querySelectorAll(".fade-text").forEach((heading) => {
  if (heading.dataset.fadeInit) return;
  heading.dataset.fadeInit = "1";
  const words = heading.innerHTML
    .replace(/<br\s*\/?>/gi, "<br>")
    .split(/(\<br\>|\s+)/)
    .filter((item) => item.trim() !== "");

  heading.innerHTML = words
    .map((word) => (word === "<br>" ? "<br>" : `<span>${word}</span>`))
    .join(" ");

  const spans = heading.querySelectorAll("span");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          let delay = 0;

          spans.forEach((span) => {
            setTimeout(() => {
              span.style.opacity = "1";
              span.style.transform = "translateY(0)";
            }, delay);

            delay += 40;
          });
        } else {
          spans.forEach((span) => {
            span.style.opacity = "0";
            span.style.transform = "translateY(40px)";
          });
        }
      });
    },
    { threshold: 0.3 },
  );

  observer.observe(heading);
});



if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

  const cards = gsap.utils.toArray(".p3-card");

  cards.forEach((card, index) => {
    if (index === 0) return;

    // next card move up
    gsap.from(card, {
      yPercent: 100,
      ease: "none",
      scrollTrigger: {
        trigger: ".page3",
        start: () => `top -${window.innerHeight * index}`,
        end: () => `+=${window.innerHeight}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // previous card opacity ko hatao + size chhota hota rahe
    gsap.to(cards[index - 1], {
      opacity: 0,
      scale: 0.92,
      transformOrigin: "center",
      ease: "none",
      scrollTrigger: {
        trigger: ".page3",
        start: () => `top -${window.innerHeight * index}`,
        end: () => `+=${window.innerHeight / 2}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });
  ScrollTrigger.refresh();
}

/*
=========================================
            page 4
=========================================
 */
const menuItems = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".p4-right");

const menuObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        menuItems.forEach((item) => {
          item.classList.remove("active");
        });

        const activeItem = document.querySelector(
          `.menu-item[href="#${entry.target.id}"]`
        );

        if (activeItem) {
          activeItem.classList.add("active");
        }
      }
    });
  },
  {
    threshold: 0.4,
  }
);

sections.forEach((section) => {
  menuObserver.observe(section);
});
/* =========================
   page 5 scroll card (GSAP)
========================= */
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  const page5Cards = gsap.utils.toArray(".p5-card");

  page5Cards.forEach((card, index) => {
    if (index === 0) return;


    gsap.from(card, {
      yPercent: 100,
      ease: "none",
      scrollTrigger: {
        trigger: ".page5",
        start: () => `top -${window.innerHeight * index}`,
        end: () => `+=${window.innerHeight}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    gsap.to(page5Cards[index - 1], {
      scale: 0.92,
      transformOrigin: "center",
      ease: "none",
      scrollTrigger: {
        trigger: ".page5",
        start: () => `top -${window.innerHeight * index}`,
        end: () => `+=${window.innerHeight / 2}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });
  ScrollTrigger.refresh();
}

/*
=========================================
             page 6
=========================================
 */
const buttons = document.querySelectorAll(".page6-btn button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
  });
});

const p6cards = document.querySelectorAll(".p6-card");
const p6buttons = document.querySelectorAll(".industry-btn");

p6cards.forEach((card, index) => {
  card.style.display = index === 0 ? "flex" : "none";
});

p6buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetCard = btn.dataset.target;

    p6cards.forEach((card) => {
      card.style.display = "none";
      card.querySelectorAll("video").forEach((v) => v.pause());
    });

    const activeCard = document.getElementById(targetCard);
    if (activeCard) {
      activeCard.style.display = "flex";
      activeCard.querySelectorAll('video[data-autoplay="true"]').forEach((v) => {
        v.play().catch(() => {});
      });
    }

    p6buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

/*
=========================================
            conatct page
=========================================
 */

function toggleVideo(container) {
  const video = container.querySelector(".client-video");

  if (video.paused) {
    video.play();
    container.classList.add("playing");
  } else {
    video.pause();
    container.classList.remove("playing");
  }
}

document.querySelectorAll(".client-video").forEach((video) => {
  video.addEventListener("ended", () => {
    video.parentElement.classList.remove("playing");
  });
});

/*
=========================================
          image / video reveal 
=========================================
 */
const allMedia = document.querySelectorAll(
  "#hero img.reveal-media, #hero video.reveal-media, " + ".reveal-media",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const media = entry.target;

      const isInPage2 = media.closest("#page2");
      const isInPage4 = media.closest("#page4");
      if (isInPage2 || isInPage4) return;

      if (entry.isIntersecting) {
        media.style.opacity = "";
        media.classList.remove("animate");
        requestAnimationFrame(() => {
          media.classList.add("animate");
        });
      } else {
        media.classList.remove("animate");
        media.style.opacity = "0";
      }
    });
  },
  { threshold: 0.0 },
);

if (!("IntersectionObserver" in window)) {
  allMedia.forEach((media) => {
    const isInPage2 = media.closest("#page2");
    const isInPage4 = media.closest("#page4");
    if (isInPage2 || isInPage4) return;
    media.classList.add("animate");
  });
} else {
  allMedia.forEach((media) => {
    const isInPage2 = media.closest("#page2");
    const isInPage4 = media.closest("#page4");
    if (isInPage2 || isInPage4) return;
    observer.observe(media);
  });
}

/*
=======================================================================
        deferred video autoplay (prevents downloading 25MB+ on load)
=======================================================================
*/
const deferredVideos = document.querySelectorAll('video[data-autoplay="true"]');
if (deferredVideos.length && "IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: "200px 0px", threshold: 0.01 }
  );
  deferredVideos.forEach((video) => videoObserver.observe(video));
}

/*
=======================================================================
        typing effect (calculation type)
=======================================================================
*/

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

document.querySelectorAll(".multi-use-p").forEach((element) => {
  const originalText = element.textContent;

  function scrambleText() {
    let iteration = 0;

    const interval = setInterval(() => {
      element.textContent = originalText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";

          if (index < iteration) {
            return originalText[index];
          }

          return letters[Math.floor(Math.random() * 26)];
        })
        .join("");

      if (iteration >= originalText.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 7);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrambleText();
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  observer.observe(element);
});



