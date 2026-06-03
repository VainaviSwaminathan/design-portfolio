const projects = [

    {
        title: "UX Case Study",
        description:
            "A UX case study for a Gen Z fashion e-commerce platform focused on verified vendors, custom sizing, community inspiration and better shopping trust.",
        image: "assets/UX Case Study.png",
        link: "https://www.figma.com/design/glo0fmdmVOApxxVfV97Whw/UX-CASE-STUDY?node-id=0-1&t=8fw5iAsyqnR39RnD-1",
        tags: ["UX Case Study", "Research", "Fashion"]
    },
    {
        title: "Nova iOS App",
        description:
            "A clean iOS mobile app design for Nova, created with a sleek fashion-first interface and smooth user shopping experience.",
        image: "assets/Nova App cover.png",
        link: "https://www.figma.com/design/ZrSS8BGovjpiPl9uQX4vMy/IOS-APP-DESIGN---NOVA?node-id=0-1&t=DmLEs7WmEAaHIpEb-1",
        tags: ["iOS App", "UI Design", "Fashion App"]
    },
    {
        title: "Nova Android App",
        description:
            "An Android version of the Nova fashion app, designed with mobile-first usability, product browsing, community features and custom size flow.",
        image: "assets/Android app design.png",
        link: "https://www.figma.com/design/2MJBHBAbxibjQjqkfHXkzk/ANDROID-APP-DESIGN?node-id=0-1&t=tVj5ghVDAX36sjpT-1",
        tags: ["Android App", "UI Design", "E-Commerce"]
    },
    {
        title: "Poster Designs",
        description:
            "A collection of creative poster designs for various events and campaigns.",
        image: "assets/poster design cover.png",
        link: "https://www.figma.com/design/RebRyzYNCIFrYHtgnmM1om/Poster-Designs?node-id=1-6810&t=k8f5h2UKT0A42HJc-1",
        tags: ["UX/UI", "Finance App", "Mobile App"]
    }
];

const projectsContainer = document.getElementById("projectsContainer");

projects.forEach((project, index) => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card", "fade-in");

    projectCard.style.animationDelay = `${index * 0.15}s`;

    projectCard.innerHTML = `
    <div class="project-image">
      <img src="${project.image}" alt="${project.title}">
    </div>

    <div class="project-info">
      <h3>${project.title}</h3>
      <p>${project.description}</p>

      <div class="project-tags">
        ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
      </div>

      <a href="${project.link}" target="_blank" class="project-link">
        View Project →
      </a>
    </div>
  `;

    projectsContainer.appendChild(projectCard);
});