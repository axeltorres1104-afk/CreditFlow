document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-enter");

  const brand = document.querySelector(".brand");
  const logo = document.querySelector(".logo");
  const dashboardButton = document.querySelector(".dashboard-btn");
  const primaryButton = document.querySelector(".primary-btn");
  const visualArea = document.querySelector(".visual-area");
  const applicationCard = document.querySelector(".application-card");
  const recentCard = document.querySelector(".recent-card");
  const documentCard = document.querySelector(".document");
  const approvedStamp = document.querySelector(".approved-stamp");

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animationFrame = null;

  const animateCards = () => {
    currentX += (targetX - currentX) * 0.075;
    currentY += (targetY - currentY) * 0.075;

    if (applicationCard) {
      applicationCard.style.transform = `translate3d(${currentX * 8}px, ${currentY * 7}px, 0) rotateX(${-currentY * 1.4}deg) rotateY(${currentX * 1.8}deg)`;
    }

    if (recentCard) {
      recentCard.style.transform = `translate3d(${currentX * -10}px, ${currentY * -7}px, 0) rotateX(${currentY}deg) rotateY(${-currentX * 1.3}deg)`;
    }

    if (documentCard) {
      documentCard.style.transform = `translate3d(${currentX * -5}px, ${currentY * 9}px, 0) rotate(${-5 + currentX * 1.5}deg)`;
    }

    if (approvedStamp) {
      approvedStamp.style.transform = `translate3d(${currentX * 4}px, ${currentY * -5}px, 0) rotate(${-10 + currentX * 2}deg)`;
    }

    const distance =
      Math.abs(targetX - currentX) + Math.abs(targetY - currentY);

    if (distance > 0.001) {
      animationFrame = requestAnimationFrame(animateCards);
    } else {
      animationFrame = null;
    }
  };

  if (visualArea) {
    visualArea.addEventListener("pointermove", (event) => {
      const rect = visualArea.getBoundingClientRect();

      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;

      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      targetX = Math.max(-1, Math.min(1, targetX));
      targetY = Math.max(-1, Math.min(1, targetY));

      if (!animationFrame) {
        animationFrame = requestAnimationFrame(animateCards);
      }
    });

    visualArea.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;

      if (!animationFrame) {
        animationFrame = requestAnimationFrame(animateCards);
      }
    });
  }

  const goToDashboard = (event) => {
    event.preventDefault();

    document.body.animate(
      [
        {
          opacity: 1,
          transform: "translate3d(0,0,0)",
        },
        {
          opacity: 0,
          transform: "translate3d(0,-24px,0)",
        },
      ],
      {
        duration: 320,
        easing: "cubic-bezier(.4,0,.2,1)",
        fill: "forwards",
      },
    );

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 290);
  };

  dashboardButton?.addEventListener("click", goToDashboard);
  primaryButton?.addEventListener("click", goToDashboard);

  brand?.addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  document.querySelectorAll('nav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const selector = link.getAttribute("href");

      if (!selector || selector === "#") {
        return;
      }

      const target = document.querySelector(selector);

      if (!target) {
        return;
      }

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });

  document
    .querySelector(".recent-card button")
    ?.addEventListener("click", (event) => {
      event.preventDefault();

      document.querySelector("#clients")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });

  let logoFrame = null;
  let logoTargetX = 0;
  let logoTargetY = 0;
  let logoX = 0;
  let logoY = 0;

  const animateLogo = () => {
    logoX += (logoTargetX - logoX) * 0.12;
    logoY += (logoTargetY - logoY) * 0.12;

    if (logo) {
      logo.style.transform = `translate3d(${logoX}px, ${logoY}px, 0) rotate(${logoX * 0.35}deg)`;
    }

    const distance =
      Math.abs(logoTargetX - logoX) + Math.abs(logoTargetY - logoY);

    if (distance > 0.05) {
      logoFrame = requestAnimationFrame(animateLogo);
    } else {
      logoFrame = null;
    }
  };

  brand?.addEventListener("pointermove", (event) => {
    const rect = brand.getBoundingClientRect();

    logoTargetX = ((event.clientX - rect.left) / rect.width - 0.5) * 6;

    logoTargetY = ((event.clientY - rect.top) / rect.height - 0.5) * 6;

    if (!logoFrame) {
      logoFrame = requestAnimationFrame(animateLogo);
    }
  });

  brand?.addEventListener("pointerleave", () => {
    logoTargetX = 0;
    logoTargetY = 0;

    if (!logoFrame) {
      logoFrame = requestAnimationFrame(animateLogo);
    }
  });
});
