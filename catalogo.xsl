<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8"/>

    <xsl:template match="/">
        <xsl:for-each select="catalogo/producto">
            <article class="product-card">
                <div class="product-image">
                    <xsl:attribute name="style">
                        background-image:url('images/<xsl:value-of select="imagen"/>')
                    </xsl:attribute>
                    <span class="sr-only">Imagen de <xsl:value-of select="nombre"/></span>
                </div>
                <div class="product-body">
                    <div class="product-meta">
                        <span><xsl:value-of select="categoria"/></span>
                        <span><xsl:value-of select="color"/></span>
                    </div>
                    <h3><xsl:value-of select="nombre"/></h3>
                    <p><xsl:value-of select="descripcion"/></p>
                    <p><strong>Tallas:</strong> <xsl:value-of select="talla"/></p>
                    <p class="product-price">RD$ <xsl:value-of select="format-number(precio, '#,##0')"/></p>
                </div>
            </article>
        </xsl:for-each>
    </xsl:template>
</xsl:stylesheet>
