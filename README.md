# Portfolio Lucie Kvapilové

Jednoduchý responzivní one-page web vytvořený v HTML, CSS a JavaScriptu.

## Jak web otevřít

1. Rozbalte ZIP soubor.
2. Otevřete soubor `index.html` v prohlížeči.
3. Pro zveřejnění nahrajte celou složku na hosting nebo použijte například GitHub Pages, Netlify či Vercel.

## Co upravit jako první

### E-mail

V souborech `index.html` a `script.js` nahraďte:

`vas@email.cz`

svou skutečnou e-mailovou adresou.

### Portfolio

V souboru `index.html` najdete čtyři ukázkové projekty:
- North Atelier
- Form & Function
- Ideas into impact
- Lumi Ritual

Jejich názvy, popisy a rok lze přímo přepsat. Ukázkové vizuály jsou nyní vytvořené čistě pomocí CSS, takže web funguje i bez obrázků.

### Skutečné obrázky

Ukázkový blok lze nahradit například takto:

```html
<div class="project-visual">
  <img src="images/moje-prace.jpg" alt="Popis projektu">
</div>
```

A do CSS doplnit:

```css
.project-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

## Kontaktní formulář

V aktuální verzi formulář otevře e-mailovou aplikaci návštěvníka pomocí `mailto:`.

Pro skutečné odesílání bez otevření e-mailového klienta je možné formulář napojit například na:
- Formspree
- Web3Forms
- Netlify Forms
- vlastní backend

## Použité fonty

Web používá Google Fonts:
- DM Sans
- Playfair Display

Při offline otevření se mohou nahradit systémovými fonty.
