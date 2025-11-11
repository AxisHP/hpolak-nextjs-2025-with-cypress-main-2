describe("Home Page Albums", () => {
    // it("intercepts and mocks API", () => {
    //     // 1️⃣ Zachytenie requestu
    //     cy.intercept("GET", "/api/albums", {
    //         statusCode: 200,
    //         body: [
    //             {
    //                 id: 1,
    //                 name: "Mocked Album",
    //                 author_name: "Mock Artist",
    //                 release_date: Date.now()
    //             }
    //         ]
    //     }).as("getAlbums");

    //     // 2️⃣ Návšteva stránky
    //     cy.visit("/");

    //     // 3️⃣ Počkaj, kým sa API zavolá
    //     cy.wait("@getAlbums");

    //     // 4️⃣ Over, že UI zobrazilo výsledok
    //     cy.contains("Mocked Album").should("be.visible");
    // });

    // it("api returns error 500", () => {
    //     cy.intercept("GET", "/api/albums", {
    //         statusCode: 500,
    //         body: {}
    //     }).as("getAlbumsError");

    //     cy.visit("/");

    //     cy.wait("@getAlbumsError");

    //     cy.contains("Something went wrong").should("be.visible");
    // });

    // it("shows loading and then disappears", () => {
    //     cy.intercept("GET", "/api/albums", {
    //         statusCode: 200,
    //         body: [
    //             {
    //                 id: 1,
    //                 name: "Mocked Album",
    //                 author_name: "Mock Artist",
    //                 release_date: Date.now()
    //             }
    //         ]
    //     }).as("getLoading");

    //     cy.visit("/");

    //     cy.contains("Loading...").should("be.visible");

    //     cy.wait("@getLoading");

    //     cy.contains("Loading...").should("not.exist");
    // });

    // it("api returns empty array", () => {
    //     cy.intercept("GET", "/api/albums", {
    //         statusCode: 200,
    //         body: []
    //     }).as("getEmptyAlbums");

    //     cy.visit("/");

    //     cy.wait("@getEmptyAlbums");

    //     cy.contains("Loading...").should("not.exist");
    //     cy.contains("Something went wrong").should("not.exist");
    // });

    it("mocks and verifies search functionality", () => {
        cy.intercept("GET", "/api/search/Mock", {
            statusCode: 200,
            body: {
                songs: [{ id: 1, name: "Mock Song", artist: "Mock Artist" }],
                albums: [{ id: 1, name: "Mock Album", artist: "Mock Artist" }],
                authors: [{ id: 1, name: "Mock Author" }]
            }
        }).as("searchApi");

        cy.visit("/search?q=Mock");

        cy.wait("@searchApi");

        cy.contains("Mock Song").should("be.visible");
        cy.contains("Mock Album").should("be.visible");
        cy.contains("Mock Author").should("be.visible");
    });
});
