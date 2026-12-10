(()=> {

  const pageByNavigationClass = {
    ToolsHome: "index.html",
    "album-page": "album.htm",
    merchandise: "merch.html",
    contactform: "form.html",
  };

  document.addEventListener("DOMContentLoaded", () => {
    const currentPage =
      window.location.pathname.split("/").filter(Boolean).pop()?.toLowerCase() ||
      "index.html";

    Object.entries(pageByNavigationClass).forEach(([className, page]) => {
      document.querySelectorAll(`.${className}`).forEach((button) => {
        const isCurrentPage = page.toLowerCase() === currentPage;
        button.classList.toggle("active", isCurrentPage);
        if (isCurrentPage) {
          button.setAttribute("aria-current", "page");
        } else {
          button.removeAttribute("aria-current");
        }
        button.addEventListener("click", () => {
          if (className === "contactfrm") {
            const form = document.querySelector(
              "#contact-form, #contactfrm, .contact-form, form"
            );

            if (form) {
              const formSection = form.closest("section") || form;
              formSection.hidden = false;
              formSection.style.display = "block";
              formSection.scrollIntoView({ behavior: "smooth" });
              return;
            }
          }

          window.location.assign(page);
        });
      });
    });
  });

  $(".show-mini-popup").hide();

  $(document).on("click", ".minimize, .close-album-project", function () {
    $("#album-cover").fadeOut();

    if ($(".show-mini-popup").length === 0) {
      $("body").append(`
          <button class="show-mini-popup">Show closed page</button>
        `);
    }
  });

  $(document).on("click", ".show-mini-popup", function () {
    $("#album-cover").fadeIn();
    $(this).remove();
  });

  //References
  // $(".MDTbackground-popout").hide();

  // invalidateSearchIndex();

  // $(document).on("click", ".minimizeMDT", function () {
  //     $(".MDTbackground").fadeOut(800);
      
  //     if ($(".MDTbackground-popout").length === 0) {
  //         $("body").append(`
  //             <button class="MDTbackground-popout">
  //             Show MDT </button>
  //         `);
  //     }
  // });

  // $(document).on("click", ".MDTbackground-popout", function () {
  //     $(".MDTbackground").fadeIn(800);
  //     $(this).remove()
  // });

  $(document).on("click", ".dashboard-action", () => {
    $("body").append(`
      <div class="dashboard-action-content">
        <input type="text" placeholder="Enter album cover name">
        <input type="file" aria-label="Select an album cover">
        <button type="button" class="close-action-content" aria-label="Close">Close</button>
        <button type="button" class="I-chose-you" aria-label="select">I chose you</button>
      </div>
    `);
  });

  $(document).on("click", ".close-action-content", function () {
    $(this).closest(".dashboard-action-content").remove();
  });

  $(document).on("click", ".I-chose-you", function (){
    $(this).closest(".dashboard-action-content").remove();
  })
})();