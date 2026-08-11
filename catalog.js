document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("catalog-container");
    const status = document.getElementById("catalog-status");

    if (!container) return;

    try {
        const [xmlResponse, xslResponse] = await Promise.all([
            fetch("xml/datos.xml"),
            fetch("xslt/catalogo.xsl")
        ]);

        if (!xmlResponse.ok || !xslResponse.ok) {
            throw new Error("No se pudieron cargar los archivos XML/XSLT.");
        }

        const xmlText = await xmlResponse.text();
        const xslText = await xslResponse.text();

        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlText, "application/xml");
        const xsl = parser.parseFromString(xslText, "application/xml");

        if (xml.querySelector("parsererror") || xsl.querySelector("parsererror")) {
            throw new Error("Existe un error en XML o XSLT.");
        }

        const processor = new XSLTProcessor();
        processor.importStylesheet(xsl);

        const result = processor.transformToFragment(xml, document);
        container.appendChild(result);

        const count = xml.querySelectorAll("producto").length;
        status.textContent = `${count} productos disponibles · Catálogo generado dinámicamente con XML + XSLT.`;
    } catch (error) {
        console.error(error);
        status.classList.add("error");
        status.textContent = "No fue posible cargar el catálogo. Comprueba que el sitio esté publicado mediante un servidor.";
    }
});