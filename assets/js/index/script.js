document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".team-wrap").forEach((element) => {
    if (element.dataset.scriptInitialized) return;
    element.dataset.scriptInitialized = "true";

    const teamContentItems = document.querySelectorAll(".team-content-item");
    const teamVisualItems = document.querySelectorAll(".team-visual-item");

    const visualItemsArray = Array.from(teamVisualItems);

    visualItemsArray.forEach((item, index) => {
      item.style.zIndex = visualItemsArray.length - index;
    });

    visualItemsArray.slice(1).forEach((item) => {
      gsap.set(item, {
        clipPath: "inset(0 0 0 0)",
      });
    });

    teamContentItems.forEach((contentItem, index) => {
      if (index < teamContentItems.length - 1) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: contentItem,
            start: "center top",
            end: "bottom top",
            scrub: 1,
            markers: true,
          },
        });

        tl.to(visualItemsArray[index], {
          clipPath: "inset(0 0 100% 0)",
          ease: "power1.inOut",
          duration: 1,
        });
      }
    });
  });
});
